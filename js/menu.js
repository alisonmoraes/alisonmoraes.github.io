// Menu do celular
(function () {
  var menu = document.querySelector('.menu');
  var abrir = menu.querySelector('.abrir'), fechar = menu.querySelector('.fechar');
  var nav = menu.querySelector('nav');

  function alternar(aberto) {
    if (aberto === menu.classList.contains('aberto')) return;
    menu.classList.toggle('aberto', aberto);
    abrir.setAttribute('aria-expanded', aberto);
    document.documentElement.style.overflow = aberto ? 'hidden' : '';
    (aberto ? fechar : abrir).focus();
  }
  abrir.addEventListener('click', function () { alternar(true); });
  fechar.addEventListener('click', function () { alternar(false); });
  nav.addEventListener('keydown', function (e) {
    if (!menu.classList.contains('aberto')) return;
    if (e.key === 'Escape') alternar(false);
    if (e.key === 'Tab') {
      var itens = nav.querySelectorAll('a, button'), ultimo = itens[itens.length - 1];
      if (e.shiftKey && document.activeElement === itens[0]) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); itens[0].focus(); }
    }
  });
  window.matchMedia('(max-width: 720px)').addEventListener('change', function () { alternar(false); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) alternar(false); });
})();
