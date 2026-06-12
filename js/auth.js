/* ============================================
   TRAVELVERSE – AUTH PAGE JAVASCRIPT
   ============================================ */

/* ============ MOCK GOOGLE AUTH ============ */
function mockGoogleAuth() {
  const btn = document.getElementById('google-signin-btn') || document.getElementById('google-login-btn');
  if (btn) {
    btn.textContent = '⏳ Authenticating with Google...';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  }

  localStorage.setItem('tv-user', JSON.stringify({
    name: 'Arjun Sharma',
    email: 'arjun@gmail.com',
    phone: '+91 98765 43210',
    avatar: 'AS',
    loginMethod: 'google'
  }));

  setTimeout(() => {
    showToast('🎉 Signed in with Google!', 'success', 2000);
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 700);
  }, 1100);
}

/* ============ HANDLE SIGN IN (REGISTER) ============ */
function handleSignIn(event) {
  event.preventDefault();

  const name  = document.getElementById('signin-name');
  const phone = document.getElementById('signin-phone');
  const email = document.getElementById('signin-email');
  const btn   = document.getElementById('signin-submit-btn');

  // Validate name
  if (!name || !name.value.trim()) {
    showToast('Please enter your full name', 'error');
    if (name) { name.classList.add('shake'); setTimeout(() => name.classList.remove('shake'), 500); }
    return;
  }

  // Validate mobile
  if (!phone || !phone.value.trim()) {
    showToast('Please enter your mobile number', 'error');
    if (phone) { phone.classList.add('shake'); setTimeout(() => phone.classList.remove('shake'), 500); }
    return;
  }

  // Validate email
  if (!email || !email.value.includes('@')) {
    showToast('Please enter a valid email address', 'error');
    if (email) { email.classList.add('shake'); setTimeout(() => email.classList.remove('shake'), 500); }
    return;
  }

  // Save user and redirect
  btn.textContent = '✈️ Creating your profile...';
  btn.disabled = true;

  const nameTrimmed = name.value.trim();
  const initials = nameTrimmed.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  localStorage.setItem('tv-user', JSON.stringify({
    name: nameTrimmed,
    email: email.value.trim(),
    phone: phone.value.trim(),
    avatar: initials,
    loginMethod: 'email'
  }));

  setTimeout(() => {
    showToast('🎉 Welcome to TravelVerse!', 'success', 2500);
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
  }, 1200);
}

/* ============ HANDLE LOGIN ============ */
function handleLogin(event) {
  event.preventDefault();

  const name  = document.getElementById('login-name');
  const phone = document.getElementById('login-phone');
  const email = document.getElementById('login-email');
  const btn   = document.getElementById('login-submit-btn');

  // Validate name
  if (!name || !name.value.trim()) {
    showToast('Please enter your full name', 'error');
    if (name) { name.classList.add('shake'); setTimeout(() => name.classList.remove('shake'), 500); }
    return;
  }

  // Validate mobile
  if (!phone || !phone.value.trim()) {
    showToast('Please enter your mobile number', 'error');
    if (phone) { phone.classList.add('shake'); setTimeout(() => phone.classList.remove('shake'), 500); }
    return;
  }

  // Validate email
  if (!email || !email.value.includes('@')) {
    showToast('Please enter a valid email address', 'error');
    if (email) { email.classList.add('shake'); setTimeout(() => email.classList.remove('shake'), 500); }
    return;
  }

  // Mock login
  btn.textContent = '✈️ Logging you in...';
  btn.disabled = true;

  const nameTrimmed = name.value.trim();
  const initials = nameTrimmed.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  localStorage.setItem('tv-user', JSON.stringify({
    name: nameTrimmed,
    email: email.value.trim(),
    phone: phone.value.trim(),
    avatar: initials,
    loginMethod: 'email'
  }));

  setTimeout(() => {
    showToast(`Welcome back, ${nameTrimmed.split(' ')[0]}! 🌍`, 'success', 2000);
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 700);
  }, 1100);
}

/* ============ INPUT FOCUS ANIMATIONS ============ */
function initInputAnimations() {
  document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.form-group')?.classList.add('focused');
    });
    input.addEventListener('blur', () => {
      input.closest('.form-group')?.classList.remove('focused');
    });
  });
}

document.addEventListener('DOMContentLoaded', initInputAnimations);
