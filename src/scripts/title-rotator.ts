import { prefersReducedMotion } from './motion';

const INTERVAL = 3500;

const rotator = document.querySelector<HTMLElement>('[data-title-rotator]');
const endings = rotator ? Array.from(rotator.children) : [];

if (endings.length > 1 && !prefersReducedMotion()) {
  let current = 0;
  let timer = 0;

  const advance = (): void => {
    endings[current]?.classList.remove('is-active');
    current = (current + 1) % endings.length;
    endings[current]?.classList.add('is-active');
  };

  const start = (): void => {
    if (!timer) timer = window.setInterval(advance, INTERVAL);
  };

  const stop = (): void => {
    window.clearInterval(timer);
    timer = 0;
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
  start();
}
