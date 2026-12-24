// Spark Games site
const STUDIO_EMAIL = 'sparkgamezstudio@gmail.com';
const $ = (id) => document.getElementById(id);

// Phone menu
const menuBtn = $('menuBtn');
const menu = $('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

// Hero: pick a game
const picks = document.querySelectorAll('.pick');
picks.forEach((pick) => pick.addEventListener('click', () => {
  const d = pick.dataset;
  picks.forEach((p) => p.setAttribute('aria-pressed', String(p === pick)));
  const art = $('heroArt');
  art.src = d.art;
  art.alt = `${d.title} artwork`;
  art.style.objectPosition = d.pos;
  art.classList.remove('swap');
  void art.offsetWidth; // restart the wipe
  art.classList.add('swap');
  $('heroTitle').textContent = d.title;
  $('heroStatus').textContent = d.status;
  const cta = $('heroCta');
  cta.textContent = d.cta;
  cta.href = d.href;
  if (d.href.startsWith('http')) { cta.target = '_blank'; cta.rel = 'noopener'; }
  else { cta.removeAttribute('target'); }
}));

// Highlight the section being read
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.hash === `#${entry.target.id}`));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach((s) => spy.observe(s));

// Forms open the visitor's own email app, so no mail service is needed
function writeEmail(form, subject, lines) {
  const body = lines.filter((l) => l !== undefined).join('\n');
  location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  form.querySelector('.note').textContent = `If your email app didn’t open, write to ${STUDIO_EMAIL}.`;
}
$('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  writeEmail(e.target, `${f.subject}: ${f.name}`, [f.message, '', f.name]);
});

const dialog = $('applyDialog');
const applyForm = $('applyForm');
document.querySelectorAll('[data-job]').forEach((b) => b.addEventListener('click', () => {
  applyForm.elements.position.value = b.dataset.job;
  $('applyTitle').textContent = `Apply: ${b.dataset.job}`;
  dialog.showModal();
}));
$('applyClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
applyForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(applyForm));
  writeEmail(applyForm, `Application: ${f.position}, ${f.name}`, [
    `Role: ${f.position}`, `Name: ${f.name}`, f.phone ? `Phone: ${f.phone}` : undefined,
    f.portfolio ? `Portfolio: ${f.portfolio}` : undefined, `Experience: ${f.experience}`, '', f.letter,
  ]);
});
