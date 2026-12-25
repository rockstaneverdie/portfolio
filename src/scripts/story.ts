// История на странице работы, см. Story.astro. Пока её не тронули, кадры идут сами: время кадра считает полоска под ним (анимация st-fill).
// После нажатия, свайпа или стрелки кадры листает человек. Удержание ставит на паузу. После последнего кадра всё стоит, по кругу не идёт
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (document.documentElement.classList.contains('hello')) await new Promise((r) => addEventListener('hello', r, { once: true }));

document.querySelectorAll<HTMLElement>('.story').forEach((s) => {
  const pick = <T extends HTMLElement>(q: string) => [...s.querySelectorAll<T>(q)];
  const stage = s.querySelector<HTMLElement>('.frames')!, button = s.querySelector<HTMLButtonElement>('.hold')!;
  const frames = pick('.frame'), parts = pick('.chapters li'), lines = pick('.lines p'), last = frames.length - 1;
  const words = s.dataset.words!.split(',');
  // mine: листает человек. held: пауза кнопкой. down: палец держит кадр. seen: история на экране
  let at = 0, mine = calm, held = false, down = false, seen = false, begun = false, over = false;
  // Ролик, спрятанный на этой раскладке, не грузим и не играем
  const films = (i: number) => [...(frames[i]?.querySelectorAll('video') ?? [])].filter((v) => v.offsetWidth);

  // Ролики без своей анимации начинаются вместе с кадром, ролики в [data-roll] вместе с окном, в котором лежат
  const roll = (box: ParentNode = frames[at], late = false) => {
    if (!calm) box.querySelectorAll('video').forEach((v) => { if (v.offsetWidth && (late || !v.closest('[data-roll]'))) { v.currentTime = 0; if (!s.classList.contains('stop')) v.play().catch(() => {}); } });
  };
  // Спрятанные картинки другой раскладки не грузятся, ждать их нельзя
  const load = (i: number) => {
    if (!calm) films(i).forEach((v) => { v.preload = 'auto'; });
    return Promise.race([
    Promise.all([...(frames[i]?.querySelectorAll('img') ?? [])].filter((m) => m.offsetWidth).map((m) => { m.loading = 'eager'; return m.decode().catch(() => {}); })),
    new Promise((r) => setTimeout(r, 2500)),
    ]);
  };

  const sync = () => {
    const stop = held || down || !seen || !begun;
    s.classList.toggle('stop', stop);
    s.classList.toggle('mine', mine);
    films(at).forEach((v) => { if (v.currentTime && !v.ended) stop ? v.pause() : v.play().catch(() => {}); });
    // У кнопки три вида: пауза, дальше, сначала
    const say = over || (mine && at === last) ? 2 : held || mine ? 1 : 0;
    button.dataset.now = String(say);
    button.setAttribute('aria-label', words[say]);
  };

  const show = (to: number) => {
    const back = to < at;
    over = false;
    films(at).forEach((v) => v.pause());
    s.classList.toggle('back', back);
    [frames, parts, lines].forEach((list) => list.forEach((e) => e.classList.remove('on')));
    // Тот же кадр ещё раз: без пересчёта стилей анимации не начнутся сначала
    void s.offsetWidth;
    at = to;
    [frames, parts, lines].forEach((list) => list[at].classList.add('on'));
    parts.forEach((p, i) => {
      p.classList.toggle('past', i < at);
      const b = p.firstElementChild!;
      if (i === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    films(at).forEach((v) => { v.currentTime = 0; });
    roll();
    sync();
    load(at + 1);
  };
  // Человек взял управление: дальше само не листается
  const take = (to: number) => { mine = true; held = false; show(Math.max(0, Math.min(last, to))); };
  const step = (by: number) => {
    // Нажали после последнего кадра: история кончилась, дальше текст
    if (at + by > last) return document.querySelector('.read')?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
    take(at + by);
  };

  s.addEventListener('animationend', async (e) => {
    // Такая же полоска есть у ролика внутри сцены, её конец кадр не листает
    if (e.animationName !== 'st-fill' || mine || !(e.target as Element).closest('.chapters')) return;
    if (at === last) { over = true; return sync(); }
    const from = at;
    await load(at + 1);
    if (at === from && !mine) show(at + 1);
  });

  // Скорость и запуск роликов, которые ждут своего окна
  if (!calm) frames.forEach((f, i) => f.querySelectorAll('video').forEach((v) => {
    v.playbackRate = v.defaultPlaybackRate = Number(v.dataset.rate ?? 1);
    v.closest('[data-roll]')?.addEventListener('animationstart', (e) => { if (e.target === e.currentTarget && i === at) roll(e.currentTarget as Element, true); });
  }));

  parts.forEach((p, i) => p.firstElementChild!.addEventListener('click', () => take(i)));
  button.addEventListener('click', () => {
    const say = button.dataset.now;
    if (say === '2') { mine = calm; held = false; return show(0); }
    // «Дальше» снова отдаёт историю самой себе
    if (mine) { mine = calm; held = false; return show(calm ? Math.min(at + 1, last) : at); }
    held = !held;
    sync();
  });

  // Палец и мышь: короткое нажатие слева назад, в остальном месте вперёд, свайп листает, удержание ставит на паузу
  let id: number | null = null, x = 0, y = 0, timer = 0, slid = false;
  const end = () => { clearTimeout(timer); id = null; stage.style.removeProperty('--pull'); if (down) { down = false; sync(); } };
  stage.addEventListener('pointerdown', (e) => {
    if (e.button || !e.isPrimary) return;
    id = e.pointerId; x = e.clientX; y = e.clientY; slid = false;
    timer = window.setTimeout(() => { down = true; sync(); }, 220);
  });
  addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - x;
    if (!slid && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y)) slid = true;
    // На краях истории кадр поддаётся слабее
    if (slid && !calm) stage.style.setProperty('--pull', `${dx * ((at === 0 && dx > 0) || (at === last && dx < 0) ? .12 : .4)}px`);
  }, { passive: true });
  addEventListener('pointerup', (e) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - x, long = down, moved = Math.hypot(dx, e.clientY - y) > 8;
    end();
    if (slid && Math.abs(dx) > 40) return dx > 0 && !at ? undefined : step(dx > 0 ? -1 : 1);
    if (long || moved) return;
    const box = stage.getBoundingClientRect();
    e.clientX < box.left + box.width * .3 ? at && step(-1) : step(1);
  });
  addEventListener('pointercancel', (e) => { if (e.pointerId === id) end(); });
  stage.addEventListener('dragstart', (e) => e.preventDefault());
  addEventListener('keydown', (e) => {
    if (!seen || e.altKey || e.metaKey || e.ctrlKey || (e.target as Element).closest?.('input, textarea')) return;
    if (e.key === 'ArrowRight' && at < last) step(1);
    if (e.key === 'ArrowLeft' && at) step(-1);
  });

  // Названия решений в тексте возвращают к своему кадру
  document.querySelectorAll<HTMLAnchorElement>('.read a[href^="#frame-"]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    take(Number(a.hash.slice(7)) - 1);
    scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' });
    (parts[at].firstElementChild as HTMLElement).focus({ preventScroll: true });
  }));

  // Ссылка сразу на кадр: /work/miron/#frame-3. Якорь убираем, иначе браузер подвинет страницу к самому кадру
  const link = Number(location.hash.match(/^#frame-(\d+)$/)?.[1] ?? 0) - 1;
  if (link >= 0) { history.replaceState(history.state, '', location.pathname + location.search); scrollTo({ top: 0, behavior: 'instant' }); }
  if (link > 0 && link <= last) { begun = true; load(link).then(() => show(link)); }

  new IntersectionObserver(([v]) => {
    seen = v.intersectionRatio >= .5;
    sync();
    if (!seen || begun) return;
    load(0).then(() => { begun = true; sync(); load(1); });
  }, { threshold: [0, .5] }).observe(stage);
});

export {};
