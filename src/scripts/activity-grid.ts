import { prefersReducedMotion } from './motion';

const ROWS = 7;
const LEVEL_COUNT = 5;
const LEVEL_THRESHOLDS = [0.18, 0.42, 0.66, 0.9];
const WAVE_DURATION = 1200;
const WAVE_TAIL = 14;
const ROW_SKEW = 0.8;
const EDGE_FADE = 0.16;
const CELL_RADIUS = 0.2;
const POINTER_RADIUS = 120;
const GLOW_DECAY = 0.88;
const GLOW_MIN = 0.02;
const MAX_PIXEL_RATIO = 2;

type Rgb = [number, number, number];

function levelAt(column: number, row: number): number {
  const noise = Math.abs(Math.sin(column * 12.9898 + row * 78.233) * 43758.5453) % 1;
  const cluster = (Math.sin(column * 0.35) + Math.sin(column * 0.13 + 1.7)) * 0.25 + 0.5;
  const rhythm = row === 0 || row === ROWS - 1 ? 0.55 : 1;
  const value = noise * (0.35 + cluster) * rhythm;
  const level = LEVEL_THRESHOLDS.findIndex((threshold) => value < threshold);
  return level === -1 ? LEVEL_COUNT - 1 : level;
}

function parseColor(value: string): Rgb {
  const hex = value.trim().replace('#', '');
  return [
    Number.parseInt(hex.slice(0, 2), 16),
    Number.parseInt(hex.slice(2, 4), 16),
    Number.parseInt(hex.slice(4, 6), 16),
  ];
}

function mix(from: Rgb, to: Rgb, amount: number): string {
  const channel = (index: 0 | 1 | 2): number =>
    Math.round(from[index] + (to[index] - from[index]) * amount);
  return `rgb(${channel(0)} ${channel(1)} ${channel(2)})`;
}

function setup(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D): void {
  const reducedMotion = prefersReducedMotion();
  const root = document.documentElement;

  let palette: Rgb[] = [];
  let width = 0;
  let height = 0;
  let cell = 0;
  let step = 0;
  let columns = 0;
  let inset = 0;
  let levels = new Uint8Array(0);
  let edges = new Float32Array(0);
  let glow = new Float32Array(0);
  let waveStart: number | null = null;
  let revealed = reducedMotion;
  let frame = 0;

  const readPalette = (): void => {
    const styles = getComputedStyle(root);
    palette = Array.from({ length: LEVEL_COUNT }, (_, level) =>
      parseColor(styles.getPropertyValue(`--activity-${level}`)),
    );
  };

  const measure = (): void => {
    const styles = getComputedStyle(canvas);
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    const gap = Number.parseFloat(styles.getPropertyValue('--activity-gap'));
    cell = Number.parseFloat(styles.getPropertyValue('--activity-cell'));
    step = cell + gap;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    columns = Math.ceil((width + gap) / step);
    inset = (width - (columns * step - gap)) / 2;
    levels = new Uint8Array(columns * ROWS);
    glow = new Float32Array(columns * ROWS);
    edges = new Float32Array(columns);
    for (let column = 0; column < columns; column += 1) {
      const position = (column + 0.5) / columns;
      edges[column] = Math.min(1, Math.min(position, 1 - position) / EDGE_FADE);
      for (let row = 0; row < ROWS; row += 1) {
        levels[column * ROWS + row] = levelAt(column, row);
      }
    }
  };

  const paintCell = (column: number, row: number, reveal: number, boost: number): void => {
    const base = palette[levels[column * ROWS + row] ?? 0];
    const peak = palette[LEVEL_COUNT - 1];
    if (!base || !peak) return;
    const x = inset + column * step;
    const y = row * step;
    context.clearRect(x - 1, y - 1, cell + 2, cell + 2);
    context.globalAlpha = (edges[column] ?? 1) * reveal;
    context.fillStyle = mix(base, peak, boost);
    context.beginPath();
    context.roundRect(x, y, cell, cell, cell * CELL_RADIUS);
    context.fill();
  };

  const paintAll = (): void => {
    context.clearRect(0, 0, width, height);
    for (let column = 0; column < columns; column += 1) {
      for (let row = 0; row < ROWS; row += 1) {
        paintCell(column, row, 1, glow[column * ROWS + row] ?? 0);
      }
    }
  };

  const paintWave = (progress: number): void => {
    const front = progress * (columns + ROWS * ROW_SKEW + WAVE_TAIL);
    context.clearRect(0, 0, width, height);
    for (let column = 0; column < columns; column += 1) {
      for (let row = 0; row < ROWS; row += 1) {
        const distance = front - (column + row * ROW_SKEW);
        if (distance <= 0) continue;
        const settled = Math.min(1, distance / WAVE_TAIL);
        paintCell(column, row, Math.min(1, settled * 2.5), 1 - settled);
      }
    }
  };

  const schedule = (): void => {
    if (!frame) frame = window.requestAnimationFrame(tick);
  };

  const tick = (now: number): void => {
    frame = 0;
    if (waveStart !== null) {
      const progress = (now - waveStart) / WAVE_DURATION;
      if (progress < 1) {
        paintWave(progress);
        schedule();
        return;
      }
      waveStart = null;
      revealed = true;
      paintAll();
    }

    let active = false;
    for (let index = 0; index < glow.length; index += 1) {
      const current = glow[index] ?? 0;
      if (current === 0) continue;
      const next = current * GLOW_DECAY;
      glow[index] = next < GLOW_MIN ? 0 : next;
      if (next >= GLOW_MIN) active = true;
      paintCell(Math.floor(index / ROWS), index % ROWS, 1, glow[index] ?? 0);
    }
    if (active) schedule();
  };

  const startWave = (): void => {
    waveStart = performance.now();
    schedule();
  };

  const handlePointer = (event: PointerEvent): void => {
    if (event.pointerType !== 'mouse' || !revealed) return;
    const reach = POINTER_RADIUS / step;
    const centerColumn = (event.offsetX - inset) / step;
    const centerRow = event.offsetY / step;
    const firstColumn = Math.max(0, Math.floor(centerColumn - reach));
    const lastColumn = Math.min(columns - 1, Math.ceil(centerColumn + reach));
    for (let column = firstColumn; column <= lastColumn; column += 1) {
      for (let row = 0; row < ROWS; row += 1) {
        const distance = Math.hypot(column - centerColumn, row - centerRow) * step;
        if (distance >= POINTER_RADIUS) continue;
        const index = column * ROWS + row;
        glow[index] = Math.max(glow[index] ?? 0, 1 - distance / POINTER_RADIUS);
      }
    }
    schedule();
  };

  readPalette();
  measure();

  if (reducedMotion) {
    paintAll();
  } else {
    canvas.addEventListener('pointermove', handlePointer, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        startWave();
      },
      { threshold: 0.15 },
    );
    observer.observe(canvas);
  }

  new ResizeObserver(() => {
    if (canvas.clientWidth === width) return;
    measure();
    if (revealed) paintAll();
  }).observe(canvas);

  new MutationObserver(() => {
    readPalette();
    if (revealed) paintAll();
  }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
}

const canvas = document.querySelector<HTMLCanvasElement>('[data-activity-grid]');
const context = canvas?.getContext('2d') ?? null;

if (canvas && context) {
  window.requestAnimationFrame(() => setup(canvas, context));
}
