// Drives the reveal lens. Writes --x, --y, --r on the stage; CSS does the clipping.
// The lens position is tracked in screen coordinates, so it stays in view while scrolling.
export function mountLens(stage: HTMLElement): (open: boolean) => void {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverNone = window.matchMedia('(hover: none)');
  const IDLE_MS = 3000;

  let x = window.innerWidth * 0.68;
  let y = window.innerHeight * 0.3;
  let targetX = x;
  let targetY = y;
  let lastInput = -Infinity;
  let progress = 0;
  let last = performance.now();
  let grow = 0;
  let open = false;
  let targetScale = 1;
  let scale = 1;
  let hoverScale = 1;
  let holdUntil = 0;
  let overLink = false;
  let pressed = false;

  const setOpen = (o: boolean) => {
    open = o;
  };

  const tick = (now: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const selection = document.getSelection();
    if (pressed && selection && !selection.isCollapsed) {
      targetScale = 0;
    } else if (now - lastInput > IDLE_MS && !still.matches && window.scrollY < window.innerHeight * 0.4) {
      const t = now / 1000;
      targetX = w * (0.5 + 0.32 * Math.sin(t * 0.5));
      targetY = h * (0.45 + 0.28 * Math.sin(t * 0.33 + 4));
      targetScale = 1;
    } else if (overLink || now < holdUntil) {
      targetScale = 0.35;
    } else {
      targetScale = hoverScale;
    }
    const ease = still.matches ? 1 : 0.14;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    scale += (targetScale - scale) * 0.07;
    const step = Math.min(now - last, 50) / 900;
    last = now;
    progress = open ? Math.min(progress + step, 1) : Math.max(progress - step, 0);
    if (still.matches) { progress = open ? 1 : 0; }
    grow = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;

    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--x', `${x - box.left}px`);
    stage.style.setProperty('--y', `${y - box.top}px`);
    const small = hoverNone.matches ? 0 : Math.min(Math.max(w * 0.11, 80), 160) * scale;
    const full = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 1.05;
    stage.style.setProperty('--r', `${small + (full - small) * grow}px`);
    requestAnimationFrame(tick);
  };

  const follow = (event: PointerEvent) => {
    targetX = event.clientX;
    targetY = event.clientY;
    lastInput = performance.now();
  };

  const move = (event: PointerEvent) => {
    const target = event.target instanceof Element ? event.target : null;
    const onLink = Boolean(target?.closest('a,button'));
    if (onLink) {
      overLink = true;
      hoverScale = 0.35;
    } else {
      if (overLink) holdUntil = performance.now() + 200;
      overLink = false;
      hoverScale = 1;
    }
    follow(event);
  };

  const down = (event: PointerEvent) => {
    pressed = event.pointerType === 'mouse';
    follow(event);
  };
  const up = () => {
    pressed = false;
    targetScale = hoverScale;
  };

  window.addEventListener('pointermove', move);
  window.addEventListener('pointerdown', down);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  requestAnimationFrame(tick);
  return setOpen;
}
