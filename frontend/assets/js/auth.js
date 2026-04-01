/* =========================================================
   AMDOX — Auth Page JS
   ========================================================= */

createParticles('particles');

// Already logged in? Go to dashboard
if (auth.getToken()) window.location.href = 'admin-dashboard.html';

// Password toggle
const pwToggle = document.getElementById('pwToggle');
const pwInput  = document.getElementById('password');
pwToggle?.addEventListener('click', () => {
  const isText = pwInput.type === 'text';
  pwInput.type = isText ? 'password' : 'text';
  pwToggle.textContent = isText ? '👁' : '🙈';
});

// Login form
document.getElementById('loginForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const btn      = document.getElementById('loginBtn');
  const btnTxt   = document.getElementById('loginBtnText');
  const spinner  = document.getElementById('loginSpinner');
  const errEl    = document.getElementById('loginError');

  if (!email || !password) { showErr('Please fill in all fields.'); return; }

  btnTxt.textContent = 'Signing in...';
  spinner.classList.remove('hidden');
  btn.disabled = true;
  errEl.classList.add('hidden');

  try {
    const { ok, data } = await api.post('/auth/login', { email, password });
    if (ok && data.success) {
      auth.setAuth(data.token, data.admin);
      toast.success('Welcome back, ' + data.admin.name + '!');
      setTimeout(() => { window.location.href = 'admin-dashboard.html'; }, 700);
    } else {
      showErr(data.message || 'Login failed. Please try again.');
    }
  } catch (err) {
    showErr('Network error — make sure the backend is running on port 4000.');
  } finally {
    btnTxt.textContent = 'Sign In';
    spinner.classList.add('hidden');
    btn.disabled = false;
  }
});

function showErr(msg) {
  const el = document.getElementById('loginError');
  el.textContent = msg;
  el.classList.remove('hidden');
  const form = document.getElementById('loginForm');
  form.style.animation = 'none';
  requestAnimationFrame(() => { form.style.animation = 'shake .4s ease'; });
}
