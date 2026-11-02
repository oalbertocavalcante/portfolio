import { prefersReducedMotion } from './motion';

const ANCHOR_OFFSET = -90;

const root = document.documentElement;

export function scrollToPosition(target: HTMLElement | number, offset = 0): void {
  const top =
    typeof target === 'number'
      ? target
      : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

export function setScrollLocked(locked: boolean): void {
  root.classList.toggle('is-scroll-locked', locked);
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[data-scroll-link]');
  if (!link) return;
  const id = decodeURIComponent(link.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;

  event.preventDefault();
  window.dispatchEvent(new CustomEvent('anchor:navigate', { detail: { id, link } }));
  scrollToPosition(target, ANCHOR_OFFSET);
  window.history.replaceState(null, '', `#${id}`);
  target.focus({ preventScroll: true });
});
