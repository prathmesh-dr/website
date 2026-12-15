// Renders the site's editable content.
// 1. Draws the bundled defaults (or the last copy fetched from Firestore) straight away.
// 2. If firebase-config.js is filled in, fetches live content from Firestore and redraws.
const FB_VERSION = '10.12.2';
const COLLECTIONS = ['programs', 'news', 'quotes', 'stories', 'roles', 'partners', 'photos'];
const CACHE_KEY = 'dr-content-v1';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = (u) => {
  u = String(u ?? '').trim();
  return /^(https?:\/\/|mailto:|#[a-z0-9-]*$|(logos|photos)\/[\w.-]+$|data:image\/(png|jpe?g|webp|gif);base64,)/i.test(u) ? u : '';
};
const visible = (list) => (list || []).filter((x) => !x.hidden).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const ext = (url) => (/^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : '');

function newsCard(n) {
  const url = safeUrl(n.url) || '#news';
  const meta = [n.source, n.date].filter(Boolean).map(esc).join(' · ');
  return `<a class="news" href="${esc(url)}"${ext(url)}><span class="src">${meta}</span><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><span class="more">${/^https?:/i.test(url) ? 'Read article ↗' : 'Read more'}</span></a>`;
}

function roleRow(r) {
  const url = safeUrl(r.url) || '#contact';
  const cta = /^https?:/i.test(url) ? 'View listing ↗' : 'Get in touch →';
  return `<a class="role" href="${esc(url)}"${ext(url)}><div><h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p></div>${r.type ? `<span class="chip">${esc(r.type)}</span>` : ''}<span>${cta}</span></a>`;
}

function partnerTile(p) {
  const logo = safeUrl(p.logo);
  const inner = logo ? `<img src="${esc(logo)}" alt="${esc(p.name)}" loading="lazy">` : `<span style="font-weight:600;color:#3A414B;text-align:center">${esc(p.name)}</span>`;
  const url = safeUrl(p.url);
  return url ? `<a href="${esc(url)}"${ext(url)} aria-label="${esc(p.name)}">${inner}</a>` : `<div>${inner}</div>`;
}

// Size logos by area so wide and tall marks look equally weighted.
function balanceLogos() {
  $$('[data-partners] img').forEach((img) => {
    const fit = () => {
      const a = img.naturalWidth / img.naturalHeight || 1;
      let h = Math.sqrt(7000 / a), w = a * h;
      if (w > 190) { w = 190; h = w / a; }
      if (h > 84) { h = 84; w = a * h; }
      img.style.width = Math.round(w) + 'px';
    };
    img.complete ? fit() : img.addEventListener('load', fit, { once: true });
  });
}

function render(c) {
  const s = c.settings || {};
  // Settings
  const apply = safeUrl(s.applyUrl);
  $$('[data-apply]').forEach((a) => { if (apply) a.href = apply; });
  $$('[data-set]').forEach((el) => {
    const v = s[el.dataset.set];
    if (el.dataset.set === 'phone') { el.hidden = !v; el.textContent = v || ''; return; }
    if (v) el.textContent = v;
  });
  if (s.email) window.DR_LIVE_EMAIL = s.email;
  if (s.email) $$('[data-mailto]').forEach((a) => (a.href = 'mailto:' + s.email));
  const addr = [s.addressLine1, s.addressLine2, s.addressLine3].filter(Boolean);
  if (addr.length) $$('[data-address]').forEach((el) => (el.innerHTML = addr.map(esc).join('<br>')));
  const bar = $('#announce');
  if (bar) {
    const link = safeUrl(s.announcementLink);
    bar.hidden = !s.announcement;
    bar.innerHTML = s.announcement ? (link ? `<a href="${esc(link)}"${ext(link)} style="color:inherit">${esc(s.announcement)}</a>` : esc(s.announcement)) : '';
  }

  // Pathways (stored in the "programs" collection)
  const programs = visible(c.programs);
  const col = (p) => (/^#[0-9a-f]{3,8}$/i.test(p.color || '') ? p.color : '#C8F55A');
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dayList = (v) => String(v || '').split(/[,&/]| and /i).map((d) => d.trim().slice(0, 3).toLowerCase()).filter(Boolean);
  const fmtDays = (v) => DAYS.filter((d) => dayList(v).includes(d.toLowerCase())).join(' & ');
  $('#homePrograms').innerHTML = programs.map((p) =>
    `<a class="card" href="#programs" style="text-decoration:none;color:var(--ink)"><span class="dot" style="background:${col(p)};width:28px;height:28px"></span><h3>${esc(p.title)}</h3><p>${esc(p.short)}</p>` +
    (p.days ? `<p style="font-size:14px;font-weight:600;color:var(--ink);margin-top:auto">${esc(fmtDays(p.days))}${p.time ? ', ' + esc(p.time) : ''}</p>` : '') + `</a>`).join('');
  $('#programList').innerHTML = programs.map((p) => {
    const steps = (p.journey || []).filter(Boolean).map((line) => {
      const [season, course, cred] = String(line).split('|').map((x) => x.trim());
      return `<li><span class="season">${esc(season)}</span><b>${esc(course || '')}</b>${cred ? `<span class="cred">${esc(cred)}</span>` : ''}</li>`;
    }).join('');
    const sched = p.days ? `<span><b>Meets:</b> ${esc(fmtDays(p.days))}${p.time ? ', ' + esc(p.time) : ''}${p.openStudio ? ` · Open Studio ${esc(fmtDays(p.openStudio))}` : ''}</span>` : '';
    return `<article class="pw" style="--c:${col(p)}"><div class="head"><span class="dot" style="background:${col(p)}"></span><div><h2 style="font-size:30px">${esc(p.title)}</h2>${p.fullName && p.fullName !== p.title ? `<p class="sub">${esc(p.fullName)}</p>` : ''}</div></div>` +
      `<p class="desc">${esc(p.description)}</p>${steps ? `<ol class="journey">${steps}</ol>` : ''}` +
      `<div class="meta">${sched}${p.partners ? `<span><b>Partners:</b> ${esc(p.partners)}</span>` : ''}</div></article>`;
  }).join('');


  // News, quotes, stories
  const news = visible(c.news);
  $('#homeNews').innerHTML = news.slice(0, 3).map(newsCard).join('');
  $('#newsList').innerHTML = news.map(newsCard).join('');
  $('#quotes').innerHTML = visible(c.quotes).map((q) =>
    `<figure><blockquote>“${esc(q.text)}”</blockquote><figcaption>${esc(q.name)}${q.via ? `<span>${esc(q.via)}</span>` : ''}</figcaption></figure>`).join('');
  const stories = visible(c.stories);
  $('#storiesSec').hidden = !stories.length;
  $('#stories').innerHTML = stories.map((st) => {
    const img = safeUrl(st.photo);
    return `<figure class="card" style="margin:0">${img ? `<img src="${esc(img)}" alt="" style="width:72px;height:72px;border-radius:50%;object-fit:cover">` : ''}<blockquote style="margin:0;font-family:Sora,sans-serif;font-size:19px;line-height:1.35;font-weight:600">“${esc(st.quote)}”</blockquote><figcaption style="color:var(--muted)"><b style="color:var(--ink)">${esc(st.name)}</b>${st.studio ? ` · ${esc(st.studio)}` : ''}</figcaption></figure>`;
  }).join('');

  // Roles
  const roles = visible(c.roles);
  const open = roles.filter((r) => r.status === 'open');
  $('#rolesOpen').innerHTML = open.map(roleRow).join('');
  $('#noOpen').hidden = open.length > 0;
  $('#rolesSeasonal').innerHTML = roles.filter((r) => r.status !== 'open').map(roleRow).join('');

  // Partners and photos
  const partners = visible(c.partners);
  $$('[data-partners]').forEach((el) => (el.innerHTML = partners.map(partnerTile).join('')));
  balanceLogos();
  const photos = visible(c.photos).filter((p) => safeUrl(p.image));
  $('#photosSec').hidden = !photos.length;
  $('#photos').innerHTML = photos.map((p) =>
    `<figure><img src="${esc(safeUrl(p.image))}" alt="${esc(p.caption || 'Future of Work Lab')}" loading="lazy">${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('');
}

function readCache() {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY)); } catch { return null; }
}
function writeCache(c) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(c)); } catch { /* storage full or blocked */ }
}

async function loadLive(cfg) {
  const base = `https://www.gstatic.com/firebasejs/${FB_VERSION}`;
  const { initializeApp } = await import(`${base}/firebase-app.js`);
  const { getFirestore, doc, getDoc, collection, getDocs } = await import(`${base}/firebase-firestore.js`);
  const db = getFirestore(initializeApp(cfg));
  const settingsSnap = await getDoc(doc(db, 'site', 'settings'));
  // Until starter content is loaded from the admin panel, keep showing the defaults.
  if (!settingsSnap.exists()) return null;
  const out = { settings: settingsSnap.data() };
  await Promise.all(COLLECTIONS.map(async (name) => {
    const snap = await getDocs(collection(db, name));
    out[name] = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }));
  return out;
}

render(readCache() || window.DR_DEFAULTS);

const cfg = window.DR_FIREBASE;
if (cfg && cfg.projectId) {
  loadLive(cfg)
    .then((live) => { if (live) { render(live); writeCache(live); } })
    .catch((err) => console.warn('Digital Ready: showing saved content; live content could not load.', err));
}

// Contact form: saves messages to Firestore so they appear in the admin panel's Messages tab.
const form = document.getElementById('cform');
const note = document.getElementById('formNote');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = (window.DR_LIVE_EMAIL || 'info@digitalready.org');
  if (!(cfg && cfg.projectId)) {
    note.textContent = `This form isn't connected yet, so nothing was sent. Please email ${email}.`;
    return;
  }
  const f = form.elements;
  if (f.website.value) return; // filled only by bots
  const msg = {
    name: f.name.value.trim().slice(0, 120),
    email: f.email.value.trim().slice(0, 200),
    topic: f.topic.value.slice(0, 80),
    message: f.message.value.trim().slice(0, 4000)
  };
  const btn = document.getElementById('sendBtn');
  btn.disabled = true; note.textContent = 'Sending…';
  try {
    const base = `https://www.gstatic.com/firebasejs/${FB_VERSION}`;
    const { initializeApp, getApps } = await import(`${base}/firebase-app.js`);
    const { getFirestore, collection, addDoc, serverTimestamp } = await import(`${base}/firebase-firestore.js`);
    const app = getApps()[0] || initializeApp(cfg);
    await addDoc(collection(getFirestore(app), 'messages'), { ...msg, handled: false, createdAt: serverTimestamp() });
    form.reset();
    note.textContent = "Thanks! Your message was sent. We'll get back to you soon.";
  } catch (err) {
    console.warn(err);
    note.textContent = `Sorry, your message couldn't be sent. Please email ${email}.`;
  } finally { btn.disabled = false; }
});
