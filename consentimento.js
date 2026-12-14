/* Aviso de cookies + Meta Pixel (usado no index.html e na política de privacidade).
   O pixel só carrega depois que a pessoa clica em "Aceitar".
   Ao alterar este arquivo, aumente o número em consentimento.js?v=1 nas duas páginas. */
(function () {
  "use strict";

  var PIXEL_ID = "2093923117932965";
  var CHAVE = "consentimento-cookies"; // "aceito" ou "recusado"
  var aviso = null;

  function ler() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function salvar(valor) {
    try { localStorage.setItem(CHAVE, valor); } catch (e) { /* navegação privada: pergunta de novo na próxima visita */ }
  }

  /* ============ 1. META PIXEL ============ */
  function carregarPixel() {
    if (window.fbq) return;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }

  function apagarCookiesDaMeta() {
    ["_fbp", "_fbc"].forEach(function (nome) {
      var base = nome + "=; Max-Age=0; path=/";
      document.cookie = base;
      document.cookie = base + "; domain=." + location.hostname.replace(/^www\./, "");
    });
  }

  /* ============ 2. AVISO ============ */
  function fechar() {
    if (aviso) aviso.remove();
    aviso = null;
  }

  function aceitar() {
    salvar("aceito");
    fechar();
    carregarPixel();
  }

  function recusar() {
    salvar("recusado");
    fechar();
    if (window.fbq) {
      // A pessoa tinha aceitado e mudou de ideia: para o pixel e limpa os cookies
      window.fbq("consent", "revoke");
      apagarCookiesDaMeta();
      location.reload();
    }
  }

  function abrir() {
    if (aviso) return;
    aviso = document.createElement("section");
    aviso.className = "cookies";
    aviso.setAttribute("aria-label", "Aviso de cookies");
    aviso.innerHTML =
      '<p>Usamos cookies da Meta para medir nossos anúncios. Você escolhe. ' +
      '<a href="politica-de-privacidade.html">Saiba mais</a></p>' +
      '<div class="cookies-botoes">' +
      '<button type="button" data-recusar>Recusar</button>' +
      '<button type="button" data-aceitar>Aceitar</button></div>';
    aviso.querySelector("[data-aceitar]").addEventListener("click", aceitar);
    aviso.querySelector("[data-recusar]").addEventListener("click", recusar);
    document.body.appendChild(aviso);
  }

  var estilo = document.createElement("style");
  estilo.textContent =
    ".cookies{position:fixed;right:.75rem;bottom:calc(.75rem + env(safe-area-inset-bottom));z-index:60;max-width:27rem;padding:.9rem 1rem;background:#fff;color:#12324a;border:1px solid #d3e3ee;border-radius:14px;box-shadow:0 8px 30px rgba(14,42,68,.3);font-size:.95rem;line-height:1.4}" +
    ".cookies p{margin:0}.cookies a{color:#1b6699}" +
    ".cookies-botoes{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.7rem}" +
    ".cookies button{min-height:44px;padding:.4rem .8rem;background:#fff;color:#0e2a44;border:2px solid #0e2a44;border-radius:10px;font:inherit;font-weight:700;cursor:pointer}" +
    ".cookies button:hover{background:#eef6fb}" +
    // No celular fica no topo, para não cobrir o preço nem o botão de compra
    "@media (max-width:47.99em){.cookies{top:.5rem;bottom:auto;left:.5rem;right:.5rem;max-width:none;padding:.6rem .8rem;font-size:.875rem;line-height:1.35}.cookies-botoes{margin-top:.5rem}}";
  document.head.appendChild(estilo);

  var escolha = ler();
  if (escolha === "aceito") carregarPixel();
  else if (escolha !== "recusado") abrir();

  // Link "Preferências de cookies" no rodapé
  document.querySelectorAll("[data-cookies]").forEach(function (b) {
    b.addEventListener("click", abrir);
  });
})();
