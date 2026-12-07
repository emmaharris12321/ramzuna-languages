// Load the first photograph immediately; request later photographs only when used.
for (const gallery of document.querySelectorAll<HTMLElement>('[data-heritage-gallery]')) {
  const slides = Array.from(gallery.querySelectorAll<HTMLElement>('.heritage-slide'));
  const controls = gallery.querySelector<HTMLElement>('.heritage-controls');
  const pause = gallery.querySelector<HTMLButtonElement>('[data-pause]');
  if (!controls || !pause || slides.length < 2) continue;
  let index = 0;
  let busy = false;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduceMotion.matches;
  const loading = new Map<number, Promise<boolean>>();
  function load(i: number): Promise<boolean> {
    if (loading.has(i)) return loading.get(i)!;
    const slide = slides[i];
    const template = slide.querySelector<HTMLTemplateElement>('template[data-slide-picture]');
    if (template) template.replaceWith(template.content.cloneNode(true));
    const img = slide.querySelector('img')!;
    const source = slide.querySelector('source');
    const pending = new Promise<boolean>(resolve => {
      let timer: ReturnType<typeof setTimeout>;
      const finish = (ok: boolean) => {
        clearTimeout(timer); img.removeEventListener('load', onLoad); img.removeEventListener('error', onError); resolve(ok);
      };
      const onLoad = () => finish(true);
      const onError = () => {
        // A broken WebP should not prevent the JPEG fallback from working.
        if (source?.hasAttribute('srcset')) { source.removeAttribute('srcset'); if (img.complete && img.naturalWidth > 0) finish(true); }
        else finish(false);
      };
      img.addEventListener('load', onLoad); img.addEventListener('error', onError);
      timer = setTimeout(() => finish(false), 20000);
      if (img.complete && img.naturalWidth > 0) finish(true);
      else if (!template && img.complete && img.currentSrc && !img.naturalWidth) onError();
    });
    loading.set(i, pending);
    pending.then(ok => { if (!ok) loading.delete(i); });
    return pending;
  }
  function update() {
    controls!.hidden = false;
    pause!.textContent = paused ? 'Play' : 'Pause';
    pause!.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
  }
  function show(i: number) {
    index = i;
    slides.forEach((slide, n) => { slide.classList.toggle('active', n === i); slide.setAttribute('aria-hidden', String(n !== i)); });
  }
  async function move(direction: number) {
    if (busy) return;
    busy = true;
    try {
      for (let offset = 1; offset < slides.length; offset++) {
        const next = (index + direction * offset + slides.length) % slides.length;
        if (await load(next)) { show(next); break; }
      }
    } finally { busy = false; }
  }
  gallery.querySelector('[data-prev]')?.addEventListener('click', () => { paused = true; update(); void move(-1); });
  gallery.querySelector('[data-next]')?.addEventListener('click', () => { paused = true; update(); void move(1); });
  pause.addEventListener('click', () => { paused = !paused; update(); });
  reduceMotion.addEventListener?.('change', event => { if (event.matches) { paused = true; update(); } });
  update();
  void load(0).then(ok => { if (!ok) void move(1); });
  setInterval(() => {
    const bounds = gallery.getBoundingClientRect();
    const onScreen = bounds.bottom > 0 && bounds.top < innerHeight;
    if (!paused && onScreen && !document.hidden && !gallery.matches(':hover') && !gallery.contains(document.activeElement)) void move(1);
  }, 6000);
}
