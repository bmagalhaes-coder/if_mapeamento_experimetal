(function () {
  'use strict';
  const KEY = 'ifm-admin-map-elements';
  const ROOM_KEY = 'ifm-admin-room-overrides';
  const SCALE_KEY = 'ifm-admin-popup-scales';
  const floor = location.pathname.includes('primeiro_andar') ? 'primeiro' : 'terreo';

  const css = document.createElement('style');
  css.textContent = `
    .ifm-dynamic-popup-trigger{position:absolute;z-index:30;transform:translate(-50%,-50%);min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:transparent;color:transparent;box-shadow:none;opacity:0;cursor:pointer;overflow:hidden}
    .ifm-dynamic-popup-trigger:focus-visible{opacity:1;outline:3px solid #247a3c;outline-offset:1px}
    .ifm-dynamic-popup-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;background:rgba(0,0,0,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .35s ease,visibility .35s ease}
    .ifm-dynamic-popup-overlay.aberto{opacity:1;visibility:visible}
    /* Mesmo acabamento das janelas antigas: vidro translúcido, raio 24px,
       padding de 14px, sombra e botão X no mesmo padrão. */
    .ifm-dynamic-popup-window{position:relative;display:flex;flex-direction:column;flex:none;box-sizing:border-box;padding:14px;border-radius:24px;background:rgba(255,255,255,.103);box-shadow:0 20px 50px rgba(0,0,0,.35);overflow:hidden;transform:scale(.85);opacity:0;transition:transform .35s ease,opacity .35s ease}
    .ifm-dynamic-popup-overlay.aberto .ifm-dynamic-popup-window{transform:scale(1);opacity:1}
    .ifm-dynamic-popup-head{position:absolute;inset:12px 12px auto;z-index:10001;display:flex;justify-content:flex-end;pointer-events:none}
    .ifm-dynamic-popup-head span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
    .ifm-dynamic-popup-close{pointer-events:auto;width:38px;height:38px;border:1px solid rgba(255,255,255,.2);border-radius:50%;background:rgba(20,20,20,.35);color:#fff;font-size:18px;font-weight:300;line-height:1;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 6px 20px rgba(0,0,0,.25);opacity:.85}
    .ifm-dynamic-popup-body{position:relative;display:block;flex:1 1 auto;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;padding:0;line-height:normal}
    .ifm-dynamic-popup-canvas{position:relative;display:block;width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;background:transparent;container-type:inline-size}
    .ifm-dynamic-popup-content{position:absolute;inset:0;transform-origin:center center}
    .ifm-dynamic-popup-layer{position:absolute;inset:0}
    .ifm-dynamic-popup-corridors{z-index:1;pointer-events:none}
    .ifm-dynamic-popup-walls{z-index:3;pointer-events:none}
    .ifm-dynamic-popup-rooms{z-index:5}
    .ifm-dynamic-popup-buttons{z-index:10}
    .ifm-dynamic-popup-room{pointer-events:auto!important;cursor:pointer}
    .ifm-dynamic-popup-room:focus-visible{outline:2px solid #247a3c;outline-offset:1px}
    .ifm-dynamic-popup-button{font-weight:bold;white-space:pre-line}
  `;
  document.head.appendChild(css);

  const overlay = document.createElement('div');
  overlay.className = 'ifm-dynamic-popup-overlay';
  overlay.innerHTML = '<section class="ifm-dynamic-popup-window" role="dialog" aria-modal="true"><header class="ifm-dynamic-popup-head"><span></span><button type="button" class="ifm-dynamic-popup-close" aria-label="Fechar">✕</button></header><div class="ifm-dynamic-popup-body"></div></section>';
  document.body.appendChild(overlay);
  const win = overlay.querySelector('.ifm-dynamic-popup-window');
  const title = overlay.querySelector('.ifm-dynamic-popup-head span');
  const body = overlay.querySelector('.ifm-dynamic-popup-body');

  const read = key => {
    try { const value = JSON.parse(localStorage.getItem(key) || '{}'); return value && typeof value === 'object' ? value : {}; }
    catch (_) { return {}; }
  };
  let popupAberto = null;
  const close = () => { overlay.classList.remove('aberto'); popupAberto = null; };
  overlay.querySelector('.ifm-dynamic-popup-close').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay.classList.contains('aberto')) close(); });

  const clamp = (n, min, max, fallback) => {
    const value = Number(n);
    return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
  };
  const makeLayer = (parent, className) => {
    const el = document.createElement('div');
    el.className = 'ifm-dynamic-popup-layer ' + className;
    parent.appendChild(el);
    return el;
  };
  const addRoomInfo = (el, room) => {
    el.title = room.nome || '';
    el.dataset.sala = room.nome || '';
    el.addEventListener('click', event => {
      event.stopPropagation();
      const nome = room.nome || room.nomeBotao;
      if (nome && typeof window.mostrarInfoSala === 'function') window.mostrarInfoSala(nome);
    });
  };

  function drawPopup(p, keepOpen) {
    popupAberto = p;
    title.textContent = p.nome || 'Pop-up';

    const baseWidth = clamp(p.largura, 160, 1200, 320);
    const baseHeight = clamp(p.altura, 140, 1200, 320);
    // Reduz a área branca interna com um único fator. O padding de 14px
    // continua fixo em cada lado, como nos pop-ups antigos, sem deformar
    // o conteúdo quando a viewport é estreita.
    const availableWidth = Math.max(1, Math.min(window.innerWidth * .95, window.innerWidth - 40));
    const availableHeight = Math.max(1, Math.min(window.innerHeight * .95, window.innerHeight - 40));
    const baseInnerWidth = Math.max(1, baseWidth - 28);
    const baseInnerHeight = Math.max(1, baseHeight - 28);
    const fit = Math.min(1, Math.max(1, availableWidth - 28) / baseInnerWidth, Math.max(1, availableHeight - 28) / baseInnerHeight);
    const width = baseInnerWidth * fit + 28;
    const height = baseInnerHeight * fit + 28;
    win.style.width = width + 'px';
    win.style.height = height + 'px';
    win.style.maxWidth = availableWidth + 'px';
    win.style.maxHeight = availableHeight + 'px';

    body.replaceChildren();
    const canvas = document.createElement('div');
    canvas.className = 'ifm-dynamic-popup-canvas';
    body.appendChild(canvas);

    const scales = read(SCALE_KEY);
    const scale = scales[p.id] || {};
    const sx = clamp(scale.scaleX === undefined ? scale.scale : scale.scaleX, .2, 3, 1);
    const sy = clamp(scale.scaleY === undefined ? scale.scale : scale.scaleY, .2, 3, 1);
    const anchors = ['left top','center top','right top','left center','center center','right center','left bottom','center bottom','right bottom'];
    const anchor = anchors.includes(scale.anchor) ? scale.anchor : 'center center';

    const content = document.createElement('div');
    content.className = 'ifm-dynamic-popup-content';
    content.style.transform = 'scale(' + sx + ',' + sy + ')';
    content.style.transformOrigin = anchor;
    canvas.appendChild(content);

    const corridors = makeLayer(content, 'ifm-dynamic-popup-corridors');
    const walls = makeLayer(content, 'ifm-dynamic-popup-walls');
    const roomsLayer = makeLayer(content, 'ifm-dynamic-popup-rooms');
    const buttonsLayer = makeLayer(content, 'ifm-dynamic-popup-buttons');

    const state = read(KEY);
    (Array.isArray(state.corredor) ? state.corredor : [])
      .filter(e => e && e.popup === p.id && !e._deleted)
      .forEach(e => {
        const d = document.createElement('div');
        d.className = 'sala-mapa sala-escura';
        d.style.left = Number(e.x || 0) + '%';
        d.style.top = Number(e.y || 0) + '%';
        if (e.direcao === 'h') {
          d.style.width = Number(e.comprimento || 0) + '%';
          d.style.height = Number(e.espessura || 1.2) + '%';
        } else {
          d.style.width = Number(e.espessura || 1.2) + '%';
          d.style.height = Number(e.comprimento || 0) + '%';
        }
        corridors.appendChild(d);
      });

    (Array.isArray(state.parede) ? state.parede : [])
      .filter(e => e && e.popup === p.id && !e._deleted)
      .forEach(e => {
        const d = document.createElement('div');
        const horizontal = e.direcao === 'h';
        d.className = 'parede-mapa parede-' + (horizontal ? 'horizontal' : 'vertical');
        d.style.left = Number(e.x || 0) + '%';
        d.style.top = Number(e.y || 0) + '%';
        if (horizontal) d.style.width = Number(e.comprimento || 0) + '%';
        else d.style.height = Number(e.comprimento || 0) + '%';
        walls.appendChild(d);
      });

    const rooms = read(ROOM_KEY);
    const categories = p.andar === 'primeiro'
      ? ['popupPrimeiroSq','popupPrimeiroBtn']
      : ['popupSq','popupBtn'];
    Object.values(rooms).forEach(room => {
      if (!room || !room.posicoes) return;
      categories.forEach(cat => {
        (Array.isArray(room.posicoes[cat]) ? room.posicoes[cat] : [])
          .filter(g => g && g.popup === p.id)
          .forEach(g => {
            const isButton = cat.toLowerCase().includes('btn');
            if (isButton) {
              const button = document.createElement('button');
              button.type = 'button';
              button.className = 'botao-popup ifm-dynamic-popup-button';
              button.style.left = Number(g.x || 0) + '%';
              button.style.top = Number(g.y || 0) + '%';
              button.style.width = Number(g.w || 0) + '%';
              button.style.height = Number(g.h || 0) + '%';
              if (Number(g.fs) > 0) button.style.fontSize = (Number(g.fs) / 300 * 100) + 'cqw';
              button.textContent = room.nomeBotao || room.nome || '';
              addRoomInfo(button, room);
              buttonsLayer.appendChild(button);
            } else {
              const square = document.createElement('div');
              square.className = 'sala-mapa sala-clara ifm-dynamic-popup-room';
              square.style.left = Number(g.x || 0) + '%';
              square.style.top = Number(g.y || 0) + '%';
              square.style.width = Number(g.w || 0) + '%';
              square.style.height = Number(g.h || 0) + '%';
              [].concat(g.semBorda || []).forEach(side => {
                const cssSide = { cima:'borderTop', direita:'borderRight', baixo:'borderBottom', esquerda:'borderLeft' }[side];
                if (cssSide) square.style[cssSide] = 'none';
              });
              square.setAttribute('role','button');
              square.tabIndex = 0;
              addRoomInfo(square, room);
              square.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  square.click();
                }
              });
              roomsLayer.appendChild(square);
            }
          });
      });
    });

    if (typeof window.reaplicarDestaques === 'function') window.reaplicarDestaques();
    if (!keepOpen) overlay.classList.add('aberto');
  }

  function mapLayer() {
    // Os dois mapas usam .mapa-wrapper. No térreo, o script dos recortes
    // envolve a imagem nesse wrapper antes deste script desenhar os gatilhos.
    return document.querySelector('.mapa-wrapper');
  }

  function render() {
    const layer = mapLayer();
    if (!layer) return;
    if (getComputedStyle(layer).position === 'static') layer.style.position = 'relative';
    layer.querySelectorAll('.ifm-dynamic-popup-trigger').forEach(el => el.remove());
    const state = read(KEY);
    const popups = Array.isArray(state.popup) ? state.popup : [];
    popups.filter(p => p && !p._deleted && p.andar === floor).forEach(p => {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'ifm-dynamic-popup-trigger';
      trigger.textContent = p.nome || 'Pop-up';
      trigger.style.left = Number(p.x || 0) + '%';
      trigger.style.top = Number(p.y || 0) + '%';
      trigger.style.width = Math.max(.1, Number(p.botaoLargura) || 8) + '%';
      trigger.style.height = Math.max(.1, Number(p.botaoAltura) || 6) + '%';
      trigger.setAttribute('aria-label', 'Abrir pop-up ' + (p.nome || ''));
      trigger.addEventListener('click', () => drawPopup(p, false));
      layer.appendChild(trigger);
    });
  }

  window.addEventListener('resize', () => {
    render();
    if (popupAberto && overlay.classList.contains('aberto')) drawPopup(popupAberto, true);
  });
  window.addEventListener('ifm:dynamic-popups-updated', render);
  window.addEventListener('ifm:state-loaded', render);
  window.addEventListener('storage', e => {
    if (!e.key || [KEY, ROOM_KEY, SCALE_KEY].includes(e.key)) render();
  });
  window.addEventListener('ifm:remote-update', render);
  window.addEventListener('pageshow', render);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();