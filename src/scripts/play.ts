// Всё, с чем можно играть на сайте
const all = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Пока на входе показывается имя, сцены ждут
if (document.documentElement.classList.contains('hello')) await new Promise((r) => addEventListener('hello', r, { once: true }));

// Предмет оживает один раз, когда появляется. Видео идёт, только пока его видно
const io = new IntersectionObserver((list) => list.forEach((x) => x.isIntersecting && (x.target.classList.add('seen'), io.unobserve(x.target))), { threshold: 0.45 });
all('.obj').forEach((o) => io.observe(o));
// Safari не умеет прозрачность в webm, там остаётся неподвижный кадр
const alpha = !('GestureEvent' in window);
const film = new IntersectionObserver((list) => list.forEach((x) => { const v = x.target as HTMLVideoElement; x.isIntersecting ? v.play().catch(() => {}) : v.pause(); }));
if (alpha && !calm) all('.rope').forEach((v) => film.observe(v));

// WhatchaSay: сцена идёт один раз с субтитрами. На последнем кадре курсор нажимает biscuits, открывается карточка, и всё застывает
all('.film:not(.tale .film)').forEach((f) => {
  const v = f.querySelector('video')!, lines = [...f.querySelectorAll<HTMLElement>('.line')];
  // Реплики по времени ролика, в секундах
  const cues: [string, number, number][] = [['s-eat', 0, 3.04], ['s-bisc', 5.15, 99]];
  const show = (id: string) => lines.forEach((l) => l.classList.toggle('on', l.dataset.line === id));
  const tick = () => {
    if (v.ended) return;
    show(cues.find(([, a, b]) => v.currentTime >= a && v.currentTime < b)?.[0] ?? 's-none');
    f.classList.toggle('aim', v.currentTime > 5.9);
    if (!v.paused) requestAnimationFrame(tick);
  };
  v.addEventListener('playing', () => { f.classList.add('ready'); tick(); });
  v.addEventListener('ended', () => { f.classList.add('hit'); setTimeout(() => show('card'), 260); });
  if (calm) return;
  let timer = 0;
  new IntersectionObserver(([x]) => {
    clearTimeout(timer);
    if (v.ended) return;
    if (!x.isIntersecting) return v.pause();
    v.preload = 'auto';
    timer = window.setTimeout(() => v.play().catch(() => {}), v.currentTime ? 0 : 400);
  }, { threshold: 0.5 }).observe(f);
});

// Design Hub: ролик идёт один раз, предметы с data-at выходят в свою секунду
const finish = (m: HTMLElement) => m.classList.add('done');
all('.tour').forEach((m) => {
  const v = m.querySelector('video')!, items = [...m.querySelectorAll<HTMLElement>('[data-at]')];
  if (calm) return finish(m);
  const tick = () => {
    items.forEach((i) => { if (v.currentTime >= Number(i.dataset.at)) i.classList.add('out'); });
    if (!v.paused) requestAnimationFrame(tick);
  };
  v.addEventListener('playing', () => { m.classList.add('ready'); tick(); });
  v.addEventListener('ended', () => finish(m));
  let timer = 0;
  new IntersectionObserver(([x], me) => {
    clearTimeout(timer);
    if (m.classList.contains('done')) return me.disconnect();
    if (!x.isIntersecting) return v.pause();
    v.preload = 'auto';
    // Если браузер не даёт проиграть, показываем итог сразу
    timer = window.setTimeout(() => v.play().catch((e) => { if (e.name === 'NotAllowedError') finish(m); }), v.currentTime ? 0 : 250);
  }, { threshold: 0.6 }).observe(m);
});

// Лендинги: показ начинается, когда картинки готовы. Сами шаги описаны в site.css
all('.sites').forEach((s) => {
  if (calm) return;
  new IntersectionObserver(([x], me) => {
    if (!x.isIntersecting) return;
    me.disconnect();
    const ready = [...s.querySelectorAll('img')].filter((i) => i.offsetWidth).map((i) => i.decode().catch(() => {}));
    Promise.race([Promise.all(ready), new Promise((r) => setTimeout(r, 2500))]).then(() => s.classList.add('go'));
  }, { threshold: 0.6 }).observe(s);
});

// Облёты: два фото прилетают в форму, курсор нажимает кнопку, между ними встают недостающие кадры, и всё схлопывается в видео.
// Что где стоит на каждом шаге, описано в site.css
all('.fly:not(.told)').forEach((f) => {
  if (calm) return;
  const v = f.querySelector('video')!;
  let seen = false, started = false;
  const roll = () => { if (f.dataset.step === 'show' && seen && !v.ended) v.play().catch((e) => { if (e.name === 'NotAllowedError') f.classList.add('still'); }); };
  const steps: [string, number][] = [['load', 450], ['go', 1450], ['fan', 1680], ['shut', 2530], ['show', 2750]];
  new IntersectionObserver(([x]) => {
    seen = x.isIntersecting;
    if (!seen) return v.pause();
    if (started) return roll();
    started = true;
    v.preload = 'auto';
    v.defaultPlaybackRate = v.playbackRate = 1.6;
    steps.forEach(([step, at]) => setTimeout(() => { f.dataset.step = step; roll(); }, at));
  }, { threshold: 0.6 }).observe(f);
});

// Страница работы: сцена «было → стало» проходит сама, когда картинки готовы. Если уйти вниз и вернуться, покажется снова
if (!calm) all('.tale').forEach((t) => {
  // Видео внутри сцены стартует вместе со своим шагом
  t.querySelectorAll('video').forEach((v) => {
    v.playbackRate = 1.6;
    v.parentElement!.addEventListener('animationstart', (e) => { if (e.target === v.parentElement) { v.currentTime = 0; v.play().catch(() => {}); } });
  });
  const ready = [...t.querySelectorAll('img')].map((i) => i.decode().catch(() => {}));
  // Нажатие на «было» показывает сцену сначала, на «стало» сразу переходит к решению. Если этот кадр уже идёт, нажатие ставит его на паузу
  const go = (ms: number) => { t.classList.add('go'); t.getAnimations({ subtree: true }).forEach((a) => { a.currentTime = ms; ms < Number(a.effect!.getComputedTiming().endTime) ? a.play() : a.finish(); }); };
  if (matchMedia('(min-height: 560px)').matches) t.querySelectorAll('.foot b').forEach((b, i) => {
    const button = Object.assign(document.createElement('button'), { type: 'button', textContent: b.textContent });
    button.setAttribute('aria-label', `${b.textContent}: ${document.documentElement.lang === 'ru' ? 'показать или поставить на паузу' : 'show or pause'}`);
    b.replaceChildren(button);
    button.addEventListener('click', () => {
      const turn = parseFloat(getComputedStyle(t).getPropertyValue('--hold')) * 1000 + 3200, list = t.getAnimations({ subtree: true });
      const left = list.filter((a) => a.playState !== 'finished'), now = Number(left[0]?.currentTime ?? 0);
      if (!left.length || Number(now >= turn) !== i) return go(i ? turn : 0);
      const stop = left[0].playState === 'running';
      left.forEach((a) => (stop ? a.pause() : a.play()));
      t.querySelectorAll('video').forEach((v) => (stop ? v.pause() : v.currentTime && !v.ended && v.play().catch(() => {})));
    });
  });
  let away = false;
  new IntersectionObserver(([x]) => {
    if (!x.isIntersecting) { away = t.classList.contains('go'); return; }
    if (x.intersectionRatio < 0.6) return;
    if (away) { away = false; go(0); return; }
    Promise.race([Promise.all(ready), new Promise((r) => setTimeout(r, 2500))]).then(() => t.classList.add('go'));
  }, { threshold: [0, 0.6] }).observe(t.querySelector('.stage')!);
});

// Готовое видео на странице работы проигрывается один раз, когда до него долистали
if (!calm) all('video.once').forEach((v) => new IntersectionObserver(([x], me) => {
  if (!x.isIntersecting) return;
  me.disconnect();
  (v as HTMLVideoElement).play().catch(() => {});
}, { threshold: 0.6 }).observe(v));

// Соцсети: колода. Смахнуть, нажать или Enter
all('.stack').forEach((stack) => {
  let cards = [...stack.children] as HTMLElement[], start: number | null = null, dx = 0, swiped = false;
  const next = (side: number) => {
    const [c, ...rest] = cards;
    cards = [...rest, c];
    c.style.translate = '';
    const flip = () => cards.forEach((k, i) => k.style.setProperty('--n', String(i)));
    if (calm) return flip();
    c.style.setProperty('--out', String(side));
    c.classList.add('away');
    setTimeout(() => { c.classList.remove('away'); flip(); }, 230);
  };
  stack.addEventListener('pointerdown', (e) => { if (e.button) return; start = e.clientX; dx = 0; swiped = false; stack.setPointerCapture(e.pointerId); stack.classList.add('drag'); });
  stack.addEventListener('pointermove', (e) => { if (start === null) return; dx = e.clientX - start; cards[0].style.translate = `${dx}px 0`; });
  stack.addEventListener('lostpointercapture', () => { stack.classList.remove('drag'); start = null; if (Math.abs(dx) > 50) { swiped = true; next(Math.sign(dx)); } else cards[0].style.translate = ''; });
  stack.addEventListener('click', () => { if (swiped) swiped = false; else next(1); });
});

// KoKo машет, звёздочка на первом экране рассыпается и собирается
const replay = (el: HTMLElement, cls: string) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
all('.hand').forEach((h) => h.addEventListener('click', () => replay(h, 'wave')));
all('.star').forEach((s) => s.addEventListener('click', () => replay(s, 'again')));

export {};
