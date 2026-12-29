// Abas do case e etapas do fluxo
(function () {
  var abas = Array.from(document.querySelectorAll('.abas button'));
  function abrirAba(id) {
    abas.forEach(function (b) {
      var ativa = b.dataset.aba === id;
      b.setAttribute('aria-pressed', ativa);
      document.getElementById(b.dataset.aba).hidden = !ativa;
    });
  }
  function pelaUrl() {
    var id = location.hash.slice(1);
    abrirAba(abas.some(function (b) { return b.dataset.aba === id; }) ? id : abas[0].dataset.aba);
  }
  abas.forEach(function (b) {
    b.addEventListener('click', function () {
      abrirAba(b.dataset.aba);
      history.replaceState(null, '', '#' + b.dataset.aba);
    });
  });
  window.addEventListener('hashchange', pelaUrl);
  pelaUrl();

  var botoes = Array.from(document.querySelectorAll('.etapas button'));
  var textos = Array.from(document.querySelectorAll('.etapa-textos > div'));
  var anterior = document.querySelector('[data-passo="-1"]'), proxima = document.querySelector('[data-passo="1"]');
  var atual = 0;
  function etapa(n) {
    atual = Math.max(0, Math.min(botoes.length - 1, n));
    botoes.forEach(function (b, i) { b.setAttribute('aria-pressed', i === atual); });
    textos.forEach(function (t, i) { t.hidden = i !== atual; });
    anterior.disabled = atual === 0;
    proxima.disabled = atual === botoes.length - 1;
  }
  botoes.forEach(function (b, i) { b.addEventListener('click', function () { etapa(i); }); });
  anterior.addEventListener('click', function () { etapa(atual - 1); });
  proxima.addEventListener('click', function () { etapa(atual + 1); });
  etapa(0);
})();
