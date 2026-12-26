import { field } from './field';

const root = document.documentElement;
const all = <T extends Element = HTMLElement>(s: string, from: ParentNode = document) => [...from.querySelectorAll<T>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme: light, dark, or whatever the device uses.
const buttons = all<HTMLButtonElement>('[data-set-theme]');
const showTheme = () => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === (root.dataset.theme ?? 'system'))));
buttons.forEach((b) => b.addEventListener('click', () => {
  const choice = b.dataset.setTheme!;
  const apply = () => {
    if (choice === 'system') delete root.dataset.theme;
    else root.dataset.theme = choice;
    showTheme();
  };
  try {
    if (choice === 'system') localStorage.removeItem('theme');
    else localStorage.setItem('theme', choice);
  } catch { /* storage is blocked: the choice lasts until the page closes */ }
  if (document.startViewTransition && !calm) document.startViewTransition(apply);
  else apply();
}));
showTheme();

// Copy email. The address is put together here so it is not plain text in the page.
all<HTMLButtonElement>('[data-copy-email]').forEach((b) => {
  const label = b.querySelector('span')!;
  const idle = label.textContent;
  let timer = 0;
  b.addEventListener('click', async () => {
    const mail = ['lutfenour', 'gmail.com'].join('@');
    let copied = true;
    try { await navigator.clipboard.writeText(mail); } catch { copied = false; }
    label.textContent = copied ? 'Copied ✓' : mail;
    clearTimeout(timer);
    timer = window.setTimeout(() => { label.textContent = idle; }, copied ? 2500 : 12000);
  });
});

// Underline the section you are in, in the menu and in a write-up's contents.
const links = all<HTMLAnchorElement>('.menu .tab[href^="#"], .toc a');
const spots = links.map((l) => document.getElementById(decodeURIComponent(l.hash.slice(1))));
const inArticle = document.querySelector('.toc') !== null;
let queued = false;
const track = () => {
  queued = false;
  root.classList.toggle('scrolled', scrollY > 8);
  let now = inArticle ? 0 : -1;
  spots.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) now = i; });
  links.forEach((l, i) => (i === now ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(track); } }, { passive: true });
track();

// Figures: set the order in which their parts appear.
all('[data-play]').forEach((f) => {
  const step = Number(f.dataset.step ?? 90);
  all('.part', f).forEach((e, i) => { e.style.animationDelay = `${i * step}ms`; });
  all<SVGPolylineElement>('polyline', f).forEach((e) => e.setAttribute('pathLength', '1'));
  all('.span', f).forEach((e) => {
    const width = (e.offsetParent as HTMLElement | null)?.offsetWidth || 1;
    e.style.animationDelay = `${(e.offsetLeft / width) * 3200}ms`;
    e.style.animationDuration = `${(e.offsetWidth / width) * 3200}ms`;
  });
});
all('[data-replay]').forEach((b) => b.addEventListener('click', () => {
  const f = b.closest('[data-play]')!;
  f.classList.remove('go', 'wait');
  void (f as HTMLElement).offsetWidth;
  f.classList.add('go');
}));

// Play each block once, when it is first seen.
if (!calm) {
  const seen = new IntersectionObserver((list) => list.forEach((x) => {
    if (!x.isIntersecting) return;
    x.target.classList.replace('wait', 'go');
    seen.unobserve(x.target);
  }), { threshold: 0.18, rootMargin: '0px 0px -5% 0px' });
  // Coming back from TrojanAtlas, what is on screen is already there: only the rest plays in.
  const back = root.dataset.arriving === 'out';
  const onScreen = (e: Element) => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  all('.rise, [data-play]').forEach((e) => { if (back && onScreen(e)) return; e.classList.add('wait'); seen.observe(e); });
}
field(calm);
root.classList.add('ready');
