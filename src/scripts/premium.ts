// Interacciones de la web. Todo es mejora progresiva: sin JavaScript el
// contenido se ve completo. Con «reducir movimiento» no hay nada automático.

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

// Aparición única al entrar en pantalla
const revealed = $$('.section__head, .ties > li, .steps > li, .space-card, .gallery figure, .banner__content, .invite .container, .cities .city, .faq details, .form, .member');
if ('IntersectionObserver' in window && !calm.matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );
  revealed.forEach((el) => {
    // Lo que ya está a la vista no se esconde
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('reveal');
    const i = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
    el.style.setProperty('--i', String(i % 3));
    io.observe(el);
  });
}

// Efectos ligados al scroll: profundidad en fotos, texto que se ilumina
const depth = $$('[data-depth]');
const words = $$('[data-words]').flatMap((block) => {
  const text = block.textContent!.trim().split(/\s+/);
  block.replaceChildren(
    ...text.flatMap((w) => {
      const span = document.createElement('span');
      span.textContent = w;
      span.className = 'word';
      return [span, document.createTextNode(' ')];
    }),
  );
  return [{ block, spans: $$('.word', block) }];
});
const header = document.querySelector<HTMLElement>('[data-header]');
const hero = document.querySelector<HTMLElement>('[data-hero]');
let queued = false;
function paint() {
  queued = false;
  header?.classList.toggle('is-solid', !hero || scrollY > hero.offsetHeight - 90);
  if (calm.matches) {
    words.forEach(({ spans }) => spans.forEach((s) => s.classList.add('is-lit')));
    return;
  }
  for (const el of depth) {
    const r = el.parentElement!.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height);
    el.style.transform = `translate3d(0, ${(p * -12).toFixed(2)}%, 0)`;
  }
  for (const { block, spans } of words) {
    const r = block.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3)));
    spans.forEach((s, i) => s.classList.toggle('is-lit', i < p * spans.length));
  }
}
const schedule = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(paint);
  }
};
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
paint();

// Portada
const slides = $$('.hero__slide');
if (slides.length) {
  const dots = $$<HTMLButtonElement>('[data-slide]');
  const pause = document.querySelector<HTMLButtonElement>('[data-pause]')!;
  let current = 0;
  let paused = calm.matches;
  let timer = 0;
  const show = (i: number) => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('is-active', n === current));
    dots.forEach((d, n) => d.setAttribute('aria-pressed', String(n === current)));
  };
  const run = () => {
    clearInterval(timer);
    pause.textContent = paused ? 'Reproducir' : 'Pausar';
    pause.closest('.hero')!.classList.toggle('is-paused', paused);
    if (!paused) timer = window.setInterval(() => show(current + 1), 6000);
  };
  dots.forEach((d, i) => d.addEventListener('click', () => (show(i), run())));
  pause.addEventListener('click', () => ((paused = !paused), run()));
  run();
}

// Cómo se conecta
const story = document.querySelector('[data-story]');
if (story && 'IntersectionObserver' in window) {
  const imgs = $$('.story__img', story);
  const steps = $$('.story__step', story);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const i = Number((e.target as HTMLElement).dataset.step);
        imgs.forEach((im, n) => im.classList.toggle('is-active', n === i));
        steps.forEach((s, n) => s.classList.toggle('is-active', n === i));
      }
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  steps.forEach((s) => io.observe(s));
}

// Carril de espacios
for (const rail of $$('[data-rail]')) {
  const track = rail.querySelector<HTMLElement>('.rail__track')!;
  const bar = rail.querySelector<HTMLElement>('[data-rail-bar]')!;
  const step = () => track.querySelector<HTMLElement>('li')!.offsetWidth + 24;
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    bar.style.transform = `scaleX(${max ? 0.2 + 0.8 * (track.scrollLeft / max) : 1})`;
  };
  const move = (dir: number) => track.scrollBy({ left: dir * step(), behavior: calm.matches ? 'auto' : 'smooth' });
  rail.querySelector('[data-rail-prev]')!.addEventListener('click', () => move(-1));
  rail.querySelector('[data-rail-next]')!.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  update();

  // Arrastrar con el ratón
  let startX = 0;
  let startLeft = 0;
  let down = false;
  let moved = false;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    moved = false;
    startX = e.clientX;
    startLeft = track.scrollLeft;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    if (Math.abs(e.clientX - startX) > 6) {
      moved = true;
      track.classList.add('is-dragging');
    }
    if (moved) track.scrollLeft = startLeft - (e.clientX - startX);
  });
  addEventListener('pointerup', () => {
    down = false;
    track.classList.remove('is-dragging');
  });
  track.addEventListener('click', (e) => moved && e.preventDefault(), true);
}

// Galerías a pantalla completa
const shots = $$<HTMLImageElement>('.gallery img');
if (shots.length && 'HTMLDialogElement' in window) {
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Fotografía ampliada');
  box.innerHTML =
    '<img alt=""><p></p><button type="button" class="round" data-prev aria-label="Foto anterior">←</button><button type="button" class="round" data-next aria-label="Foto siguiente">→</button><button type="button" class="round" data-close aria-label="Cerrar">×</button>';
  document.body.append(box);
  const img = box.querySelector('img')!;
  const caption = box.querySelector('p')!;
  let at = 0;
  const show = (i: number) => {
    at = (i + shots.length) % shots.length;
    img.src = shots[at].src.replace('-1600.', '-2560.');
    img.alt = caption.textContent = shots[at].alt;
  };
  shots.forEach((shot, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery__open';
    button.setAttribute('aria-label', `Ampliar: ${shot.alt}`);
    button.addEventListener('click', () => (show(i), box.showModal()));
    shot.after(button);
  });
  box.querySelector('[data-prev]')!.addEventListener('click', () => show(at - 1));
  box.querySelector('[data-next]')!.addEventListener('click', () => show(at + 1));
  box.querySelector('[data-close]')!.addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => e.target === box && box.close());
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
}
