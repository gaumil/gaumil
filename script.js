const wedding = {
  events: [
    {
      id: 'haldi', name: 'Haldi', gujarati: 'પીઠી', day: 'Tue, 9 Feb', dayGu: 'મંગળવાર, 9 ફેબ્રુઆરી',
      time: '10:30 am', timeGu: 'સવારે 10:30', startsAt: '2027-02-09T10:30:00+05:30',
      ink: '#815015',
    },
    {
      id: 'mehendi', name: 'Mehendi', gujarati: 'મહેંદી', day: 'Tue, 9 Feb', dayGu: 'મંગળવાર, 9 ફેબ્રુઆરી',
      time: '5:00 pm', timeGu: 'સાંજે 5:00', startsAt: '2027-02-09T17:00:00+05:30',
      ink: '#475e37',
    },
    {
      id: 'sangeet', name: 'Sangeet', gujarati: 'સંગીત', day: 'Wed, 10 Feb', dayGu: 'બુધવાર, 10 ફેબ્રુઆરી',
      time: '7:30 pm', timeGu: 'સાંજે 7:30', startsAt: '2027-02-10T19:30:00+05:30',
      ink: '#613b67',
    },
    {
      id: 'wedding', name: 'Wedding', gujarati: 'લગ્ન', day: 'Thu, 11 Feb', dayGu: 'ગુરુવાર, 11 ફેબ્રુઆરી',
      time: '7:00 pm', timeGu: 'સાંજે 7:00', startsAt: '2027-02-11T19:00:00+05:30',
      ink: '#8a3946',
    },
    {
      id: 'reception', name: 'Reception', gujarati: 'સ્વાગત સમારંભ', day: 'Fri, 12 Feb', dayGu: 'શુક્રવાર, 12 ફેબ્રુઆરી',
      time: '7:30 pm', timeGu: 'સાંજે 7:30', startsAt: '2027-02-12T19:30:00+05:30',
      ink: '#3b5265',
    },
  ],
};

const entrance = document.querySelector('#entrance');
const gate = document.querySelector('#gate');
const invitation = document.querySelector('#invitation');
const sleepMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let entranceTimer;
invitation.inert = true;

const loadingScreen = document.querySelector('#loading-screen');
const palaceArtwork = new Image();
palaceArtwork.src = document.querySelector('#palace-preload').href;
const palaceReady = palaceArtwork.decode().catch(() => {});
let loadingTimeout;
const loadingLimit = new Promise((resolve) => { loadingTimeout = window.setTimeout(resolve, 2200); });
const loadingMinimum = new Promise((resolve) => window.setTimeout(resolve, sleepMotion.matches ? 0 : 600));
Promise.all([loadingMinimum, Promise.race([palaceReady, loadingLimit])]).then(() => {
  window.clearTimeout(loadingTimeout);
  entrance.inert = false;
  loadingScreen.setAttribute('aria-hidden', 'true');
  loadingScreen.classList.add('is-ready');
});

function finishEntrance() {
  window.clearTimeout(entranceTimer);
  entrance.hidden = true;
  entrance.classList.remove('is-opening');
  invitation.inert = false;
  document.querySelector('#couple').focus({ preventScroll: true });
}

function openEntrance(animate) {
  if (entrance.hidden || entrance.classList.contains('is-opening')) return;
  if (!animate || sleepMotion.matches) {
    finishEntrance();
    return;
  }
  entrance.classList.add('is-opening');
  invitation.classList.add('invitation-arriving');
  entranceTimer = window.setTimeout(finishEntrance, 2320);
}

gate.addEventListener('click', () => openEntrance(true));
document.querySelector('#skip').addEventListener('click', () => openEntrance(false));
entrance.addEventListener('animationend', (event) => {
  if (event.target === entrance && event.animationName === 'exit-entrance') finishEntrance();
});
document.querySelector('#replay').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  invitation.inert = true;
  invitation.classList.remove('invitation-arriving');
  entrance.hidden = false;
  gate.focus({ preventScroll: true });
});

const dateCards = document.querySelector('.date-cards');
const scratchCards = [...dateCards.querySelectorAll('.scratch')];
function stopScratchDemo(event) {
  if (event.target.closest('.scratch')) dateCards.classList.add('has-scratch-interaction');
}
dateCards.addEventListener('pointerdown', stopScratchDemo);
dateCards.addEventListener('click', stopScratchDemo);
const dateResult = document.querySelector('#date-result');
const scratchLabels = {
  day: ['day', 'દિવસ'], month: ['month', 'મહિનો'], year: ['year', 'વર્ષ'],
};
let gujarati = false;

function updateScratchLabel(card) {
  const revealed = card.classList.contains('is-revealed');
  const value = card.querySelector('span').textContent;
  const [en, gu] = scratchLabels[card.dataset.part];
  const label = gujarati
    ? (revealed ? `${gu}: ${value}` : `${gu} જુઓ`)
    : (revealed ? `${en}: ${value}` : `Reveal ${en}`);
  card.setAttribute('aria-label', label);
}

for (const card of scratchCards) {
  const canvas = card.querySelector('canvas');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const size = 220;
  const brush = 23;
  let activePointer;
  let start;
  let previous;
  let dragged = false;

  function reveal() {
    if (card.classList.contains('is-revealed')) return;
    card.classList.add('is-revealed');
    card.setAttribute('aria-disabled', 'true');
    updateScratchLabel(card);
    if (scratchCards.every((tile) => tile.classList.contains('is-revealed'))) {
      dateResult.hidden = false;
    }
  }

  card.addEventListener('click', (event) => {
    if (event.detail === 0 || !context) reveal();
  });

  if (!context) {
    canvas.hidden = true;
    reveal();
    continue;
  }

  canvas.width = canvas.height = size;
  const gold = context.createLinearGradient(0, 0, size, size);
  gold.addColorStop(0, '#90653d');
  gold.addColorStop(.29, '#c49a5f');
  gold.addColorStop(.5, '#f0d5a0');
  gold.addColorStop(.72, '#ba8b53');
  gold.addColorStop(1, '#8e6036');
  context.fillStyle = gold;
  context.fillRect(0, 0, size, size);
  context.strokeStyle = '#fff5cd60';
  context.lineWidth = 1;
  context.strokeRect(9, 9, size - 18, size - 18);
  context.fillStyle = '#fff3ce';
  context.font = '31px Georgia';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('✦', size / 2, size / 2);
  context.globalCompositeOperation = 'destination-out';

  function point(event) {
    const box = card.getBoundingClientRect();
    return [(event.clientX - box.left) * size / box.width, (event.clientY - box.top) * size / box.height];
  }

  function erase(from, to) {
    context.lineWidth = brush * 2;
    context.lineCap = 'round';
    context.beginPath();
    context.moveTo(...from);
    context.lineTo(to[0] + .01, to[1]);
    context.stroke();
  }

  function checkCoverage() {
    const pixels = context.getImageData(0, 0, size, size).data;
    let cleared = 0;
    let sampled = 0;
    for (let y = 6; y < size; y += 12) {
      for (let x = 6; x < size; x += 12) {
        sampled++;
        if (pixels[(y * size + x) * 4 + 3] < 128) cleared++;
      }
    }
    if (cleared / sampled >= .45) reveal();
  }

  card.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || activePointer !== undefined || card.classList.contains('is-revealed')) return;
    activePointer = event.pointerId;
    card.setPointerCapture(activePointer);
    start = previous = point(event);
    dragged = false;
    erase(previous, previous);
  });

  card.addEventListener('pointermove', (event) => {
    if (event.pointerId !== activePointer) return;
    const next = point(event);
    dragged ||= Math.hypot(next[0] - start[0], next[1] - start[1]) > 12;
    erase(previous, next);
    previous = next;
  });

  card.addEventListener('pointerup', (event) => {
    if (event.pointerId !== activePointer) return;
    activePointer = undefined;
    if (dragged) checkCoverage();
    else reveal();
  });

  card.addEventListener('lostpointercapture', (event) => {
    if (event.pointerId !== activePointer) return;
    activePointer = undefined;
    if (dragged) checkCoverage();
  });
}

const events = document.querySelector('#events');
const i18n = (en, gu) => gujarati ? gu : en;

for (const event of wedding.events) {
  const { id, name, day, dayGu, gujarati: nameGu, time, timeGu, ink } = event;
  const entry = document.createElement('li');
  entry.className = 'event';
  entry.style.setProperty('--event-ink', ink);
  entry.innerHTML = `
    <img class="event-art" src="assets/${id}.webp" alt="" width="480" height="480" loading="lazy" decoding="async">
    <div class="event-info">
      <p class="event-date" data-gu="${dayGu}">${day}</p>
      <time class="event-time" datetime="${event.startsAt}" data-gu="${timeGu}">${time}</time>
      <h3><span data-gu="${nameGu}">${name}</span> <small lang="gu">${nameGu}</small></h3>
      <button class="text-button" type="button" data-calendar="${id}" data-gu="કૅલેન્ડરમાં ઉમેરો">Add to calendar</button>
    </div>`;
  events.append(entry);
}

document.addEventListener('click', (click) => {
  const button = click.target.closest('[data-calendar]');
  if (!button) return;
  const event = wedding.events.find(({ id }) => id === button.dataset.calendar);
  const calendarDate = (value) => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const contents = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Gautisha and Romil//Wedding Invitation//EN',
    'BEGIN:VEVENT', `UID:${event.id}-${calendarDate(event.startsAt)}@gautisha-romil.invalid`,
    `DTSTAMP:${calendarDate(Date.now())}`, `DTSTART:${calendarDate(event.startsAt)}`,
    `SUMMARY:${i18n(event.name, event.gujarati)} | ${i18n('Gautisha & Romil', 'ગૌતિશા અને રોમિલ')}`, 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([contents], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-gautisha-romil.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const countdown = document.querySelector('#countdown');
const caption = document.querySelector('#countdown-caption');
const haldiTime = Date.parse(wedding.events[0].startsAt);
const timeUnits = [86400, 3600, 60, 1];
const countdownNumbers = ['days', 'hours', 'minutes', 'seconds'].map((unit) => document.getElementById(unit));

function updateCountdown() {
  let remaining = Math.max(0, Math.ceil((haldiTime - Date.now()) / 1000));
  if (remaining === 0) {
    countdown.hidden = true;
    caption.textContent = i18n('The celebrations have begun!', 'ઉજવણી શરૂ થઈ ગઈ છે!');
    return;
  }
  timeUnits.forEach((unit, index) => {
    countdownNumbers[index].textContent = String(Math.floor(remaining / unit)).padStart(2, '0');
    remaining %= unit;
  });
}

updateCountdown();
if (!countdown.hidden) {
  const timer = window.setInterval(() => {
    updateCountdown();
    if (countdown.hidden) window.clearInterval(timer);
  }, 1000);
}

const playMusic = document.querySelector('#music');
const audio = document.querySelector('#soundtrack');
function updateMusicButton() {
  playMusic.setAttribute('aria-pressed', String(!audio.paused));
  playMusic.setAttribute('aria-label', audio.paused
    ? i18n('Play music', 'સંગીત વગાડો')
    : i18n('Pause music', 'સંગીત રોકો'));
}
async function startMusic() {
  try {
    audio.volume = .58;
    await audio.play();
  } catch (error) {
    if (error.name !== 'AbortError') {
      playMusic.setAttribute('title', i18n('Music is unavailable.', 'સંગીત ઉપલબ્ધ નથી.'));
    }
  } finally {
    updateMusicButton();
  }
}
gate.addEventListener('click', () => {
  if (audio.paused) startMusic();
}, { once: true });
playMusic.addEventListener('click', () => {
  if (audio.paused) startMusic();
  else {
    audio.pause();
    updateMusicButton();
  }
});
audio.addEventListener('play', updateMusicButton);
audio.addEventListener('pause', updateMusicButton);

const photoViewer = document.querySelector('#photo-viewer');
const photoViewerImage = photoViewer.querySelector('.photo-viewer-image');
for (const link of document.querySelectorAll('.photo-link')) {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = link.querySelector('img').cloneNode();
    image.loading = 'eager';
    photoViewerImage.replaceChildren(image);
    photoViewer.showModal();
  });
}
photoViewer.addEventListener('close', () => photoViewerImage.replaceChildren());

const translated = [...document.querySelectorAll('[data-gu]')].map((node) => [node, node.textContent]);
const translatedLabels = [...document.querySelectorAll('[data-gu-label]')]
  .map((node) => [node, node.getAttribute('aria-label')]);
const translatedPhotos = [...document.querySelectorAll('[data-gu-alt]')]
  .map((node) => [node, node.alt]);
const englishTitle = document.title;
const language = document.querySelector('#language');
language.addEventListener('click', () => {
  gujarati = !gujarati;
  document.documentElement.lang = i18n('en', 'gu');
  language.lang = i18n('gu', 'en');
  language.textContent = i18n('ગુજરાતી', 'English');
  language.setAttribute('aria-label', i18n('View in Gujarati', 'અંગ્રેજીમાં જુઓ'));
  for (const [node, english] of translated) node.textContent = i18n(english, node.dataset.gu);
  for (const [node, english] of translatedLabels) {
    node.setAttribute('aria-label', i18n(english, node.dataset.guLabel));
  }
  for (const [node, english] of translatedPhotos) node.alt = i18n(english, node.dataset.guAlt);
  document.title = i18n(englishTitle, 'ગૌતિશા અને રોમિલ | લગ્નનું આમંત્રણ');
  scratchCards.forEach(updateScratchLabel);
  updateMusicButton();
  updateCountdown();
});

if ('IntersectionObserver' in window) {
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-revealed-on-scroll');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -4% 0px', threshold: .08 });

  const invitationCard = document.querySelector('.invitation-card');
  invitationCard.classList.add('has-fold-animation');
  const openCardOnScroll = new IntersectionObserver((entries, observer) => {
    if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
    invitationCard.classList.add('is-revealed-on-scroll');
    observer.disconnect();
  }, { rootMargin: '0px 0px -100px 0px' });
  openCardOnScroll.observe(invitationCard.querySelector('.card-names i'));

  const revealTargets = document.querySelectorAll(
    '.section-heading, .date-card, .event, .countdown-section > *, .photo-link, .footer',
  );
  for (const target of revealTargets) {
    target.classList.add('scroll-reveal');
    revealOnScroll.observe(target);
  }
}
