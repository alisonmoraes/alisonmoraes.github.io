// Galeria: filtro por área, painel em destaque e imagem ampliada.
// Para incluir um painel, basta adicionar um <li> em .miniaturas no paineis.html.
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var todos = Array.from(document.querySelectorAll('.miniaturas a'));
  var filtros = Array.from(document.querySelectorAll('.filtros button'));
  var visor = $('.visor'), lista = todos, i = 0, x0 = null;

  function mostrar(n) {
    i = (n + lista.length) % lista.length;
    var a = lista[i], nome = a.textContent.trim();
    todos.forEach(function (t) { t.removeAttribute('aria-current'); });
    a.setAttribute('aria-current', 'true');
    $('.info .grupo-nome').textContent = a.dataset.area;
    $('.info h2').textContent = nome;
    $('.info .descricao').textContent = a.dataset.texto;
    $('.ampliar').setAttribute('aria-label', 'Ampliar ' + nome);
    $('.visor-topo b').textContent = nome;
    document.querySelectorAll('.contagem').forEach(function (c) { c.textContent = (i + 1) + ' de ' + lista.length; });
    document.querySelectorAll('.ampliar img, .visor img').forEach(function (img) {
      img.src = a.href;
      img.alt = 'Painel ' + nome + ' com dados fictícios';
    });
  }
  todos.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      mostrar(lista.indexOf(a));
      var topo = $('.destaque-painel').getBoundingClientRect().top;
      if (topo < 0) window.scrollBy(0, topo - 90);
    });
  });
  filtros.forEach(function (b) {
    b.addEventListener('click', function () {
      filtros.forEach(function (f) { f.setAttribute('aria-pressed', f === b); });
      lista = todos.filter(function (a) {
        var ok = !b.dataset.area || a.dataset.area === b.dataset.area;
        a.parentNode.hidden = !ok;
        return ok;
      });
      mostrar(0);
    });
  });
  document.querySelectorAll('[data-passo]').forEach(function (b) {
    b.addEventListener('click', function () { mostrar(i + Number(b.dataset.passo)); });
  });
  document.querySelectorAll('[data-ampliar]').forEach(function (b) {
    b.addEventListener('click', function () {
      visor.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });
  visor.querySelector('[data-fechar]').addEventListener('click', function () { visor.close(); });
  visor.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  visor.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') mostrar(i - 1);
    if (e.key === 'ArrowRight') mostrar(i + 1);
  });
  var img = visor.querySelector('img');
  img.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  img.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 50) mostrar(i + (d < 0 ? 1 : -1));
    x0 = null;
  });
})();
