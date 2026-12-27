'use strict';

const defaults = { intensity: 72, size: 66, rate: 1.25, pattern: 'alternate', adjacent: false, pointerSide: false };
const patterns = ['alternate', 'double', 'together'];
const storageKey = 'pursuit-settings-v1';
const byId = (id) => document.getElementById(id);
const preview = byId('preview');
const controls = byId('controls');
const menu = byId('menu-button');
const fullscreen = byId('fullscreen');
const toggle = byId('toggle');
const status = byId('status');
const ranges = ['intensity', 'size', 'rate'].map(byId);
const radios = [...document.querySelectorAll('[name="pattern"]')];
const red = preview.querySelector('.light-red');
const blue = preview.querySelector('.light-blue');
const switches = { adjacent: byId('adjacent'), pointerSide: byId('pointer-side') };
const pointerHelp = byId('pointer-help');

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

function normalize(saved) {
  const result = { ...defaults };
  for (const input of ranges) {
    const value = saved[input.id];
    if (Number.isFinite(value)) {
      input.value = value;
      result[input.id] = input.valueAsNumber;
    }
  }
  for (const key of Object.keys(switches)) {
    if (typeof saved[key] === 'boolean') result[key] = saved[key];
  }
  if (patterns.includes(saved.pattern)) result.pattern = saved.pattern;
  return result;
}

let settings = normalize(loadSettings());
let playing = false;
let selectedSide = 'red';
let frame = 0;
let phase = 0;
let previousTime;

function updateControls() {
  for (const input of ranges) {
    const value = settings[input.id];
    input.value = value;
    const percent = 100 * (value - Number(input.min)) / (Number(input.max) - Number(input.min));
    input.style.setProperty('--fill', percent + '%');
    byId(input.id + '-value').value = value + (input.id === 'rate' ? ' Hz' : '%');
  }
  for (const radio of radios) radio.checked = radio.value === settings.pattern;
  for (const [key, input] of Object.entries(switches)) input.checked = settings[key];
  preview.classList.toggle('adjacent', settings.adjacent);
  pointerHelp.hidden = !settings.pointerSide;
  preview.style.setProperty('--spread', (27 + settings.size * 0.74) + '%');
  if (!playing) paint(0.76, 0.76);
}

function saveSettings() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(settings));
  } catch {
    // Settings still work in memory when storage is unavailable.
  }
  updateControls();
}

function paint(redLevel, blueLevel) {
  const intensity = settings.intensity / 100;
  red.style.opacity = settings.pointerSide && selectedSide !== 'red' ? 0 : redLevel * intensity;
  blue.style.opacity = settings.pointerSide && selectedSide !== 'blue' ? 0 : blueLevel * intensity;
}

function pulse(position, center, width) {
  const distance = Math.abs(position - center) / width;
  return distance >= 1 ? 0 : (1 + Math.cos(distance * Math.PI)) / 2;
}

function animate(time) {
  const elapsed = previousTime === undefined ? 0 : Math.min(100, time - previousTime);
  previousTime = time;
  const cycleRate = settings.rate / (settings.pattern === 'double' ? 2 : 1);
  phase = (phase + elapsed * cycleRate / 1000) % 1;
  let redPulse;
  let bluePulse;
  if (settings.pattern === 'double') {
    redPulse = pulse(phase, 0.12, 0.075) + pulse(phase, 0.34, 0.075);
    bluePulse = pulse(phase, 0.62, 0.075) + pulse(phase, 0.84, 0.075);
  } else {
    redPulse = pulse(phase, 0.25, 0.22);
    bluePulse = settings.pattern === 'together' ? redPulse : pulse(phase, 0.75, 0.22);
  }
  if (settings.pointerSide) bluePulse = redPulse;
  paint(0.16 + redPulse * 0.84, 0.16 + bluePulse * 0.84);
  frame = requestAnimationFrame(animate);
}

function setPlaying(next) {
  playing = next;
  cancelAnimationFrame(frame);
  toggle.querySelector('span').textContent = playing ? 'Pause lights' : 'Start lights';
  toggle.querySelector('use').setAttribute('href', playing ? '#pause' : '#play');
  status.lastChild.textContent = playing ? ' LIVE' : ' PAUSED';
  status.classList.toggle('active', playing);
  if (playing) {
    phase = 0;
    previousTime = undefined;
    frame = requestAnimationFrame(animate);
  } else {
    paint(0.76, 0.76);
  }
}

for (const input of ranges) {
  input.addEventListener('input', () => {
    settings[input.id] = input.valueAsNumber;
    saveSettings();
  });
}
for (const radio of radios) {
  radio.addEventListener('change', () => {
    settings.pattern = radio.value;
    phase = 0;
    saveSettings();
  });
}
for (const [key, input] of Object.entries(switches)) {
  input.addEventListener('change', () => {
    settings[key] = input.checked;
    saveSettings();
  });
}

function selectPointerSide(event) {
  const bounds = preview.getBoundingClientRect();
  selectedSide = event.clientX < bounds.left + bounds.width / 2 ? 'red' : 'blue';
  if (settings.pointerSide && !playing) paint(0.76, 0.76);
}

preview.addEventListener('pointermove', selectPointerSide);
preview.addEventListener('pointerdown', selectPointerSide);
byId('reset').addEventListener('click', () => {
  settings = { ...defaults };
  saveSettings();
});
menu.addEventListener('click', () => {
  controls.hidden = !controls.hidden;
  menu.setAttribute('aria-expanded', String(!controls.hidden));
});
toggle.addEventListener('click', () => setPlaying(!playing));
document.addEventListener('keydown', (event) => {
  if (event.code !== 'Space' || event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
      event.target.closest?.('input, button, a, textarea, select, [contenteditable]') ||
      byId('install-dialog').open) return;
  event.preventDefault();
  setPlaying(!playing);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) setPlaying(false);
});

fullscreen.hidden = !document.fullscreenEnabled;
fullscreen.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await preview.requestFullscreen();
      preview.focus();
    }
  } catch {
    status.title = 'Fullscreen is unavailable in this window.';
  }
});
document.addEventListener('fullscreenchange', () => {
  const label = document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen';
  fullscreen.setAttribute('aria-label', label);
  fullscreen.title = label;
});

let installPrompt;
const install = byId('install');
const desktopApp = location.protocol === 'file:';
install.hidden = desktopApp || window.matchMedia('(display-mode: standalone)').matches;
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener('appinstalled', () => {
  installPrompt = undefined;
  install.hidden = true;
});
install.addEventListener('click', async () => {
  if (!installPrompt) {
    byId('install-dialog').showModal();
    return;
  }
  const prompt = installPrompt;
  installPrompt = undefined;
  await prompt.prompt().catch(() => byId('install-dialog').showModal());
});
if (!desktopApp && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(console.warn);
  });
}
updateControls();
