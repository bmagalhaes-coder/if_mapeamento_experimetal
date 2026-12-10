/* Integração IF Mapeamento + Supabase.
 * As chaves antigas do localStorage são mantidas como cache para preservar os
 * arquivos atuais do mapa; a fonte compartilhada passa a ser public.site_state.
 */
(function () {
  'use strict';
  const cfg = window.IFM_SUPABASE_CONFIG || {};
  const pronto = cfg.url && cfg.anonKey && !String(cfg.url).includes('COLE_A_') && !String(cfg.anonKey).includes('COLE_A_');
  window.IFM_SUPABASE_READY = false;
  window.IFM_SUPABASE_CLIENT = null;
  window.IFM_AUTH_USER = null;
  window.IFM_AUTH_ROLE = null;
  window.IFM_SYNC_STATUS = pronto ? 'connecting' : 'not-configured';
  const KEYS = ['ifm-admin-room-overrides', 'ifm-admin-map-elements', 'ifm-admin-popup-scales', 'ifm-admin-popup-triggers', 'ifm-admin-popup-deleted'];

  function aviso(msg) { window.dispatchEvent(new CustomEvent('ifm:notice', { detail: msg })); }
  let carregandoEstado = false;
  let realtimeIniciado = false;
  function configurarCliente() {
    if (!pronto || !window.supabase || !window.supabase.createClient) {
      window.IFM_SYNC_STATUS = 'not-configured';
      return;
    }
    const client = window.supabase.createClient(cfg.url, cfg.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
    window.IFM_SUPABASE_CLIENT = client;
    window.IFM_SUPABASE_READY = true;
    window.IFM_SYNC_STATUS = 'ready';
    // A sessão pode já existir quando a página é aberta após o retorno do Google.
    // Centralizamos a atualização para que tanto a sessão recuperada quanto os
    // eventos futuros disparem a verificação de autorização administrativa.
    function atualizarSessao(session) {
      const novoUsuario = session && session.user ? session.user : null;
      const usuarioAnterior = window.IFM_AUTH_USER;
      window.IFM_AUTH_USER = novoUsuario;
      if (!novoUsuario) window.IFM_AUTH_ROLE = null;
      // Dispara também na recuperação inicial; sem isso o usuário fica logado
      // no Supabase, mas a allowlist nunca é consultada pelo site.
      if (!usuarioAnterior || !novoUsuario || usuarioAnterior.id !== novoUsuario.id) {
        window.dispatchEvent(new CustomEvent('ifm:auth-change'));
      } else {
        window.dispatchEvent(new CustomEvent('ifm:auth-change'));
      }
    }

    client.auth.onAuthStateChange((_event, session) => {
      // Não executar consultas Supabase dentro do callback de auth (evita lock).
      atualizarSessao(session);
    });
    client.auth.getSession().then(({ data, error }) => {
      if (error) throw error;
      atualizarSessao(data && data.session ? data.session : null);
    }).catch(error => {
      console.error('[IFM] Não foi possível recuperar a sessão:', error);
      window.IFM_AUTH_USER = null;
      window.IFM_AUTH_ROLE = null;
      window.dispatchEvent(new CustomEvent('ifm:auth-change'));
    });
    // Visitantes também carregam o estado publicado (somente leitura).
    // A edição continua restrita às contas autorizadas pelas políticas RLS.
    carregarEstadoInicial();
  }

  async function carregarEstadoInicial() {
    try {
      const { data, error } = await window.IFM_SUPABASE_CLIENT.from('site_state').select('state').eq('id', 1).maybeSingle();
      if (error) throw error;
      let mudou = false;
      if (data && data.state) {
        carregandoEstado = true;
        KEYS.forEach(k => {
          if (Object.prototype.hasOwnProperty.call(data.state, k)) {
            const valorRemoto = JSON.stringify(data.state[k]);
            if (localStorage.getItem(k) !== valorRemoto) mudou = true;
            localStorage.setItem(k, valorRemoto);
          } else {
            if (localStorage.getItem(k) !== null) mudou = true;
            localStorage.removeItem(k);
          }
        });
        carregandoEstado = false;
      }
      window.IFM_SYNC_STATUS = 'online';
      window.dispatchEvent(new CustomEvent('ifm:state-loaded'));
      iniciarRealtime();
      // O desenho do mapa é feito antes da autenticação. Se o estado remoto
      // diferir do cache local, recarrega uma vez; na próxima carga os valores
      // já coincidem e não há loop.
      if (mudou) location.reload();
    } catch (e) {
      console.error('[IFM] Não foi possível carregar o estado compartilhado:', e);
      window.IFM_SYNC_STATUS = 'error';
      aviso('Não foi possível carregar os dados compartilhados do Supabase. O site está exibindo os dados-base locais; evite editar até restabelecer a conexão.');
    }
  }

  window.IFM_syncNow = async function () {
    if (!window.IFM_SUPABASE_CLIENT || !window.IFM_AUTH_USER || !['admin', 'editor'].includes(window.IFM_AUTH_ROLE)) {
      throw new Error('Entre com uma conta autorizada antes de sincronizar.');
    }
    clearTimeout(gravacaoPendente);
    const state = {};
    KEYS.forEach(k => {
      try { state[k] = JSON.parse(localStorage.getItem(k) || (k.includes('map-elements') ? '{"corredor":[],"parede":[]}' : '{}')); }
      catch (_) { state[k] = {}; }
    });
    const { error } = await window.IFM_SUPABASE_CLIENT.rpc('ifm_save_site_state', { p_state: state });
    if (error) { window.IFM_SYNC_STATUS = 'error'; throw error; }
    window.IFM_SYNC_STATUS = 'online';
    aviso('Alterações sincronizadas com o Supabase.');
    return true;
  };

  let gravacaoPendente = null;
  async function salvarEstado() {
    if (!window.IFM_SUPABASE_CLIENT || !window.IFM_AUTH_USER) return;
    clearTimeout(gravacaoPendente);
    gravacaoPendente = setTimeout(async () => {
      try { await window.IFM_syncNow(); }
      catch (e) {
        console.error('[IFM] Falha ao sincronizar:', e);
        aviso('A alteração ficou apenas neste dispositivo porque não foi possível sincronizar. Não feche a página até conferir a conexão.');
      }
    }, 450);
  }

  // A gravação passa por RPCs validadas no PostgreSQL. O cliente não grava
  // diretamente em site_state; o banco confere identidade e papel em cada chamada.
  const originalSet = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    originalSet.call(this, key, value);
    if (this === localStorage && KEYS.includes(key) && window.IFM_AUTH_USER && !carregandoEstado) salvarEstado();
  };

  function iniciarRealtime() {
    if (realtimeIniciado) return;
    realtimeIniciado = true;
    window.IFM_SUPABASE_CLIENT.channel('ifm-site-state')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'site_state', filter: 'id=eq.1' }, payload => {
        if (!payload.new || !payload.new.state) return;
        KEYS.forEach(k => {
          const value = payload.new.state[k];
          if (value === undefined) localStorage.removeItem(k);
          else originalSet.call(localStorage, k, JSON.stringify(value));
        });
        window.dispatchEvent(new CustomEvent('ifm:remote-update'));
        // Os scripts de desenho leem os dados ao iniciar; recarregar garante
        // que salas, corredores e paredes apareçam coerentemente em todas as páginas.
        if (document.visibilityState === 'visible') location.reload();
      }).subscribe();
  }

  window.IFM_restoreFactoryState = async function () {
    if (!window.IFM_SUPABASE_CLIENT || !window.IFM_AUTH_USER) throw new Error('Faça login antes de restaurar.');
    const { error } = await window.IFM_SUPABASE_CLIENT.rpc('ifm_restore_factory_state');
    if (error) throw error;
    KEYS.forEach(k => localStorage.removeItem(k));
    return true;
  };
  window.IFM_listSiteHistory = async function (limit) {
    const c = window.IFM_SUPABASE_CLIENT;
    if (!c || !window.IFM_AUTH_USER || !['admin', 'editor'].includes(window.IFM_AUTH_ROLE)) {
      throw new Error('Apenas contas autorizadas podem consultar o histórico.');
    }
    const quantidade = Math.max(1, Math.min(100, Number(limit) || 100));
    const { data, error } = await c.from('site_state_history')
      .select('id,changed_at,changed_by_email,changed_sections,description,details,recoverable_rooms,recoverable_popups')
      .order('changed_at', { ascending: false })
      .limit(quantidade);
    if (error) throw error;
    return data || [];
  };
  window.IFM_restoreDeletedPopup = async function (historyId, popupId) {
    const c = window.IFM_SUPABASE_CLIENT;
    if (!c || !window.IFM_AUTH_USER || !['admin', 'editor'].includes(window.IFM_AUTH_ROLE)) {
      throw new Error('Apenas contas autorizadas podem recuperar pop-ups.');
    }
    const { error } = await c.rpc('ifm_restore_deleted_popup', {
      p_history_id: Number(historyId), p_popup_id: String(popupId)
    });
    if (error) throw error;
    return true;
  };
  window.IFM_restoreDeletedRoom = async function (historyId, roomKey) {
    const c = window.IFM_SUPABASE_CLIENT;
    if (!c || !window.IFM_AUTH_USER || !['admin', 'editor'].includes(window.IFM_AUTH_ROLE)) {
      throw new Error('Apenas contas autorizadas podem recuperar salas.');
    }
    const { error } = await c.rpc('ifm_restore_deleted_room', {
      p_history_id: Number(historyId), p_room_key: String(roomKey)
    });
    if (error) throw error;
    return true;
  };
  window.IFM_addAuthorizedEmail = async function (email, role) {
    const c = window.IFM_SUPABASE_CLIENT;
    if (!c || !window.IFM_AUTH_USER || window.IFM_AUTH_ROLE !== 'admin') throw new Error('Apenas administradoras podem autorizar e-mails.');
    const normalized = String(email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) throw new Error('Informe um e-mail válido.');
    const { error } = await c.from('authorized_users').insert({ email: normalized, role: role || 'editor', added_by: window.IFM_AUTH_USER.id });
    if (error) throw error;
  };
  window.IFM_listAuthorizedEmails = async function () {
    if (!window.IFM_SUPABASE_CLIENT || window.IFM_AUTH_ROLE !== 'admin') throw new Error('Acesso restrito às administradoras.');
    const { data, error } = await window.IFM_SUPABASE_CLIENT.from('authorized_users').select('email,role,created_at').order('created_at');
    if (error) throw error; return data || [];
  };
  window.IFM_removeAuthorizedEmail = async function (email) {
    if (!window.IFM_SUPABASE_CLIENT || window.IFM_AUTH_ROLE !== 'admin') throw new Error('Acesso restrito às administradoras.');
    const { error } = await window.IFM_SUPABASE_CLIENT.from('authorized_users').delete().eq('email', String(email).trim().toLowerCase());
    if (error) throw error;
  };
  let verificacaoAutorizacao = 0;
  window.addEventListener('ifm:auth-change', async () => {
    const user = window.IFM_AUTH_USER;
    const tentativa = ++verificacaoAutorizacao;
    window.IFM_AUTH_ROLE = null;
    if (!user || !window.IFM_SUPABASE_CLIENT) return;
    const email = String(user.email || '').trim().toLowerCase();
    if (!email) {
      aviso('O Google não retornou um e-mail para esta conta.');
      return;
    }
    const { data, error } = await window.IFM_SUPABASE_CLIENT
      .from('authorized_users').select('role').eq('email', email).maybeSingle();
    // Ignora resposta atrasada de uma sessão anterior.
    if (tentativa !== verificacaoAutorizacao || !window.IFM_AUTH_USER || window.IFM_AUTH_USER.id !== user.id) return;
    if (error) {
      console.error('[IFM] Erro ao verificar autorização:', error);
      aviso('Não foi possível verificar sua autorização no Supabase. Verifique a conexão e tente novamente.');
      return;
    }
    if (!data) {
      await window.IFM_SUPABASE_CLIENT.auth.signOut();
      window.IFM_AUTH_USER = null;
      window.IFM_AUTH_ROLE = null;
      aviso('Este e-mail não está autorizado a acessar a área administrativa.');
      return;
    }
    window.IFM_AUTH_ROLE = data.role;
    // Carregar os dados remotos antes de liberar a abertura do editor.
    await carregarEstadoInicial();
    if (tentativa !== verificacaoAutorizacao || !window.IFM_AUTH_USER || window.IFM_AUTH_USER.id !== user.id) return;
    window.dispatchEvent(new CustomEvent('ifm:authorized'));
  });
  window.addEventListener('DOMContentLoaded', configurarCliente);
})();
