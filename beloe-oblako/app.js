'use strict';
(() => {
  const q = (s, n = document) => n.querySelector(s);
  const qa = (s, n = document) => Array.from(n.querySelectorAll(s));

  const values = {
    design: 'есть',
    type: 'Квартира',
    stage: 'Уточню позже',
    scope: 'Весь объект',
    rooms: [],
    start: 'Уточню позже',
    name: '',
    step: 0
  };

  const names = {
    living: 'гостиная',
    kitchen: 'кухня',
    sleep: 'спальня',
    bath: 'санузел'
  };

  const area = q('#area');
  const modal = q('#ticket');
  const modalSample = q('#sample');
  const modalCopy = q('#copyModal');
  const modalFeedback = q('#feedback');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let modalVersion = 0;

  function areaAmount() {
    const s = area.value.trim().replace(/\s/g, '').replace(',', '.');
    if (s === '') return '';
    return /^(?:\d{1,5})(?:\.\d{1,2})?$/.test(s) && Number(s) > 0
      ? Number(s).toLocaleString('ru-RU', { maximumFractionDigits: 2 })
      : null;
  }

  function validArea() {
    const ok = areaAmount() !== null;
    area.setAttribute('aria-invalid', String(!ok));
    q('#area-hint').textContent = ok
      ? 'Если точная площадь пока неизвестна, оставьте поле пустым.'
      : 'Укажите положительную площадь числом, например 64,5. Или оставьте поле пустым.';
    return ok;
  }

  function compose() {
    const a = areaAmount();
    const intro = values.name.trim()
      ? `Здравствуйте! Меня зовут ${values.name.trim()}. Хочу обсудить расчёт ремонта.`
      : 'Здравствуйте! Хочу обсудить расчёт ремонта.';
    const text = [
      intro,
      '',
      'Объект: ' + values.type.toLocaleLowerCase('ru') + '.',
      'Площадь: ' + (a ? a + ' м²' : 'пока неизвестна') + '.',
      'Дизайн-проект: ' + (values.design === 'есть' ? 'уже есть' : 'нужно разработать') + '.',
      'Состояние сейчас: ' + (values.stage === 'Уточню позже' ? 'уточню позже' : values.stage.toLocaleLowerCase('ru')) + '.',
      'Объём: ' + (values.scope === 'Весь объект'
        ? 'весь объект'
        : values.rooms.length ? values.rooms.map(k => names[k]).join(', ') : 'часть помещений, перечень уточню') + '.',
      'Желаемый старт: ' + values.start.toLocaleLowerCase('ru') + '.',
      '',
      'Что ещё понадобится для предварительного расчёта?'
    ];
    return text.join('\n');
  }

  function apply() {
    qa('[data-field]').forEach(g => {
      qa('button', g).forEach(b => {
        b.setAttribute('aria-pressed', String(values[g.dataset.field] === b.dataset.value));
      });
    });
    qa('[data-plan-type]').forEach(b => {
      b.setAttribute('aria-pressed', String(values.type === b.dataset.planType));
    });
    qa('[data-zone]').forEach(b => {
      b.setAttribute('aria-pressed', String(values.rooms.includes(b.dataset.zone)));
    });
    q('#rooms-field').hidden = values.scope !== 'Часть помещений';

    const flat = values.type === 'Квартира';
    q('#flat').toggleAttribute('hidden', !flat);
    q('#house').toggleAttribute('hidden', flat);
    q('#sheet-page').textContent = 'Шаг 0' + (values.step + 1) + ' / 03';

    qa('.zone-group').forEach(g => {
      const z = g.dataset.svgZone;
      const chosen = values.scope === 'Весь объект' || values.rooms.includes(z);
      g.classList.toggle('chosen', chosen);
      g.setAttribute('aria-pressed', String(chosen));
    });

    const a = areaAmount();
    q('#dim-label').textContent = a ? `${a} м²` : 'Без масштаба';

    q('#draw-caption').textContent = values.scope === 'Весь объект'
      ? 'Выбраны все помещения · кликните по комнате для выбора'
      : values.rooms.length
        ? 'Выбрано: ' + values.rooms.map(k => names[k]).join(', ')
        : 'Выберите помещения на плане или в списке';

    const pills = [
      values.design === 'есть' ? 'Есть проект' : 'Нужен дизайн',
      values.type,
      a ? a + ' м²' : 'Площадь не указана'
    ];
    if (values.stage !== 'Уточню позже') pills.push(values.stage);
    const pillsEl = q('#bpPills');
    pillsEl.textContent = '';
    pills.forEach(p => {
      const span = document.createElement('span');
      span.className = 'bp-pill';
      span.textContent = p;
      pillsEl.appendChild(span);
    });

    q('#sumDesign').textContent = values.design === 'есть' ? 'Ремонт по готовому проекту' : 'Дизайн-проект + ремонт';
    q('#sumObject').textContent = values.type + (a ? ' · ' + a + ' м²' : ' · площадь уточним');
    q('#sumStage').textContent = values.stage;
    q('#sumScope').textContent = values.scope === 'Весь объект'
      ? 'Весь объект'
      : values.rooms.length ? values.rooms.map(k => names[k]).join(', ') : 'Часть помещений';
    q('#sumStart').textContent = values.start;
  }

  function step(index, focus = true) {
    let dest = index;
    if (index !== 0 && !validArea()) dest = 0;
    values.step = dest;
    qa('.step').forEach((b, i) => {
      b.classList.toggle('current', i === dest);
      if (i === dest) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    qa('.step-view').forEach((p, i) => { p.hidden = i !== dest; });
    apply();
    if (focus) {
      const target = dest !== index ? area : q('#p' + dest + ' h3');
      if (target) target.focus({ preventScroll: true });
      if (innerWidth < 680) {
        q('.work').scrollIntoView({ block: 'start', behavior: motion.matches ? 'instant' : 'smooth' });
      }
    }
  }

  function toggleZone(key) {
    if (values.scope === 'Весь объект') {
      values.scope = 'Часть помещений';
      values.rooms = [key];
    } else {
      values.rooms = values.rooms.includes(key)
        ? values.rooms.filter(s => s !== key)
        : values.rooms.concat(key);
    }
    apply();
  }

  function openTicket(forMessenger) {
    if (modal.open) return;
    modalVersion++;
    q('#ticketLabel').textContent = forMessenger ? 'Сообщение в мессенджер' : 'Ваша заявка';
    modalSample.textContent = compose();
    modalFeedback.textContent = 'Ничего не отправлено.';
    modalCopy.querySelector('span').textContent = 'Скопировать текст';
    modal.showModal();
    modal.scrollTop = 0;
    q('#ticketLabel').focus({ preventScroll: true });
  }

  qa('[data-route]').forEach(a => a.addEventListener('click', () => {
    values.design = a.dataset.route;
    step(0, false);
  }));

  qa('[data-field]').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button[data-value]');
    if (!b) return;
    values[g.dataset.field] = b.dataset.value;
    apply();
  }));

  qa('[data-plan-type]').forEach(b => b.addEventListener('click', () => {
    values.type = b.dataset.planType;
    apply();
  }));

  qa('[data-zone]').forEach(b => b.addEventListener('click', () => {
    const key = b.dataset.zone;
    values.rooms = values.rooms.includes(key)
      ? values.rooms.filter(s => s !== key)
      : values.rooms.concat(key);
    apply();
  }));

  qa('[data-svg-zone]').forEach(g => {
    g.addEventListener('click', () => toggleZone(g.dataset.svgZone));
    g.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleZone(g.dataset.svgZone);
      }
    });
  });

  qa('[data-area]').forEach(b => b.addEventListener('click', () => {
    area.value = b.dataset.area;
    validArea();
    apply();
  }));

  area.addEventListener('input', () => { validArea(); apply(); });
  q('#clientName').addEventListener('input', e => { values.name = e.target.value; });

  qa('[data-step]').forEach(b => b.addEventListener('click', () => step(Number(b.dataset.step))));
  qa('[data-next]').forEach(b => b.addEventListener('click', () => step(Number(b.dataset.next))));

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

  if ('IntersectionObserver' in window && !motion.matches) {
    const reviews = q('.reviews');
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('is-seen');
          io.unobserve(en.target);
        }
      });
    }, { threshold: .15 });
    reviews.classList.add('will-reveal');
    io.observe(reviews);
  }

  step(0, false);
})();
