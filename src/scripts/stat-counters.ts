import { prefersReducedMotion } from './motion';

const counters = document.querySelectorAll<HTMLElement>('[data-stat-counter]');

function complete(counter: Element): void {
  counter.classList.add('is-counted');
}

if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
  counters.forEach(complete);
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        complete(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((counter) => observer.observe(counter));
}
