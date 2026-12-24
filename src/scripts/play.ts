// Всё, с чем можно играть на сайте
const all = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Пока на входе показывается имя, сцены ждут
if (document.documentElement.classList.contains('hello')) await new Promise((r) => addEventListener('hello', r, { once: true }));

// Сцена начинается, когда видна половина предмета: пока он доезжает до середины, всё уже движется. Пауза, когда осталось меньше трети.
// WhatchaSay на широком экране ждёт 85%: половина там видна сразу, и ролик прошёл бы до прокрутки.
// В столбце на экран попадают сразу две работы, поэтому нижняя четверть экрана не считается. На телефоне работа видна почти одна, там хватает десятой части
const stage = (el: Element, on: () => void, off = () => {}) => {
  let io: IntersectionObserver | undefined, was: boolean | undefined;
  const enough = el.closest('.whatchasay') && innerWidth > 760 ? 0.85 : 0.5;
  const watch = () => {
    const run = !!el.closest('.run');
    if (run === was) return;
    was = run;
    io?.disconnect();
    io = new IntersectionObserver((list) => {
      const r = list[list.length - 1].intersectionRatio;
      if (r >= enough) on(); else if (r < 0.33) off();
    }, { threshold: [0, 0.33, enough], rootMargin: run ? '0px' : `0px 0px ${innerWidth > 760 ? -25 : -10}% 0px` });
    io.observe(el);
  };
  watch();
  addEventListener('resize', watch);
};
all('.obj').forEach((o) => stage(o, () => { o.classList.add('seen'); o.classList.remove('off'); }, () => o.classList.add('off')));

// Когда видна одна работа, картинки и ролик следующей уже грузятся. rootMargin тут не помогает: ленту обрезает .stage
const ahead = new IntersectionObserver((list) => list.forEach((x) => {
  if (!x.isIntersecting) return;
  ahead.unobserve(x.target);
  [x.target, x.target.nextElementSibling].forEach((i) => {
    i?.querySelectorAll('img').forEach((m) => { m.loading = 'eager'; if (m.offsetWidth) m.decode().catch(() => {}); });
    if (!calm) i?.querySelectorAll('video').forEach((v) => { if (v.offsetWidth) v.preload = 'auto'; });
  });
}));
all('.item').forEach((i) => ahead.observe(i));

// Зовёт fn на каждый показанный кадр ролика, а не на каждый кадр экрана: на 120 Гц это в четыре раза реже
const frames = (v: HTMLVideoElement, fn: (sec: number) => void) => {
  let run = 0;
  v.addEventListener('playing', () => {
    const me = ++run;
    const step = () => {
      if (me !== run || v.paused || v.ended) return;
      fn(v.currentTime);
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(step); else requestAnimationFrame(step);
    };
    step();
  });
};

// Мирончик на проводе двигается, только пока его видно
const film = new IntersectionObserver((list) => list.forEach((x) => { const v = x.target as HTMLVideoElement; x.isIntersecting ? v.play().catch(() => {}) : v.pause(); }));
if (!calm) all('.rope').forEach((v) => film.observe(v));

// WhatchaSay: сцена идёт один раз с субтитрами. На последнем кадре курсор нажимает biscuits, открывается карточка, и всё застывает
all('.film:not(.tale .film)').forEach((f) => {
  const v = f.querySelector('video')!, lines = [...f.querySelectorAll<HTMLElement>('.line')];
  // Реплики по времени ролика, в секундах
  const cues: [string, number, number][] = [['s-eat', 0, 3.04], ['s-bisc', 5.15, 99]];
  let now = '';
  const show = (id: string) => {
    if (id === now) return;
    now = id;
    lines.forEach((l) => l.classList.toggle('on', l.dataset.line === id));
  };
  v.addEventListener('playing', () => f.classList.add('ready'));
  frames(v, (sec) => {
    show(cues.find(([, a, b]) => sec >= a && sec < b)?.[0] ?? 's-none');
    f.classList.toggle('aim', sec > 5.9);
  });
  v.addEventListener('ended', () => { f.classList.add('hit'); setTimeout(() => show('card'), 260); });
  if (calm) return;
  // Если браузер не даёт проиграть, показываем итог сразу
  stage(f, () => { if (!v.ended) v.play().catch((e) => { if (e.name === 'NotAllowedError') { f.classList.add('ready', 'aim', 'hit'); show('card'); } }); }, () => v.pause());
});

// Design Hub: ролик идёт один раз, предметы с data-at выходят в свою секунду
const finish = (m: HTMLElement) => m.classList.add('done');
all('.tour').forEach((m) => {
  // На телефоне вместо ролика с монитором настоящая мобильная версия: в поиск пишут «лого», и файлы вылетают. Шаги в phone.css
  const pocket = m.querySelector<HTMLElement>('.pocket');
  if (pocket?.offsetWidth) {
    if (calm) return finish(m);
    stage(m, () => {
      Promise.race([Promise.all([...pocket.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 2500))]).then(() => m.classList.add('go', 'done'));
    });
    return;
  }
  const v = m.querySelector('video')!;
  let items = [...m.querySelectorAll<HTMLElement>('[data-at]')];
  if (calm) return finish(m);
  v.addEventListener('playing', () => m.classList.add('ready'));
  frames(v, (sec) => { items = items.filter((i) => sec < Number(i.dataset.at) || void i.classList.add('out')); });
  v.addEventListener('ended', () => finish(m));
  v.defaultPlaybackRate = v.playbackRate = 1.25;
  // Если браузер не даёт проиграть, показываем итог сразу
  stage(m, () => { if (!m.classList.contains('done')) v.play().catch((e) => { if (e.name === 'NotAllowedError') finish(m); }); }, () => v.pause());
});

// Лендинги: показ начинается, когда картинки готовы. Сами шаги описаны в site.css
all('.sites').forEach((s) => {
  if (calm) return;
  stage(s, () => {
    const ready = [...s.querySelectorAll('img')].filter((i) => i.offsetWidth).map((i) => i.decode().catch(() => {}));
    Promise.race([Promise.all(ready), new Promise((r) => setTimeout(r, 2500))]).then(() => s.classList.add('go'));
  });
});

// Облёты: два фото прилетают в форму, курсор нажимает кнопку, между ними встают недостающие кадры, и всё схлопывается в видео.
// Что где стоит на каждом шаге, описано в site.css
all('.fly:not(.told)').forEach((f) => {
  if (calm) return;
  const v = f.querySelector('video')!;
  let seen = false, timer = 0, since = 0, at = 0;
  const roll = () => { if (f.dataset.step === 'show' && seen && !v.ended) v.play().catch((e) => { if (e.name === 'NotAllowedError') f.classList.add('still'); }); };
  const steps: [string, number][] = [['load', 100], ['go', 1100], ['fan', 1330], ['shut', 2180], ['show', 2400]];
  // at: сколько сцена уже прошла, since: когда пошла, 0 значит стоит. Ушли с середины: время стоит, вернулись: идёт дальше
  const walk = () => {
    if (!steps.length) return roll();
    since = performance.now();
    timer = window.setTimeout(() => { const [step, ms] = steps.shift()!; at = ms; f.dataset.step = step; walk(); }, steps[0][1] - at);
  };
  // 24 кадра × 1.25 = ровно 30 в секунду: на экранах 60 и 120 Гц каждый кадр стоит одинаково долго
  v.defaultPlaybackRate = v.playbackRate = 1.25;
  // Сцена идёт по таймеру, поэтому сначала ждёт, пока картинки распакованы, а ролик готов показать первый кадр.
  // .set заранее кладёт фото на свои слои: иначе видеокарта получает их все разом, и первые кадры пропадают
  let ready: Promise<unknown> | undefined;
  const load = () => ready ??= Promise.race([
    Promise.all([
      ...[...f.querySelectorAll('img')].filter((i) => i.offsetWidth).map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }),
      // До видео ещё две секунды сцены, а айфон может не грузить его заранее, поэтому долго не ждём
      new Promise<void>((r) => { if (v.readyState > 2) return r(); v.preload = 'auto'; v.addEventListener('canplay', () => r(), { once: true }); setTimeout(r, 900); }),
    ]),
    new Promise((r) => setTimeout(r, 3500)),
  ]).then(() => { f.classList.add('set'); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); });
  v.addEventListener('ended', () => f.classList.remove('set'));
  stage(f, () => { if (!seen) { seen = true; load().then(() => { if (seen && !since) walk(); }); } }, () => {
    if (since && steps.length) { clearTimeout(timer); at += performance.now() - since; }
    since = 0;
    seen = false;
    v.pause();
  });
});

// Страница работы: сцена «было → стало» проходит сама, когда картинки готовы. Если уйти вниз и вернуться, покажется снова
if (!calm) all('.tale').forEach((t) => {
  // Видео внутри сцены стартует вместе со своим шагом
  t.querySelectorAll('video').forEach((v) => {
    v.playbackRate = 1.6;
    v.parentElement!.addEventListener('animationstart', (e) => { if (e.target === v.parentElement) { v.currentTime = 0; v.play().catch(() => {}); } });
  });
  const ready = [...t.querySelectorAll('img')].map((i) => i.decode().catch(() => {}));
  // Только шаги сцены: пружинка нажатия на подпись тоже попадает в getAnimations
  const acts = () => t.getAnimations({ subtree: true }).filter((a) => a instanceof CSSAnimation);
  // Нажатие на «было» показывает сцену сначала, на «стало» сразу переходит к решению. Если этот кадр уже идёт, нажатие ставит его на паузу
  const go = (ms: number) => { t.classList.add('go'); acts().forEach((a) => { a.currentTime = ms; ms < Number(a.effect!.getComputedTiming().endTime) ? a.play() : a.finish(); }); };
  if (matchMedia('(min-height: 560px), (max-width: 760px) and (orientation: portrait)').matches) t.querySelectorAll('.foot b').forEach((b, i) => {
    const button = Object.assign(document.createElement('button'), { type: 'button', textContent: b.textContent });
    button.setAttribute('aria-label', `${b.textContent}: ${document.documentElement.lang === 'ru' ? 'показать или поставить на паузу' : 'show or pause'}`);
    b.replaceChildren(button);
    button.addEventListener('click', () => {
      const turn = parseFloat(getComputedStyle(t).getPropertyValue('--hold')) * 1000 + 3200, list = acts();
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

// Соцсети: колода. Смахнуть, нажать или Enter. Карта идёт за пальцем, следующая подрастает вместе с ней (--p от 0 до 1)
all('.stack').forEach((stack) => {
  const order = [...stack.children] as HTMLElement[], dots = [...(stack.nextElementSibling?.children ?? [])];
  let cards = order, finger: number | null = null, from = 0, dx = 0, moved = false, touched = false;
  const mark = () => dots.forEach((d, i) => d.classList.toggle('on', order[i] === cards[0]));
  mark();
  let trail: [number, number][] = [];
  const lean = (x: number) => Math.max(-12, Math.min(12, x * .035));
  // speed в пикселях за миллисекунду. Карта улетает с той скоростью, с какой её бросили
  const next = (side: number, x = 0, speed = 0, slow = 260) => {
    const [c, ...rest] = cards, out = stack.offsetHeight * .8;
    cards = [...rest, c];
    stack.style.removeProperty('--p');
    if (!calm) {
      const ms = speed ? Math.max(130, Math.min(300, (out - Math.abs(x)) / speed)) : slow;
      c.getAnimations().forEach((a) => { if (!(a instanceof CSSTransition)) a.cancel(); });
      c.classList.add('away');
      const flight = c.animate([{ translate: `${x}px 0`, rotate: `${lean(x)}deg`, opacity: 1 }, { opacity: 1, offset: .35 }, { translate: `${side * out}px 0`, rotate: `${side * 14}deg`, opacity: 0 }], { duration: ms, easing: speed ? 'cubic-bezier(.25, .25, .5, 1)' : 'cubic-bezier(.5, 0, .9, .7)' });
      // Долетела: ложится под колоду и проступает уже там
      flight.onfinish = () => { c.classList.remove('away'); c.animate([{ opacity: 0 }, { opacity: 1 }], 220); };
    }
    c.style.translate = c.style.rotate = '';
    cards.forEach((k, i) => k.style.setProperty('--n', String(i)));
    mark();
  };
  const drop = (e: PointerEvent, keep: boolean) => {
    if (e.pointerId !== finger) return;
    finger = null;
    stack.classList.remove('drag');
    // Скорость считаем по последним 80 мс: если палец остановился перед отпусканием, броска нет
    const first = trail.find(([t]) => e.timeStamp - t < 80), speed = first && e.timeStamp > first[0] ? (e.clientX - first[1]) / (e.timeStamp - first[0]) : 0;
    const thrown = Math.abs(speed) > .4 && Math.abs(dx) > 12 && Math.sign(speed) === Math.sign(dx);
    if (keep && (thrown || Math.abs(dx) > cards[0].offsetWidth * .3)) return next(Math.sign(dx), dx, Math.max(1.2, Math.abs(speed)));
    stack.style.removeProperty('--p');
    cards[0].style.translate = cards[0].style.rotate = '';
  };
  stack.addEventListener('pointerdown', (e) => {
    if (e.button || finger !== null) return;
    touched = true;
    finger = e.pointerId;
    from = e.clientX;
    dx = 0;
    moved = false;
    trail = [[e.timeStamp, from]];
    stack.setPointerCapture(finger);
    stack.classList.add('drag');
  });
  stack.addEventListener('pointermove', (e) => {
    if (e.pointerId !== finger) return;
    dx = e.clientX - from;
    if (Math.abs(dx) > 6) moved = true;
    trail = [...trail.slice(-12), [e.timeStamp, e.clientX]];
    cards[0].style.translate = `${dx}px 0`;
    if (!calm) cards[0].style.rotate = `${lean(dx)}deg`;
    stack.style.setProperty('--p', String(Math.min(1, Math.abs(dx) / (cards[0].offsetWidth * .5))));
  });
  stack.addEventListener('pointerup', (e) => drop(e, true));
  stack.addEventListener('pointercancel', (e) => drop(e, false));
  // detail 0: нажали с клавиатуры. После перетаскивания браузер тоже присылает click, его пропускаем
  stack.addEventListener('click', (e) => { touched = true; if (!moved || !e.detail) next(1); });
  // Колода раскрылась и один раз сама перелистнула карточку: видно, что листать можно и дальше
  if (!calm) stage(stack.closest('.obj') ?? stack, () => setTimeout(() => { if (!touched) { touched = true; next(-1, 0, 0, 480); } }, 1000));
});

// KoKo выныривает с раскрытой ладонью и показывает своё имя дактильной азбукой: к, о, к, о. В конце пальцы расходятся в peace.
// Буква, которую рука показывает сейчас, вылетает из названия-ссылки, вырастает перед рукой и возвращается в слово. Идёт один раз, повтор только по нажатию
all('.hand').forEach((h) => {
  const v = h.querySelector('video')!, item = h.closest('.item'), big = [...(item?.querySelectorAll<HTMLElement>('.letters b') ?? [])];
  // Название делим на буквы: на месте улетевшей остаётся бледная
  const word = item?.querySelector<HTMLElement>('h2 .keep'), small = [...(word?.textContent ?? '')].map((l) => { const s = document.createElement('span'); s.textContent = l; return s; });
  if (small.length === big.length) word?.replaceChildren(...small);
  // Секунды ролика: когда рука уже больше похожа на следующую букву, и откуда начинать, если появление не нужно
  const signs = [0.33, 1, 1.74, 2.48, 3.22], ready = 0.77;
  let lit = -2;
  const light = (n: number) => {
    if (n === lit) return;
    const was = lit;
    lit = n;
    big.forEach((b, i) => {
      if (i !== n && i !== was) return;
      const s = small[i], here = i === n;
      if (!s || (!here && !b.classList.contains('now'))) return;
      const land = () => { b.classList.remove('now'); s.classList.remove('out'); };
      b.getAnimations().forEach((a) => a.cancel());
      b.classList.add('now');
      s.classList.add('out');
      if (calm) { if (!here) land(); return; }
      // Центр и размер буквы в названии относительно большой: шрифт один, поэтому на месте они совпадают
      const B = b.getBoundingClientRect(), S = s.getBoundingClientRect(), k = parseFloat(getComputedStyle(s).fontSize) / parseFloat(getComputedStyle(b).fontSize);
      const home = { translate: `${S.x + S.width / 2 - B.x - B.width / 2}px ${S.y + S.height / 2 - B.y - B.height / 2}px`, scale: k }, rest = { translate: '0px 0px', scale: 1 };
      if (here) b.animate([home, rest], { duration: 380, easing: 'cubic-bezier(.3, 1.4, .4, 1)' });
      else b.animate([rest, home], { duration: 260, easing: 'cubic-bezier(.5, 0, .3, 1)' }).onfinish = land;
    });
    // Слово собралось: звёздочка делает оборот
    if (n >= big.length - .5 && was >= 0 && was < big.length - .5 && !calm) word?.closest('h2')?.querySelector('.mark')?.animate([{ rotate: '0deg' }, { rotate: '360deg' }], { duration: 750, delay: 260, easing: 'cubic-bezier(.3, 1.25, .4, 1)' });
  };
  const play = () => v.play().catch(() => light(4));
  const up = () => { h.classList.remove('up', 'down'); void h.offsetWidth; h.classList.add('up'); };
  // Повтор: рука ныряет вниз и выскакивает заново. В спокойном режиме остаётся на месте
  const repeat = () => {
    if (!v.paused || h.classList.contains('down')) return;
    if (calm && (v.ended || !v.currentTime)) v.currentTime = ready;
    if (calm || !v.ended) return void play();
    h.classList.add('down');
    h.addEventListener('animationend', play, { once: true });
  };
  // Буква улетает чуть раньше следующей, пока рука меняет жест: в воздухе они не сталкиваются. Половинка значит «уже улетела»
  frames(v, (sec) => { const n = signs.filter((t) => sec >= t).length - 1; light(n >= 0 && sec >= signs[n + 1] - .22 ? n + .5 : n); });
  v.addEventListener('ended', () => light(4));
  h.addEventListener('click', repeat);
  if (calm) return;
  light(-1);
  // Рука поднимается вместе с первым кадром. Если ролик не успел загрузиться, поднимается неподвижный peace
  let late = 0;
  v.addEventListener('playing', () => { clearTimeout(late); if (!h.classList.contains('up') || h.classList.contains('down')) up(); });
  // Смотрим на .obj: сама рука на появлении уходит вниз, и её видимость скачет
  stage(h.closest('.obj') ?? h, () => {
    if (v.ended) return;
    if (!h.classList.contains('up')) late = window.setTimeout(() => { if (v.paused || v.readyState < 3) { v.currentTime = ready; up(); } }, 1500);
    play();
  }, () => v.pause());
});

// Звёздочка на первом экране рассыпается и собирается
const replay = (el: HTMLElement, cls: string) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
all('.star').forEach((s) => s.addEventListener('click', () => replay(s, 'again')));

// Без этого Safari на телефоне не показывает :active
addEventListener('touchstart', () => {}, { passive: true });

export {};
