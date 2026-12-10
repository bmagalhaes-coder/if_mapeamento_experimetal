/* Área administrativa do IF Mapeamento.
   Este arquivo é autossuficiente: injeta o próprio CSS e o próprio HTML,
   igual ao acessibilidade_sr_only.js. Basta incluir o <script> na página.

   Como os dados são lidos: a página aberta só carrega os .js do próprio
   andar (index.html não tem os botões do 1º andar e vice-versa). Para o
   editor enxergar o site inteiro, os dados que faltam são baixados do
   servidor e lidos como texto (sem executar o script, que desenharia
   coisas no mapa errado). Isso exige abrir o site por http(s), não por
   file://. */
(function () {
  'use strict';
  if (window.__ifmAdminCarregado) return;
  window.__ifmAdminCarregado = true;

  /* ---------- CSS ---------- */
  const css = `
  #ifm-admin-edit,#ifm-admin-panel,#ifm-admin-panel *{font-family:'Segoe UI',Arial,sans-serif;box-sizing:border-box}
  #ifm-admin-panel{
    --verde:#1f7a3a;--verde-escuro:#17602d;--verde-claro:#e6f4ea;--papel:#fff;--superficie:#f3f6f3;--linha:#d3dbd4;
    --texto:#18221b;--suave:#566459;--perigo:#b3261e;--perigo-claro:#fdecea;--aviso:#fff4d6;--aviso-texto:#5a4300;--foco:#0b6bcb;
  }
  body.modo-escuro #ifm-admin-panel{
    --verde:#278544;--verde-escuro:#2f9c52;--verde-claro:#1d3324;--papel:#1e1e1e;--superficie:#2a2a2a;--linha:#454545;
    --texto:#ececec;--suave:#a9b3ab;--perigo:#ef7b73;--perigo-claro:#3a2321;--aviso:#3b3217;--aviso-texto:#f0dc9a;--foco:#7ab8ff;
  }
  #ifm-admin-edit{position:fixed;top:14px;left:14px;z-index:1001;display:none;align-items:center;justify-content:center;width:32px;height:32px;border:0;border-radius:50%;
    padding:0;background:#1f7a3a;color:#fff;font-size:20px;font-weight:700;line-height:1;cursor:pointer;box-shadow:0 3px 8px rgba(0,0,0,0.15)}   /* sombra igual à do botão do modo escuro (.dark-btn) */
  @media (max-width:768px){#ifm-admin-edit{top:8px;left:10px;width:28px;height:28px;font-size:18px}}   /* alinhado ao botão do modo escuro no celular */
  #ifm-admin-edit:hover{background:#17602d}
  #ifm-admin-edit svg{width:16px;height:16px;fill:currentColor}
  #ifm-admin-edit:focus-visible,#ifm-admin-panel :focus-visible{outline:3px solid var(--foco,#0b6bcb);outline-offset:2px}

  #ifm-admin-panel{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;padding:20px;background:#000a;color:var(--texto)}
  #ifm-admin-panel.aberto{display:flex}
  #ifm-admin-card{display:flex;flex-direction:column;width:100%;max-width:860px;max-height:100%;background:var(--papel);color:var(--texto);
    border-radius:16px;box-shadow:0 18px 50px #0006;overflow:hidden}
  #ifm-admin-panel header.ifm-topo{display:flex;align-items:flex-start;gap:12px;padding:16px 18px 12px;border-bottom:1px solid var(--linha)}
  #ifm-admin-panel .ifm-topo-texto{flex:1;min-width:0}
  #ifm-admin-title{font-size:20px;line-height:1.25;font-weight:700;color:var(--texto);margin:0;overflow-wrap:anywhere}
  #ifm-admin-title:focus{outline:none}
  #ifm-admin-sub{font-size:13px;color:var(--suave);margin-top:3px}
  #ifm-admin-panel .ifm-x{flex:none;width:38px;height:38px;border:0;border-radius:10px;background:var(--superficie);color:var(--texto);font-size:20px;line-height:1;cursor:pointer}
  #ifm-admin-panel .ifm-x:hover{background:var(--linha)}
  #ifm-admin-panel .ifm-aviso{margin:0 0 14px;padding:9px 12px;border-radius:10px;background:var(--aviso);color:var(--aviso-texto);font-size:12.5px;line-height:1.4}
  #ifm-auth-box{color:#18221b}
  #ifm-auth-box .ifm-auth-card{width:100%;max-width:460px;padding:30px;border:1px solid #dce7dc;border-radius:22px;background:linear-gradient(145deg,#fff 0%,#f3f8f2 100%);box-shadow:0 24px 70px #0005}
  #ifm-auth-box .ifm-auth-mark{display:flex;align-items:center;justify-content:center;width:64px;height:64px;margin:0 auto 20px;border-radius:14px;background:transparent}
  #ifm-auth-box .ifm-auth-mark img{display:block;width:100%;height:100%;object-fit:contain}
  #ifm-auth-box h2{margin:0 0 9px;font-size:25px;line-height:1.2;color:#18221b;text-align:center}
  #ifm-auth-box .ifm-auth-description{margin:0 0 22px;color:#58675c;font-size:14px;line-height:1.55;text-align:center}
  #ifm-auth-box .ifm-auth-primary{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;padding:12px 16px;border:0;border-radius:12px;background:#1f7a3a;color:#fff;font-weight:750;font-size:15px;cursor:pointer}
  #ifm-auth-box .ifm-auth-primary:hover{background:#17602d}
  #ifm-auth-box .ifm-auth-secondary{width:100%;margin-top:10px;min-height:42px;border:1px solid #d4ded5;border-radius:12px;background:#fff;color:#425147;font-weight:650;cursor:pointer}
  #ifm-auth-box .ifm-auth-foot{margin:18px 0 0;color:#6c786e;font-size:11.5px;line-height:1.45;text-align:center}
  body.modo-escuro #ifm-auth-box .ifm-auth-card{background:linear-gradient(145deg,#202820 0%,#18221b 100%);border-color:#405044;color:#f0f4f0}
  body.modo-escuro #ifm-auth-box h2{color:#f0f4f0}
  body.modo-escuro #ifm-auth-box .ifm-auth-description,body.modo-escuro #ifm-auth-box .ifm-auth-foot{color:#b5c0b7}
  body.modo-escuro #ifm-auth-box .ifm-auth-secondary{background:#242c25;border-color:#526255;color:#e8eee8}
  #ifm-admin-panel .ifm-acesso-item{display:flex;align-items:center;gap:10px;padding:11px 12px;border:1px solid var(--linha);border-radius:10px;background:var(--papel)}
  #ifm-admin-panel .ifm-acesso-email{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:650;font-size:12.5px}
  #ifm-admin-panel .ifm-acesso-item .ifm-dica{align-self:center;display:flex;align-items:center;justify-content:center;text-align:center;min-width:78px;margin:0}
  /* Ajustes visuais do gerenciamento de e-mails */
  #ifm-admin-panel #ifm-user-add-form .ifm-grade.largo{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  @media(max-width:520px){#ifm-admin-panel #ifm-user-add-form .ifm-grade.largo{grid-template-columns:minmax(0,1fr)}}
  #ifm-admin-panel #ifm-user-email{min-height:42px;font-size:13.5px;padding:8px 10px}
  #ifm-admin-panel #ifm-user-email::placeholder{font-size:12.5px;opacity:.78}
  #ifm-admin-panel #ifm-user-role{min-height:42px;font-size:13.5px}
  #ifm-admin-panel #ifm-user-add-form button[type=submit]{padding:7px 13px;min-height:36px;font-size:13.5px;border-radius:9px}
  /* Restauração é uma ação crítica, mas o botão deve continuar discreto e legível. */
  #ifm-admin-panel #ifm-factory-reset{border:1px solid #c65a54!important;border-left:1px solid #c65a54!important;background:#fff7f6!important;color:#8f1d17!important;box-shadow:none}
  #ifm-admin-panel #ifm-factory-reset b{color:#8f1d17!important}
  #ifm-admin-panel #ifm-factory-reset span{color:#6f3936!important}
  #ifm-admin-panel #ifm-factory-reset:hover{border-color:#b3261e!important;background:#fde9e7!important}
  body.modo-escuro #ifm-admin-panel #ifm-factory-reset{background:#342321!important;border-color:#a94d47!important;color:#ffd9d5!important}
  body.modo-escuro #ifm-admin-panel #ifm-factory-reset b{color:#ffd9d5!important}
  body.modo-escuro #ifm-admin-panel #ifm-factory-reset span{color:#edc3bf!important}
  body.modo-escuro #ifm-admin-panel #ifm-factory-reset:hover{background:#492b28!important}
  #ifm-admin-panel .ifm-acesso-lista{display:grid;gap:8px;margin:0;padding:0;list-style:none}
  #ifm-admin-panel .ifm-historico-item{display:grid;gap:5px;padding:12px;border:1px solid var(--linha);border-radius:10px;background:var(--papel)}
  #ifm-admin-panel .ifm-historico-topo{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center}
  #ifm-admin-panel .ifm-historico-data{font-size:12px;color:var(--suave)}
  #ifm-admin-panel .ifm-historico-acao{font-size:14px;font-weight:700;color:var(--texto)}
  #ifm-admin-panel .ifm-historico-email{font-size:12.5px;color:var(--suave);overflow-wrap:anywhere}
  #ifm-admin-panel .ifm-historico-detalhes{display:grid;gap:5px;margin:6px 0 0;padding:9px 12px 9px 28px;border-radius:8px;background:var(--superficie);font-size:12.5px;overflow-wrap:anywhere}
  #ifm-admin-panel .ifm-historico-detalhes strong{font-weight:700;color:var(--texto)}
  #ifm-admin-panel .ifm-history-actions{justify-content:center}
  #ifm-admin-panel .ifm-tela-aviso{padding:12px 14px;border:1px solid var(--linha);border-radius:10px;background:var(--superficie);color:var(--texto);font-size:13px;line-height:1.5}
  #ifm-admin-panel .ifm-tela-aviso.atencao{border-color:#b68a35;background:var(--aviso);color:var(--aviso-texto)}
  #ifm-admin-panel .ifm-tela-aviso.erro{border-color:var(--perigo);background:var(--perigo-claro);color:var(--perigo)}
  #ifm-admin-panel .ifm-popup-preview-mapa{width:190px;height:116px;border:2px solid var(--verde);border-radius:8px;background:linear-gradient(135deg,var(--verde-claro),var(--papel));display:flex;align-items:center;justify-content:center;color:var(--texto);font-size:12px;font-weight:700;transform-origin:center;transition:transform .12s}
  #ifm-admin-panel .ifm-popup-window-preview-wrap{min-height:142px;display:flex;align-items:center;justify-content:center;margin:10px 0 14px;padding:10px;border:1px dashed var(--linha);border-radius:10px;background:var(--superficie)}
  #ifm-admin-panel .ifm-popup-window-preview{width:100px;height:100px;max-width:100%;border:2px solid var(--verde);border-radius:13px;background:linear-gradient(145deg,var(--verde-claro),var(--papel));box-shadow:0 5px 16px #0002;transition:width .12s,height .12s}
  #ifm-admin-panel .ifm-popup-dimensoes{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  #ifm-admin-panel .ifm-popup-dimensoes input{margin-top:8px}
  #ifm-admin-panel .ifm-history-details{margin-top:8px;font-size:12.5px}
  #ifm-admin-panel .ifm-history-details>summary{color:var(--foco);font-weight:700;cursor:pointer;padding:5px 0}
  #ifm-admin-panel .ifm-popup-anchor-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;max-width:360px;margin-top:8px}
  #ifm-admin-panel .ifm-popup-anchor-grid button{min-height:42px;border:1px solid var(--linha);border-radius:8px;background:var(--superficie);color:var(--texto);font-size:20px;font-weight:700;cursor:pointer}
  #ifm-admin-panel .ifm-popup-anchor-grid button[aria-pressed=true]{background:var(--verde-claro);border:2px solid var(--verde);color:var(--verde-escuro)}
  #ifm-admin-panel .ifm-popup-create-previews{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:12px}
  #ifm-admin-panel .ifm-popup-create-previews>div{min-width:0}
  #ifm-admin-panel .ifm-popup-create-map{position:relative;width:220px;height:140px;max-width:100%;border:2px solid var(--linha);border-radius:8px;background:linear-gradient(135deg,var(--superficie),var(--papel));display:flex;align-items:center;justify-content:center;color:var(--suave);font-size:12px}
  #ifm-admin-panel .ifm-popup-create-map i{position:absolute;left:50%;top:50%;width:12px;height:12px;border:2px solid var(--papel);border-radius:50%;background:var(--perigo);box-shadow:0 1px 4px #0005;transform:translate(-50%,-50%)}
  #ifm-admin-panel .ifm-escolha-secundaria{border-color:var(--linha)!important;background:var(--superficie)}
  #ifm-admin-panel .ifm-escolha-secundaria:hover{border-color:var(--verde)!important;background:var(--verde-claro)}
  #ifm-admin-panel .ifm-escolha-secundaria b{color:var(--texto)}
  #ifm-admin-panel .ifm-chip-terreo{border-color:rgba(31,122,58,.45);color:var(--verde-escuro)}
  #ifm-admin-panel .ifm-chip-primeiro{border-color:rgba(11,107,203,.45);color:var(--foco)}
  #ifm-admin-panel .ifm-chip-terreo[aria-pressed=true]{background:var(--verde);border-color:var(--verde);color:#fff}
  #ifm-admin-panel .ifm-chip-primeiro[aria-pressed=true]{background:#0b6bcb;border-color:#0b6bcb;color:#fff}
  #ifm-admin-panel .ifm-popup-content-preview{width:100%;min-height:180px;max-height:330px;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1px dashed var(--linha);border-radius:10px;background:var(--superficie);padding:10px}
  #ifm-admin-panel #ifm-popup-content-map-preview{box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex:none;max-width:100%;max-height:300px;overflow:hidden;border:1px solid var(--linha);border-radius:4px;background:#fff}
  #ifm-admin-panel #ifm-popup-content-map-preview .ifm-mm{box-sizing:border-box}
  #ifm-admin-panel #ifm-popup-content-map-preview .ifm-mm{flex:none;border:0;border-radius:0}
  #ifm-admin-panel .ifm-mm-conteudo{position:absolute;inset:0;transform-origin:center center}
  #ifm-admin-panel #ifm-new-popup-map-preview,#ifm-admin-panel #ifm-edit-popup-map-preview{width:100%;max-height:420px;overflow:auto;display:flex;flex-direction:column;justify-content:flex-start;align-items:center;padding:10px;background:var(--superficie);border:1px solid var(--linha);border-radius:10px}
  #ifm-admin-panel #ifm-new-popup-map-preview .ifm-mm-legenda,#ifm-admin-panel #ifm-edit-popup-map-preview .ifm-mm-legenda{display:block;width:100%;max-width:100%;margin-top:6px;text-align:center}
  #ifm-admin-panel .ifm-popup-anchor-grid{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,42px);max-width:250px}
  #ifm-admin-panel .ifm-popup-anchor-grid button{min-height:42px}
  #ifm-admin-panel .ifm-popup-anchor-grid button:nth-child(1){grid-column:1;grid-row:1}
  #ifm-admin-panel .ifm-popup-anchor-grid button:nth-child(2){grid-column:3;grid-row:1}
  #ifm-admin-panel .ifm-popup-anchor-grid button:nth-child(3){grid-column:2;grid-row:2}
  #ifm-admin-panel .ifm-popup-anchor-grid button:nth-child(4){grid-column:1;grid-row:3}
  #ifm-admin-panel .ifm-popup-anchor-grid button:nth-child(5){grid-column:3;grid-row:3}
  @media(max-width:520px){#ifm-auth-box .ifm-auth-card{padding:24px 20px;border-radius:18px}#ifm-auth-box h2{font-size:22px}#ifm-admin-panel .ifm-popup-dimensoes{grid-template-columns:1fr}#ifm-admin-panel .ifm-popup-create-previews{grid-template-columns:1fr}}
  #ifm-admin-panel .ifm-corpo{flex:1;min-height:0;overflow-y:auto;padding:18px;overscroll-behavior:contain}
  #ifm-admin-panel .ifm-oculto{display:none!important}

  #ifm-admin-panel .ifm-escolhas{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
  #ifm-admin-panel .ifm-escolha{display:block;text-align:left;border:1.5px solid var(--linha);border-radius:12px;background:var(--papel);color:var(--texto);padding:16px;cursor:pointer}
  #ifm-admin-panel .ifm-escolha:hover{border-color:var(--verde);background:var(--verde-claro)}
  #ifm-admin-panel .ifm-escolha b{display:block;font-size:16px;margin-bottom:4px;color:var(--texto)}
  #ifm-admin-panel .ifm-escolha span{font-size:13px;color:var(--suave);line-height:1.4}

  #ifm-admin-panel .ifm-busca-linha{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px}
  #ifm-admin-panel .ifm-busca-linha input{flex:1 1 220px}
  #ifm-admin-panel .ifm-filtros{display:flex;gap:6px;flex-wrap:wrap}
  #ifm-admin-panel .ifm-chip{border:1px solid var(--linha);background:var(--papel);color:var(--texto);border-radius:999px;padding:6px 13px;font-size:13px;cursor:pointer}
  #ifm-admin-panel .ifm-chip[aria-pressed=true]{background:var(--verde);border-color:var(--verde);color:#fff;font-weight:700}
  #ifm-admin-panel .ifm-contagem{font-size:13px;color:var(--suave);margin:0 0 8px}
  #ifm-admin-panel .ifm-lista{list-style:none;margin:0;padding:0;display:grid;gap:6px}
  #ifm-admin-panel .ifm-lista li{margin:0;padding:0}
  #ifm-admin-panel .ifm-sala{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid var(--linha);border-radius:10px;background:var(--papel);color:var(--texto);padding:10px 12px;cursor:pointer;font-size:14.5px}
  #ifm-admin-panel .ifm-sala:hover{border-color:var(--verde);background:var(--verde-claro)}
  #ifm-admin-panel .ifm-sala-nome{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:600}
  #ifm-admin-panel .ifm-tag{flex:none;font-size:11.5px;padding:2px 8px;border-radius:999px;background:var(--superficie);color:var(--suave);border:1px solid var(--linha)}
  #ifm-admin-panel .ifm-tag-terreo{background:rgba(31,122,58,.14);color:var(--verde-escuro);border-color:rgba(31,122,58,.35)}
  #ifm-admin-panel .ifm-tag-primeiro{background:rgba(11,107,203,.13);color:var(--foco);border-color:rgba(11,107,203,.35)}
  #ifm-admin-panel .ifm-tag-popup{background:var(--superficie);color:var(--suave);border-color:var(--linha)}
  #ifm-admin-panel .ifm-vazio{padding:22px 10px;text-align:center;color:var(--suave);font-size:14px}
  #ifm-admin-panel input[type=range]{width:100%;accent-color:var(--verde)}
  #ifm-admin-panel .ifm-preview-ancora{height:190px;border:1px dashed var(--linha);border-radius:12px;background:var(--superficie);display:flex;align-items:center;justify-content:center;overflow:hidden;margin:12px 0}
  #ifm-admin-panel .ifm-preview-area{width:220px;height:140px;display:flex;align-items:center;justify-content:center;position:relative}
  #ifm-admin-panel .ifm-preview-mapa{width:180px;height:112px;border:2px solid var(--verde);border-radius:7px;background:linear-gradient(135deg,var(--verde-claro),var(--papel));display:flex;align-items:center;justify-content:center;color:var(--texto);font-size:12px;font-weight:700;transform-origin:center center;transition:transform .12s}
  #ifm-admin-panel .ifm-preview-ponto{position:absolute;width:10px;height:10px;border-radius:50%;background:var(--perigo);border:2px solid var(--papel);z-index:2;transform:translate(-50%,-50%)}
  #ifm-admin-panel .ifm-popup-acoes{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}


  #ifm-admin-panel fieldset.ifm-bloco{min-width:0;margin:0 0 16px;padding:14px 14px 16px;border:1px solid var(--linha);border-radius:12px;background:var(--papel)}
  #ifm-admin-panel fieldset.ifm-bloco>legend{padding:0 8px;font-size:15px;font-weight:700;color:var(--texto)}
  #ifm-admin-panel .ifm-dica{font-size:12.5px;color:var(--suave);line-height:1.4;margin:0 0 10px}
  #ifm-admin-panel .ifm-grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
  #ifm-admin-panel .ifm-grade.largo{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
  #ifm-admin-panel .ifm-campo{display:block;min-width:0}
  #ifm-admin-panel .ifm-campo>span{display:block;font-size:13px;font-weight:600;margin-bottom:4px;color:var(--texto)}
  #ifm-admin-panel input[type=text],#ifm-admin-panel input[type=number],#ifm-admin-panel input[type=search],#ifm-admin-panel textarea,#ifm-admin-panel select{
    width:100%;min-height:40px;padding:8px 10px;border:1px solid #8a968d;border-radius:8px;background:var(--papel);color:var(--texto);font-size:14.5px}
  #ifm-admin-panel textarea{resize:vertical;line-height:1.4}
  #ifm-admin-panel [aria-invalid=true]{border-color:var(--perigo);box-shadow:0 0 0 1px var(--perigo)}

  #ifm-admin-panel .ifm-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid transparent;border-radius:10px;padding:9px 16px;min-height:40px;font-size:14.5px;font-weight:700;cursor:pointer}
  #ifm-admin-panel .ifm-verde{background:var(--verde);color:#fff}
  #ifm-admin-panel .ifm-verde:hover{background:var(--verde-escuro)}
  #ifm-admin-panel .ifm-neutro{background:var(--superficie);color:var(--texto);border-color:var(--linha)}
  #ifm-admin-panel .ifm-neutro:hover{background:var(--linha)}
  #ifm-admin-panel .ifm-perigo{background:var(--papel);color:var(--perigo);border-color:var(--perigo)}
  #ifm-admin-panel .ifm-perigo:hover{background:var(--perigo-claro)}
  #ifm-admin-panel .ifm-mini{min-height:34px;padding:5px 11px;font-size:13px}
  #ifm-admin-panel fieldset.ifm-bordas{min-width:0;margin:12px 0 0;padding:8px 12px 10px;border:1px solid var(--linha);border-radius:10px}
  #ifm-admin-panel fieldset.ifm-bordas>legend{padding:0 6px;font-size:13px;font-weight:600;color:var(--texto)}
  #ifm-admin-panel .ifm-bordas-lista{display:flex;flex-wrap:wrap;gap:4px 16px}
  #ifm-admin-panel .ifm-check{display:inline-flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;min-height:30px;color:var(--texto)}
  #ifm-admin-panel .ifm-check input{width:18px;height:18px;margin:0;flex:none}

  #ifm-admin-panel .ifm-seg{display:inline-flex;border:1px solid var(--linha);border-radius:10px;overflow:hidden;margin-bottom:12px;max-width:100%}
  #ifm-admin-panel .ifm-seg button{border:0;background:var(--papel);color:var(--texto);padding:8px 14px;font-size:13.5px;cursor:pointer}
  #ifm-admin-panel .ifm-seg button+button{border-left:1px solid var(--linha)}
  #ifm-admin-panel .ifm-seg button[aria-selected=true],#ifm-admin-panel .ifm-seg button[aria-pressed=true]{background:var(--verde);color:#fff;font-weight:700}
  #ifm-admin-panel .ifm-seg .ifm-ponto::after{content:'';display:inline-block;width:7px;height:7px;margin-left:7px;border-radius:50%;background:currentColor;opacity:.75}

  #ifm-admin-panel .ifm-linha-h{display:grid;grid-template-columns:minmax(90px,1fr) minmax(140px,2fr) auto;gap:8px;align-items:end;margin-bottom:8px}
  #ifm-admin-panel .ifm-curso{border:1px solid var(--linha);border-radius:10px;padding:12px;margin-bottom:12px;background:var(--superficie)}
  #ifm-admin-panel .ifm-curso-topo{display:flex;gap:8px;align-items:end;margin-bottom:10px}
  #ifm-admin-panel .ifm-curso-topo .ifm-campo{flex:1}
  #ifm-admin-panel .ifm-acoes-linha{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}

  #ifm-admin-panel .ifm-geo{border:1px solid var(--linha);border-radius:10px;padding:12px;margin-bottom:12px;background:var(--superficie)}
  #ifm-admin-panel .ifm-geo-topo{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:10px}
  #ifm-admin-panel .ifm-geo-titulo{font-size:14px;font-weight:700;color:var(--texto);margin:0}
  #ifm-admin-panel .ifm-geo-corpo{display:flex;gap:14px;align-items:flex-start}
  #ifm-admin-panel .ifm-prev-caixa{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px}
  /* Miniatura do mapa: mesmas cores do mapa de verdade (não muda no modo escuro). */
  #ifm-admin-panel .ifm-mm{position:relative;flex:none;overflow:hidden;background:#fff;border:1.5px solid var(--linha);border-radius:4px}
  #ifm-admin-panel .ifm-mm i{position:absolute;display:block;box-sizing:border-box}
  #ifm-admin-panel .ifm-mm-corredor{background:#e7e693}
  #ifm-admin-panel .ifm-mm-sala{background:#faf8c0;border:1px solid #111}
  #ifm-admin-panel .ifm-mm-escada{background:#e7e693 url("imagens/escada.png") center/100% 100% no-repeat}
  #ifm-admin-panel .ifm-mm-p-h{height:0!important;border-top:1px solid #111}
  #ifm-admin-panel .ifm-mm-p-v{width:0!important;border-left:1px solid #111}
  #ifm-admin-panel .ifm-mm-botao{background:#cdeccd;border:1px solid #5aa874;border-radius:3px}
  #ifm-admin-panel .ifm-mm-alvo,#ifm-admin-panel .ifm-mm-alvo2{min-width:5px;min-height:5px;z-index:5}
  #ifm-admin-panel .ifm-mm-alvo{background:rgba(0,235,80,.45);border:1.5px solid rgba(0,190,60,.95);border-radius:1px}   /* translúcido: o que está embaixo continua visível */
  #ifm-admin-panel .ifm-mm-alvo2{background:#32cd3240;border:1.5px dashed #1f7a3a;border-radius:3px}
  #ifm-admin-panel .ifm-mm-legenda{max-width:280px;font-size:12px;line-height:1.35;text-align:center;color:var(--suave)}
  #ifm-admin-panel .ifm-geo-campos{flex:1;min-width:0}
  #ifm-admin-panel .ifm-geo-campos .ifm-grade{grid-template-columns:repeat(auto-fit,minmax(110px,1fr))}
  #ifm-admin-panel .ifm-geo-vazio{font-size:13.5px;color:var(--suave);margin:0 0 8px}

  #ifm-admin-panel footer.ifm-rodape{border-top:1px solid var(--linha);padding:12px 18px;background:var(--papel)}
  #ifm-admin-panel .ifm-rodape-botoes{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  #ifm-admin-panel .ifm-rodape-botoes .ifm-espaco{flex:1}
  #ifm-admin-message,#ifm-element-msg{margin-bottom:10px;padding:10px 12px;border-radius:10px;font-size:13.5px;line-height:1.45;background:var(--superficie);color:var(--texto);border:1px solid var(--linha)}
  #ifm-admin-message.erro,#ifm-element-msg.erro{background:var(--perigo-claro);border-color:var(--perigo);color:var(--texto)}
  #ifm-admin-message.ok,#ifm-element-msg.ok{background:var(--verde-claro);border-color:var(--verde)}
  #ifm-element-msg{margin-bottom:12px}
  #ifm-element-msg:focus{outline:none}
  #ifm-admin-message ul{margin:6px 0 0 18px;padding:0}
  #ifm-admin-message details{margin-top:8px}
  #ifm-admin-message pre{max-height:180px;overflow:auto;margin-top:6px;padding:8px;border-radius:8px;background:var(--papel);font:12px/1.4 Consolas,monospace;white-space:pre-wrap;word-break:break-word}

  @media(max-width:620px){
    #ifm-admin-panel{padding:0;align-items:stretch}
    #ifm-admin-card{max-width:none;border-radius:0}
    #ifm-admin-panel .ifm-corpo{padding:14px}
    #ifm-admin-panel .ifm-geo-corpo{flex-direction:column}
    #ifm-admin-panel .ifm-prev-caixa{align-self:center}
    #ifm-admin-panel .ifm-linha-h{grid-template-columns:1fr}
    #ifm-admin-panel .ifm-rodape-botoes .ifm-espaco{display:none}
    #ifm-admin-panel .ifm-rodape-botoes .ifm-btn{flex:1 1 140px}
  }
  @media(prefers-reduced-motion:no-preference){#ifm-admin-card{animation:ifm-entra .18s ease-out}}
  @keyframes ifm-entra{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- HTML ---------- */
  const editBtn = document.createElement('button');
  editBtn.id = 'ifm-admin-edit';
  editBtn.type = 'button';
  editBtn.innerHTML = '⋮';
  editBtn.setAttribute('aria-label', 'Opções administrativas');
  editBtn.title = 'Opções administrativas';
  document.body.appendChild(editBtn);

  const panel = document.createElement('div');
  panel.id = 'ifm-admin-panel';
  panel.innerHTML = `
    <section id="ifm-admin-card" role="dialog" aria-modal="true" aria-labelledby="ifm-admin-title">
      <header class="ifm-topo">
        <button type="button" id="ifm-admin-back" class="ifm-x ifm-oculto" aria-label="Voltar" title="Voltar">←</button>
        <div class="ifm-topo-texto">
          <h2 id="ifm-admin-title" tabindex="-1">Área administrativa</h2>
          <div id="ifm-admin-sub"></div>
        </div>
        <button type="button" id="ifm-admin-close" class="ifm-x" aria-label="Fechar">✕</button>
      </header>
      <div class="ifm-corpo" id="ifm-admin-corpo">
        <div id="ifm-admin-menu" class="ifm-escolhas">
          <button type="button" id="ifm-edit-existing" class="ifm-escolha"><b>Editar sala existente</b><span>Altere textos, horários e a posição de uma sala já cadastrada.</span></button>
          <button type="button" id="ifm-create-new" class="ifm-escolha"><b>Criar uma nova sala</b><span>Cadastre uma sala que ainda não existe no mapa.</span></button>
          <button type="button" id="ifm-create-popup" class="ifm-escolha"><b>Criar pop-up</b><span>Crie uma janela independente de imagens no térreo ou no 1º andar.</span></button>
          <button type="button" id="ifm-edit-popups" class="ifm-escolha"><b>Editar pop-up</b><span>Escolha um pop-up para alterar o botão, a janela e a escala dos elementos internos.</span></button>
          <button type="button" id="ifm-edit-corridor" class="ifm-escolha"><b>Editar corredores</b><span>Altere corredores já cadastrados no mapa.</span></button>
          <button type="button" id="ifm-create-corridor" class="ifm-escolha"><b>Criar corredor</b><span>Adicione um corredor ao mapa.</span></button>
          <button type="button" id="ifm-edit-wall" class="ifm-escolha"><b>Editar paredes</b><span>Altere paredes já cadastradas no mapa.</span></button>
          <button type="button" id="ifm-create-wall" class="ifm-escolha"><b>Criar parede</b><span>Adicione uma parede ao mapa.</span></button>
          <button type="button" id="ifm-history" class="ifm-escolha"><b>Histórico de atualizações</b><span>Consulte quando o mapa foi alterado e qual conta realizou cada atualização.</span></button>
          <button type="button" id="ifm-manage-users" class="ifm-escolha"><b>Gerenciar e-mails autorizados</b><span></span></button>
          <button type="button" id="ifm-factory-reset" class="ifm-escolha ifm-escolha-secundaria"><b>Restaurar configurações de fábrica</b><span>Descarta todas as alterações administrativas compartilhadas e restaura a configuração-base do IFMA 2026.</span></button>
          <button type="button" id="ifm-signout" class="ifm-escolha"><b>Sair da conta Google</b><span>Encerra a sessão neste dispositivo, para acessar novamente será necessário refazer o login.</span></button>
        </div>

        <div id="ifm-popup-create-screen" class="ifm-oculto">
          <p class="ifm-dica">Escolha o andar e posicione no mapa a área clicável invisível. O destaque verde translúcido mostra exatamente onde ficará o botão que abre a janela.</p>
          <form id="ifm-popup-create-form">
            <fieldset class="ifm-bloco">
              <legend>Identificação</legend>
              <label class="ifm-campo"><span>Nome do pop-up</span><input id="ifm-new-popup-name" type="text" maxlength="70" required placeholder="Ex.: Laboratório novo"></label>
              <div class="ifm-grade" style="margin-top:12px">
                <label class="ifm-campo"><span>Andar</span><select id="ifm-new-popup-floor"><option value="terreo">Térreo</option><option value="primeiro">1º andar</option></select></label>
              </div>
            </fieldset>
            <fieldset class="ifm-bloco">
              <legend>Posição e tamanho do botão invisível no mapa</legend>
              <div id="ifm-new-popup-map-preview" class="ifm-prev-caixa"></div>
              <p class="ifm-dica">X e Y indicam o centro da área clicável. A área verde é invisível para quem visita o mapa; ela serve apenas como botão de abertura.</p>
              <div class="ifm-grade largo">
                <label class="ifm-campo"><span>X — posição horizontal (%)</span><input id="ifm-new-popup-x" type="number" min="0" max="100" step="any" value="50" required></label>
                <label class="ifm-campo"><span>Y — posição vertical (%)</span><input id="ifm-new-popup-y" type="number" min="0" max="100" step="any" value="50" required></label>
                <label class="ifm-campo"><span>Largura do botão (%)</span><input id="ifm-new-popup-trigger-width" type="number" min="0.1" max="100" step="any" value="8" required></label>
                <label class="ifm-campo"><span>Altura do botão (%)</span><input id="ifm-new-popup-trigger-height" type="number" min="0.1" max="100" step="any" value="6" required></label>
              </div>
            </fieldset>
            <fieldset class="ifm-bloco">
              <legend>Dimensões e formato da janela</legend>
              <p class="ifm-dica">Estas medidas definem a janela que será aberta depois do clique, não a área clicável no mapa.</p>
              <label class="ifm-campo"><span>Formato da janela</span><select id="ifm-new-popup-shape"><option value="quadrado">Quadrado</option><option value="horizontal">Retângulo horizontal</option><option value="vertical">Retângulo vertical</option><option value="personalizado">Dimensões personalizadas</option></select></label>
              <div class="ifm-popup-window-preview-wrap" aria-label="Prévia da proporção da janela">
                <div id="ifm-new-popup-window-preview" class="ifm-popup-window-preview"></div>
              </div>
              <div class="ifm-popup-dimensoes">
                <label class="ifm-campo"><span>Largura (px)</span><input id="ifm-new-popup-width" type="number" min="160" max="1200" value="320" required></label>
                <label class="ifm-campo"><span>Altura (px)</span><input id="ifm-new-popup-height" type="number" min="140" max="1200" value="320" required></label>
              </div>
            </fieldset>
            <div id="ifm-new-popup-message" class="ifm-tela-aviso ifm-oculto" role="status"></div>
            <div class="ifm-popup-acoes"><button type="submit" class="ifm-btn ifm-verde">Criar pop-up</button><button type="button" id="ifm-new-popup-cancel" class="ifm-btn ifm-neutro">Cancelar</button></div>
          </form>
        </div>

        <section id="ifm-popup-list-screen" class="ifm-oculto" aria-label="Lista de pop-ups">
          <p class="ifm-dica">Escolha um pop-up para editar a área clicável, as dimensões da janela e o tamanho dos elementos que ficam dentro dela.</p>
          <ul id="ifm-popup-list" class="ifm-lista"></ul>
        </section>

        <section id="ifm-popup-edit-screen" class="ifm-oculto" aria-label="Editar pop-up">
          <form id="ifm-popup-edit-form">
            <fieldset class="ifm-bloco">
              <legend>Identificação</legend>
              <label class="ifm-campo"><span>Nome do pop-up</span><input id="ifm-edit-popup-name" type="text" maxlength="70" required></label>
              <div class="ifm-grade" style="margin-top:10px">
                <label class="ifm-campo"><span>Andar</span><select id="ifm-edit-popup-floor"><option value="terreo">Térreo</option><option value="primeiro">1º andar</option></select></label>

              </div>
            </fieldset>
            <fieldset class="ifm-bloco">
              <legend>Posição e tamanho do botão invisível</legend>
              <div id="ifm-edit-popup-map-preview" class="ifm-prev-caixa"></div>
              <div class="ifm-grade largo">
                <label class="ifm-campo"><span>X — posição horizontal (%)</span><input id="ifm-edit-popup-x" type="number" min="0" max="100" step="any" required></label>
                <label class="ifm-campo"><span>Y — posição vertical (%)</span><input id="ifm-edit-popup-y" type="number" min="0" max="100" step="any" required></label>
                <label class="ifm-campo"><span>Largura do botão (%)</span><input id="ifm-edit-popup-trigger-width" type="number" min="0.1" max="100" step="any" required></label>
                <label class="ifm-campo"><span>Altura do botão (%)</span><input id="ifm-edit-popup-trigger-height" type="number" min="0.1" max="100" step="any" required></label>
              </div>
            </fieldset>
            <fieldset class="ifm-bloco">
              <legend>Dimensões da janela</legend>
              <div class="ifm-popup-dimensoes">
                <label class="ifm-campo"><span>Largura (px)</span><input id="ifm-edit-popup-width" type="number" min="160" max="1200" required></label>
                <label class="ifm-campo"><span>Altura (px)</span><input id="ifm-edit-popup-height" type="number" min="140" max="1200" required></label>
              </div>
            </fieldset>
            <fieldset class="ifm-bloco">
              <legend>Elementos que estão dentro do pop-up</legend>
              <p class="ifm-dica">Ajuste a escala para reduzir ou ampliar conjuntamente salas, botões, corredores e paredes. A prévia mostra o mapa interno real. A ancoragem define o ponto que permanece fixo durante a transformação.</p>
              <div id="ifm-popup-content-preview" class="ifm-popup-content-preview"><div id="ifm-popup-content-map-preview"></div></div>
              <div class="ifm-popup-dimensoes" style="margin-top:14px">
                <label class="ifm-campo"><span>Largura dos elementos: <strong id="ifm-edit-popup-scale-x-value">100%</strong></span><input id="ifm-edit-popup-scale-x" type="range" min="0.2" max="3" step="0.05" value="1"></label>
                <label class="ifm-campo"><span>Altura dos elementos: <strong id="ifm-edit-popup-scale-y-value">100%</strong></span><input id="ifm-edit-popup-scale-y" type="range" min="0.2" max="3" step="0.05" value="1"></label>
              </div>
              <p class="ifm-dica">100% mantém as dimensões atuais. Valores menores liberam espaço para acrescentar novas salas.</p>
              <div class="ifm-popup-anchor-grid" id="ifm-edit-popup-anchor-grid" role="group" aria-label="Ancoragem da escala">
                <button type="button" data-anchor="left top" aria-pressed="false" aria-label="Superior esquerdo" title="Superior esquerdo">↖</button>
                <button type="button" data-anchor="right top" aria-pressed="false" aria-label="Superior direito" title="Superior direito">↗</button>
                <button type="button" data-anchor="center center" aria-pressed="true" aria-label="Centralizado" title="Centralizado">●</button>
                <button type="button" data-anchor="left bottom" aria-pressed="false" aria-label="Inferior esquerdo" title="Inferior esquerdo">↙</button>
                <button type="button" data-anchor="right bottom" aria-pressed="false" aria-label="Inferior direito" title="Inferior direito">↘</button>
              </div>
            </fieldset>
            <div id="ifm-edit-popup-message" class="ifm-tela-aviso ifm-oculto" role="status"></div>
            <div class="ifm-popup-acoes"><button type="submit" class="ifm-btn ifm-verde">Salvar alterações</button><button type="button" id="ifm-edit-popup-delete" class="ifm-btn ifm-perigo">Deletar pop-up</button></div>
          </form>
        </section>
        <div id="ifm-admin-search" class="ifm-oculto">
          <div class="ifm-busca-linha">
            <label class="ifm-campo" style="flex:1 1 220px"><span>Nome da sala</span><input id="ifm-room-search" type="search" placeholder="Digite o nome ou o bloco…" autocomplete="off"></label>
          </div>
          <div class="ifm-filtros" id="ifm-filtros" role="group" aria-label="Filtrar por andar" style="margin-bottom:12px">
            <button type="button" class="ifm-chip" data-andar="" aria-pressed="true">Todas</button>
            <button type="button" class="ifm-chip" data-andar="terreo" aria-pressed="false">Térreo</button>
            <button type="button" class="ifm-chip" data-andar="primeiro" aria-pressed="false">1º andar</button>
          </div>
          <p class="ifm-contagem" id="ifm-room-count" aria-live="polite"></p>
          <ul id="ifm-room-results" class="ifm-lista"></ul>
        </div>

        <form id="ifm-admin-form" class="ifm-oculto" novalidate>
          <fieldset class="ifm-bloco">
            <legend>Identificação</legend>
            <div class="ifm-grade largo">
              <label class="ifm-campo"><span>Nome da sala</span><textarea id="ifm-name" rows="2" data-f="nome" required aria-describedby="ifm-name-dica"></textarea><small id="ifm-name-dica" class="ifm-dica">Dica: aperte Enter para quebrar o nome em mais de uma linha. A quebra aparece só nos botões verdes do mapa; na janela da sala e na pesquisa o nome fica em uma linha.</small></label>
              <label class="ifm-campo"><span>Local (texto mostrado na janela da sala)</span><input id="ifm-local" type="text" data-f="local" placeholder="Ex.: Sala 41 - Bloco A - Térreo"></label>
            </div>
          </fieldset>
          <fieldset class="ifm-bloco">
            <legend>Descrição e equipamentos</legend>
            <div class="ifm-grade largo">
              <label class="ifm-campo"><span>Descrição</span><textarea id="ifm-description" rows="4" data-f="descricao"></textarea></label>
              <label class="ifm-campo"><span>Objetos/equipamentos</span><textarea id="ifm-equipment" rows="4" data-f="equipamentos"></textarea></label>
              <label class="ifm-campo"><span>Observação (opcional)</span><textarea id="ifm-observation" rows="4" data-f="observacao"></textarea></label>
            </div>
          </fieldset>
          <fieldset class="ifm-bloco">
            <legend>Horários de funcionamento</legend>
            <div class="ifm-seg" id="ifm-hora-tipo" role="group" aria-label="Tipo de horário">
              <button type="button" data-tipo="geral" aria-pressed="true">Horário simples</button>
              <button type="button" data-tipo="cursos" aria-pressed="false">Por curso/turma</button>
            </div>
            <p class="ifm-dica" id="ifm-hora-dica"></p>
            <div id="ifm-hours"></div>
          </fieldset>
          <fieldset class="ifm-bloco">
            <legend>Posição no mapa</legend>
            <div class="ifm-seg" id="ifm-abas" role="tablist" aria-label="Mapa">
              <button type="button" role="tab" data-aba="terreo" aria-selected="true">Térreo</button>
              <button type="button" role="tab" data-aba="primeiro" aria-selected="false">1º andar</button>
            </div>
            <div id="ifm-geo"></div>
          </fieldset>
        </form>

        <section id="ifm-users-screen" class="ifm-oculto" aria-label="Gerenciar e-mails autorizados">
          <p class="ifm-dica">Autorize servidores a entrar na área administrativa usando seus respectivos e-mails acadêmicos.</p><p class="ifm-dica">Adicionar servidor como editor: ele pode editar, adicionar e apagar elementos e dados das salas.<br>Adicionar servidor como administrador: ele pode fazer o mesmo que o editor, mas também pode voltar o site às configurações de fábrica e editar os e-mails autorizados.</p>
          <fieldset class="ifm-bloco">
            <legend>Adicionar acesso</legend>
            <form id="ifm-user-add-form" novalidate>
              <div class="ifm-grade largo">
                <label class="ifm-campo"><span>E-mail Google</span><input id="ifm-user-email" type="email" placeholder="ex: servidor@acad.ifma.edu.br" autocomplete="email" required></label>
                <label class="ifm-campo"><span>Nível de acesso</span><select id="ifm-user-role"><option value="editor">Editor</option><option value="admin">Administrador</option></select></label>
              </div>
              <div class="ifm-popup-acoes" style="justify-content:center"><button type="submit" class="ifm-btn ifm-verde">Autorizar e-mail</button></div>
            </form>
          </fieldset>
          <fieldset class="ifm-bloco">
            <legend>Contas autorizadas</legend>
            <div id="ifm-users-message" class="ifm-tela-aviso ifm-oculto" role="status"></div>
            <ul id="ifm-users-list" class="ifm-acesso-lista"><li class="ifm-vazio">Carregando contas…</li></ul>
          </fieldset>
        </section>

        <section id="ifm-history-screen" class="ifm-oculto" aria-label="Histórico de atualizações">
          <p class="ifm-dica">Veja quem salvou, quando e o que mudou. Salas excluídas podem ser recuperadas enquanto o registro estiver entre as 100 atualizações mais recentes.</p>
          <div id="ifm-history-message" class="ifm-tela-aviso ifm-oculto" role="status"></div>
          <ul id="ifm-history-list" class="ifm-acesso-lista"><li class="ifm-vazio">Carregando histórico…</li></ul>
          <div class="ifm-popup-acoes ifm-history-actions"><button type="button" id="ifm-history-refresh" class="ifm-btn ifm-neutro">Atualizar histórico</button></div>
        </section>

        <section id="ifm-factory-screen" class="ifm-oculto" aria-label="Restaurar configurações de fábrica">
          <div class="ifm-tela-aviso erro"><strong>Atenção: esta ação não pode ser desfeita, fale com os outros administradores para ver se esse recurso é realmente necessário.</strong><br>Ela remove TODAS as alterações administrativas — salas, posições, corredores, paredes e tamanhos personalizados dos pop-ups — e retorna à configuração-base do IFMA 2026. Não apaga os arquivos originais do repositório nem altera as contas autorizadas.</div>
          <div id="ifm-factory-message" class="ifm-tela-aviso ifm-oculto" role="status" style="margin-top:14px"></div>
          <fieldset class="ifm-bloco" style="margin-top:16px">
            <legend>Confirmação</legend>
            <p class="ifm-dica">Só prossiga se a equipe realmente quiser descartar as alterações atuais.</p>
            
            <label class="ifm-campo" style="margin-top:12px"><span>Digite exatamente: "eu estou ciente dos riscos e falei com os outros administradores, por fim concordamos em restaurar o site às configurações de fábrica, o que significa fazer ele voltar a ser o que era em 2026"</span><input id="ifm-factory-phrase" type="text" autocomplete="off"></label>
            <div class="ifm-popup-acoes"><button type="button" id="ifm-factory-confirm" class="ifm-btn ifm-verde">Confirmar restauração</button></div>
          </fieldset>
        </section>
      </div>

      <footer class="ifm-rodape ifm-oculto" id="ifm-admin-rodape">
        <div id="ifm-admin-message" role="status" class="ifm-oculto"></div>
        <div class="ifm-rodape-botoes">
          <button type="submit" form="ifm-admin-form" class="ifm-btn ifm-verde" id="ifm-save">Salvar</button>
          
          <span class="ifm-espaco"></span>
          <button type="button" id="ifm-delete" class="ifm-btn ifm-perigo">Deletar sala</button>
        </div>
      </footer>
    </section>`;

  document.body.appendChild(panel);

  // Camada de autenticação Google: o botão administrativo continua visível,
  // mas o editor só abre após validação no Supabase e conferência da allowlist.
  const authBox = document.createElement('div');
  authBox.id = 'ifm-auth-box';
  authBox.style.cssText = 'position:fixed;inset:0;z-index:3000;background:#000a;display:none;align-items:center;justify-content:center;padding:18px;font-family:Segoe UI,Arial,sans-serif';
  authBox.innerHTML = `<section class="ifm-auth-card" role="dialog" aria-modal="true" aria-labelledby="ifm-auth-title">
    <div class="ifm-auth-mark"><img src="imagens/if.png" alt="IFMA"></div>
    <h2 id="ifm-auth-title">Acesso administrativo</h2>
    <p id="ifm-auth-message" class="ifm-auth-description">Faça login com uma conta autorizada para ter acesso aos mecanismos de edição.</p>
    <button id="ifm-google-login" class="ifm-auth-primary" type="button"><span aria-hidden="true">G</span> Entrar com Google</button>
    <button id="ifm-auth-close" class="ifm-auth-secondary" type="button">Cancelar</button>
  </section>`;
  document.body.appendChild(authBox);
  const authMsg = authBox.querySelector('#ifm-auth-message');
  function mostrarLogin(msg) { authMsg.textContent = msg || 'Entre com sua conta Google autorizada do IFMA.'; authBox.style.display = 'flex'; }
  authBox.querySelector('#ifm-auth-close').addEventListener('click', () => authBox.style.display = 'none');
  authBox.querySelector('#ifm-google-login').addEventListener('click', async () => {
    const c = window.IFM_SUPABASE_CLIENT;
    if (!c) { authMsg.textContent = 'Integração ainda não configurada. Siga o tutorial SUPABASE-E-LOGIN.md e preencha js/supabase-config.js.'; return; }
    authMsg.textContent = 'Redirecionando para o Google…';
    const redirectTo = location.origin + location.pathname;
    const { error } = await c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
    if (error) authMsg.textContent = 'Não foi possível iniciar o login: ' + error.message;
  });
  window.addEventListener('ifm:notice', e => { if (e.detail) { authMsg.textContent = e.detail; } });
  window.addEventListener('ifm:authorized', () => {
    const estavaAguardandoLogin = authBox.style.display === 'flex';
    const adminOnly = window.IFM_AUTH_ROLE !== 'admin';
    const manage = document.getElementById('ifm-manage-users');
    const reset = document.getElementById('ifm-factory-reset');
    if (manage) manage.style.display = adminOnly ? 'none' : '';
    if (reset) reset.style.display = adminOnly ? 'none' : '';
    authBox.style.display = 'none';
    if (window.IFM_AUTH_USER) { authMsg.textContent = 'Acesso autorizado.'; }
    if (estavaAguardandoLogin) { abrirDepoisDoLogin = true; editBtn.click(); }
  });
  let abrirDepoisDoLogin = false;
  editBtn.addEventListener('click', e => {
    if (abrirDepoisDoLogin) { abrirDepoisDoLogin = false; return; }
    if (!window.IFM_AUTH_USER || !window.IFM_AUTH_ROLE) {
      e.stopImmediatePropagation(); e.preventDefault();
      mostrarLogin(window.IFM_AUTH_USER ? 'Verificando autorização da conta…' : 'Entre com sua conta Google autorizada.');
      if (window.IFM_AUTH_USER) window.dispatchEvent(new CustomEvent('ifm:auth-change'));
    }
  }, true);
  window.addEventListener('ifm:auth-change', () => {
    if (!window.IFM_AUTH_USER) authMsg.textContent = 'Entre com sua conta Google autorizada.';
  });

  const $ = id => document.getElementById(id);

  /* ---------- Leitura dos dados do site ---------- */
  // Mesma normalização de pesquisa.js (normalizar) + "Lab." = "Laboratório",
  // porque alguns botões do mapa usam a forma abreviada.
  const norm = t => String(t == null ? '' : t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\blab\.\s*/g, 'laboratorio ').replace(/[\/\\]+/g, ' ').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  // Quebra vira espaço, exceto logo depois de "/" ou "-" colados na palavra ("AEE/\nNAPNE" -> "AEE/NAPNE"); igual a ifmNomeEmUmaLinha (pesquisa.js).
  const limpa = t => String(t == null ? '' : t).replace(/(\S)([\/-])[ \t]*\n\s*/g, '$1$2').replace(/\s*\n\s*/g, ' ').trim();

  const FONTES = [
    { chave: 'salasTerreo', arq: 'js/quadradinhos_terreo.js', nome: 'salasTerreo' },
    { chave: 'quadradinhosDosPopups', arq: 'js/quadradinhos_recortes_terreo.js', nome: 'quadradinhosDosPopups' },
    { chave: 'botoesDosPopups', arq: 'js/botoes_verdes_recortes_terreo.js', nome: 'botoesDosPopups' },
    { chave: 'botoesPopup', arq: 'js/botoes_verdes_recortes_terreo.js', nome: 'botoesparaverpopup' },
    { chave: 'proporcaoRecortes', arq: 'js/botoes_verdes_recortes_terreo.js', nome: 'proporcaoRecortes' },
    { chave: 'salasPrimeiroAndar', arq: 'js/quadradinhos_primeiro_andar.js', nome: 'salasPrimeiroAndar' },
    { chave: 'botoesPrimeiroAndar', arq: 'js/botoes_verdes_primeiro_andar.js', nome: 'botoes1andar' },
    { chave: 'paredesTerreo', arq: 'js/paredes_terreo.js', nome: 'paredesTerreo' },
    { chave: 'paredesPrimeiroAndar', arq: 'js/paredes_primeiro_andar.js', nome: 'paredesPrimeiroAndar' },
    { chave: 'paredesDosPopups', arq: 'js/paredes_recortes_terreo.js', nome: 'paredesDosPopups' }
  ];

  // Extrai o texto do literal (array/objeto) de "const NOME = ..." sem executar o arquivo.
  function extrairLiteral(txt, nome) {
    const m = new RegExp('(?:const|let|var)\\s+' + nome + '\\s*=\\s*').exec(txt);
    if (!m) return null;
    let i = m.index + m[0].length;
    const ini = i;
    if (txt[i] !== '[' && txt[i] !== '{') return null;
    let prof = 0, aspas = '';
    for (; i < txt.length; i++) {
      const c = txt[i], n = txt[i + 1];
      if (aspas) { if (c === '\\') i++; else if (c === aspas) aspas = ''; continue; }
      if (c === '"' || c === "'" || c === '`') { aspas = c; continue; }
      if (c === '/' && n === '/') { while (i < txt.length && txt[i] !== '\n') i++; continue; }
      if (c === '/' && n === '*') { i = txt.indexOf('*/', i + 2); if (i < 0) return null; i++; continue; }
      if (c === '[' || c === '{') prof++;
      else if (c === ']' || c === '}') { prof--; if (prof === 0) return txt.slice(ini, i + 1); }
    }
    return null;
  }

  // Troca o nome antigo de uma sala pelo novo em TODAS as fontes lidas (lista de pesquisa,
  // dados, quadradinhos e botões do mapa). Os itens dos mapas ficam em arrays (salasTerreo,
  // botoesPrimeiroAndar…) ou em objetos de arrays, um por pop-up (botoesDosPopups…).
  function renomearNasFontes(dados, antigo, novo) {
    const ka = norm(antigo);
    if (!ka || ka === norm(novo)) return;
    if (dados.dadosSalas) Object.keys(dados.dadosSalas).forEach(n => { if (norm(n) === ka) delete dados.dadosSalas[n]; });
    if (Array.isArray(dados.listaPesquisa)) dados.listaPesquisa = dados.listaPesquisa.filter(n => norm(n) !== ka);
    const trocar = o => { if (o && typeof o === 'object' && norm(o.pesquisa || o.nome) === ka) { o.nome = novo; if (o.pesquisa) o.pesquisa = novo; } };
    ['salasTerreo', 'salasPrimeiroAndar', 'botoesPrimeiroAndar', 'quadradinhosDosPopups', 'botoesDosPopups'].forEach(chave => {
      const f = dados[chave];
      if (Array.isArray(f)) f.forEach(trocar);
      else if (f && typeof f === 'object') Object.keys(f).forEach(g => { if (Array.isArray(f[g])) f[g].forEach(trocar); });
    });
  }

  let fontesPromessa = null;
  function carregarFontes() {
    if (fontesPromessa) return fontesPromessa;
    fontesPromessa = (async () => {
      const dados = Object.assign({}, window.IFMAdminSource || {});
      let parcial = false;
      const porArquivo = {};
      FONTES.forEach(f => { if (dados[f.chave] === undefined) (porArquivo[f.arq] = porArquivo[f.arq] || []).push(f); });
      for (const arq of Object.keys(porArquivo)) {
        try {
          const r = await fetch(arq);
          if (!r.ok) throw new Error(r.status);
          const txt = await r.text();
          porArquivo[arq].forEach(f => {
            const lit = extrairLiteral(txt, f.nome);
            if (lit) dados[f.chave] = new Function('"use strict";return (' + lit + ');')();
            else parcial = true;
          });
        } catch (e) { parcial = true; }
      }
      // As renomeações só podem ser aplicadas DEPOIS de carregar todas as fontes: os arquivos que
      // não estão na página aberta (ex.: o 1º andar, estando no térreo) chegam com o nome original.
      try {
        const saved = JSON.parse(localStorage.getItem('ifm-admin-room-overrides') || '{}');
        dados.dadosSalas = dados.dadosSalas || {};
        const vivos = new Set(Object.keys(saved).map(norm));
        Object.keys(saved).forEach(k => {
          const value = saved[k] || {};
          if (value._renamedFrom && !vivos.has(norm(value._renamedFrom))) renomearNasFontes(dados, value._renamedFrom, value.nome || k);
          dados.dadosSalas[k] = value;
        });
      } catch (_) {}
      return { dados, parcial };
    })();
    return fontesPromessa;
  }

  const CATS = {
    terreoSq: { aba: 'terreo', titulo: 'Quadradinho no mapa geral do térreo', popup: false, botao: false, ratio: [2047, 2400] },
    popupSq: { aba: 'terreo', titulo: 'Quadradinho dentro do pop-up', popup: true, botao: false },
    popupBtn: { aba: 'terreo', titulo: 'Botão verde dentro do pop-up', popup: true, botao: true },
    popupPrimeiroSq: { aba: 'primeiro', titulo: 'Quadradinho dentro do pop-up do 1º andar', popup: true, botao: false },
    popupPrimeiroBtn: { aba: 'primeiro', titulo: 'Botão verde dentro do pop-up do 1º andar', popup: true, botao: true },
    primSq: { aba: 'primeiro', titulo: 'Quadradinho no mapa do 1º andar', popup: false, botao: false, ratio: [3375, 6000] },
    primBtn: { aba: 'primeiro', titulo: 'Botão verde no mapa do 1º andar', popup: false, botao: true, ratio: [3375, 6000] }
  };
  const ORDEM_CATS = ['terreoSq', 'popupSq', 'popupBtn', 'primSq', 'primBtn', 'popupPrimeiroSq', 'popupPrimeiroBtn'];
  const POPUP_NOMES = { cineteatro: 'Cine Teatro', biblioteca: 'Biblioteca', blocoAeB: 'Bloco A e B', blocoCeD: 'Bloco C e D', refeitorio: 'Refeitório', quadra: 'Quadra e piscina', hall: 'Hall', cantina: 'Cantina' };
  const popupId = k => String(k).replace(/^.*\//, '').replace(/\.png$/i, '');
  const popupRotulo = k => { const id = popupId(k); if (POPUP_NOMES[id]) return POPUP_NOMES[id]; try { const p = JSON.parse(localStorage.getItem('ifm-admin-map-elements') || '{}').popup || []; const found = p.find(x => x && x.id === k); if (found) return found.nome; } catch (_) {} return id; };

  let D = {};          // dados lidos do site
  let indicePronto = false;   // true depois que montarIndice() rodou ao menos uma vez
  let salas = [];      // índice de salas (uma por nome normalizado)
  let avisoParcial = false;

  function montarIndice() {
    const mapa = new Map();
    const obter = nome => {
      const k = norm(nome);
      if (!k) return null;
      let r = mapa.get(k);
      if (!r) { r = { chave: k, nome: limpa(nome), dados: null, geo: { terreoSq: [], popupSq: [], popupBtn: [], primSq: [], primBtn: [], popupPrimeiroSq: [], popupPrimeiroBtn: [] } }; mapa.set(k, r); }
      return r;
    };
    Object.keys(D.dadosSalas || {}).forEach(n => { const r = obter(n); r.nome = n; r.dados = D.dadosSalas[n]; });
    (D.listaPesquisa || []).forEach(n => obter(n));
    const add = (cat, o, popup) => {
      if (!o || o.cor === 'escura') return;       // corredores não são salas editáveis
      const r = obter(o.pesquisa || o.nome);
      if (!r) return;
      const g = { popup: popup || '', x: o.x, y: o.y, w: o.w, h: o.h, fs: o.fs };
      if (o.semBorda) g.semBorda = [].concat(o.semBorda);   // bordas já retiradas no arquivo-fonte
      r.geo[cat].push(g);
    };
    (D.salasTerreo || []).forEach(o => add('terreoSq', o));
    let popupsExcluidos = {};
    try { popupsExcluidos = JSON.parse(localStorage.getItem(IFM_POPUP_DELETED_KEY) || '{}') || {}; } catch (_) {}
    const salasVindasDePopupsExcluidos = new Set();
    Object.keys(D.quadradinhosDosPopups || {}).forEach(k => {
      if (popupsExcluidos[k]) {
        (D.quadradinhosDosPopups[k] || []).forEach(o => { if (o) salasVindasDePopupsExcluidos.add(norm(o.pesquisa || o.nome)); });
        return;
      }
      D.quadradinhosDosPopups[k].forEach(o => add('popupSq', o, k));
    });
    Object.keys(D.botoesDosPopups || {}).forEach(k => {
      if (popupsExcluidos[k]) {
        (D.botoesDosPopups[k] || []).forEach(o => { if (o) salasVindasDePopupsExcluidos.add(norm(o.pesquisa || o.nome)); });
        return;
      }
      D.botoesDosPopups[k].forEach(o => add('popupBtn', o, k));
    });
    (D.salasPrimeiroAndar || []).forEach(o => add('primSq', o));
    (D.botoesPrimeiroAndar || []).forEach(o => add('primBtn', o));
    // Posições já salvas pelo editor valem mais que as do arquivo-fonte; sem isso,
    // ao reabrir a sala o formulário voltava às posições originais.
    mapa.forEach(r => {
      const pos = r.dados && r.dados.posicoes;
      if (pos) ORDEM_CATS.forEach(c => { if (Array.isArray(pos[c])) r.geo[c] = pos[c].map(o => Object.assign({}, o)); });
    });
    salas = [...mapa.values()].filter(r => {
      if (!salasVindasDePopupsExcluidos.has(r.chave)) return true;
      return ORDEM_CATS.some(cat => r.geo[cat].length > 0);
    }).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    salas.forEach(r => { r.andares = andaresDe(r); });
    indicePronto = true;
  }

  function andaresDe(r) {
    const a = [];
    if (r.geo.terreoSq.length || r.geo.popupSq.length || r.geo.popupBtn.length) a.push('terreo');
    if (r.geo.primSq.length || r.geo.primBtn.length) a.push('primeiro');
    if (!a.length) {
      const l = norm(r.dados && r.dados.local);
      if (/\b1\s*(o|º|°)?\s*andar\b|primeiro andar/.test(l.replace(/[º°]/g, 'o')) || /1o andar/.test(l)) a.push('primeiro');
      else if (l.includes('terreo')) a.push('terreo');
    }
    return a;
  }

  const registroPopup = id => (lerElementosSalvos().popup || []).find(p => p && p.id === id && !p._deleted) || null;
  const popupsDisponiveis = () => {
    // Releia o estado salvo a cada abertura do formulário: o editor pode ter
    // sido carregado antes da criação/sincronização de um pop-up personalizado.
    const ks = new Set([...Object.keys(D.quadradinhosDosPopups || {}), ...Object.keys(D.botoesDosPopups || {}), ...Object.keys(D.proporcaoRecortes || {})]);
    (lerElementosSalvos().popup || []).forEach(p => { if (p && p.id && !p._deleted) ks.add(p.id); });
    return [...ks].filter(k => !registroPopup(k) || !registroPopup(k)._deleted);
  };
  function razaoDe(cat, popup) {
    if (CATS[cat].ratio) return CATS[cat].ratio;
    const txt = (D.proporcaoRecortes || {})[popup];
    const m = txt && /([\d.]+)\s*\/\s*([\d.]+)/.exec(txt);
    return m ? [parseFloat(m[1]), parseFloat(m[2])] : [1, 1];
  }

  /* ---------- Modelo do formulário ---------- */
  let modo = '';          // 'edit' | 'create'
  let sala = null;        // entrada de `salas` em edição
  let modelo = null;      // cópia editável
  let original = '';      // JSON do modelo ao abrir (para detectar mudanças)
  let idx = {};           // item selecionado em cada categoria
  let abaAtual = 'terreo';
  let filtroAndar = '';

  function horariosDe(d) {
    if (Array.isArray(d.cursos) && d.cursos.length) {
      return { tipo: 'cursos', linhas: [], cursos: d.cursos.map(c => ({ nome: c.nome || '', linhas: Object.keys(c.horarios || {}).map(k => ({ k, v: String(c.horarios[k]) })) })) };
    }
    return { tipo: 'geral', linhas: Object.keys(d.horarios || {}).map(k => ({ k, v: String(d.horarios[k]) })), cursos: [] };
  }
  function modeloDe(r) {
    const d = (r && r.dados) || {};
    const m = { nome: r ? ((r.dados && r.dados.nomeBotao) || r.nome) : '', local: d.local || '', descricao: d.descricao || '', equipamentos: d.equipamentos || '', observacao: d.observacoes || d.observacao || '', horarios: horariosDe(d), geo: {} };
    ORDEM_CATS.forEach(c => { m.geo[c] = r ? r.geo[c].map(o => Object.assign({}, o)) : []; });
    return m;
  }
  const padraoGeo = cat => {
    const c = CATS[cat];
    const o = c.botao ? { x: 50, y: 50, w: 10, h: 4, fs: c.popup ? 12 : 2 } : { x: 0, y: 0, w: 10, h: 10 };
    const andarPopup = (cat === 'popupPrimeiroSq' || cat === 'popupPrimeiroBtn') ? 'primeiro' : 'terreo';
    o.popup = c.popup ? (popupsDisponiveis().find(k => { return andarDoPopup(k) === andarPopup; }) || '') : '';
    return o;
  };

  /* ---------- Navegação entre telas ---------- */
  let ultimoFoco = null, overflowAnterior = '', telaAtual = 'ifm-admin-menu';
  function mostrar(tela) {
    const ee = $('ifm-element-editor'); if (ee) ee.classList.add('ifm-oculto');
    ['ifm-admin-menu', 'ifm-admin-search', 'ifm-admin-form', 'ifm-popup-create-screen', 'ifm-popup-list-screen', 'ifm-popup-edit-screen', 'ifm-users-screen', 'ifm-history-screen', 'ifm-factory-screen'].forEach(id => $(id).classList.add('ifm-oculto'));
    $(tela).classList.remove('ifm-oculto');
    $('ifm-admin-rodape').classList.toggle('ifm-oculto', tela !== 'ifm-admin-form');
    mensagem('');
    const t = $('ifm-admin-title'), sub = $('ifm-admin-sub');
    if (tela === 'ifm-admin-menu') { t.textContent = 'Área administrativa'; sub.textContent = 'O que você quer fazer?'; }
    else if (tela === 'ifm-admin-search') { t.textContent = 'Editar sala existente'; sub.textContent = 'Escolha a sala que será editada.'; }
    else if (tela === 'ifm-popup-create-screen') { t.textContent = 'Criar pop-up'; sub.textContent = 'Posicione o botão invisível no mapa e defina a janela.'; }
    else if (tela === 'ifm-popup-list-screen') { t.textContent = 'Editar pop-up'; sub.textContent = 'Escolha qual pop-up deseja editar.'; }
    else if (tela === 'ifm-popup-edit-screen') { t.textContent = 'Editar pop-up' + (popupEmEdicao ? ': ' + popupEmEdicao.nome : ''); sub.textContent = 'Ajuste o botão, a janela e os elementos internos.'; }
    else if (tela === 'ifm-users-screen') { t.textContent = 'Gerenciar e-mails'; sub.textContent = ''; }
    else if (tela === 'ifm-history-screen') { t.textContent = 'Histórico de atualizações'; sub.textContent = 'Últimas 100 atualizações registradas.'; }
    else if (tela === 'ifm-factory-screen') { t.textContent = 'Restaurar configurações de fábrica'; sub.textContent = ''; }
    else { t.textContent = modo === 'edit' ? 'Editar sala: ' + (sala ? sala.nome : '') : 'Criar uma nova sala'; sub.textContent = modo === 'edit' ? 'As alterações só valem depois de salvar.' : 'Preencha os dados da nova sala.'; }
    $('ifm-delete').classList.toggle('ifm-oculto', modo !== 'edit');
    telaAtual = tela;
    configurarVoltar(tela === 'ifm-admin-menu' ? '' : tela === 'ifm-popup-edit-screen' ? 'Voltar para a lista de pop-ups' : (tela === 'ifm-admin-form' && modo === 'edit') ? 'Voltar para a lista de salas' : 'Voltar ao menu');
    $('ifm-admin-corpo').scrollTop = 0;
    t.focus();
  }
  // Mostra/esconde o botão "←" do cabeçalho (rotulo vazio = esconder).
  function configurarVoltar(rotulo) {
    const b = $('ifm-admin-back');
    b.classList.toggle('ifm-oculto', !rotulo);
    if (rotulo) { b.setAttribute('aria-label', rotulo); b.title = rotulo; }
  }
  function abrir() {
    ultimoFoco = document.activeElement;
    overflowAnterior = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    panel.classList.add('aberto');
    editBtn.style.display = 'none';
    modo = ''; sala = null;
    mostrar('ifm-admin-menu');
    carregarFontes().then(r => { D = r.dados; avisoParcial = r.parcial; montarIndice(); });
  }
  function fechar() {
    panel.classList.remove('aberto');
    document.documentElement.style.overflow = overflowAnterior;
    sincronizarBotao();
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  const sujo = () => !$('ifm-admin-form').classList.contains('ifm-oculto') && modelo && JSON.stringify(modelo) !== original;
  const confirmarDescarte = () => !sujo() || window.confirm('Você tem alterações que ainda não foram salvas. Descartar e sair?');
  function tentarFechar() { if (confirmarDescarte()) fechar(); }
  function voltar() {
    if (telaAtual === 'ifm-popup-edit-screen') { mostrar('ifm-popup-list-screen'); return; }
    if (telaAtual === 'ifm-element-editor') {
      if (elementoModo === 'edit' && elementoEmForm) elementoListar(); else mostrar('ifm-admin-menu');
      return;
    }
    if (!confirmarDescarte()) return;
    if (telaAtual === 'ifm-admin-form' && modo === 'edit') { mostrar('ifm-admin-search'); $('ifm-room-search').focus(); }
    else mostrar('ifm-admin-menu');
  }

  editBtn.addEventListener('click', abrir);
  $('ifm-signout').addEventListener('click', async () => {
    if (!window.IFM_SUPABASE_CLIENT) return;
    if (!window.confirm('Tem certeza de que deseja sair da conta? Para acessar novamente será necessário refazer o login.')) return;
    const { error } = await window.IFM_SUPABASE_CLIENT.auth.signOut();
    if (error) mensagem('Não foi possível encerrar a sessão: ' + error.message, 'erro');
    else { fechar(); }
  });


  function mensagemUsuarios(texto, erro) {
    const el = $('ifm-users-message');
    el.textContent = texto || '';
    el.classList.toggle('ifm-oculto', !texto);
    el.classList.toggle('erro', !!erro);
    el.setAttribute('role', erro ? 'alert' : 'status');
  }
  async function carregarUsuariosTela() {
    const ul = $('ifm-users-list');
    ul.innerHTML = '<li class="ifm-vazio">Carregando contas autorizadas…</li>';
    try {
      const lista = await window.IFM_listAuthorizedEmails();
      ul.innerHTML = '';
      if (!lista.length) { ul.innerHTML = '<li class="ifm-vazio">Nenhum e-mail autorizado cadastrado.</li>'; return; }
      lista.forEach(item => {
        const li = document.createElement('li'); li.className = 'ifm-acesso-item';
        const email = document.createElement('span'); email.className = 'ifm-acesso-email'; email.textContent = item.email;
        const role = document.createElement('span'); role.className = 'ifm-tag ' + (item.role === 'admin' ? 'ifm-tag-terreo' : 'ifm-tag-primeiro');
        role.textContent = item.role === 'admin' ? 'Administrador' : 'Editor';
        li.append(email, role);
        const propria = String(window.IFM_AUTH_USER && window.IFM_AUTH_USER.email || '').toLowerCase() === String(item.email).toLowerCase();
        if (propria) {
          const atual = document.createElement('span'); atual.className = 'ifm-dica'; atual.textContent = 'Sua conta'; atual.style.alignSelf = 'center'; li.appendChild(atual);
        } else {
          const remover = document.createElement('button'); remover.type = 'button'; remover.className = 'ifm-btn ifm-neutro ifm-mini'; remover.textContent = 'Revogar';
          remover.addEventListener('click', async () => {
            if (!window.confirm('Revogar o acesso de ' + item.email + '? A pessoa deixará de editar o mapa.')) return;
            try { await window.IFM_removeAuthorizedEmail(item.email); mensagemUsuarios('Acesso revogado para ' + item.email + '.'); await carregarUsuariosTela(); }
            catch (e) { mensagemUsuarios('Não foi possível revogar o acesso: ' + e.message, true); }
          });
          li.appendChild(remover);
        }
        ul.appendChild(li);
      });
    } catch (e) {
      ul.innerHTML = '<li class="ifm-vazio">Não foi possível carregar a lista.</li>';
      mensagemUsuarios('Erro ao consultar os e-mails: ' + e.message, true);
    }
  }
  function mensagemHistorico(texto, erro) {
    const el = $('ifm-history-message');
    el.textContent = texto || '';
    el.classList.toggle('ifm-oculto', !texto);
    el.classList.toggle('erro', !!erro);
    el.setAttribute('role', erro ? 'alert' : 'status');
  }
  async function carregarHistorico() {
    const ul = $('ifm-history-list');
    ul.innerHTML = '<li class="ifm-vazio">Carregando histórico…</li>';
    mensagemHistorico('');
    try {
      if (!['admin', 'editor'].includes(window.IFM_AUTH_ROLE)) throw new Error('Entre com uma conta autorizada para consultar o histórico.');
      const lista = await window.IFM_listSiteHistory(100);
      ul.innerHTML = '';
      if (!lista.length) {
        ul.innerHTML = '<li class="ifm-vazio">Nenhuma atualização registrada ainda. As próximas alterações sincronizadas aparecerão aqui.</li>';
        return;
      }
      lista.forEach(item => {
        const li = document.createElement('li'); li.className = 'ifm-historico-item';
        const topo = document.createElement('div'); topo.className = 'ifm-historico-topo';
        const acao = document.createElement('span'); acao.className = 'ifm-historico-acao'; acao.textContent = item.description || 'Dados do mapa atualizados';
        const data = document.createElement('time'); data.className = 'ifm-historico-data';
        const instante = new Date(item.changed_at);
        data.dateTime = item.changed_at;
        data.textContent = Number.isNaN(instante.getTime()) ? item.changed_at : instante.toLocaleString('pt-BR');
        const email = document.createElement('span'); email.className = 'ifm-historico-email';
        email.textContent = item.changed_by_email || 'Conta não identificada';
        topo.append(acao, data); li.append(topo, email);
        const detalhes = Array.isArray(item.details) ? item.details : [];
        if (detalhes.length) {
          const blocoDetalhes = document.createElement('details');
          blocoDetalhes.className = 'ifm-history-details';
          const resumo = document.createElement('summary');
          resumo.textContent = 'Ver detalhes (' + detalhes.length + ')';
          blocoDetalhes.appendChild(resumo);
          const listaDetalhes = document.createElement('ul'); listaDetalhes.className = 'ifm-historico-detalhes';
          detalhes.forEach(d => {
            const linha = document.createElement('li');
            const campo = document.createElement('strong');
            const nomeCampo = String(d.campo || 'Campo')
              .replace(/^ifm-admin-room-overrides\.(.*?)\.posicoes\./, 'Sala "$1" · posição ')
              .replace(/^ifm-admin-room-overrides\.(.*?)\./, 'Sala "$1" · ')
              .replace(/^ifm-admin-map-elements\./, 'Mapa · ')
              .replace(/\[(\d+)\]/g, (_, n) => ' · item ' + (Number(n) + 1))
              .replace(/\.x$/i, ' · X')
              .replace(/\.y$/i, ' · Y')
              .replace(/\.w$/i, ' · largura')
              .replace(/\.h$/i, ' · altura')
              .replace(/\.fs$/i, ' · fonte');
            campo.textContent = nomeCampo;
            const valores = document.createElement('span');
            const fmt = v => v === null || v === undefined ? '(ausente)' : (typeof v === 'object' ? JSON.stringify(v) : String(v));
            valores.textContent = fmt(d.anterior) + ' → ' + fmt(d.novo);
            linha.append(campo, document.createTextNode(': '), valores); listaDetalhes.appendChild(linha);
          });
          blocoDetalhes.appendChild(listaDetalhes);
          li.appendChild(blocoDetalhes);
        }
        const recuperaveisPopups = item.recoverable_popups && typeof item.recoverable_popups === 'object' ? Object.keys(item.recoverable_popups) : [];
        recuperaveisPopups.forEach(idPopup => {
          const snapshot = item.recoverable_popups[idPopup] || {};
          const nomePopup = snapshot.popup && snapshot.popup.nome ? snapshot.popup.nome : idPopup;
          const acoes = document.createElement('div'); acoes.className = 'ifm-popup-acoes';
          const recuperar = document.createElement('button'); recuperar.type = 'button'; recuperar.className = 'ifm-btn ifm-neutro ifm-mini'; recuperar.textContent = 'Recuperar pop-up';
          recuperar.addEventListener('click', async () => {
            if (!window.confirm('Recuperar o pop-up "' + nomePopup + '" com os quadradinhos, paredes, corredores e botões que estavam associados a ele?')) return;
            recuperar.disabled = true; recuperar.textContent = 'Recuperando…';
            try {
              await window.IFM_restoreDeletedPopup(item.id, idPopup);
              mensagemHistorico('Pop-up "' + nomePopup + '" e seus elementos internos recuperados. O mapa será atualizado.', false);
              await carregarHistorico();
            } catch (erro) {
              recuperar.disabled = false; recuperar.textContent = 'Recuperar pop-up';
              mensagemHistorico('Não foi possível recuperar o pop-up: ' + erro.message, true);
            }
          });
          acoes.appendChild(recuperar); li.appendChild(acoes);
        });
        const recuperaveis = item.recoverable_rooms && typeof item.recoverable_rooms === 'object' ? Object.keys(item.recoverable_rooms) : [];
        recuperaveis.forEach(chaveSala => {
          const acoes = document.createElement('div'); acoes.className = 'ifm-popup-acoes';
          const recuperar = document.createElement('button'); recuperar.type = 'button'; recuperar.className = 'ifm-btn ifm-neutro ifm-mini'; recuperar.textContent = 'Recuperar sala';
          recuperar.addEventListener('click', async () => {
            if (!window.confirm('Recuperar a sala "' + chaveSala + '" com os dados registrados antes da exclusão?')) return;
            recuperar.disabled = true; recuperar.textContent = 'Recuperando…';
            try {
              await window.IFM_restoreDeletedRoom(item.id, chaveSala);
              mensagemHistorico('Sala "' + chaveSala + '" recuperada. O mapa será atualizado.', false);
              await carregarHistorico();
            } catch (erro) {
              recuperar.disabled = false; recuperar.textContent = 'Recuperar sala';
              mensagemHistorico('Não foi possível recuperar a sala: ' + erro.message, true);
            }
          });
          acoes.appendChild(recuperar); li.appendChild(acoes);
        });
        ul.appendChild(li);
      });
    } catch (e) {
      ul.innerHTML = '<li class="ifm-vazio">Não foi possível carregar o histórico.</li>';
      mensagemHistorico('Erro ao consultar as atualizações: ' + e.message, true);
    }
  }
  $('ifm-history').addEventListener('click', async () => {
    mensagemHistorico('');
    mostrar('ifm-history-screen');
    await carregarHistorico();
  });
  $('ifm-history-refresh').addEventListener('click', carregarHistorico);

  $('ifm-manage-users').addEventListener('click', async () => {
    if (window.IFM_AUTH_ROLE !== 'admin') { mensagem('Somente administradores podem gerenciar e-mails.', 'erro'); return; }
    mensagemUsuarios('');
    $('ifm-user-add-form').reset();
    mostrar('ifm-users-screen');
    await carregarUsuariosTela();
  });
  $('ifm-user-add-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (window.IFM_AUTH_ROLE !== 'admin') { mensagemUsuarios('Apenas administradores podem autorizar e-mails.', true); return; }
    const email = $('ifm-user-email').value.trim();
    const role = $('ifm-user-role').value;
    try {
      await window.IFM_addAuthorizedEmail(email, role);
      $('ifm-user-add-form').reset();
      mensagemUsuarios('E-mail autorizado. A pessoa deve entrar usando exatamente essa conta Google.');
      await carregarUsuariosTela();
    } catch (err) { mensagemUsuarios('Não foi possível autorizar: ' + err.message, true); }
  });

  // Ferramentas de criação e edição de pop-ups usando a mesma miniatura real
  // dos editores de salas, corredores e paredes.
  const popupShape = $('ifm-new-popup-shape');
  const IFM_POPUP_SCALE_KEY = 'ifm-admin-popup-scales';
  const IFM_POPUP_TRIGGER_KEY = 'ifm-admin-popup-triggers';
  const IFM_POPUP_DELETED_KEY = 'ifm-admin-popup-deleted';
  const limitarEscalaPopup = n => Math.min(3, Math.max(0.2, Number(n) || 1));
  const ANCORA_POPUP_VALIDAS = ['center center','left top','right top','left bottom','right bottom'];
  let popupEmEdicao = null;

  function lerEscalasPopups() {
    try { const v = JSON.parse(localStorage.getItem(IFM_POPUP_SCALE_KEY) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
    catch (_) { return {}; }
  }
  function lerGatilhosPopups() {
    try { const v = JSON.parse(localStorage.getItem(IFM_POPUP_TRIGGER_KEY) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
    catch (_) { return {}; }
  }
  function mensagemPopupNova(texto, erro) {
    const el = $('ifm-new-popup-message');
    el.textContent = texto || ''; el.classList.toggle('ifm-oculto', !texto);
    el.classList.toggle('erro', !!erro); el.setAttribute('role', erro ? 'alert' : 'status');
  }
  function mensagemPopupEdicao(texto, erro) {
    const el = $('ifm-edit-popup-message');
    el.textContent = texto || ''; el.classList.toggle('ifm-oculto', !texto);
    el.classList.toggle('erro', !!erro); el.setAttribute('role', erro ? 'alert' : 'status');
  }
  async function prepararDadosMiniMapa() {
    const r = await carregarFontes(); D = r.dados; avisoParcial = r.parcial;
    return r;
  }
  function desenharAreaBotaoPopup(caixa, andar, x, y, w, h) {
    montarMiniatura(caixa, {
      andar, popup: '',
      alvos: [{ x, y, w, h, centro: true, principal: true }],
      descricao: 'área clicável invisível — centro X ' + x + '%, Y ' + y + '%; largura ' + w + '%, altura ' + h + '%'
    });
  }
  function atualizarPreviaFormatoNovoPopup() {
    const largura = Math.max(1, Number($('ifm-new-popup-width').value) || 320);
    const altura = Math.max(1, Number($('ifm-new-popup-height').value) || 320);
    const fator = Math.min(180 / largura, 112 / altura);
    const previa = $('ifm-new-popup-window-preview');
    previa.style.width = Math.max(24, Math.round(largura * fator)) + 'px';
    previa.style.height = Math.max(24, Math.round(altura * fator)) + 'px';
  }
  function atualizarPreviaNovoPopup() {
    const andar = $('ifm-new-popup-floor').value;
    const x = Number($('ifm-new-popup-x').value) || 0;
    const y = Number($('ifm-new-popup-y').value) || 0;
    const w = Number($('ifm-new-popup-trigger-width').value) || 0;
    const h = Number($('ifm-new-popup-trigger-height').value) || 0;
    desenharAreaBotaoPopup($('ifm-new-popup-map-preview'), andar, x, y, w, h);
  }
  function atualizarPreviaEdicaoPopup() {
    if (!popupEmEdicao) return;
    const andar = $('ifm-edit-popup-floor').value || popupEmEdicao.andar;
    const x = Number($('ifm-edit-popup-x').value) || 0;
    const y = Number($('ifm-edit-popup-y').value) || 0;
    const w = Number($('ifm-edit-popup-trigger-width').value) || 0;
    const h = Number($('ifm-edit-popup-trigger-height').value) || 0;
    desenharAreaBotaoPopup($('ifm-edit-popup-map-preview'), andar, x, y, w, h);
  }
  function atualizarPreviaConteudoPopup() {
    if (!popupEmEdicao) return;
    const alvo = popupEmEdicao.id;
    const caixa = $('ifm-popup-content-map-preview');
    // Nos pop-ups personalizados, largura/altura representam a caixa externa,
    // então descontamos os 14 px de padding de cada lado para pré-visualizar o canvas.
    // Nos pop-ups originais, esses valores representam diretamente a imagem interna
    // (.popup-imagem-wrapper), que recebe a escala real; não descontar o padding.
    const margemInterna = popupEmEdicao.original ? 0 : 28;
    const largura = Math.max(1, (Number($('ifm-edit-popup-width').value) || popupEmEdicao.largura || 320) - margemInterna);
    const altura = Math.max(1, (Number($('ifm-edit-popup-height').value) || popupEmEdicao.altura || 320) - margemInterna);
    const fator = Math.min(280 / largura, 300 / altura);
    const larguraPreview = Math.max(1, Math.round(largura * fator));
    const alturaPreview = Math.max(1, Math.round(altura * fator));
    caixa.style.width = larguraPreview + 'px';
    caixa.style.height = alturaPreview + 'px';
    caixa.style.maxWidth = '100%';
    montarMiniatura(caixa, {
      andar: $('ifm-edit-popup-floor').value || popupEmEdicao.andar, popup: alvo, alvos: [],
      descricao: 'conteúdo interno — escala horizontal e vertical preservando a proporção da janela',
      proporcao: [largura, altura], maxLargura: larguraPreview, maxAltura: alturaPreview,
      escalaConteudo: [
        limitarEscalaPopup($('ifm-edit-popup-scale-x').value),
        limitarEscalaPopup($('ifm-edit-popup-scale-y').value)
      ],
      origemConteudo: ancoraPopupEdicao(), semLegenda: true
    });
    $('ifm-edit-popup-scale-x-value').textContent = Math.round(limitarEscalaPopup($('ifm-edit-popup-scale-x').value) * 100) + '%';
    $('ifm-edit-popup-scale-y-value').textContent = Math.round(limitarEscalaPopup($('ifm-edit-popup-scale-y').value) * 100) + '%';
  }
  function ancoraPopupEdicao() {
    const b = $('ifm-edit-popup-anchor-grid').querySelector('button[aria-pressed="true"]');
    return b && ANCORA_POPUP_VALIDAS.includes(b.dataset.anchor) ? b.dataset.anchor : 'center center';
  }
  function selecionarAncoraPopupEdicao(anchor) {
    const value = ANCORA_POPUP_VALIDAS.includes(anchor) ? anchor : 'center center';
    $('ifm-edit-popup-anchor-grid').querySelectorAll('button[data-anchor]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.anchor === value)));
  }
  function popupOriginals() {
    let excluidos = {}; try { excluidos = JSON.parse(localStorage.getItem(IFM_POPUP_DELETED_KEY) || '{}') || {}; } catch (_) {}
    const keys = Object.keys(D.quadradinhosDosPopups || {}).filter(id => !excluidos[id]);
    const triggers = Array.isArray(D.botoesPopup) ? D.botoesPopup : [];
    return keys.map(id => {
      const base = triggers.find(p => p && p.imagem === id) || {};
      const override = lerGatilhosPopups()[id] || {};
      const scale = lerEscalasPopups()[id] || {};
      const ratio = String((D.proporcaoRecortes || {})[id] || '1 / 1').split('/').map(v => Number(v.trim()));
      const larguraPadrao = Number(scale.widthPx) || Math.round(420 * (Number(base.scale) || 1));
      const alturaPadrao = Number(scale.heightPx) || Math.round(larguraPadrao * ((ratio[1] || 1) / (ratio[0] || 1)));
      return { id, original: true, nome: override.nome || popupRotulo(id), andar: override.andar === 'primeiro' ? 'primeiro' : 'terreo',
        x: Number(override.x === undefined ? base.x : override.x) || 0,
        y: Number(override.y === undefined ? base.y : override.y) || 0,
        botaoLargura: Number(override.botaoLargura === undefined ? base.w : override.botaoLargura) || 8,
        botaoAltura: Number(override.botaoAltura === undefined ? base.h : override.botaoAltura) || 6,
        largura: larguraPadrao, altura: alturaPadrao };
    });
  }
  function todosPopupsEditaveis() {
    const custom = (lerElementosSalvos().popup || []).filter(p => p && p.id && !p._deleted).map(p => ({
      ...p, original: false, botaoLargura: Number(p.botaoLargura) || 8, botaoAltura: Number(p.botaoAltura) || 6
    }));
    // IDs repetidos podem surgir de caches antigos ou de carregamentos concorrentes.
    // Mantém apenas uma entrada por ID, priorizando o registro personalizado mais recente.
    const unicos = new Map();
    popupOriginals().forEach(p => { if (p && p.id) unicos.set(String(p.id), p); });
    custom.forEach(p => { if (p && p.id) unicos.set(String(p.id), p); });
    return Array.from(unicos.values());
  }
  function listarPopupsEditaveis() {
    const ul = $('ifm-popup-list'); ul.innerHTML = '';
    const lista = todosPopupsEditaveis();
    if (!lista.length) { const li = document.createElement('li'); li.className = 'ifm-vazio'; li.textContent = 'Nenhum pop-up encontrado.'; ul.appendChild(li); return; }
    lista.forEach(p => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.className = 'ifm-sala';
      const n = document.createElement('span'); n.className = 'ifm-sala-nome'; n.textContent = p.nome;
      const tag = document.createElement('span'); tag.className = 'ifm-tag ' + (p.andar === 'primeiro' ? 'ifm-tag-primeiro' : 'ifm-tag-terreo'); tag.textContent = p.andar === 'primeiro' ? '1º andar' : 'Térreo';
      b.append(n,tag); b.addEventListener('click', () => abrirEdicaoPopup(p.id)); li.appendChild(b); ul.appendChild(li);
    });
  }
  function mostrarTelaPopupLista() {
    listarPopupsEditaveis(); mostrar('ifm-popup-list-screen');
  }
  async function abrirEdicaoPopup(id) {
    const p = todosPopupsEditaveis().find(x => x.id === id);
    if (!p) { mensagemPopupEdicao('Este pop-up não foi encontrado. Atualize a lista e tente novamente.', true); return; }
    popupEmEdicao = p;
    $('ifm-edit-popup-name').value = p.nome || '';
    $('ifm-edit-popup-name').disabled = !!p.original;
    $('ifm-edit-popup-floor').value = p.andar || 'terreo';
    $('ifm-edit-popup-floor').disabled = false;
    $('ifm-edit-popup-x').value = p.x;
    $('ifm-edit-popup-y').value = p.y;
    $('ifm-edit-popup-trigger-width').value = p.botaoLargura;
    $('ifm-edit-popup-trigger-height').value = p.botaoAltura;
    $('ifm-edit-popup-width').value = p.largura || 320;
    $('ifm-edit-popup-height').value = p.altura || 320;
    const scale = lerEscalasPopups()[id] || {};
    $('ifm-edit-popup-scale-x').value = String(limitarEscalaPopup(scale.scaleX));
    $('ifm-edit-popup-scale-y').value = String(limitarEscalaPopup(scale.scaleY));
    selecionarAncoraPopupEdicao(scale.anchor);
    atualizarPreviaEdicaoPopup(); atualizarPreviaConteudoPopup();
    mensagemPopupEdicao('');
    mostrar('ifm-popup-edit-screen');
    $('ifm-admin-corpo').scrollTop = 0;
  }
  popupShape.addEventListener('change', () => {
    const presets = { quadrado:[320,320], horizontal:[440,250], vertical:[250,420] };
    if (presets[popupShape.value]) { $('ifm-new-popup-width').value = presets[popupShape.value][0]; $('ifm-new-popup-height').value = presets[popupShape.value][1]; }
    atualizarPreviaFormatoNovoPopup();
  });
  $('ifm-create-popup').addEventListener('click', async () => {
    $('ifm-popup-create-form').reset();
    $('ifm-new-popup-width').value = 320; $('ifm-new-popup-height').value = 320;
    $('ifm-new-popup-trigger-width').value = 8; $('ifm-new-popup-trigger-height').value = 6;
    popupShape.value = 'quadrado';
    atualizarPreviaFormatoNovoPopup();
    $('ifm-new-popup-floor').value = location.pathname.includes('primeiro_andar') ? 'primeiro' : 'terreo';
    mensagemPopupNova('');
    try { await prepararDadosMiniMapa(); atualizarPreviaNovoPopup(); }
    catch (e) { mensagemPopupNova('Não foi possível carregar os dados do mapa para a prévia: ' + e.message, true); }
    mostrar('ifm-popup-create-screen');
  });
  ['ifm-new-popup-width','ifm-new-popup-height'].forEach(id => $(id).addEventListener('input', atualizarPreviaFormatoNovoPopup));
  ['ifm-new-popup-floor','ifm-new-popup-x','ifm-new-popup-y','ifm-new-popup-trigger-width','ifm-new-popup-trigger-height'].forEach(id => $(id).addEventListener('input', atualizarPreviaNovoPopup));
  $('ifm-new-popup-cancel').addEventListener('click', () => mostrar('ifm-admin-menu'));
  $('ifm-popup-create-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!['admin','editor'].includes(window.IFM_AUTH_ROLE)) { mensagemPopupNova('Sua conta não tem permissão para criar pop-ups.', true); return; }
    const submit = $('ifm-popup-create-form').querySelector('button[type="submit"]');
    if (submit.disabled) return;
    const nome = $('ifm-new-popup-name').value.trim(), w = Number($('ifm-new-popup-width').value), h = Number($('ifm-new-popup-height').value);
    const x = Number($('ifm-new-popup-x').value), y = Number($('ifm-new-popup-y').value);
    const botaoLargura = Number($('ifm-new-popup-trigger-width').value), botaoAltura = Number($('ifm-new-popup-trigger-height').value);
    const andar = $('ifm-new-popup-floor').value;
    const formato = popupShape.value;
    const formatoValido = ['quadrado','horizontal','vertical','personalizado'].includes(formato);
    if (!nome || nome.length > 70 || !['terreo','primeiro'].includes(andar) || !formatoValido ||
        ![w,h,x,y,botaoLargura,botaoAltura].every(Number.isFinite) ||
        w < 160 || w > 1200 || h < 140 || h > 1200 ||
        x < 0 || x > 100 || y < 0 || y > 100 ||
        botaoLargura < 0.1 || botaoLargura > 100 || botaoAltura < 0.1 || botaoAltura > 100) {
      mensagemPopupNova('Confira os campos: nome, formato, janela (160–1200 × 140–1200 px), X/Y (0–100%) e botão (0,1–100%).', true); return;
    }
    const all = lerElementosSalvos();
    all.popup = Array.isArray(all.popup) ? all.popup : [];
    const normNome = norm(nome);
    if (all.popup.some(p => p && !p._deleted && norm(p.nome) === normNome)) { mensagemPopupNova('Já existe um pop-up ativo com esse nome.', true); return; }
    const id = 'ifm-popup-' + Date.now() + '-' + Math.random().toString(36).slice(2,9);
    const novo = { id, nome, andar, formato:popupShape.value, largura:w, altura:h, x, y, botaoLargura, botaoAltura };
    all.popup.push(novo);
    submit.disabled = true; submit.textContent = 'Salvando…';
    try {
      localStorage.setItem(ELEMENTOS_CHAVE, JSON.stringify(all));
      if (typeof window.IFM_syncNow !== 'function') throw new Error('A sincronização do Supabase ainda não está disponível. Recarregue a página e tente novamente.');
      await window.IFM_syncNow();
      const client = window.IFM_SUPABASE_CLIENT;
      if (!client) throw new Error('O cliente do Supabase não está conectado.');
      const { data, error } = await client.from('site_state').select('state').eq('id', 1).maybeSingle();
      if (error) throw error;
      const remoto = data && data.state && data.state[ELEMENTOS_CHAVE] && data.state[ELEMENTOS_CHAVE].popup;
      if (!Array.isArray(remoto) || !remoto.some(item => item && item.id === id)) {
        throw new Error('O Supabase não confirmou a presença do novo pop-up no estado compartilhado.');
      }
      window.dispatchEvent(new CustomEvent('ifm:dynamic-popups-updated'));
      mensagemPopupNova('Pop-up criado e confirmado no Supabase. Ele já está disponível nas listas de salas, corredores e paredes.');
    } catch (erro) {
      window.dispatchEvent(new CustomEvent('ifm:dynamic-popups-updated'));
      mensagemPopupNova('O pop-up foi criado neste dispositivo, mas não foi confirmado no Supabase: ' + (erro && erro.message ? erro.message : String(erro)), true);
    } finally {
      submit.disabled = false; submit.textContent = 'Criar pop-up';
    }
  });
  $('ifm-edit-popups').addEventListener('click', async () => {
    try { await prepararDadosMiniMapa(); mostrarTelaPopupLista(); }
    catch (e) { mostrarTelaPopupLista(); mensagemPopupEdicao('Alguns dados do mapa não puderam ser carregados: ' + e.message, true); }
  });
  $('ifm-edit-popup-delete').addEventListener('click', async () => {
    if (!popupEmEdicao || !['admin','editor'].includes(window.IFM_AUTH_ROLE)) {
      mensagemPopupEdicao('Sua conta não tem permissão para deletar este pop-up.', true); return;
    }
    const p = popupEmEdicao, id = String(p.id || '');
    const nome = p.nome || id;
    const confirmacao = p.original
      ? 'Deletar o pop-up "' + nome + '"? Ele deixará de aparecer no mapa. Os elementos originais do arquivo-base serão preservados para que a restauração seja possível.'
      : 'Deletar o pop-up "' + nome + '"? Os quadradinhos, paredes, corredores e botões associados serão retirados dos dados ativos. Você poderá recuperar tudo pelo histórico nas próximas 100 atualizações.';
    if (!window.confirm(confirmacao)) return;
    const botao = $('ifm-edit-popup-delete');
    botao.disabled = true; botao.textContent = 'Deletando…';
    try {
      const escalas = lerEscalasPopups();
      const gatilhos = lerGatilhosPopups();
      const elementos = lerElementosSalvos();
      if (p.original) {
        let excluidos = {};
        try { excluidos = JSON.parse(localStorage.getItem(IFM_POPUP_DELETED_KEY) || '{}') || {}; } catch (_) {}
        excluidos[id] = true;
        localStorage.setItem(IFM_POPUP_DELETED_KEY, JSON.stringify(excluidos));
      } else {
        if (!(elementos.popup || []).some(item => item && item.id === id)) {
          throw new Error('O pop-up já não existe nos dados atuais.');
        }
        elementos.popup = elementos.popup.filter(item => !item || item.id !== id);
      }
      // O pop-up e todos os seus elementos internos saem do estado ativo.
      // O histórico guarda o snapshot no servidor para permitir a recuperação.
      ['parede','corredor'].forEach(tipo => {
        elementos[tipo] = (elementos[tipo] || []).filter(item => !item || item.popup !== id);
      });
      localStorage.setItem(ELEMENTOS_CHAVE, JSON.stringify(elementos));
      let salas = {};
      try { salas = JSON.parse(localStorage.getItem('ifm-admin-room-overrides') || '{}') || {}; } catch (_) {}
      Object.keys(salas).forEach(chave => {
        const sala = salas[chave];
        if (!sala || !sala.posicoes) return;
        Object.keys(sala.posicoes).forEach(tipo => {
          if (!Array.isArray(sala.posicoes[tipo])) return;
          sala.posicoes[tipo] = sala.posicoes[tipo].filter(posicao => !posicao || posicao.popup !== id);
        });
      });
      localStorage.setItem('ifm-admin-room-overrides', JSON.stringify(salas));
      window.dispatchEvent(new CustomEvent('ifm:dynamic-popups-updated'));
      delete escalas[id]; delete gatilhos[id];
      localStorage.setItem(IFM_POPUP_SCALE_KEY, JSON.stringify(escalas));
      localStorage.setItem(IFM_POPUP_TRIGGER_KEY, JSON.stringify(gatilhos));
      if (p.original) window.dispatchEvent(new CustomEvent('ifm:popup-triggers-updated'));
      await window.IFM_syncNow();
      popupEmEdicao = null;
      mensagemHistorico('Pop-up "' + nome + '" deletado. O registro de recuperação foi enviado ao histórico.', false);
      mostrarTelaPopupLista();
      window.alert('Pop-up deletado e sincronizado. Para recuperá-lo, use o botão "Recuperar pop-up" no histórico de atualizações.');
    } catch (erro) {
      mensagemPopupEdicao('Não foi possível concluir a exclusão/sincronização: ' + erro.message, true);
      botao.disabled = false; botao.textContent = 'Deletar pop-up';
    }
  });
  ['ifm-edit-popup-x','ifm-edit-popup-y','ifm-edit-popup-trigger-width','ifm-edit-popup-trigger-height'].forEach(id => $(id).addEventListener('input', atualizarPreviaEdicaoPopup));
  $('ifm-edit-popup-floor').addEventListener('change', () => { atualizarPreviaEdicaoPopup(); atualizarPreviaConteudoPopup(); });
  ['ifm-edit-popup-scale-x','ifm-edit-popup-scale-y','ifm-edit-popup-width','ifm-edit-popup-height'].forEach(id => $(id).addEventListener('input', atualizarPreviaConteudoPopup));
  $('ifm-edit-popup-anchor-grid').addEventListener('click', e => {
    const b = e.target.closest('button[data-anchor]'); if (!b) return;
    selecionarAncoraPopupEdicao(b.dataset.anchor); atualizarPreviaConteudoPopup();
  });
  $('ifm-popup-edit-form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!popupEmEdicao || !['admin','editor'].includes(window.IFM_AUTH_ROLE)) { mensagemPopupEdicao('Sua conta não tem permissão para editar este pop-up.', true); return; }
    const x = Number($('ifm-edit-popup-x').value), y = Number($('ifm-edit-popup-y').value);
    const botaoLargura = Number($('ifm-edit-popup-trigger-width').value), botaoAltura = Number($('ifm-edit-popup-trigger-height').value);
    const largura = Number($('ifm-edit-popup-width').value), altura = Number($('ifm-edit-popup-height').value);
    if (![x,y,botaoLargura,botaoAltura,largura,altura].every(Number.isFinite) ||
        x < 0 || x > 100 || y < 0 || y > 100 ||
        botaoLargura < 0.1 || botaoLargura > 100 || botaoAltura < 0.1 || botaoAltura > 100 ||
        largura < 160 || largura > 1200 || altura < 140 || altura > 1200) {
      mensagemPopupEdicao('Use X/Y entre 0 e 100%, botão entre 0,1 e 100% e janela entre 160–1200 × 140–1200 px.', true); return;
    }
    const scales = lerEscalasPopups();
    scales[popupEmEdicao.id] = { scaleX:limitarEscalaPopup($('ifm-edit-popup-scale-x').value), scaleY:limitarEscalaPopup($('ifm-edit-popup-scale-y').value), anchor:ancoraPopupEdicao(), widthPx:largura, heightPx:altura };
    localStorage.setItem(IFM_POPUP_SCALE_KEY, JSON.stringify(scales));
    if (popupEmEdicao.original) {
      const triggers = lerGatilhosPopups();
      triggers[popupEmEdicao.id] = { x,y,botaoLargura,botaoAltura,andar:$('ifm-edit-popup-floor').value };
      localStorage.setItem(IFM_POPUP_TRIGGER_KEY, JSON.stringify(triggers));
      window.dispatchEvent(new CustomEvent('ifm:popup-triggers-updated'));
    } else {
      const all = lerElementosSalvos(), idx = all.popup.findIndex(p => p && p.id === popupEmEdicao.id);
      if (idx < 0) { mensagemPopupEdicao('O pop-up foi removido enquanto você o editava.', true); return; }
      all.popup[idx] = { ...all.popup[idx], nome:$('ifm-edit-popup-name').value.trim(), andar:$('ifm-edit-popup-floor').value, x,y,botaoLargura,botaoAltura,largura,altura };
      localStorage.setItem(ELEMENTOS_CHAVE, JSON.stringify(all));
      window.dispatchEvent(new CustomEvent('ifm:dynamic-popups-updated'));
    }
    try {
      await window.IFM_syncNow();
      mensagemPopupEdicao('Alterações do pop-up sincronizadas com os demais dispositivos.');
    } catch (erro) { mensagemPopupEdicao('Alterações salvas apenas neste dispositivo. Não foi possível sincronizar: ' + erro.message, true); }
  });

  function mensagemFabrica(texto, erro) {
    const el = $('ifm-factory-message');
    el.textContent = texto || '';
    el.classList.toggle('ifm-oculto', !texto);
    el.classList.toggle('erro', !!erro);
    el.setAttribute('role', erro ? 'alert' : 'status');
  }
  $('ifm-factory-reset').addEventListener('click', () => {
    if (window.IFM_AUTH_ROLE !== 'admin') { mensagem('Somente administradores podem restaurar as configurações de fábrica.', 'erro'); return; }
    $('ifm-factory-phrase').value = '';
    mensagemFabrica('');
    mostrar('ifm-factory-screen');
  });
  $('ifm-factory-confirm').addEventListener('click', async () => {
    if (window.IFM_AUTH_ROLE !== 'admin') { mensagem('Somente administradores podem restaurar as configurações de fábrica.', 'erro'); return; }
    if ($('ifm-factory-phrase').value.trim() !== 'eu estou ciente dos riscos e falei com os outros administradores, por fim concordamos em restaurar o site às configurações de fábrica, o que significa fazer ele voltar a ser o que era em 2026') {
      mensagemFabrica('Digite a frase completa, exatamente como foi solicitada, para confirmar.', true);
      return;
    }
    if (!window.confirm('Última confirmação: todas as alterações administrativas compartilhadas serão descartadas para todos os dispositivos. Deseja continuar?')) return;
    const b = $('ifm-factory-confirm'); b.disabled = true; b.textContent = 'Restaurando…';
    try {
      await window.IFM_restoreFactoryState();
      localStorage.removeItem('ifm-admin-room-overrides');
      localStorage.removeItem('ifm-admin-map-elements');
      localStorage.removeItem('ifm-admin-popup-scales');
      localStorage.removeItem('ifm-admin-popup-triggers');
      localStorage.removeItem('ifm-admin-popup-deleted');
      window.alert('Configurações-base do IFMA 2026 restauradas. O site será recarregado.');
      location.reload();
    } catch (e) {
      mensagemFabrica('Não foi possível restaurar: ' + e.message, true);
      b.disabled = false; b.textContent = 'Confirmar restauração';
    }
  });
  $('ifm-admin-close').addEventListener('click', tentarFechar);
  $('ifm-admin-back').addEventListener('click', voltar);
  panel.addEventListener('mousedown', e => { if (e.target === panel) tentarFechar(); });
  
  panel.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); tentarFechar(); return; }
    if (e.key !== 'Tab') return;
    const foc = [...$('ifm-admin-card').querySelectorAll('button,input,select,textarea,summary,[tabindex="0"]')].filter(el => !el.disabled && el.offsetParent !== null);
    if (!foc.length) return;
    const p = foc[0], u = foc[foc.length - 1];
    if (e.shiftKey && (document.activeElement === p || document.activeElement === $('ifm-admin-title'))) { e.preventDefault(); u.focus(); }
    else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); }
  });

  // Botão "Editar salas": escondido enquanto uma sala está destacada no mapa
  // (o botão "Voltar ao normal" aparece). Só mexe no estilo quando o estado muda,
  // pra não disparar o próprio observer em loop.
  function sincronizarBotao() {
    if (panel.classList.contains('aberto')) return;
    const b = $('btnVoltarNormal');
    const destacada = !!b && getComputedStyle(b).display !== 'none';
    const alvo = destacada ? 'none' : 'inline-flex';
    if (editBtn.style.display !== alvo) editBtn.style.display = alvo;
  }
  new MutationObserver(sincronizarBotao).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
  window.addEventListener('pageshow', sincronizarBotao);
  sincronizarBotao();

  /* ---------- Editor reutilizável de corredores e paredes ---------- */
  // Tudo que este editor salva fica no localStorage ('ifm-admin-map-elements'); os
  // arquivos do mapa (quadradinhos_*.js e paredes_*.js) leem essa mesma chave ao
  // desenhar. Os IDs dos elementos originais vêm da posição no array do arquivo-fonte
  // (ex.: "corredor-original-terreo-3") — é por eles que o mapa sabe qual elemento foi
  // editado ou deletado, por isso renomear não deixa referência órfã.
  const ELEMENTOS_CHAVE = 'ifm-admin-map-elements';
  const ESPESSURA_PADRAO = 1.2;   // espessura que o mapa usa para corredores criados aqui
  const ELEMENTO_PLURAL = { corredor: 'corredores', parede: 'paredes' };
  let elementoTipo = '', elementoModo = '', elementoLista = [], elementoEmForm = false;

  function lerElementosSalvos() {
    try {
      const p = JSON.parse(localStorage.getItem(ELEMENTOS_CHAVE) || '{}') || {};
      return { corredor: Array.isArray(p.corredor) ? p.corredor : [], parede: Array.isArray(p.parede) ? p.parede : [], popup: Array.isArray(p.popup) ? p.popup : [] };
    } catch (_) { return { corredor: [], parede: [], popup: [] }; }   // armazenamento corrompido: não impede abrir o editor
  }
  function gravarElementosSalvos(todos) { const atual = lerElementosSalvos(); localStorage.setItem(ELEMENTOS_CHAVE, JSON.stringify({ ...todos, popup: Array.isArray(todos.popup) ? todos.popup : atual.popup })); }
  const novoIdElemento = tipo => 'ifm-' + tipo + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);

  // Elementos dos arquivos-fonte + alterações locais.
  function storageElementos() {
    const src = D && Object.keys(D).length ? D : (window.IFMAdminSource || {});
    const base = { corredor: [], parede: [] };
    // No mapa, um corredor é um retângulo (w × h). Aqui ele vira "comprimento" (o lado maior),
    // "espessura" (o lado menor) e direção — guardar a espessura evita achatar o retângulo
    // numa faixa fina ao salvar.
    const addCorredores = (arr, andar, prefixo) => (arr || []).forEach((o, i) => {
      if (!o || o.cor !== 'escura') return;
      const horizontal = Number(o.w) >= Number(o.h);
      base.corredor.push({
        id: `corredor-original-${prefixo}-${i}`, nome: o.nome || `Corredor ${i + 1}`, andar,
        x: Number(o.x) || 0, y: Number(o.y) || 0,
        comprimento: Number(horizontal ? o.w : o.h) || 1,
        espessura: Number(horizontal ? o.h : o.w) || ESPESSURA_PADRAO,
        direcao: horizontal ? 'h' : 'v', origem: 'original', indiceOriginal: i, fonte: prefixo
      });
    });
    addCorredores(src.salasTerreo, 'terreo', 'terreo');
    addCorredores(src.salasPrimeiroAndar, 'primeiro', 'primeiro');
    // Corredores dentro dos recortes (pop-ups) do térreo. O índice é a posição no array do recorte
    // (igual a `_ifmIdx` em quadradinhos_recortes_terreo.js), contando também as salas.
    Object.keys(src.quadradinhosDosPopups || {}).forEach(popup => {
     const usados = {};   // vários "corredor" no mesmo recorte: numera para dar para distinguir na lista
     (src.quadradinhosDosPopups[popup] || []).forEach((o, i) => {
      if (!o || o.cor !== 'escura') return;
      const horizontal = Number(o.w) >= Number(o.h);
      const nomeBase = o.nome || 'Corredor';
      usados[nomeBase] = (usados[nomeBase] || 0) + 1;
      base.corredor.push({
        id: `corredor-original-popup-${popup}-${i}`, nome: usados[nomeBase] > 1 ? `${nomeBase} (${usados[nomeBase]})` : nomeBase, andar: 'terreo', popup,
        x: Number(o.x) || 0, y: Number(o.y) || 0,
        comprimento: Number(horizontal ? o.w : o.h) || 1,
        espessura: Number(horizontal ? o.h : o.w) || ESPESSURA_PADRAO,
        direcao: horizontal ? 'h' : 'v', origem: 'original', indiceOriginal: i, fonte: 'popup'
      });
     });
    });
    (src.paredesTerreo || []).forEach((o, i) => base.parede.push({ ...o, id: `parede-original-terreo-${i}`, nome: `Parede do térreo ${i + 1}`, andar: 'terreo', origem: 'original', indiceOriginal: i, fonte: 'terreo' }));
    (src.paredesPrimeiroAndar || []).forEach((o, i) => base.parede.push({ ...o, id: `parede-original-primeiro-${i}`, nome: `Parede do 1º andar ${i + 1}`, andar: 'primeiro', origem: 'original', indiceOriginal: i, fonte: 'primeiro' }));
    Object.keys(src.paredesDosPopups || {}).forEach(popup => (src.paredesDosPopups[popup] || []).forEach((o, i) => base.parede.push({ ...o, id: `parede-original-popup-${popup}-${i}`, nome: `Parede ${i + 1} — ${popupRotulo(popup)}`, andar: 'terreo', popup, origem: 'original', indiceOriginal: i, fonte: 'popup' })));

    const saved = lerElementosSalvos();
    const juntar = tipo => {
      const mapa = new Map(base[tipo].map(o => [o.id, o]));
      saved[tipo].forEach(o => { if (o && o.id) mapa.set(o.id, { ...(mapa.get(o.id) || {}), ...o }); });
      return [...mapa.values()].filter(o => !o._deleted);
    };
    return { corredor: juntar('corredor'), parede: juntar('parede') };
  }

  // Redesenha o mapa da página aberta com o que acabou de ser salvo. Antes o evento
  // "ifm-admin-elements-updated" era disparado, mas ninguém escutava: a mudança só
  // aparecia depois de recarregar a página.
  function atualizarMapa() {
    ['desenharSalasTerreo', 'desenharParedesTerreo', 'desenharSalasPrimeiroAndar', 'desenharParedesPrimeiroAndar'].forEach(nome => {
      if (typeof window[nome] === 'function') { try { window[nome](); } catch (_) { /* um mapa que falha não deve travar o editor */ } }
    });
  }
  window.addEventListener('ifm-admin-elements-updated', atualizarMapa);

  // Mensagem própria do editor: a de baixo (#ifm-admin-message) fica no rodapé, que
  // some nesta tela — por isso o aviso "Elemento salvo" nunca aparecia.
  function elementoAviso(texto, tipoMsg, focar) {
    const m = $('ifm-element-msg');
    m.className = tipoMsg || '';
    m.classList.toggle('ifm-oculto', !texto);
    m.setAttribute('role', tipoMsg === 'erro' ? 'alert' : 'status');
    m.textContent = texto || '';
    if (texto && focar) m.focus();
  }
  const elementoTitulo = (titulo, sub) => { $('ifm-admin-title').textContent = titulo; $('ifm-admin-sub').textContent = sub; };

  function abrirElementos(tipo, modoEl) {
    elementoTipo = tipo; elementoModo = modoEl;
    elFiltro = { local: '', popup: '', q: '' };
    elementoLista = storageElementos()[tipo] || [];
    ['ifm-admin-menu', 'ifm-admin-search', 'ifm-admin-form', 'ifm-admin-rodape'].forEach(id => $(id).classList.add('ifm-oculto'));
    let el = $('ifm-element-editor');
    if (!el) {
      el = document.createElement('div'); el.id = 'ifm-element-editor';
      el.innerHTML = '<div id="ifm-element-msg" class="ifm-oculto" tabindex="-1" role="status"></div><div id="ifm-element-corpo"></div>';
      $('ifm-admin-corpo').appendChild(el);
    }
    el.classList.remove('ifm-oculto');
    telaAtual = 'ifm-element-editor';
    elementoAviso('');
    if (modoEl === 'edit') elementoListar();
    else elementoFormulario({ nome: '', andar: location.pathname.indexOf('primeiro_andar') >= 0 ? 'primeiro' : 'terreo', x: 10, y: 10, comprimento: 5, espessura: ESPESSURA_PADRAO, direcao: 'h' }, -1);
    $('ifm-admin-corpo').scrollTop = 0;
    $('ifm-admin-title').focus();
  }

  // Filtros da lista (guardados enquanto o editor está aberto, para não zerarem ao voltar do formulário).
  let elFiltro = { local: '', popup: '', q: '' };
  // Onde o elemento fica: térreo (mapa geral), 1º andar ou um recorte/pop-up do térreo.
  const andarDoPopup = id => { const p = registroPopup(id); return p ? p.andar : 'terreo'; };
  const localDoElemento = it => it.popup ? { k: 'popup', rot: 'Pop-up · ' + popupRotulo(it.popup), andar: andarDoPopup(it.popup) }
    : it.andar === 'primeiro' ? { k: 'primeiro', rot: '1º andar', andar: 'primeiro' } : { k: 'terreo', rot: 'Térreo', andar: 'terreo' };

  function elementoListar() {
    elementoEmForm = false;
    const rotulo = elementoTipo, ehParede = rotulo === 'parede', corpo = $('ifm-element-corpo');
    elementoTitulo('Editar ' + ELEMENTO_PLURAL[rotulo], 'Busque e escolha ' + (ehParede ? 'a parede que será editada.' : 'o corredor que será editado.'));
    configurarVoltar('Voltar ao menu');
    corpo.innerHTML = '';
    $('ifm-admin-corpo').scrollTop = 0;
    const cont = k => elementoLista.filter(it => localDoElemento(it).k === k).length;

    const linha = document.createElement('div'); linha.className = 'ifm-busca-linha';
    const lb = document.createElement('label'); lb.className = 'ifm-campo'; lb.style.flex = '1 1 220px';
    const sp = document.createElement('span'); sp.textContent = ehParede ? 'Nome da parede' : 'Nome do corredor';
    const busca = document.createElement('input'); busca.type = 'search'; busca.autocomplete = 'off'; busca.value = elFiltro.q;
    busca.placeholder = 'Digite o nome ou o local…';
    lb.append(sp, busca); linha.appendChild(lb);

    const filtros = document.createElement('div'); filtros.className = 'ifm-filtros'; filtros.setAttribute('role', 'group'); filtros.setAttribute('aria-label', 'Filtrar por local'); filtros.style.marginBottom = '12px';
    const opcoes = [['', rotulo === 'parede' ? 'Todas' : 'Todos', elementoLista.length], ['terreo', 'Térreo', cont('terreo')], ['primeiro', '1º andar', cont('primeiro')], ['popup', 'Pop-ups', cont('popup')]];
    opcoes.forEach(([k, rot, n]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ifm-chip'; b.dataset.local = k; b.textContent = rot + ' (' + n + ')';
      filtros.appendChild(b);
    });

    // Recorte específico (paredes e corredores).
    let selRecorte = null, boxRecorte = null;
    {
      boxRecorte = document.createElement('label'); boxRecorte.className = 'ifm-campo'; boxRecorte.style.marginBottom = '12px';
      const sr = document.createElement('span'); sr.textContent = 'Pop-up específico';
      selRecorte = document.createElement('select');
      const op0 = document.createElement('option'); op0.value = ''; op0.textContent = 'Todos os pop-ups'; selRecorte.appendChild(op0);
      const vistos = new Map();
      popupsDisponiveis().forEach(k => vistos.set(popupId(k), { chave: k, n: 0 }));
      elementoLista.forEach(it => { if (it.popup) { const id = popupId(it.popup); if (!vistos.has(id)) vistos.set(id, { chave: it.popup, n: 0 }); vistos.get(id).n++; } });
      [...vistos.values()].sort((a, b) => popupRotulo(a.chave).localeCompare(popupRotulo(b.chave), 'pt-BR')).forEach(v => {
        const op = document.createElement('option'); op.value = v.chave; op.textContent = popupRotulo(v.chave) + ' (' + v.n + ')'; selRecorte.appendChild(op);
      });
      selRecorte.value = elFiltro.popup;
      boxRecorte.append(sr, selRecorte);
    }

    const contagem = document.createElement('p'); contagem.className = 'ifm-contagem'; contagem.setAttribute('aria-live', 'polite');
    const ul = document.createElement('ul'); ul.className = 'ifm-lista';
    corpo.append(linha, filtros);
    if (boxRecorte) corpo.appendChild(boxRecorte);
    corpo.append(contagem, ul);

    const desenharLista = () => {
      filtros.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.local === elFiltro.local)));
      if (selRecorte) selRecorte.value = elFiltro.popup;
      const q = norm(elFiltro.q);
      const itens = elementoLista.map((it, i) => ({ it, i })).filter(({ it }) => {
        const l = localDoElemento(it);
        if (elFiltro.local && l.k !== elFiltro.local) return false;
        if (elFiltro.popup && popupId(it.popup || '') !== popupId(elFiltro.popup)) return false;
        return !q || norm((it.nome || '') + ' ' + l.rot).includes(q);
      });
      ul.innerHTML = '';
      contagem.textContent = itens.length === 1 ? '1 resultado' : itens.length + ' resultados';
      if (!itens.length) { const li = document.createElement('li'); li.className = 'ifm-vazio'; li.textContent = 'Nenhum ' + rotulo + ' encontrado.'; ul.appendChild(li); }
      itens.forEach(({ it, i }) => {
        const li = document.createElement('li'), b = document.createElement('button');
        b.type = 'button'; b.className = 'ifm-sala';
        const n = document.createElement('span'); n.className = 'ifm-sala-nome'; n.textContent = it.nome || (rotulo + ' ' + (i + 1));
        const l = localDoElemento(it);
        const t = document.createElement('span'); t.className = 'ifm-tag ifm-tag-' + l.k; t.textContent = l.rot;
        b.append(n, t);
        b.addEventListener('click', () => { elementoFormulario(it, i); $('ifm-admin-title').focus(); });   // i = posição na lista completa (o formulário usa esse índice)
        li.appendChild(b); ul.appendChild(li);
      });
    };
    busca.addEventListener('input', () => { elFiltro.q = busca.value; desenharLista(); });
    filtros.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      elFiltro.local = b.dataset.local;
      if (elFiltro.local !== 'popup') elFiltro.popup = '';
      desenharLista();
    });
    if (selRecorte) selRecorte.addEventListener('change', () => {
      elFiltro.popup = selRecorte.value;
      elFiltro.local = selRecorte.value ? 'popup' : (elFiltro.local === 'popup' ? '' : elFiltro.local);
      desenharLista();
    });
    desenharLista();
  }

  function elementoFormulario(it, indice) {
    const tipo = elementoTipo, ehCorredor = tipo === 'corredor', ehEdicao = elementoModo === 'edit' && indice >= 0;
    elementoEmForm = true;
    elementoTitulo((ehEdicao ? 'Editar ' : 'Criar ') + tipo, ehEdicao ? 'As alterações só valem depois de salvar.' : 'Preencha os dados do novo ' + tipo + '.');
    configurarVoltar(ehEdicao ? 'Voltar para a lista' : 'Voltar ao menu');
    const corpo = $('ifm-element-corpo');
    corpo.innerHTML = '';
    $('ifm-admin-corpo').scrollTop = 0;   // senão o formulário abria rolado, herdando a posição da lista
    const dica = document.createElement('p'); dica.className = 'ifm-dica';
    dica.textContent = 'As alterações são sincronizadas com o Supabase para aparecerem nos demais dispositivos. X e Y (canto superior esquerdo), comprimento' + (ehCorredor ? ' e espessura' : '') + ' são porcentagens do mapa.';
    const opcoesPopup = popupsDisponiveis().map(k => { const andarPopup = andarDoPopup(k); return '<option value="' + esc(k) + '" data-andar="' + andarPopup + '">' + esc(popupRotulo(k)) + '</option>'; }).join('');
    const form = document.createElement('form'); form.noValidate = true;
    form.innerHTML =
      '<div class="ifm-geo-corpo"><div class="ifm-prev-caixa" id="ifm-element-prev"></div><div class="ifm-geo-campos">' +
      '<fieldset class="ifm-bloco"><legend>Identificação e posição</legend><div class="ifm-grade largo">' +
        '<label class="ifm-campo" style="grid-column:1/-1"><span>Nome</span><input name="nome" type="text" required></label>' +
        '<label class="ifm-campo"><span>Andar</span><select name="andar"><option value="terreo">Térreo</option><option value="primeiro">1º andar</option></select></label>' +
        '<label class="ifm-campo"><span>X (%)</span><input name="x" type="number" step="any" required></label>' +
        '<label class="ifm-campo"><span>Y (%)</span><input name="y" type="number" step="any" required></label>' +
        '<label class="ifm-campo"><span>Comprimento (%)</span><input name="comprimento" type="number" min="0.1" step="any" required></label>' +
        (ehCorredor ? '<label class="ifm-campo"><span>Espessura (%)</span><input name="espessura" type="number" min="0.1" step="any" required></label>' : '') +
        '<label class="ifm-campo"><span>Direção do comprimento</span><select name="direcao"><option value="h">Horizontal</option><option value="v">Vertical</option></select></label>' +
        '<label class="ifm-campo" id="ifm-popup-location-field" style="grid-column:1/-1"><span>Pop-up (opcional)</span><select name="popup"><option value="">Mapa geral / andar</option>' + opcoesPopup + '</select></label>' +
      '</div></fieldset></div></div>' +
      '<div class="ifm-rodape-botoes" style="margin-top:14px"><button class="ifm-btn ifm-verde" type="submit">Salvar</button>' +
        (ehEdicao ? '<button class="ifm-btn ifm-perigo" type="button" data-acao="deletar">Deletar ' + tipo + '</button>' : '') + '</div>';
    corpo.append(dica, form);
    const campo = nome => form.querySelector('[name="' + nome + '"]');
    Object.keys(it).forEach(k => { const c = campo(k); if (c) c.value = it[k]; });
    const campoPopup = campo('popup'), campoAndar = campo('andar'), campoPopupWrap = $('ifm-popup-location-field');
    const atualizarCampoPopup = () => {
      const andarAtual = campoAndar.value;
      const valorAtual = campoPopup.value;
      const opcoesValidas = [...campoPopup.options].filter(op => !op.value || op.dataset.andar === andarAtual);
      const valorPreservado = opcoesValidas.some(op => op.value === valorAtual) ? valorAtual : '';
      campoPopup.replaceChildren(...opcoesValidas);
      campoPopup.value = valorPreservado;
      campoPopup.disabled = !popupsDisponiveis().some(k => andarDoPopup(k) === andarAtual);
      campoPopupWrap.hidden = false;
      campoPopupWrap.querySelector('span').textContent = 'Pop-up (somente do andar selecionado)';
    };
    atualizarCampoPopup();
    campoAndar.addEventListener('change', () => { atualizarCampoPopup(); atualizarPrev(); });
    // Elemento que vem do arquivo-fonte só é desenhado no lugar de origem: trocar de recorte não o moveria.
    if (ehEdicao && it.origem === 'original' && campo('popup')) {
      campo('popup').disabled = true;
      campo('popup').title = 'O pop-up de um elemento original não pode ser trocado. Crie um novo no outro pop-up.';
    }

    // Miniatura do mapa com o elemento em verde; acompanha o que é digitado.
    const atualizarPrev = () => {
      const n = nome => parseFloat(campo(nome).value);
      const popup = campo('popup') ? campo('popup').value : '';
      montarMiniatura($('ifm-element-prev'), miniaturaDoElemento(tipo, {
        x: n('x'), y: n('y'), comprimento: n('comprimento'), espessura: ehCorredor ? n('espessura') : 0,
        direcao: campo('direcao').value, andar: campo('andar').value, popup
      }, it.id));
    };
    atualizarPrev();

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const botaoSalvar = form.querySelector('button[type="submit"]');
      if (botaoSalvar.disabled) return;
      const v = {};
      ['nome', 'andar', 'direcao', 'popup'].forEach(k => { const c = campo(k); if (c) v[k] = c.value.trim(); });
      const numericos = ['x', 'y', 'comprimento'].concat(ehCorredor ? ['espessura'] : []);
      numericos.forEach(k => { v[k] = parseFloat(campo(k).value); });
      const ruins = numericos.filter(k => !Number.isFinite(v[k]) || ((k === 'comprimento' || k === 'espessura') && v[k] <= 0));
      if (!v.nome || ruins.length) {
        if (!v.nome) campo('nome').setAttribute('aria-invalid', 'true');
        ruins.forEach(k => campo(k).setAttribute('aria-invalid', 'true'));
        elementoAviso('Preencha o nome e use números válidos (comprimento e espessura maiores que zero).', 'erro');
        const ruim = form.querySelector('[aria-invalid=true]'); if (ruim) ruim.focus();
        return;
      }
      if (v.popup && andarDoPopup(v.popup) !== v.andar) {
        elementoAviso('O pop-up selecionado não pertence ao andar escolhido. Selecione um pop-up do mesmo andar ou deixe a opção de mapa geral.', 'erro');
        campo('popup').focus();
        return;
      }
      const todos = lerElementosSalvos();
      if (ehEdicao) {
        const atual = elementoLista[indice];
        v.id = atual.id || novoIdElemento(tipo);
        v.origem = atual.origem || 'local';
        if (v.origem === 'original') v._editedLocal = true;   // é isto que faz o mapa trocar o elemento do arquivo pelo editado
        ['indiceOriginal', 'fonte'].forEach(k => { if (atual[k] !== undefined) v[k] = atual[k]; });
        const pos = todos[tipo].findIndex(x => x.id === v.id);
        if (pos >= 0) todos[tipo][pos] = v; else todos[tipo].push(v);
      } else {
        v.id = novoIdElemento(tipo); v.origem = 'local';
        todos[tipo].push(v);
      }
      try { gravarElementosSalvos(todos); }
      catch (_) { elementoAviso('Não foi possível salvar: o armazenamento do navegador pode estar cheio ou bloqueado.', 'erro', true); return; }
      botaoSalvar.disabled = true;
      botaoSalvar.textContent = 'Sincronizando…';
      elementoLista = storageElementos()[tipo];
      window.dispatchEvent(new Event('ifm-admin-elements-updated'));
      try {
        if (typeof window.IFM_syncNow !== 'function') throw new Error('A conexão de sincronização não foi carregada. Recarregue o site e tente novamente.');
        await window.IFM_syncNow();
        elementoLista = storageElementos()[tipo];
        if (ehEdicao) elementoListar();
        else elementoFormulario({ nome: '', andar: v.andar, x: 10, y: 10, comprimento: 5, espessura: ESPESSURA_PADRAO, direcao: 'h' }, -1);
        elementoAviso('Elemento salvo e sincronizado com o Supabase. Ele ficará disponível nos demais dispositivos após a atualização do mapa.', 'ok', true);
      } catch (erro) {
        elementoLista = storageElementos()[tipo];
        elementoListar();
        elementoAviso('O elemento foi salvo apenas neste navegador. Não foi possível sincronizar com o Supabase: ' + (erro && erro.message ? erro.message : String(erro)), 'erro', true);
      } finally {
        botaoSalvar.disabled = false;
        botaoSalvar.textContent = 'Salvar';
      }
    });
    form.addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); atualizarPrev(); });

    const del = form.querySelector('[data-acao=deletar]');
    if (del) del.addEventListener('click', async () => {
      if (!window.confirm('Você tem certeza que quer deletar esse elemento?')) return;
      const alvo = elementoLista[indice];
      const todos = lerElementosSalvos();
      todos[tipo] = todos[tipo].filter(x => x.id !== alvo.id);
      if (alvo.origem === 'original') todos[tipo].push({ ...alvo, _deleted: true });   // original não some do arquivo: o mapa só deixa de desenhá-lo
      try { gravarElementosSalvos(todos); }
      catch (_) { elementoAviso('Não foi possível deletar: o armazenamento do navegador pode estar cheio ou bloqueado.', 'erro', true); return; }
      elementoLista = storageElementos()[tipo];
      window.dispatchEvent(new Event('ifm-admin-elements-updated'));
      try {
        if (typeof window.IFM_syncNow !== 'function') throw new Error('A conexão de sincronização não foi carregada.');
        await window.IFM_syncNow();
        elementoListar();
        elementoAviso('Elemento deletado e alteração sincronizada com o Supabase.', 'ok', true);
      } catch (erro) {
        elementoListar();
        elementoAviso('O elemento foi removido apenas neste navegador. Não foi possível sincronizar a exclusão: ' + (erro && erro.message ? erro.message : String(erro)), 'erro', true);
      }
    });
  }

  [['ifm-edit-corridor', 'corredor', 'edit'], ['ifm-create-corridor', 'corredor', 'create'],
   ['ifm-edit-wall', 'parede', 'edit'], ['ifm-create-wall', 'parede', 'create']].forEach(([id, tipo, m]) => {
    $(id).addEventListener('click', async () => {
      try { const r = await carregarFontes(); D = r.dados; avisoParcial = r.parcial; } catch (_) { /* abre mesmo assim, só com o que já foi lido */ }
      abrirElementos(tipo, m);
    });
  });

  /* ---------- Menu e busca ---------- */
  $('ifm-edit-existing').addEventListener('click', () => {
    modo = 'edit';
    mostrar('ifm-admin-search');
    $('ifm-room-search').value = '';
    filtroAndar = '';
    atualizarFiltros();
    renderResultados();
    $('ifm-room-search').focus();
  });
  $('ifm-create-new').addEventListener('click', () => {
    modo = 'create'; sala = null;
    abrirFormulario(null);
  });
  function atualizarFiltros() {
    const totalTerreo = salas.filter(r => r.andares.includes('terreo')).length;
    const totalPrimeiro = salas.filter(r => r.andares.includes('primeiro')).length;
    $('ifm-filtros').querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.andar === filtroAndar));
      const n = b.dataset.andar === 'terreo' ? totalTerreo : b.dataset.andar === 'primeiro' ? totalPrimeiro : salas.length;
      const rot = b.dataset.andar === 'terreo' ? 'Térreo' : b.dataset.andar === 'primeiro' ? '1º andar' : 'Todas';
      b.textContent = rot + ' (' + n + ')';
      b.classList.toggle('ifm-chip-terreo', b.dataset.andar === 'terreo');
      b.classList.toggle('ifm-chip-primeiro', b.dataset.andar === 'primeiro');
    });
  }
  $('ifm-filtros').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filtroAndar = b.dataset.andar; atualizarFiltros(); renderResultados(); });
  $('ifm-room-search').addEventListener('input', renderResultados);

  function renderResultados() {
    const ul = $('ifm-room-results'), cont = $('ifm-room-count');
    ul.innerHTML = '';
    if (!indicePronto) { cont.textContent = ''; ul.innerHTML = '<li class="ifm-vazio">Carregando salas…</li>'; carregarFontes().then(() => { if (indicePronto) { atualizarFiltros(); renderResultados(); } }); return; }
    const q = norm($('ifm-room-search').value);
    const lista = salas.filter(r => (!filtroAndar || r.andares.includes(filtroAndar)) && (!q || (r.chave + ' ' + norm(r.dados && r.dados.local)).includes(q)));
    if (q) lista.sort((a, b) => (b.chave.includes(q) - a.chave.includes(q)) || (b.chave.startsWith(q) - a.chave.startsWith(q)));
    cont.textContent = lista.length + (lista.length === 1 ? ' sala encontrada' : ' salas encontradas') + (avisoParcial ? ' — atenção: parte dos dados do mapa não pôde ser lida (abra o site por http, não por arquivo).' : '');
    if (!lista.length) { ul.innerHTML = '<li class="ifm-vazio">Nenhuma sala encontrada.</li>'; return; }
    lista.forEach(r => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.className = 'ifm-sala';
      const n = document.createElement('span'); n.className = 'ifm-sala-nome'; n.textContent = r.nome; b.appendChild(n);
      r.andares.forEach(a => { const t = document.createElement('span'); t.className = 'ifm-tag ifm-tag-' + a; t.textContent = a === 'terreo' ? 'Térreo' : '1º andar'; b.appendChild(t); });
      b.addEventListener('click', () => { modo = 'edit'; sala = r; abrirFormulario(r); });
      li.appendChild(b); ul.appendChild(li);
    });
  }

  /* ---------- Formulário ---------- */
  function abrirFormulario(r) {
    modelo = modeloDe(r);
    idx = {};
    ORDEM_CATS.forEach(c => { idx[c] = 0; });
    $('ifm-admin-form').querySelectorAll('[data-f]').forEach(el => { el.value = modelo[el.dataset.f]; el.removeAttribute('aria-invalid'); });
    abaAtual = (r && r.andares[0]) || 'terreo';
    renderHoras();
    renderGeo();
    // A "foto" para detectar mudanças é tirada só agora: renderHoras() acrescenta uma
    // linha de horário em branco ao modelo, e antes disso o formulário já nascia "alterado"
    // (aparecia o aviso de alterações não salvas sem o usuário ter mexido em nada).
    original = JSON.stringify(modelo);
    mostrar('ifm-admin-form');
    $('ifm-admin-form').querySelectorAll('textarea').forEach(autoAltura);
    if (modo === 'edit' && avisoParcial) mensagem('Parte dos dados do mapa não pôde ser lida (provavelmente o site foi aberto por arquivo e não por http). A posição de algumas salas pode aparecer vazia.', 'erro');
  }
  const autoAltura = ta => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 2, 320) + 'px'; };
  $('ifm-admin-form').addEventListener('input', e => {
    const f = e.target.dataset && e.target.dataset.f;
    if (f) { modelo[f] = e.target.value; e.target.removeAttribute('aria-invalid'); }
    if (e.target.tagName === 'TEXTAREA') autoAltura(e.target);
  });

  function mensagem(html, tipo) {
    const m = $('ifm-admin-message');
    m.className = tipo || '';
    m.classList.toggle('ifm-oculto', !html);
    m.setAttribute('role', tipo === 'erro' ? 'alert' : 'status');
    m.innerHTML = html || '';
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Horários */
  const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  function campoTexto(rotulo, valor, aoMudar, ph, semRotuloVisivel) {
    const l = document.createElement('label'); l.className = 'ifm-campo';
    const i = document.createElement('input'); i.type = 'text'; i.value = valor || ''; if (ph) i.placeholder = ph;
    i.addEventListener('input', () => { aoMudar(i.value); i.removeAttribute('aria-invalid'); });
    if (semRotuloVisivel) i.setAttribute('aria-label', rotulo);
    else { const s = document.createElement('span'); s.textContent = rotulo; l.appendChild(s); }
    l.appendChild(i); return l;
  }
  function botao(txt, cls, aoClicar) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ifm-btn ' + cls; b.textContent = txt; b.addEventListener('click', aoClicar); return b; }
  function editorLinhas(linhas, rotK, rotV, phK, phV) {
    const wrap = document.createElement('div');
    const desenhar = () => {
      wrap.innerHTML = '';
      linhas.forEach((ln, i) => {
        const row = document.createElement('div'); row.className = 'ifm-linha-h';
        row.append(campoTexto(rotK, ln.k, v => { ln.k = v; }, phK, i > 0), campoTexto(rotV, ln.v, v => { ln.v = v; }, phV, i > 0),
          botao('Remover', 'ifm-perigo ifm-mini', () => { if (!window.confirm('Tem certeza de que deseja remover esta linha?')) return; linhas.splice(i, 1); desenhar(); }));
        row.lastChild.setAttribute('aria-label', 'Remover linha ' + (i + 1));
        if (i > 0) row.style.alignItems = 'center';
        wrap.appendChild(row);
      });
      const acoes = document.createElement('div'); acoes.className = 'ifm-acoes-linha';
      acoes.append(botao('+ Adicionar linha', 'ifm-neutro ifm-mini', () => { linhas.push({ k: '', v: '' }); desenhar(); wrap.querySelectorAll('.ifm-linha-h')[linhas.length - 1].querySelector('input').focus(); }),
        botao('+ Dias da semana', 'ifm-neutro ifm-mini', () => { DIAS.forEach(d => { if (!linhas.some(l => l.k === d)) linhas.push({ k: d, v: '' }); }); desenhar(); }));
      wrap.appendChild(acoes);
    };
    desenhar(); return wrap;
  }
  function renderHoras() {
    const h = modelo.horarios, box = $('ifm-hours');
    box.innerHTML = '';
    $('ifm-hora-tipo').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tipo === h.tipo)));
    if (h.tipo === 'geral') {
      $('ifm-hora-dica').textContent = 'Use "Geral" para um texto único (ex.: Sempre aberto) ou liste os dias da semana, cada um com seu horário.';
      if (!h.linhas.length) h.linhas.push({ k: '', v: '' });   // "Geral" aparece só como dica (placeholder); uma linha pré-preenchida só com o rótulo travava o salvamento
      box.appendChild(editorLinhas(h.linhas, 'Rótulo (ex.: Geral, Segunda)', 'Horário', 'Geral', 'Ex.: 7h10 às 12h30'));
    } else {
      $('ifm-hora-dica').textContent = 'Cada curso/turma tem seu próprio horário, como nas salas de aula do bloco B e C.';
      h.cursos.forEach((c, ci) => {
        const card = document.createElement('div'); card.className = 'ifm-curso';
        const topo = document.createElement('div'); topo.className = 'ifm-curso-topo';
        topo.append(campoTexto('Curso/turma', c.nome, v => { c.nome = v; }, 'Ex.: Administração 2026'), botao('Remover curso', 'ifm-perigo ifm-mini', () => { if (!window.confirm('Tem certeza de que deseja remover este curso e os horários associados?')) return; h.cursos.splice(ci, 1); renderHoras(); }));
        card.append(topo, editorLinhas(c.linhas, 'Dia', 'Horário', 'Ex.: Segunda', 'Ex.: 7h10 às 12h30'));
        box.appendChild(card);
      });
      box.appendChild(botao('+ Adicionar curso/turma', 'ifm-neutro', () => { h.cursos.push({ nome: '', linhas: DIAS.map(d => ({ k: d, v: '' })) }); renderHoras(); }));
    }
  }
  $('ifm-hora-tipo').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.dataset.tipo === modelo.horarios.tipo) return;
    modelo.horarios.tipo = b.dataset.tipo; renderHoras();
  });

  /* Posição no mapa */
  /* ---------- Miniatura do mapa (prévia da posição) ---------- */
  // Desenha uma versão reduzida do mapa de verdade (o térreo, o 1º andar ou um recorte do
  // térreo) com as mesmas cores do site, e o elemento que está sendo editado em verde.
  // Os mapas não são fotos: o site os monta com retângulos e linhas lidos dos arquivos .js,
  // e a miniatura usa esses mesmos dados — por isso mostra também os corredores, paredes e
  // botões já editados/criados aqui.
  const MM_MAX_LARGURA = 280, MM_MAX_ALTURA = 330;
  const MM_NOME_ANDAR = { terreo: 'Mapa do térreo', primeiro: 'Mapa do 1º andar' };

  const razaoMapa = (andar, popup) => {
    if (popup) {
      const p = (lerElementosSalvos().popup || []).find(x => x && x.id === popup);
      // Pop-ups novos usam a mesma moldura das janelas antigas: 14px de
      // preenchimento em cada lado. As coordenadas dos elementos usam só
      // a área branca interna, não a moldura.
      if (p) return [Math.max(1, (Number(p.largura) || 320) - 28), Math.max(1, (Number(p.altura) || 320) - 28)];
      return razaoDe('popupSq', popup);
    }
    return CATS[andar === 'primeiro' ? 'primSq' : 'terreoSq'].ratio;
  };
  const numeroOuZero = v => (isFinite(parseFloat(v)) ? parseFloat(v) : 0);
  const nomeChaveSala = o => norm(o.pesquisa || o.nome);

  // Tudo que existe no mesmo mapa e serve de referência para a posição.
  // cfg: { andar, popup, excluirSalas, excluirBotoes, excluirId } — os "excluir" tiram do fundo o
  // que está sendo editado (ele é desenhado em verde por cima, em outra posição possível).
  const LADOS_BORDA = { cima: 'borderTop', direita: 'borderRight', baixo: 'borderBottom', esquerda: 'borderLeft' };
  function contextoMiniatura(cfg) {
    const els = storageElementos();
    const fora = (o, chave) => chave && nomeChaveSala(o) === chave;
    const ctx = { corredores: [], salas: [], paredes: [], botoes: [] };

    if (cfg.popup) {
      ((D.quadradinhosDosPopups || {})[cfg.popup] || []).forEach(o => {
        if (o && o.cor !== 'escura' && !fora(o, cfg.excluirSalas)) ctx.salas.push(o);
      });
      ctx.botoes = ((D.botoesDosPopups || {})[cfg.popup] || []).filter(o => o && !fora(o, cfg.excluirBotoes));
      // Também inclui elementos adicionados pelo painel (inclusive em pop-ups
      // recém-criados), para a miniatura refletir o conteúdo real da janela.
      const categoriasPopup = ['popupSq','popupBtn','popupPrimeiroSq','popupPrimeiroBtn'];
      let overrides = {};
      try { overrides = JSON.parse(localStorage.getItem('ifm-admin-room-overrides') || '{}') || {}; } catch (_) {}
      Object.values(overrides).forEach(room => {
        const pos = room && room.posicoes || {};
        categoriasPopup.forEach(cat => (pos[cat] || []).forEach(g => {
          if (!g || g.popup !== cfg.popup) return;
          const obj = {x:g.x,y:g.y,w:g.w,h:g.h,nome:room.nomeBotao || room.nome || '',cor:'clara'};
          if (cat.toLowerCase().includes('btn')) ctx.botoes.push(obj);
          else if (!fora(obj, cfg.excluirSalas)) ctx.salas.push(obj);
        }));
      });
    } else {
      ((cfg.andar === 'primeiro' ? D.salasPrimeiroAndar : D.salasTerreo) || []).forEach(o => {
        if (o && o.cor !== 'escura' && !fora(o, cfg.excluirSalas)) ctx.salas.push(o);
      });
      if (cfg.andar === 'primeiro') ctx.botoes = (D.botoesPrimeiroAndar || []).filter(o => o && !fora(o, cfg.excluirBotoes));
    }
    // Corredores (do mapa geral ou do recorte) vêm do editor, já com as edições locais.
    ctx.corredores = els.corredor.filter(c => c.id !== cfg.excluirId && (cfg.popup ? c.popup === cfg.popup : (c.andar === cfg.andar && !c.popup))).map(retanguloDoCorredor);
    ctx.paredes = els.parede.filter(p => p.id !== cfg.excluirId && (cfg.popup ? p.popup === cfg.popup : (p.andar === cfg.andar && !p.popup))).map(linhaDaParede);
    return ctx;
  }
  // No mapa, corredor/parede são x, y + comprimento (+ espessura) + direção; a miniatura precisa de caixas.
  function retanguloDoCorredor(o) {
    const esp = Number.isFinite(o.espessura) ? o.espessura : ESPESSURA_PADRAO;
    return o.direcao === 'h' ? { x: o.x, y: o.y, w: o.comprimento, h: esp } : { x: o.x, y: o.y, w: esp, h: o.comprimento };
  }
  function linhaDaParede(o) {
    return o.direcao === 'h' ? { x: o.x, y: o.y, w: o.comprimento, h: 0, dir: 'h' } : { x: o.x, y: o.y, w: 0, h: o.comprimento, dir: 'v' };
  }

  // cfg: contexto (acima) + { alvos: [{x, y, w, h, centro, principal, dir?}], descricao }
  function montarMiniatura(caixa, cfg) {
    const proporcao = Array.isArray(cfg.proporcao) && cfg.proporcao.length === 2 &&
      Number(cfg.proporcao[0]) > 0 && Number(cfg.proporcao[1]) > 0
      ? cfg.proporcao.map(Number) : razaoMapa(cfg.andar, cfg.popup);
    const [rw, rh] = proporcao;
    // Limites próprios permitem representar a janela real sem distorcer sua proporção.
    const maxLargura = Number(cfg.maxLargura) || Math.min(MM_MAX_LARGURA, Math.max(160, window.innerWidth - 80));
    const maxAltura = Number(cfg.maxAltura) || MM_MAX_ALTURA;
    const fator = Math.min(maxLargura / rw, maxAltura / rh);
    const titulo = cfg.popup ? 'Pop-up: ' + popupRotulo(cfg.popup) : MM_NOME_ANDAR[cfg.andar === 'primeiro' ? 'primeiro' : 'terreo'];

    const mm = document.createElement('div');
    mm.className = 'ifm-mm';
    mm.style.width = Math.round(rw * fator) + 'px';
    mm.style.height = Math.round(rh * fator) + 'px';
    mm.setAttribute('role', 'img');
    mm.setAttribute('aria-label', 'Miniatura — ' + titulo + (cfg.semLegenda ? '' : '. Em verde, o que está sendo editado') + (cfg.descricao ? ': ' + cfg.descricao : '') + '.');

    const desenhar = (classe, o, centro) => {
      const i = document.createElement('i');
      i.className = classe;
      i.style.left = numeroOuZero(o.x) + '%'; i.style.top = numeroOuZero(o.y) + '%';
      i.style.width = numeroOuZero(o.w) + '%'; i.style.height = numeroOuZero(o.h) + '%';
      if (centro) i.style.transform = 'translate(-50%,-50%)';
      [].concat(o.semBorda || []).forEach(l => { if (LADOS_BORDA[l]) i.style[LADOS_BORDA[l]] = 'none'; });
      mm.appendChild(i);
      return i;
    };
    const ctx = contextoMiniatura(cfg);
    ctx.corredores.forEach(o => desenhar('ifm-mm-corredor', o));
    ctx.salas.forEach(o => desenhar(o.cor === 'escada' ? 'ifm-mm-escada' : 'ifm-mm-sala', o));
    ctx.paredes.forEach(o => desenhar('ifm-mm-p-' + o.dir, o));
    ctx.botoes.forEach(o => desenhar('ifm-mm-botao', o, true));
    // Outros elementos da mesma sala (tracejado) e, por último, o que está aberto no formulário.
    cfg.alvos.filter(o => !o.principal).forEach(o => desenhar('ifm-mm-alvo2', o, o.centro));
    // Sempre por cima e translúcido: um corredor que fica sob uma sala (ex.: sob o cine teatro) continua visível em verde.
    cfg.alvos.filter(o => o.principal).forEach(o => desenhar('ifm-mm-alvo', o, o.centro));
    if (cfg.escalaConteudo) {
      const camada = document.createElement('div');
      camada.className = 'ifm-mm-conteudo';
      camada.style.transform = 'scale(' + limitarEscalaPopup(cfg.escalaConteudo[0]) + ',' + limitarEscalaPopup(cfg.escalaConteudo[1]) + ')';
      camada.style.transformOrigin = cfg.origemConteudo || 'center center';
      while (mm.firstChild) camada.appendChild(mm.firstChild);
      mm.appendChild(camada);
    }
    caixa.innerHTML = '';
    caixa.appendChild(mm);
    if (!cfg.semLegenda) {
      const legenda = document.createElement('span');
      legenda.className = 'ifm-mm-legenda';
      legenda.setAttribute('aria-hidden', 'true');   // o rótulo da miniatura já diz isso
      legenda.textContent = titulo + ' — em verde, o que você está editando.';
      caixa.appendChild(legenda);
    }
  }

  // Prévia para o formulário de sala (quadradinho ou botão verde, no térreo, no 1º andar ou num recorte).
  function miniaturaDaSala(cat, it, lista) {
    const c = CATS[cat], chave = sala ? sala.chave : '', popup = c.popup ? it.popup : '';
    return {
      andar: c.aba, popup,
      excluirSalas: c.botao ? '' : chave, excluirBotoes: c.botao ? chave : '',
      alvos: lista.filter(o => (c.popup ? o.popup === it.popup : true)).map(o => ({ x: o.x, y: o.y, w: o.w, h: o.h, centro: c.botao, principal: o === it, semBorda: c.botao ? undefined : o.semBorda })),
      descricao: (c.botao ? 'centro em ' : 'canto superior esquerdo em ') + 'X ' + numeroOuZero(it.x) + '%, Y ' + numeroOuZero(it.y) + '%; largura ' + numeroOuZero(it.w) + '%, altura ' + numeroOuZero(it.h) + '%'
    };
  }

  // Prévia para o formulário de corredor/parede. `v` tem os valores digitados; `idAtual` é o
  // elemento aberto (sai do fundo, porque é desenhado em verde).
  function miniaturaDoElemento(tipo, v, idAtual) {
    const popup = v.popup || '';
    const andar = popup ? andarDoPopup(popup) : v.andar;
    const medida = { x: v.x, y: v.y, comprimento: v.comprimento, espessura: v.espessura, direcao: v.direcao };
    const alvo = tipo === 'corredor' ? retanguloDoCorredor(medida) : linhaDaParede(medida);
    alvo.principal = true;
    return {
      andar, popup, excluirId: idAtual || '', alvos: [alvo],
      descricao: 'canto superior esquerdo em X ' + numeroOuZero(v.x) + '%, Y ' + numeroOuZero(v.y) + '%; comprimento ' + numeroOuZero(v.comprimento) + '%, ' + (v.direcao === 'h' ? 'na horizontal' : 'na vertical')
    };
  }

  function renderGeo() {
    $('ifm-abas').querySelectorAll('button').forEach(b => {
      const tem = ORDEM_CATS.some(c => CATS[c].aba === b.dataset.aba && modelo.geo[c].length);
      b.setAttribute('aria-selected', String(b.dataset.aba === abaAtual)); b.classList.toggle('ifm-ponto', tem);
      b.title = tem ? 'Esta sala tem posição neste mapa' : '';
    });
    const box = $('ifm-geo'); box.innerHTML = '';
    ORDEM_CATS.filter(c => CATS[c].aba === abaAtual).forEach(cat => box.appendChild(blocoGeo(cat)));
  }
  $('ifm-abas').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; abaAtual = b.dataset.aba; renderGeo(); });

  function blocoGeo(cat) {
    const c = CATS[cat], lista = modelo.geo[cat], box = document.createElement('div');
    box.className = 'ifm-geo';
    const topo = document.createElement('div'); topo.className = 'ifm-geo-topo';
    const tit = document.createElement('h3'); tit.className = 'ifm-geo-titulo'; tit.textContent = c.titulo; topo.appendChild(tit);
    box.appendChild(topo);
    if (!lista.length) {
      const p = document.createElement('p'); p.className = 'ifm-geo-vazio'; p.textContent = 'Esta sala não tem este elemento no mapa.';
      box.append(p, botao('+ Adicionar', 'ifm-neutro ifm-mini', () => { lista.push(padraoGeo(cat)); idx[cat] = 0; renderGeo(); }));
      return box;
    }
    if (idx[cat] >= lista.length) idx[cat] = lista.length - 1;
    const it = lista[idx[cat]];
    if (lista.length > 1) {
      const sel = document.createElement('select'); sel.setAttribute('aria-label', 'Escolher qual ' + c.titulo.toLowerCase());
      sel.style.width = 'auto';
      lista.forEach((o, i) => { const op = document.createElement('option'); op.value = i; op.textContent = (i + 1) + ' de ' + lista.length + (c.popup ? ' — ' + popupRotulo(o.popup) : ''); sel.appendChild(op); });
      sel.value = idx[cat];
      sel.addEventListener('change', () => { idx[cat] = parseInt(sel.value, 10); renderGeo(); });
      topo.appendChild(sel);
    }
    const corpo = document.createElement('div'); corpo.className = 'ifm-geo-corpo';
    const caixa = document.createElement('div'); caixa.className = 'ifm-prev-caixa';
    const campos = document.createElement('div'); campos.className = 'ifm-geo-campos';
    const grade = document.createElement('div'); grade.className = 'ifm-grade';
    const redesenhar = () => montarMiniatura(caixa, miniaturaDaSala(cat, it, lista));
    if (c.popup) {
      const l = document.createElement('label'); l.className = 'ifm-campo'; l.style.gridColumn = '1/-1';
      const s = document.createElement('span'); s.textContent = 'Pop-up';
      const sel = document.createElement('select');
      const andarPopup = c.aba;
      const ks = popupsDisponiveis().filter(k => andarDoPopup(k) === andarPopup);
      ks.forEach(k => { const op = document.createElement('option'); op.value = k; op.textContent = popupRotulo(k); sel.appendChild(op); });
      if (ks.length) {
        sel.value = ks.includes(it.popup) ? it.popup : ks[0];
        if (!ks.includes(it.popup)) it.popup = sel.value;
      } else {
        sel.disabled = true;
        sel.appendChild(new Option('Nenhum pop-up neste andar', ''));
        it.popup = '';
      }
      sel.addEventListener('change', () => { it.popup = sel.value; redesenhar(); });
      l.append(s, sel); grade.appendChild(l);
    }
    const defs = [['x', 'X (%)'], ['y', 'Y (%)'], ['w', 'Largura (%)'], ['h', 'Altura (%)']];
    if (c.botao) defs.push(['fs', 'Tamanho da fonte']);
    defs.forEach(([k, rot]) => {
      const l = document.createElement('label'); l.className = 'ifm-campo';
      const s = document.createElement('span'); s.textContent = rot;
      const i = document.createElement('input'); i.type = 'number'; i.step = 'any'; i.value = it[k] === undefined ? '' : it[k]; i.dataset.k = k;
      i.addEventListener('input', () => { it[k] = i.value === '' ? '' : parseFloat(i.value); i.removeAttribute('aria-invalid'); redesenhar(); });
      l.append(s, i); grade.appendChild(l);
    });
    const dica = document.createElement('p'); dica.className = 'ifm-dica'; dica.style.margin = '8px 0 0';
    dica.textContent = c.botao ? 'Em % do mapa. X e Y marcam o centro do botão.' : 'Em % do mapa. X e Y marcam o canto superior esquerdo.';
    // Bordas pretas a retirar: junto de outro quadradinho, permite salas que não são retangulares (L, T…).
    let bordas = null;
    if (!c.botao) {
      bordas = document.createElement('fieldset'); bordas.className = 'ifm-bordas';
      const lg = document.createElement('legend'); lg.textContent = 'Bordas pretas a retirar (opcional)';
      const ul = document.createElement('div'); ul.className = 'ifm-bordas-lista';
      const marcadas = new Set([].concat(it.semBorda || []));
      [['cima', 'Cima'], ['direita', 'Direita'], ['baixo', 'Baixo'], ['esquerda', 'Esquerda']].forEach(([lado, rot]) => {
        const l = document.createElement('label'); l.className = 'ifm-check';
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = marcadas.has(lado);
        cb.addEventListener('change', () => {
          if (cb.checked) marcadas.add(lado); else marcadas.delete(lado);
          it.semBorda = ['cima', 'direita', 'baixo', 'esquerda'].filter(x => marcadas.has(x));
          redesenhar();
        });
        l.append(cb, document.createTextNode(rot)); ul.appendChild(l);
      });
      const dicaB = document.createElement('p'); dicaB.className = 'ifm-dica'; dicaB.style.margin = '4px 0 0';
      dicaB.textContent = 'Retire a borda onde este quadradinho encosta em outro da mesma sala: com mais de um quadradinho (botão "+ Adicionar outro quadradinho"), a sala pode ter formato de L, T etc.';
      bordas.append(lg, ul, dicaB);
    }
    const rem = botao('Remover este elemento', 'ifm-perigo ifm-mini', () => {
      const tipoElemento = c.botao ? 'botão verde' : 'quadradinho';
      if (!window.confirm('Tem certeza de que deseja remover este ' + tipoElemento + '? A remoção só será aplicada ao site depois de salvar a sala.')) return;
      lista.splice(idx[cat], 1); idx[cat] = 0; renderGeo();
    });
    rem.style.marginTop = '10px';
    const acoes = [rem];
    const rotuloOutro = c.botao ? '+ Adicionar outro botão' : '+ Adicionar outro quadradinho';
    const outro = botao(rotuloOutro, 'ifm-neutro ifm-mini', () => {
      const novo = padraoGeo(cat); novo.popup = it.popup || novo.popup;
      // Nos botões, X/Y representam o centro; nos quadradinhos, o canto superior esquerdo.
      // Em ambos os casos, o novo elemento começa à direita do atual para facilitar o ajuste.
      novo.x = numeroOuZero(it.x) + numeroOuZero(it.w); novo.y = numeroOuZero(it.y);
      lista.push(novo); idx[cat] = lista.length - 1; renderGeo();
    });
    outro.style.marginTop = '10px'; outro.style.marginRight = '8px';
    acoes.unshift(outro);
    campos.append(grade); if (bordas) campos.appendChild(bordas); campos.append(dica, ...acoes);
    corpo.append(caixa, campos); box.appendChild(corpo);
    redesenhar();
    return box;
  }

  /* ---------- Salvar / validar / deletar ---------- */
  function validar() {
    const erros = [];
    const marcar = el => { if (el) el.setAttribute('aria-invalid', 'true'); };
    const nome = $('ifm-name');
    if (!limpa(modelo.nome)) { erros.push('Informe o nome da sala.'); marcar(nome); }
    else {
      const k = norm(modelo.nome);
      if (salas.some(r => r.chave === k && r !== sala)) { erros.push('Já existe outra sala com o nome "' + esc(limpa(modelo.nome)) + '".'); marcar(nome); }
    }
    const h = modelo.horarios;
    const linhasOk = (ls, onde) => ls.forEach(l => { if (!!l.k.trim() !== !!l.v.trim()) erros.push('Horários' + onde + ': preencha o rótulo e o horário da mesma linha (ou apague a linha).'); });
    if (h.tipo === 'geral') linhasOk(h.linhas, ''); else h.cursos.forEach((c, i) => { if (!c.nome.trim()) erros.push('Horários: o curso/turma ' + (i + 1) + ' está sem nome.'); linhasOk(c.linhas, ' (curso ' + (i + 1) + ')'); });
    ORDEM_CATS.forEach(cat => modelo.geo[cat].forEach((it, i) => {
      const campos = ['x', 'y', 'w', 'h'].concat(CATS[cat].botao ? ['fs'] : []);
      const ruim = campos.filter(k => typeof it[k] !== 'number' || !isFinite(it[k]) || ((k === 'w' || k === 'h' || k === 'fs') && it[k] <= 0));
      if (ruim.length) erros.push(CATS[cat].titulo + (modelo.geo[cat].length > 1 ? ' (' + (i + 1) + ')' : '') + ': valores inválidos em ' + ruim.join(', ') + ' (use números; largura, altura e fonte maiores que zero).');
    }));
    return erros;
  }
  function mudancas() {
    const o = JSON.parse(original), m = modelo, out = [];
    [['nome', 'Nome'], ['local', 'Local'], ['descricao', 'Descrição'], ['equipamentos', 'Equipamentos'], ['observacao', 'Observação']].forEach(([k, r]) => { if (o[k] !== m[k]) out.push(r); });
    if (JSON.stringify(o.horarios) !== JSON.stringify(m.horarios)) out.push('Horários de funcionamento');
    ORDEM_CATS.forEach(c => { if (JSON.stringify(o.geo[c]) !== JSON.stringify(m.geo[c])) out.push('Posição — ' + CATS[c].titulo.toLowerCase()); });
    return out;
  }
  function resultado() {
    const m = modelo, h = m.horarios, r = { nome: limpa(m.nome), local: m.local, descricao: m.descricao, equipamentos: m.equipamentos };
    if (/\n/.test(m.nome.trim())) r.nomeBotao = m.nome.trim().replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{2,}/g, '\n');   // nome com quebras de linha: só para os botões do mapa
    if (m.observacao.trim()) r.observacoes = m.observacao;
    const obj = ls => { const o = {}; ls.forEach(l => { if (l.k.trim()) o[l.k.trim()] = l.v.trim(); }); return o; };
    if (h.tipo === 'geral') r.horarios = obj(h.linhas); else r.cursos = h.cursos.map(c => ({ nome: c.nome.trim(), horarios: obj(c.linhas) }));
    r.posicoes = {}; ORDEM_CATS.forEach(c => { r.posicoes[c] = m.geo[c]; });
    return r;
  }
  $('ifm-admin-form').addEventListener('submit', e => {
    e.preventDefault();
    const erros = validar();
    if (erros.length) { mensagem('<b>Corrija antes de salvar:</b><ul>' + erros.map(x => '<li>' + x + '</li>').join('') + '</ul>', 'erro'); const bad = $('ifm-admin-form').querySelector('[aria-invalid=true]'); if (bad) bad.focus(); return; }
    const mud = mudancas();
    if (!mud.length) { mensagem('Nenhuma alteração para salvar.'); return; }
    try {
      const key = 'ifm-admin-room-overrides';
      const saved = JSON.parse(localStorage.getItem(key) || '{}');
      const value = resultado();
      value._id = (modo === 'edit' && sala && sala.dados && sala.dados._id) || (sala && sala.dados && sala.dados._id) || ('ifm-sala-' + (modo === 'edit' && sala ? sala.chave : norm(value.nome)));
      if (modo === 'edit' && sala) {
        // Guarda o nome ORIGINAL (do arquivo-fonte), não o da renomeação anterior; senão, após
        // renomear 2x e recarregar, a sala com o nome original reaparecia duplicada. Isso vale
        // também quando a sala já renomeada é salva de novo SEM mudar o nome (senão o vínculo se perdia).
        const origem = (sala.dados && sala.dados._renamedFrom) || sala.nome;
        if (norm(origem) !== norm(value.nome)) value._renamedFrom = origem;
        if (sala.nome !== value.nome) {
          delete saved[sala.nome];
          if (D.dadosSalas) delete D.dadosSalas[sala.nome];   // cobre também a troca só de maiúsculas/minúsculas
          renomearNasFontes(D, sala.nome, value.nome);
          if (value._renamedFrom) renomearNasFontes(D, value._renamedFrom, value.nome);
        }
      }
      saved[value.nome] = value;
      localStorage.setItem(key, JSON.stringify(saved));
      D.dadosSalas = D.dadosSalas || {}; D.dadosSalas[value.nome] = value; montarIndice();
      // montarIndice() recria todos os objetos de `salas`; sem apontar `sala` para o novo,
      // o 2º clique em Salvar acusava "Já existe outra sala com o nome ..." para a própria sala.
      sala = salas.find(r => r.chave === norm(value.nome)) || sala;
      modo = 'edit';
      original = JSON.stringify(modelo);
      $('ifm-admin-title').textContent = 'Editar sala: ' + value.nome;
      $('ifm-admin-sub').textContent = 'As alterações só valem depois de salvar.';
      $('ifm-delete').classList.remove('ifm-oculto');
      configurarVoltar('Voltar para a lista de salas');
      mensagem('<b>Alterações salvas.</b> O Supabase sincroniza os dados autorizados entre os dispositivos. Recarregue a página para atualizar os elementos desenhados no mapa.<details><summary>Ver dados salvos</summary><pre>' + esc(JSON.stringify(value, null, 2)) + '</pre></details>', 'ok');
    } catch (err) { mensagem('Não foi possível salvar neste dispositivo. Verifique o armazenamento do navegador.', 'erro'); }
  });
  $('ifm-delete').addEventListener('click', () => {
    if (window.confirm('Tem certeza de que deseja deletar esta sala? Ela não poderá ser recuperada, a menos que seja recriada manualmente ou que o sistema seja restaurado às configurações de fábrica.')) { try { const k='ifm-admin-room-overrides'; const saved=JSON.parse(localStorage.getItem(k)||'{}'); if (sala) delete saved[sala.nome]; localStorage.setItem(k,JSON.stringify(saved)); mensagem('Registro local removido. Para remover a sala dos arquivos do mapa, a edição dos arquivos-fonte ainda será necessária.', 'ok'); } catch (_) { mensagem('Não foi possível excluir neste dispositivo.', 'erro'); } }
  });
})();
