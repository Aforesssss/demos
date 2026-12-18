(() => {
'use strict';

const q = (s, n = document) => n.querySelector(s);
const qa = (s, n = document) => Array.from(n.querySelectorAll(s));

const rituals = [
  { name: 'Тепло хаммама', desc: 'Мягкий пар и прогревание для спокойного старта' },
  { name: 'Массаж с маслами', desc: 'Парный ритуал с тёплыми аромамаслами' },
  { name: 'Чайная церемония', desc: 'Спокойное завершение вдвоём после массажа' }
];

const timePhrases = {
  'Неважно': 'по времени подстроимся',
  'Утро': 'по возможности утром',
  'День': 'по возможности днём',
  'Вечер': 'по возможности вечером'
};

const st = {
  day: '',
  quick: 'any',
  time: 'Неважно',
  occasion: '',
  decor: false,
  name: '',
  step: 0,
  picture: 2
};

const calendar = q('#visitDate');
const modal = q('#ticket');
const modalSample = q('#sample');
const modalCopy = q('#copyModal');
const modalFeedback = q('#feedback');
let modalVersion = 0;

const fmtNum = v => new Intl.NumberFormat('ru-RU').format(v).replace(/[\s\u00a0]/g, '\u202f');
const priceStr = () => `от ${fmtNum(21500 + (st.decor ? 5000 : 0))} ₽`;

function moscowDay(offsetDays = 0) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Moscow',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const y = Number(parts.find(p => p.type === 'year').value);
  const m = Number(parts.find(p => p.type === 'month').value);
  const d = Number(parts.find(p => p.type === 'day').value);
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  return dt.toISOString().slice(0, 10);
}

function nextWeekendDay() {
  const todayStr = moscowDay(0);
  const [y, m, d] = todayStr.split('-').map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun..6=Sat
  const delta = dow === 6 ? 7 : (6 - dow);
  return moscowDay(delta);
}

function dayText(iso, withYear = false) {
  if (!iso) return 'без конкретной даты';
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    ...(withYear ? { year: 'numeric' } : {})
  }).format(new Date(y, m - 1, d)).replace(/\s?г\.$/, '');
}

function buildMessage() {
  const nameLine = st.name.trim() ? `Меня зовут ${st.name.trim()}. ` : '';
  const whenLine = st.day
    ? `Хотели бы прийти ${dayText(st.day, true)}, ${timePhrases[st.time]}.`
    : `Дату пока не выбрали, ${timePhrases[st.time]}.`;
  const decorLine = st.decor
    ? 'Добавьте, пожалуйста, романтическое оформление (+5\u202f000 ₽).'
    : 'Без дополнительного оформления.';
  const occasionLine = st.occasion ? ` Повод: ${st.occasion.toLowerCase()}.` : '';
  return `Здравствуйте! ${nameLine}Хотим «Спа-свидание» на двоих, 130 минут, в салоне «Фили Град».\n\n${whenLine} ${decorLine}${occasionLine}\n\nОриентир за двоих: ${priceStr()}. Подскажите, пожалуйста, какие окна есть и какая будет итоговая стоимость?`;
}

function refresh() {
  const price = priceStr();
  const customDate = st.quick === 'custom' && Boolean(st.day);
  q('#dateLabel').textContent = customDate ? dayText(st.day) : 'Выбрать дату';
  q('#datebox').classList.toggle('chosen', customDate);
  qa('[data-quick-date]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.quickDate === st.quick));
  });
  qa('[data-time]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.time === st.time));
  });
  qa('[data-occasion]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.occasion === st.occasion));
  });
  q('#decor').setAttribute('aria-checked', String(st.decor));

  q('#planningPrice').textContent = price;
  q('#summaryPrice').textContent = price;
  q('#livePrice').textContent = price;

  const whenShort = (st.day ? dayText(st.day) : 'Без привязки к дате') + ' · ' + (st.time === 'Неважно' ? 'время любое' : st.time.toLowerCase());
  q('#sumWhen').textContent = whenShort;
  q('#sumDecor').textContent = st.decor ? 'Романтическое оформление (+5\u202f000 ₽)' : 'Без оформления';
  q('#sumOccasionRow').hidden = !st.occasion;
  q('#sumOccasion').textContent = st.occasion;

  const liveBits = [whenShort];
  if (st.decor) liveBits.push('оформление');
  if (st.occasion) liveBits.push(st.occasion.toLowerCase());
  q('#liveDetails').textContent = liveBits.join(' · ');
}

function show(step, focus = true) {
  if (step < 0 || step > 2) return;
  if (step === 2 && calendar.getAttribute('aria-invalid') === 'true') {
    show(1);
    calendar.focus();
    return;
  }
  st.step = step;
  qa('[data-page]').forEach((el, i) => { el.hidden = i !== step; });
  qa('.navbtn').forEach((b, i) => {
    if (step === i) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
  });
  q('.steps').style.setProperty('--tab', step);
  document.body.dataset.step = step;
  if (focus) {
    const h = q(`[data-page="${step}"] h1, [data-page="${step}"] h2`);
    if (h) h.focus({ preventScroll: true });
    if (window.matchMedia('(max-width:830px)').matches) window.scrollTo({ top: 0, behavior: 'instant' });
    else q('#pages').scrollTop = 0;
  }
}

function setPicture(index) {
  st.picture = (index + rituals.length) % rituals.length;
  qa('.photo').forEach(p => {
    const on = Number(p.dataset.photo) === st.picture;
    p.classList.toggle('active', on);
    p.setAttribute('aria-hidden', String(!on));
  });
  qa('.ritual-tab').forEach(t => {
    t.setAttribute('aria-pressed', String(Number(t.dataset.ritual) === st.picture));
  });
  q('#sceneName').textContent = rituals[st.picture].name;
  q('#sceneDesc').textContent = rituals[st.picture].desc;
}

function setDateError(msg) {
  const err = q('#dateError');
  if (msg) {
    calendar.setAttribute('aria-invalid', 'true');
    err.hidden = false;
    err.textContent = msg;
  } else {
    calendar.removeAttribute('aria-invalid');
    err.hidden = true;
    err.textContent = '';
  }
}

function readCalendar() {
  calendar.min = moscowDay(0);
  const value = calendar.value;
  const invalid = (value && value < calendar.min) || calendar.validity.badInput;
  if (invalid) {
    setDateError('Выберите сегодняшнее число или более позднюю дату.');
    st.day = '';
    st.quick = 'any';
  } else {
    setDateError('');
    st.day = value;
    st.quick = value ? 'custom' : 'any';
  }
  refresh();
}

function openTicket(forMessenger) {
  if (modal.open) return;
  modalVersion++;
  q('#ticketLabel').textContent = forMessenger ? 'Сообщение в мессенджер' : 'Ваша заявка';
  modalSample.textContent = buildMessage();
  modalFeedback.textContent = 'Ничего не отправлено.';
  modalCopy.querySelector('span').textContent = 'Скопировать текст';
  modal.showModal();
  modal.scrollTop = 0;
  q('#ticketLabel').focus({ preventScroll: true });
}

calendar.min = moscowDay(0);

qa('[data-go]').forEach(b => b.addEventListener('click', () => show(Number(b.dataset.go))));
q('#buildRequest').addEventListener('click', () => show(2));
q('#prevPhoto').addEventListener('click', () => setPicture(st.picture - 1));
q('#nextPhoto').addEventListener('click', () => setPicture(st.picture + 1));
qa('.ritual-tab').forEach(b => b.addEventListener('click', () => setPicture(Number(b.dataset.ritual))));
q('#gallery').addEventListener('click', () => setPicture(st.picture + 1));

q('.steps').addEventListener('keydown', e => {
  const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
  if (!keys.includes(e.key) || !e.target.matches('.navbtn')) return;
  e.preventDefault();
  const next = e.key === 'Home' ? 0 : e.key === 'End' ? 2 : (st.step + (e.key === 'ArrowRight' ? 1 : -1) + 3) % 3;
  show(next, false);
  q('.navbtn[aria-current]').focus();
});

qa('[data-quick-date]').forEach(btn => btn.addEventListener('click', () => {
  const kind = btn.dataset.quickDate;
  setDateError('');
  st.quick = kind;
  if (kind === 'any') {
    st.day = '';
    calendar.value = '';
  } else if (kind === 'tomorrow') {
    st.day = moscowDay(1);
    calendar.value = st.day;
  } else if (kind === 'weekend') {
    st.day = nextWeekendDay();
    calendar.value = st.day;
  }
  refresh();
}));

calendar.addEventListener('click', () => { try { calendar.showPicker(); } catch {} });
calendar.addEventListener('input', readCalendar);
calendar.addEventListener('change', readCalendar);

qa('[data-time]').forEach(b => b.addEventListener('click', () => { st.time = b.dataset.time; refresh(); }));
qa('[data-occasion]').forEach(b => b.addEventListener('click', () => { st.occasion = b.dataset.occasion; refresh(); }));
q('#decor').addEventListener('click', () => { st.decor = !st.decor; refresh(); });
q('#guestName').addEventListener('input', e => { st.name = e.target.value; });

q('#sendRequest').addEventListener('click', () => openTicket(false));
q('#sendMessenger').addEventListener('click', () => openTicket(true));
q('#closeModal').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
});
modal.addEventListener('close', () => { modalVersion++; });

modalCopy.addEventListener('click', async () => {
  const text = modalSample.textContent;
  const stamp = modalVersion;
  let ok = false;
  const current = () => modal.open && stamp === modalVersion;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {}
  if (!current()) return;
  if (!ok) {
    modalSample.focus({ preventScroll: true });
    const sel = getSelection();
    if (sel) {
      const range = document.createRange();
      range.selectNodeContents(modalSample);
      sel.removeAllRanges();
      sel.addRange(range);
      try { ok = document.execCommand('copy') === true; } catch {}
      if (ok) { sel.removeAllRanges(); modalCopy.focus({ preventScroll: true }); }
    }
  }
  if (!current()) return;
  modalCopy.querySelector('span').textContent = ok ? 'Текст скопирован' : 'Скопировать текст';
  modalFeedback.textContent = ok ? 'Текст скопирован. Ничего не отправлено.' : 'Выделите текст и нажмите «Копировать».';
});

refresh();
setPicture(2);
show(0, false);
})();
