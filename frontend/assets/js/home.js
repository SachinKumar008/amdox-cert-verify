/* =========================================================
   AMDOX — Home Page JS
   ========================================================= */

createParticles('particles');

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 50));

// Mobile menu
document.getElementById('navToggle')?.addEventListener('click', () =>
  document.getElementById('mobileMenu').classList.toggle('open'));
document.querySelectorAll('#mobileMenu a').forEach(a =>
  a.addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open')));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
  }));

// Counter animation
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const sfx = el.dataset.sfx || '';
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur.toLocaleString() + sfx;
      if (cur >= target) clearInterval(t);
    }, 22);
  });
}
const statsObs = new IntersectionObserver(e => { if (e[0].isIntersecting) { animateCounters(); statsObs.disconnect(); } }, { threshold: 0.3 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObs.observe(statsEl);

// Input — auto uppercase
const certInput = document.getElementById('certInput');
certInput?.addEventListener('input', e => {
  const p = e.target.selectionStart;
  e.target.value = e.target.value.toUpperCase();
  e.target.setSelectionRange(p, p);
});
certInput?.addEventListener('keypress', e => { if (e.key === 'Enter') verifyCert(); });

// Verify
async function verifyCert() {
  const raw = certInput.value.trim();
  if (!raw) { toast.warning('Please enter a Certificate ID'); certInput.focus(); return; }

  const fullId = raw.startsWith('AMDOX-') ? raw : 'AMDOX-' + raw;
  const btn = document.getElementById('verifyBtn');
  const txt = document.getElementById('vBtnTxt');
  const sp  = document.getElementById('vSpinner');
  const res = document.getElementById('searchResult');

  txt.textContent = 'Verifying...'; sp.classList.remove('hidden'); btn.disabled = true; res.innerHTML = '';

  try {
    const { ok, data } = await api.get('/certificates/verify?id=' + encodeURIComponent(fullId));
    ok && data.success ? renderOk(data.certificate) : renderErr(data.message);
  } catch { renderErr('Network error. Check your connection and try again.'); }
  finally { txt.textContent = 'Verify Now'; sp.classList.add('hidden'); btn.disabled = false; }
}

function renderOk(c) {
  document.getElementById('searchResult').innerHTML = `
    <div class="result-ok">
      <div class="res-hdr">
        <div>
          <div class="res-vbadge">✓ Certificate Verified</div>
          <div style="margin-top:6px;font-size:.78rem;color:var(--n200)">ID: <span style="font-family:var(--ff-mono);color:var(--g400)">${c.certificate_id}</span></div>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="copyToClipboard('${c.certificate_id}')">📋 Copy</button>
      </div>
      <div class="res-grid">
        <div class="res-field"><label>Student Name</label><div class="val" style="font-family:var(--ff-disp);font-size:1.05rem;color:var(--g300)">${c.student_name}</div></div>
        <div class="res-field"><label>Domain</label><div class="val">${c.domain}</div></div>
        <div class="res-field"><label>Start Date</label><div class="val">${c.start_date}</div></div>
        <div class="res-field"><label>End Date</label><div class="val">${c.end_date}</div></div>
        ${c.duration ? `<div class="res-field"><label>Duration</label><div class="val">${c.duration}</div></div>` : ''}
        <div class="res-field"><label>Grade</label><div class="val"><span class="badge badge-gold">${c.grade||'Excellent'}</span></div></div>
        <div class="res-field"><label>Issued By</label><div class="val">${c.issued_by||'AMDOX Technologies'}</div></div>
        <div class="res-field"><label>Issue Date</label><div class="val">${c.issued_on||'—'}</div></div>
      </div>
      <div class="res-actions">
        <button class="btn btn-primary" onclick="openCert(${JSON.stringify(c).replace(/"/g,'&quot;')})">👁 View Certificate</button>
        <button class="btn btn-outline" onclick="openCert(${JSON.stringify(c).replace(/"/g,'&quot;')},true)">⬇ Download PDF</button>
      </div>
    </div>`;
  sessionStorage.setItem('cert_data', JSON.stringify(c));
}

function renderErr(msg) {
  document.getElementById('searchResult').innerHTML = `
    <div class="result-err">
      <div style="font-size:2.5rem;margin-bottom:10px">🔍</div>
      <h4 style="color:var(--err);margin-bottom:6px">Certificate Not Found</h4>
      <p style="font-size:.85rem;color:var(--n100)">${msg}</p>
      <p style="font-size:.78rem;color:var(--n200);margin-top:10px">Contact <a href="mailto:info@amdox.in" style="color:var(--g400)">info@amdox.in</a> if the issue persists.</p>
    </div>`;
}

function openCert(cert, download = false) {
  sessionStorage.setItem('cert_data', JSON.stringify(cert));
  window.open('pages/certificate.html' + (download ? '?download=true' : ''), '_blank');
}
