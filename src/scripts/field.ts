// Dots behind the hero. A ring runs through them when the page opens, and they light up around the pointer.
// It draws only while something moves.
export function field(calm: boolean) {
  const hero = document.querySelector<HTMLElement>('[data-field]');
  if (!hero || calm) return;
  const sheet = document.createElement('canvas');
  sheet.className = 'field';
  sheet.setAttribute('aria-hidden', 'true');
  hero.prepend(sheet);
  const c = sheet.getContext('2d')!;
  const gap = 30;
  const reach = 150;
  let W = 0; let H = 0; let dots: { x: number; y: number; v: number }[] = [];
  let mouse: { x: number; y: number } | null = null;
  let rings: { x: number; y: number; at: number }[] = [];
  let tint = { quiet: '', lit: '' };
  let awake = false;
  let drawn = false;
  const paintBox = () => {
    const fine = Math.min(devicePixelRatio || 1, 2);
    W = sheet.clientWidth; H = sheet.clientHeight;
    sheet.width = W * fine; sheet.height = H * fine;
    c.setTransform(fine, 0, 0, fine, 0, 0);
    dots = [];
    const left = (W % gap) / 2;
    for (let y = gap / 2; y < H; y += gap) for (let x = left; x <= W; x += gap) dots.push({ x, y, v: 0 });
  };
  const colors = () => {
    const probe = document.createElement('span');
    probe.className = 'passage-colors';
    document.documentElement.append(probe);
    const s = getComputedStyle(probe);
    tint = { quiet: s.borderTopColor, lit: s.color };
    probe.remove();
  };
  let held = 0;
  const frame = (now: number) => {
    // While the way between the two sites plays, the dots hold still: they would redraw the whole moving page.
    const { passage, arriving } = document.documentElement.dataset;
    if ((passage || arriving) && drawn) { held ||= now; requestAnimationFrame(frame); return; }
    if (held) { rings.forEach((r) => { r.at += now - held; }); held = 0; }
    drawn = true;
    let moving = rings.length > 0;
    rings = rings.filter((r) => now - r.at < 1900);
    c.clearRect(0, 0, W, H);
    for (const d of dots) {
      let goal = 0; let px = 0; let py = 0;
      if (mouse) {
        const dx = d.x - mouse.x; const dy = d.y - mouse.y; const far = Math.hypot(dx, dy);
        if (far < reach) { goal = (1 - far / reach) ** 1.4; px = (dx / (far || 1)) * goal * 9; py = (dy / (far || 1)) * goal * 9; }
      }
      for (const r of rings) {
        const age = Math.max(0, now - r.at) / 1900;
        const off = Math.abs(Math.hypot(d.x - r.x, d.y - r.y) - age * Math.max(W, 900) * 0.95);
        if (off < 90) goal = Math.max(goal, (1 - off / 90) * (1 - age) * 0.9);
      }
      d.v += (goal - d.v) * 0.16;
      if (Math.abs(goal - d.v) > 0.004) moving = true; else d.v = goal;
      c.globalAlpha = 0.5 + d.v * 0.5;
      c.fillStyle = d.v > 0.06 ? tint.lit : tint.quiet;
      const size = 1 + d.v * 1.9;
      c.beginPath();
      c.arc(d.x + px * (d.v / (goal || 1)), d.y + py * (d.v / (goal || 1)), size, 0, 7);
      c.fill();
    }
    awake = moving;
    if (moving) requestAnimationFrame(frame);
  };
  const wake = () => { if (!awake) { awake = true; requestAnimationFrame(frame); } };
  const here = (e: PointerEvent) => { const r = sheet.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse = here(e); wake(); } });
  hero.addEventListener('pointerleave', () => { mouse = null; wake(); });
  hero.addEventListener('pointerdown', (e) => { rings.push({ ...here(e), at: performance.now() }); wake(); });
  new ResizeObserver(() => { paintBox(); drawn = false; if (awake) return; awake = true; frame(performance.now()); }).observe(sheet);
  // A new theme brings new colors.
  new MutationObserver(() => { colors(); wake(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { colors(); wake(); });
  colors();
  paintBox();
  rings.push({ x: W * 0.72, y: H * 0.42, at: performance.now() + 250 });
  wake();
}
