// Option A — Campus Hub
// Requirements: nav toggle + search filter + accessibility

const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');
const q = document.getElementById('q');
const list = document.getElementById('eventList');
const stats = document.getElementById('stats');

// Mobile navigation toggle: click/Enter/Space
navToggle.addEventListener('click', () => {
  navList.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', navList.classList.contains('open'));
});

navToggle.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navList.classList.contains('open'));
  }
});
const darkModeToggle = document.getElementById('darkModeToggle');
const dmIcon = document.getElementById('dmIcon');

// Theme setup and persistence
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  darkModeToggle.setAttribute('aria-pressed', theme === 'dark');
  localStorage.setItem('theme', theme);
  dmIcon.textContent = theme === 'dark' ? '🌙' : '☀️ ';
}
function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
const savedTheme = localStorage.getItem('theme');
const initialTheme = savedTheme || getSystemTheme();
setTheme(initialTheme);

darkModeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// Load events from events.json
async function loadEvents() {
  const res = await fetch('events.json');
  const items = await res.json();
  window.EVENTS = items;
  render(items);
  updateStats(items.length);
}

// Create card for each event
function cardTemplate(ev) {
  return `
    <li class="card" tabindex="0">
      <h3>${ev.title}</h3>
      <p>${ev.date} <span class="badge">${ev.club}</span></p>
      <p>${ev.desc}</p>
    </li>
  `;
}

// Render events to list
function render(items) {
  list.innerHTML = items.map(cardTemplate).join('');
}

// Event search/filter interaction
q.addEventListener('input', () => {
  const term = q.value.trim().toLowerCase();
  const items = window.EVENTS.filter(ev =>
    ev.title.toLowerCase().includes(term) ||
    ev.club.toLowerCase().includes(term)
  );
  render(items);
  updateStats(items.length);
});

// Stats update ("n shown / total")
function updateStats(n) {
  const total = window.EVENTS.length;
  stats.textContent = `${n} shown / ${total} total`;
}

loadEvents();
