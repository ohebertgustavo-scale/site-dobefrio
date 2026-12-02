/* DOBEFRIO — interações leves (sem dependências) */
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('mobile-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  // Botão flutuante de orçamento (desktop): aparece após rolar o hero
  var fc = document.querySelector('.float-cta');
  if (fc) {
    var onScroll = function () {
      fc.classList.toggle('show', window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  var y = document.getElementById('ano');
  if (y) y.textContent = new Date().getFullYear();
})();
