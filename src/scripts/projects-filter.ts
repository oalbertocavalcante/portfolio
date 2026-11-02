const ALL = '*';

const grid = document.querySelector<HTMLElement>('[data-project-grid]');
const filter = document.querySelector<HTMLElement>('[data-project-filter]');

if (grid && filter) {
  const items = Array.from(grid.querySelectorAll<HTMLElement>('[data-project-item]'));
  const buttons = Array.from(filter.querySelectorAll<HTMLButtonElement>('[data-filter]'));

  const apply = (category: string): void => {
    items.forEach((item) => {
      const visible =
        category === ALL || (item.dataset.categories ?? '').split(' ').includes(category);
      item.classList.toggle('is-filtered-out', !visible);
      item.inert = !visible;
    });
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      apply(button.dataset.filter ?? ALL);
    });
  });
}
