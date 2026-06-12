/* ============================================
   TRAVELVERSE – TRIP PAGE JAVASCRIPT
   ============================================ */

/* ============ STICKY BAR ============ */
function initStickyBar() {
  const stickyBar = document.getElementById('sticky-bar');
  if (!stickyBar) return;
  const hero = document.querySelector('.trip-hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const heroBottom = hero.offsetTop + hero.offsetHeight;
    if (window.scrollY > heroBottom - 100) {
      stickyBar.classList.add('visible');
    } else {
      stickyBar.classList.remove('visible');
    }
  }, { passive: true });
}

/* ============ PARALLAX HERO ============ */
function initTripParallax() {
  const bg = document.getElementById('trip-hero-bg');
  if (!bg) return;
  window.addEventListener('scroll', () => {
    bg.style.transform = `translateY(${window.scrollY * 0.25}px)`;
  }, { passive: true });
}

/* ============ ITINERARY ACCORDION ============ */
function toggleDay(id) {
  const day = document.getElementById(id);
  if (!day) return;
  day.classList.toggle('open');
}

/* ============ FAQ ACCORDION ============ */
function toggleFaq(id) {
  const faq = document.getElementById(id);
  if (!faq) return;
  const wasOpen = faq.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(item => item.classList.remove('open'));

  // Open clicked (if wasn't open)
  if (!wasOpen) faq.classList.add('open');
}

/* ============ PACKAGE SELECTION ============ */
let selectedPackage = '3star';
const packagePrices = { deluxe: 5500, '3star': 6500, '4star': 7500 };
const packageNames = { deluxe: '🏕️ Deluxe', '3star': '⭐ 3 Star', '4star': '💎 4 Star' };

function selectPackage(pkg, el) {
  selectedPackage = pkg;
  document.querySelectorAll('.pricing-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  // Update summary
  updateBookingSummary();

  showToast(`${packageNames[pkg]} package selected!`, 'success', 2000);
}

function updateBookingSummary() {
  const pkgEl = document.getElementById('summary-package');
  const countEl = document.getElementById('summary-count');
  const totalEl = document.getElementById('summary-total');
  const countSelect = document.getElementById('book-count');

  if (pkgEl) pkgEl.textContent = packageNames[selectedPackage] || '';

  let count = 1;
  if (countSelect) {
    const val = countSelect.value;
    count = parseInt(val) || 1;
    if (val === '5+ People') count = 5;
  }

  if (countEl) countEl.textContent = countSelect ? countSelect.value : '1 Person';
  if (totalEl) {
    const total = (packagePrices[selectedPackage] || 6500) * count;
    totalEl.textContent = '₹' + total.toLocaleString('en-IN');
  }
}

/* ============ BOOKING MODAL ============ */
function openBookingModal() {
  const overlay = document.getElementById('booking-modal-overlay');
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  showStep(1);
}

function closeBookingModal() {
  const overlay = document.getElementById('booking-modal-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function showStep(n) {
  [1, 2, 3].forEach(i => {
    const el = document.getElementById(`booking-step-${i}`);
    if (el) el.style.display = i === n ? 'block' : 'none';
  });
  const success = document.getElementById('booking-success');
  if (success) success.style.display = 'none';
}

function nextBookingStep(step) {
  if (step === 2) {
    // Validate step 1
    const name = document.getElementById('book-name');
    const email = document.getElementById('book-email');
    const phone = document.getElementById('book-phone');
    if (!name || !name.value.trim() || !email || !email.value.trim() || !phone || !phone.value.trim()) {
      showToast('Please fill in all required fields', 'error');
      [name, email, phone].forEach(el => { if (el && !el.value.trim()) el.classList.add('shake'); });
      setTimeout(() => { [name, email, phone].forEach(el => { if (el) el.classList.remove('shake'); }); }, 500);
      return;
    }
    if (email && !email.value.includes('@')) {
      showToast('Please enter a valid email', 'error');
      return;
    }
  }

  if (step === 3) {
    // Update summary before showing step 3
    updateBookingSummary();
    const pkgSelect = document.getElementById('book-package');
    if (pkgSelect) selectedPackage = pkgSelect.value;
    updateBookingSummary();
  }

  showStep(step);
}

function confirmBooking() {
  // Simulate booking
  const submitBtn = document.querySelector('#booking-step-3 .btn-primary');
  if (submitBtn) {
    submitBtn.textContent = '⏳ Processing...';
    submitBtn.disabled = true;
  }

  setTimeout(() => {
    [1, 2, 3].forEach(i => {
      const el = document.getElementById(`booking-step-${i}`);
      if (el) el.style.display = 'none';
    });
    const success = document.getElementById('booking-success');
    if (success) success.style.display = 'block';
    showToast('🎉 Booking confirmed! Check your WhatsApp!', 'success', 5000);
  }, 1500);
}

/* ============ CLOSE MODAL ON BACKDROP ============ */
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('booking-modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeBookingModal();
    });
  }
});

/* ============ ESC KEY ============ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeBookingModal();
});

/* ============ COUNT SELECT UPDATE ============ */
document.addEventListener('DOMContentLoaded', () => {
  const countSelect = document.getElementById('book-count');
  if (countSelect) {
    countSelect.addEventListener('change', updateBookingSummary);
  }
});

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  initStickyBar();
  initTripParallax();
  // Auto-open first FAQ
  const firstFaq = document.querySelector('.faq-item');
  if (firstFaq) firstFaq.classList.add('open');
});
