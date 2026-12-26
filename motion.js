/* En pause ou en mouvement réduit, la transition entre pages (motion.css, @view-transition) est sautée. */
window.addEventListener('pageswap', event => {
  if (document.documentElement.classList.contains('motion-paused')) event.viewTransition?.skipTransition();
});
