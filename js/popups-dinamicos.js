(function () {
  'use strict';
  const KEY = 'ifm-admin-map-elements';
  const ROOM_KEY = 'ifm-admin-room-overrides';
  const floor = location.pathname.includes('primeiro_andar') ? 'primeiro' : 'terreo';
  const css = document.createElement('style');
  css.textContent = `
    .ifm-dynamic-popup-trigger{position:absolute;z-index:30;transform:translate(-50%,-50%);min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:transparent;color:transparent;box-shadow:none;opacity:0;cursor:pointer;overflow:hidden} .ifm-dynamic-popup-trigger:focus-visible{opacity:1;outline:3px solid #247a3c;outline-offset:1px}
    .ifm-dynamic-popup-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;background:rgba(0,0,0,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .35s ease,visibility .35s ease}
    .ifm-dynamic-popup-overlay.aberto{opacity:1;visibility:visible}
    .ifm-dynamic-popup-window{position:relative;display:flex;flex-direction:column;box-sizing:border-box;max-width:95vw;max-height:95vh;padding:14px;border-radius:24px;background:transparent;box-shadow:0 20px 50px rgba(0,0,0,.35);overflow:hidden;transform:scale(.85);opacity:0;transition:transform .35s ease,opacity .35s ease}
    .ifm-dynamic-popup-overlay.aberto .ifm-dynamic-popup-window{transform:scale(1);opacity:1}
    .ifm-dynamic-popup-head{position:absolute;inset:14px 14px auto;z-index:2;display:flex;justify-content:flex-end;pointer-events:none}
    .ifm-dynamic-popup-head span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
    .ifm-dynamic-popup-close{pointer-events:auto;width:38px;height:38px;border:1px solid rgba(255,255,255,.2);border-radius:50%;background:rgba(20,20,20,.35);color:#fff;font-size:18px;font-weight:300;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 6px 20px rgba(0,0,0,.25);opacity:.85}
    .ifm-dynamic-popup-body{min-width:0;min-height:0;flex:1;overflow:auto;padding:0;line-height:0}
    .ifm-dynamic-popup-canvas{position:relative;width:100%;height:100%;min-height:120px;background:transparent;overflow:hidden;line-height:normal}
    .ifm-dynamic-room{position:absolute;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:2px;border:1px solid #333;background:#faf8c0;color:#111;font:600 11px/1.1 Arial;text-align:center;white-space:pre-line;box-sizing:border-box;cursor:pointer}.ifm-dynamic-room:focus-visible{outline:2px solid #247a3c;outline-offset:2px}
    .ifm-dynamic-room.button{background:rgb(61,221,21);color:#fff;border:0;border-radius:8px;cursor:pointer}
    .ifm-dynamic-corridor{position:absolute;background:#e7e693;pointer-events:none}
    .ifm-dynamic-wall{position:absolute;background:#171717;pointer-events:none}
  `;
  document.head.appendChild(css);
  const overlay = document.createElement('div');
  overlay.className = 'ifm-dynamic-popup-overlay';
  overlay.innerHTML = '<section class="ifm-dynamic-popup-window" role="dialog" aria-modal="true"><header class="ifm-dynamic-popup-head"><span></span><button type="button" class="ifm-dynamic-popup-close" aria-label="Fechar">×</button></header><div class="ifm-dynamic-popup-body"></div></section>';
  document.body.appendChild(overlay);
  const win = overlay.querySelector('.ifm-dynamic-popup-window');
  const title = overlay.querySelector('.ifm-dynamic-popup-head span');
  const body = overlay.querySelector('.ifm-dynamic-popup-body');
  const read = key => { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) { return {}; } };
  let popupAtivo = null;
  const close = () => { overlay.classList.remove('aberto'); popupAtivo = null; };
  overlay.querySelector('button').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  function drawPopup(p) {
    popupAtivo = p;
    title.textContent = p.nome || 'Pop-up';
    const scales = read('ifm-admin-popup-scales');
    const scale = scales[p.id] || {};
    const sx = Math.min(3, Math.max(.2, Number(scale.scaleX) || 1));
    const sy = Math.min(3, Math.max(.2, Number(scale.scaleY) || 1));
    const anchors = ['left top','center top','right top','left center','center center','right center','left bottom','center bottom','right bottom'];
    const anchor = anchors.includes(scale.anchor) ? scale.anchor : 'center center';
    // Mantém a caixa-base e transforma a janela inteira. Assim o ponto de
    // ancoragem escolhido continua fixo quando a janela é reduzida.
    const maxWidth = Math.max(160, window.innerWidth - 32);
    const maxHeight = Math.max(140, window.innerHeight - 32);
    const width = Math.min(900, Math.max(160, +p.largura || 320), maxWidth);
    const height = Math.min(900, Math.max(140, +p.altura || 320), maxHeight);
    const finalX = Math.min(sx, maxWidth / width);
    const finalY = Math.min(sy, maxHeight / height);
    win.style.width = width + 'px';
    win.style.height = height + 'px';
    win.style.transform = 'none';
    body.replaceChildren();
    const canvas = document.createElement('div');
    canvas.className = 'ifm-dynamic-popup-canvas';
    canvas.style.transform = 'scale(' + finalX + ',' + finalY + ')';
    canvas.style.transformOrigin = anchor;
    body.appendChild(canvas);
    const state = read(KEY);
    (state.corredor || []).filter(e => e && e.popup === p.id && !e._deleted).forEach(e => {
      const d = document.createElement('i'); d.className = 'ifm-dynamic-corridor';
      d.style.left = Number(e.x || 0) + '%'; d.style.top = Number(e.y || 0) + '%';
      if (e.direcao === 'h') { d.style.width = Number(e.comprimento || 0) + '%'; d.style.height = Number(e.espessura || 1.2) + '%'; }
      else { d.style.width = Number(e.espessura || 1.2) + '%'; d.style.height = Number(e.comprimento || 0) + '%'; }
      canvas.appendChild(d);
    });
    (state.parede || []).filter(e => e && e.popup === p.id && !e._deleted).forEach(e => {
      const d = document.createElement('i'); d.className = 'ifm-dynamic-wall';
      d.style.left = Number(e.x || 0) + '%'; d.style.top = Number(e.y || 0) + '%';
      if (e.direcao === 'h') d.style.cssText += ';width:' + Number(e.comprimento || 0) + '%;height:1px';
      else d.style.cssText += ';width:1px;height:' + Number(e.comprimento || 0) + '%';
      canvas.appendChild(d);
    });
    const rooms = read(ROOM_KEY);
    const categories = ['popupSq','popupBtn','popupPrimeiroSq','popupPrimeiroBtn'];
    Object.values(rooms).forEach(room => {
      const positions = room && room.posicoes || {};
      categories.forEach(cat => (positions[cat] || []).filter(g => g && g.popup === p.id).forEach(g => {
        const isButton = cat.toLowerCase().includes('btn');
        // As áreas e os botões de salas em pop-ups personalizados abrem os dados
        // da sala; usar button também nos quadradinhos garante clique e acessibilidade.
        const d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('aria-label', 'Abrir informações de ' + (room.nome || 'sala'));
        d.className = 'ifm-dynamic-room' + (isButton ? ' button' : '');
        d.style.left = Number(g.x || 0) + '%'; d.style.top = Number(g.y || 0) + '%';
        d.style.width = Number(g.w || 0) + '%'; d.style.height = Number(g.h || 0) + '%';
        d.textContent = (isButton ? (room.nomeBotao || room.nome || '') : '');
        d.title = room.nome || '';
        d.addEventListener('click', event => {
          event.stopPropagation();
          if (typeof window.mostrarInfoSala === 'function') window.mostrarInfoSala(room.nome || room.nomeBotao || '');
        });
        canvas.appendChild(d);
      }));
    });
    overlay.classList.add('aberto');
  }

  function mapLayer() {
    // No térreo, o mapa é o próprio .mapa (não existe .mapa-wrapper).
    // No 1º andar, as coordenadas usam o wrapper em pé, que gira junto do mapa.
    return floor === 'primeiro' ? document.querySelector('.mapa-wrapper') : document.querySelector('.mapa');
  }
  function render() {
    const layer = mapLayer();
    if (!layer) return;
    if (getComputedStyle(layer).position === 'static') layer.style.position = 'relative';
    layer.querySelectorAll('.ifm-dynamic-popup-trigger').forEach(el => el.remove());
    const state = read(KEY);
    (Array.isArray(state.popup) ? state.popup : []).filter(p => p && !p._deleted && p.andar === floor).forEach(p => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ifm-dynamic-popup-trigger';
      b.textContent = p.nome || 'Pop-up';
      b.style.left = Number(p.x) + '%'; b.style.top = Number(p.y) + '%';
      b.style.width = Math.max(0.1, Number(p.botaoLargura) || 8) + '%';
      b.style.height = Math.max(0.1, Number(p.botaoAltura) || 6) + '%';
      b.setAttribute('aria-label', 'Abrir pop-up ' + (p.nome || ''));
      b.addEventListener('click', () => drawPopup(p));
      layer.appendChild(b);
    });
  }
  window.addEventListener('ifm:dynamic-popups-updated', render);
  // O editor administrativo salva corredores e paredes no mesmo documento local.
  // O evento é necessário porque o evento nativo 'storage' não dispara na própria aba.
  window.addEventListener('ifm-admin-elements-updated', () => { if (popupAtivo) drawPopup(popupAtivo); });
  window.addEventListener('storage', e => { if (!e.key || e.key === KEY || e.key === ROOM_KEY || e.key === 'ifm-admin-popup-scales') render(); });
  window.addEventListener('ifm:remote-update', render);
  window.addEventListener('pageshow', render);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
