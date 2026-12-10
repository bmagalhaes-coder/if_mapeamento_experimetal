(function () {
  'use strict';
  const KEY = 'ifm-admin-map-elements';
  const ROOM_KEY = 'ifm-admin-room-overrides';
  const SCALE_KEY = 'ifm-admin-popup-scales';
  const floor = location.pathname.includes('primeiro_andar') ? 'primeiro' : 'terreo';

  // A janela dinâmica usa a mesma linguagem visual dos pop-ups originais:
  // fundo escurecido e desfocado, caixa translúcida, cantos arredondados,
  // animação suave e botão de fechar com efeito de vidro.
  const css = document.createElement('style');
  css.textContent = `
    .ifm-dynamic-popup-trigger{position:absolute;z-index:30;transform:translate(-50%,-50%);min-width:28px;min-height:28px;padding:5px 9px;border:2px solid #247a3c;border-radius:8px;background:#d9f1df;color:#164b28;font:700 12px Arial;box-shadow:0 2px 6px #0004;cursor:pointer;max-width:140px;overflow-wrap:anywhere}
    .ifm-dynamic-popup-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;background:rgba(0,0,0,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .35s ease,visibility .35s ease}
    .ifm-dynamic-popup-overlay.aberto{opacity:1;visibility:visible}
    .ifm-dynamic-popup-window{position:relative;display:flex;flex-direction:column;box-sizing:border-box;max-width:95vw;max-height:95vh;padding:14px;border-radius:24px;background:rgba(255,255,255,.103);box-shadow:0 20px 50px rgba(0,0,0,.35);overflow:hidden;transform:scale(.85);opacity:0;transition:transform .35s ease,opacity .35s ease;transform-origin:center center}
    .ifm-dynamic-popup-overlay.aberto .ifm-dynamic-popup-window{transform:scale(var(--ifm-popup-scale-x,1),var(--ifm-popup-scale-y,1));opacity:1}
    .ifm-dynamic-popup-body{position:relative;flex:1;min-width:0;min-height:0;overflow:hidden;padding:0;line-height:0}
    .ifm-dynamic-popup-canvas{position:relative;width:100%;height:100%;min-width:1px;min-height:1px;overflow:hidden;background:transparent;line-height:normal;container-type:inline-size}
    .ifm-dynamic-popup-close{position:absolute;top:12px;right:12px;z-index:10001;width:38px;height:38px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.2);border-radius:50%;background:rgba(20,20,20,.35);color:#fff;font:300 18px Arial;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 6px 20px rgba(0,0,0,.25);opacity:.85;transition:all .25s ease}
    .ifm-dynamic-room{position:absolute;display:flex;align-items:center;justify-content:center;box-sizing:border-box;overflow:hidden;padding:2px;border:1px solid #333;background:#faf8c0;color:#111;font:600 11px/1.1 Arial;text-align:center;white-space:pre-line;cursor:pointer}
    .ifm-dynamic-room:focus-visible{outline:2px solid #247a3c;outline-offset:2px}
    .ifm-dynamic-room.button{background:rgb(61,221,21);color:#fff;border:0;border-radius:8px;font-weight:700}
    .ifm-dynamic-corridor{position:absolute;background:#e7e693;pointer-events:none}
    .ifm-dynamic-wall{position:absolute;background:#171717;pointer-events:none}
    @media(max-width:768px){.ifm-dynamic-popup-window{max-width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}.ifm-dynamic-popup-close{top:8px;right:8px;width:32px;height:32px;font-size:16px;opacity:.6}}
    @media(hover:hover){.ifm-dynamic-popup-close:hover{opacity:1;transform:scale(1.08);background:rgba(0,0,0,.55)}}
  `;
  document.head.appendChild(css);

  const overlay = document.createElement('div');
  overlay.className = 'ifm-dynamic-popup-overlay';
  overlay.innerHTML = '<section class="ifm-dynamic-popup-window" role="dialog" aria-modal="true"><div class="ifm-dynamic-popup-body"></div><button type="button" class="ifm-dynamic-popup-close" aria-label="Fechar">×</button></section>';
  document.body.appendChild(overlay);

  const win = overlay.querySelector('.ifm-dynamic-popup-window');
  const body = overlay.querySelector('.ifm-dynamic-popup-body');
  const read = key => { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) { return {}; } };
  let popupAtivo = null;

  const close = () => {
    overlay.classList.remove('aberto');
    popupAtivo = null;
  };
  overlay.querySelector('.ifm-dynamic-popup-close').addEventListener('click', close);
  overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && popupAtivo) close(); });

  function drawPopup(p) {
    if (!p || p._deleted) { close(); return; }
    popupAtivo = p;
    win.setAttribute('aria-label', p.nome || 'Pop-up');
    const scales = read(SCALE_KEY);
    const scale = scales[p.id] || {};
    const sx = Math.min(3, Math.max(.2, Number(scale.scaleX === undefined ? scale.scale : scale.scaleX) || 1));
    const sy = Math.min(3, Math.max(.2, Number(scale.scaleY === undefined ? scale.scale : scale.scaleY) || 1));
    const anchors = ['left top','center top','right top','left center','center center','right center','left bottom','center bottom','right bottom'];
    const anchor = anchors.includes(scale.anchor) ? scale.anchor : 'center center';
    const maxWidth = Math.max(160, window.innerWidth * .95);
    const maxHeight = Math.max(140, window.innerHeight * .95);
    const baseWidth = Math.min(900, Math.max(160, Number(p.largura) || 320));
    const baseHeight = Math.min(900, Math.max(140, Number(p.altura) || 320));
    // Reduz a caixa-base antes de aplicar a escala, evitando que o max-width
    // do CSS a encolha uma segunda vez em celulares ou com zoom ampliado.
    const finalX = sx;
    const finalY = sy;
    const width = Math.min(baseWidth, maxWidth / finalX);
    const height = Math.min(baseHeight, maxHeight / finalY);
    win.style.width = width + 'px';
    win.style.height = height + 'px';
    win.style.transformOrigin = anchor;
    win.style.setProperty('--ifm-popup-scale-x', finalX);
    win.style.setProperty('--ifm-popup-scale-y', finalY);

    body.replaceChildren();
    const canvas = document.createElement('div');
    canvas.className = 'ifm-dynamic-popup-canvas';
    body.appendChild(canvas);

    const state = read(KEY);
    (state.corredor || []).filter(e => e && e.popup === p.id && !e._deleted).forEach(e => {
      const d = document.createElement('i');
      d.className = 'ifm-dynamic-corridor';
      d.style.left = Number(e.x || 0) + '%';
      d.style.top = Number(e.y || 0) + '%';
      if (e.direcao === 'h') {
        d.style.width = Number(e.comprimento || 0) + '%';
        d.style.height = Number(e.espessura || 1.2) + '%';
      } else {
        d.style.width = Number(e.espessura || 1.2) + '%';
        d.style.height = Number(e.comprimento || 0) + '%';
      }
      canvas.appendChild(d);
    });

    (state.parede || []).filter(e => e && e.popup === p.id && !e._deleted).forEach(e => {
      const d = document.createElement('i');
      d.className = 'ifm-dynamic-wall';
      d.style.left = Number(e.x || 0) + '%';
      d.style.top = Number(e.y || 0) + '%';
      if (e.direcao === 'h') {
        d.style.width = Number(e.comprimento || 0) + '%';
        d.style.height = '1px';
      } else {
        d.style.width = '1px';
        d.style.height = Number(e.comprimento || 0) + '%';
      }
      canvas.appendChild(d);
    });

    // Cada área de sala é clicável, inclusive os quadradinhos sem rótulo.
    // O botão verde mantém o nome visível, como nos pop-ups originais.
    const rooms = read(ROOM_KEY);
    Object.values(rooms).forEach(room => {
      const positions = room && room.posicoes || {};
      ['popupSq','popupBtn'].forEach(category => {
        (positions[category] || []).filter(g => g && g.popup === p.id).forEach(g => {
          const isButton = category === 'popupBtn';
          const element = document.createElement('button');
          element.type = 'button';
          element.className = 'ifm-dynamic-room' + (isButton ? ' button' : '');
          element.setAttribute('aria-label', 'Abrir informações de ' + (room.nome || room.nomeBotao || 'sala'));
          element.style.left = Number(g.x || 0) + '%';
          element.style.top = Number(g.y || 0) + '%';
          element.style.width = Number(g.w || 0) + '%';
          element.style.height = Number(g.h || 0) + '%';
          if (isButton) {
            // Nos botões originais, X/Y marcam o centro e a fonte usa a
            // mesma referência de 300 px da foto dos pop-ups antigos.
            element.style.transform = 'translate(-50%,-50%)';
            if (Number(g.fs) > 0) element.style.fontSize = (Number(g.fs) / 300 * 100) + 'cqw';
          }
          element.textContent = isButton ? (room.nomeBotao || room.nome || '') : '';
          element.title = room.nome || room.nomeBotao || '';
          element.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();
            if (typeof window.mostrarInfoSala === 'function') {
              window.mostrarInfoSala(room.nome || room.nomeBotao || '');
            }
          });
          canvas.appendChild(element);
        });
      });
    });

    overlay.classList.add('aberto');
  }

  function mapLayer() {
    return floor === 'primeiro' ? document.querySelector('.mapa-wrapper') : document.querySelector('.mapa');
  }

  function render() {
    const layer = mapLayer();
    if (!layer) return;
    if (getComputedStyle(layer).position === 'static') layer.style.position = 'relative';
    layer.querySelectorAll('.ifm-dynamic-popup-trigger').forEach(element => element.remove());
    const state = read(KEY);
    (Array.isArray(state.popup) ? state.popup : [])
      .filter(p => p && !p._deleted && p.andar === floor)
      .forEach(p => {
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'ifm-dynamic-popup-trigger';
        trigger.textContent = p.nome || 'Pop-up';
        trigger.style.left = Number(p.x) + '%';
        trigger.style.top = Number(p.y) + '%';
        trigger.setAttribute('aria-label', 'Abrir pop-up ' + (p.nome || ''));
        trigger.addEventListener('click', () => drawPopup(p));
        layer.appendChild(trigger);
      });
    if (popupAtivo) {
      const latest = (Array.isArray(state.popup) ? state.popup : []).find(p => p && p.id === popupAtivo.id && !p._deleted);
      if (latest) drawPopup(latest);
      else close();
    }
  }

  window.addEventListener('ifm:dynamic-popups-updated', render);
  window.addEventListener('ifm-admin-elements-updated', () => { if (popupAtivo) drawPopup(popupAtivo); });
  window.addEventListener('ifm-admin-room-updated', () => { if (popupAtivo) drawPopup(popupAtivo); });
  window.addEventListener('storage', event => {
    if (!event.key || [KEY, ROOM_KEY, SCALE_KEY].includes(event.key)) render();
  });
  window.addEventListener('ifm:remote-update', render);
  window.addEventListener('pageshow', render);
  window.addEventListener('resize', () => { if (popupAtivo) drawPopup(popupAtivo); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();