// Si el navegador no ofrece estas funciones, la web se muestra normalmente.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  // El observador avisa cuando un elemento entra en la pantalla.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Cada elemento se anima una sola vez.
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section-head, .card, .notebook, .subpage section').forEach((element, index) => {
    // Pequeño retraso para que las tarjetas entren de forma escalonada.
    element.style.setProperty('--reveal-delay', (index % 3) * 70 + 'ms');
    element.classList.add('reveal');
    observer.observe(element);
  });
}
