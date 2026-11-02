import { scrollToPosition } from './anchor-scroll';

const VISIBILITY_OFFSET = 600;

const button = document.querySelector<HTMLButtonElement>('[data-scroll-top]');

if (button) {
  let frame = 0;

  const update = (): void => {
    frame = 0;
    button.classList.toggle('is-visible', window.scrollY >= VISIBILITY_OFFSET);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    },
    { passive: true },
  );

  button.addEventListener('click', () => {
    scrollToPosition(0);
    document.querySelector<HTMLElement>('[data-site-header] a')?.focus({ preventScroll: true });
  });

  frame = window.requestAnimationFrame(update);
}
