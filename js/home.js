/* ============================================
   TRAVELVERSE – HOME PAGE JAVASCRIPT
   ============================================ */

/* ============ CAROUSEL ============ */
let currentSlide = 0;
let totalSlides = 3;
let autoSlideTimer = null;
let isSliding = false;

function initCarousel() {
  const track = document.getElementById('carousel-track');
  if (!track) return;

  totalSlides = track.querySelectorAll('.carousel-slide').length;

  // Prev/Next buttons
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoSlide(); goToSlide((currentSlide - 1 + totalSlides) % totalSlides); startAutoSlide(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoSlide(); goToSlide((currentSlide + 1) % totalSlides); startAutoSlide(); });

  // Dot navigation
  document.querySelectorAll('.carousel-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-slide'));
      stopAutoSlide();
      goToSlide(idx);
      startAutoSlide();
    });
  });

  // Touch/Swipe support
  let touchStartX = 0;
  const wrapper = document.querySelector('.carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    wrapper.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        stopAutoSlide();
        goToSlide(diff > 0 ? (currentSlide + 1) % totalSlides : (currentSlide - 1 + totalSlides) % totalSlides);
        startAutoSlide();
      }
    }, { passive: true });
  }

  startAutoSlide();
}

function goToSlide(index) {
  if (isSliding) return;
  isSliding = true;
  currentSlide = index;

  const track = document.getElementById('carousel-track');
  if (track) {
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  // Update dots
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });

  setTimeout(() => { isSliding = false; }, 700);
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlideTimer = setInterval(() => {
    goToSlide((currentSlide + 1) % totalSlides);
  }, 5000);
}

function stopAutoSlide() {
  if (autoSlideTimer) clearInterval(autoSlideTimer);
}

/* ============ GALLERY DATA ============ */
const galleryData = {
  nainital: {
    title: 'Nainital Trip Memories 🚣',
    images: [
      { src: 'assets/nainital.png', caption: 'Naini Lake at Sunset' },
      { src: 'assets/manali.png', caption: 'Group Camping Vibes' },
      { src: 'assets/rishikesh.png', caption: 'Riverside Adventures' },
      { src: 'assets/kasol.png', caption: 'Night Bonfire Chill' },
    ]
  },
  manali: {
    title: 'Manali Trip Memories 🏔️',
    images: [
      { src: 'assets/manali.png', caption: 'Himalayan Camping' },
      { src: 'assets/kasol.png', caption: 'Campfire Nights' },
      { src: 'assets/corbett_hero.png', caption: 'Wild Encounters' },
      { src: 'assets/nainital.png', caption: 'Valley Views' },
    ]
  },
  rishikesh: {
    title: 'Rishikesh Trip Memories 🌊',
    images: [
      { src: 'assets/rishikesh.png', caption: 'Rafting on the Ganga' },
      { src: 'assets/kasol.png', caption: 'Campfire by the River' },
      { src: 'assets/nainital.png', caption: 'Evening Reflection' },
      { src: 'assets/manali.png', caption: 'Adventure Group' },
    ]
  },
  kasol: {
    title: 'Kasol Trip Memories 🏕️',
    images: [
      { src: 'assets/kasol.png', caption: 'Parvati Valley Vibes' },
      { src: 'assets/manali.png', caption: 'Mountain Friends' },
      { src: 'assets/rishikesh.png', caption: 'River Sunsets' },
      { src: 'assets/nainital.png', caption: 'Peaceful Moments' },
    ]
  }
};

function openGallery(destination) {
  const popup = document.getElementById('gallery-popup');
  const title = document.getElementById('gallery-popup-title');
  const grid = document.getElementById('gallery-popup-grid');
  if (!popup) return;

  const data = galleryData[destination];
  if (!data) return;

  title.textContent = data.title;
  grid.innerHTML = data.images.map(img => `
    <div class="gallery-popup-img" onclick="openLightbox('${img.src}')" title="${img.caption}">
      <img src="${img.src}" alt="${img.caption}" loading="lazy" />
    </div>
  `).join('');

  popup.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeGallery() {
  const popup = document.getElementById('gallery-popup');
  if (!popup) return;
  popup.classList.remove('open');
  document.body.style.overflow = '';
}

// Close gallery on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeGallery();
});

/* ============ HERO PARALLAX ============ */
function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }, { passive: true });
}

/* ============ STATS COUNTER ============ */
function initHeroStats() {
  // These are purely decorative, already set in HTML
  // We could animate them but the values are already text with symbols
}

/* ============ REVIEW CARDS HOVER ============ */
function initReviewHover() {
  document.querySelectorAll('.review-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.background = 'rgba(255,107,53,0.05)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
}

/* ============ PAST TRIP CARDS KEYBOARD ============ */
function initPastTripCards() {
  document.querySelectorAll('.past-trip-card[tabindex]').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

/* ============ SMOOTH SCROLL NAV ACTIVE HIGHLIGHT ============ */
function initNavActiveOnScroll() {
  const sections = ['home', 'trips', 'reviews', 'memories', 'about', 'contact'];
  const navLinks = {
    home: document.getElementById('nav-home'),
    trips: document.getElementById('nav-trips'),
    reviews: document.getElementById('nav-reviews'),
    about: document.getElementById('nav-about'),
    contact: document.getElementById('nav-contact'),
  };

  window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section && window.scrollY >= section.offsetTop - 120) {
        current = id;
      }
    });
    Object.entries(navLinks).forEach(([id, el]) => {
      if (!el) return;
      el.classList.toggle('active', id === current || (id === 'home' && current === 'home'));
    });
  }, { passive: true });
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initParallax();
  initReviewHover();
  initPastTripCards();
  initNavActiveOnScroll();
});
