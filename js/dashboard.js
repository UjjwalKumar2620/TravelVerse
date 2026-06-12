/* ============================================
   TRAVELVERSE – DASHBOARD JAVASCRIPT
   ============================================ */

/* ============ USER SESSION ============ */
function initUserSession() {
  const userStr = localStorage.getItem('tv-user');
  const user = userStr ? JSON.parse(userStr) : { name: 'Explorer', avatar: 'TV' };

  // Update sidebar
  const nameEl = document.getElementById('sidebar-user-name');
  const avatarEl = document.getElementById('sidebar-avatar');
  const welcomeEl = document.getElementById('welcome-name');
  const profileAvatarEl = document.getElementById('profile-avatar');

  if (nameEl) nameEl.textContent = user.name || 'Explorer';
  if (avatarEl) avatarEl.textContent = user.avatar || 'TV';
  if (welcomeEl) welcomeEl.textContent = user.name ? user.name.split(' ')[0] : 'Explorer';
  if (profileAvatarEl) profileAvatarEl.textContent = user.avatar || 'TV';

  // Pre-fill settings
  const firstName = document.getElementById('settings-firstname');
  const lastName = document.getElementById('settings-lastname');
  const settingsEmail = document.getElementById('settings-email');

  if (firstName && user.name) firstName.value = user.name.split(' ')[0] || '';
  if (lastName && user.name) lastName.value = user.name.split(' ').slice(1).join(' ') || '';
  if (settingsEmail && user.email) settingsEmail.value = user.email;
}

function logoutUser() {
  localStorage.removeItem('tv-user');
  showToast('Logged out. See you soon! 👋', 'success', 1500);
  setTimeout(() => { window.location.href = 'index.html'; }, 800);
}

/* ============ SIDEBAR TOGGLE ============ */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (!sidebar) return;
  sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('visible');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

/* ============ RADIO PILL SELECT ============ */
function selectPill(el, groupId) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.radio-pill').forEach(p => p.classList.remove('selected'));
  el.classList.add('selected');
}

/* ============ ITINERARY DATA ============ */
const itineraryData = {
  manali: {
    title: 'Manali Adventure 🏔️',
    subtitle: 'Explore the crown jewel of Himachal Pradesh',
    days: [
      {
        num: 1,
        title: 'Arrival & Mall Road Magic',
        activities: [
          { time: '12:00 PM', name: 'Arrive at Manali', desc: 'Check-in to hotel, freshen up', price: 'Free' },
          { time: '3:00 PM', name: 'Mall Road Walk', desc: 'Shopping, cafes, local market exploration', price: 'Free' },
          { time: '5:00 PM', name: 'Hadimba Devi Temple', desc: 'Famous wooden temple in cedar forest', price: 'Free' },
          { time: '7:00 PM', name: 'Café 1947 Dinner', desc: 'Cozy café with Himalayan views', price: '₹400/person' },
        ]
      },
      {
        num: 2,
        title: 'Rohtang Pass Snow Day',
        activities: [
          { time: '6:00 AM', name: 'Early Departure to Rohtang', desc: 'Permits required, check season', price: '₹800 permit' },
          { time: '10:00 AM', name: 'Snow Play at Rohtang', desc: 'Skiing, snowboarding, photography', price: '₹500 activities' },
          { time: '1:00 PM', name: 'Lunch at Rohtang', desc: 'Hot maggi and chai with panoramic views', price: '₹200/person' },
          { time: '4:00 PM', name: 'Solang Valley', desc: 'Zorbing, paragliding, ropeway', price: '₹600/person' },
          { time: '8:00 PM', name: 'Bonfire Night', desc: 'Group bonfire at camp with guitar', price: 'Included' },
        ]
      },
      {
        num: 3,
        title: 'Local Exploration & Departure',
        activities: [
          { time: '8:00 AM', name: 'Vashisht Hot Springs', desc: 'Natural hot water sulphur springs and temple', price: 'Free' },
          { time: '10:30 AM', name: 'Old Manali Cafes', desc: 'Breakfast at The Lazy Dog or similar', price: '₹300/person' },
          { time: '12:00 PM', name: 'Manu Temple Visit', desc: 'Historic temple with mountain views', price: 'Free' },
          { time: '3:00 PM', name: 'Departure', desc: 'Head back with amazing memories!', price: 'Free' },
        ]
      }
    ],
    hotels: [
      { name: 'The Himalayan', stars: '⭐⭐⭐', price: '₹2,500/night', highlight: 'Mountain View' },
      { name: 'Snow Valley Resort', stars: '⭐⭐⭐⭐', price: '₹4,000/night', highlight: 'Pool + Spa' },
      { name: 'Banjara Camp', stars: '🏕️ Camp', price: '₹1,800/night', highlight: 'Riverside Camp' },
    ],
    budget: [
      { label: 'Accommodation', val: '₹5,400' },
      { label: 'Food & Drinks', val: '₹2,700' },
      { label: 'Activities', val: '₹2,100' },
      { label: 'Transport', val: '₹1,800' },
    ],
    tips: [
      { icon: '🌡️', text: 'Best time: May-June & Sep-Nov. Avoid monsoon (July-Aug).' },
      { icon: '🎫', text: 'Book Rohtang Pass permits online in advance — they sell out fast.' },
      { icon: '💊', text: 'Carry altitude sickness medicine (Diamox) if prone to headaches.' },
      { icon: '🧥', text: 'Pack warm clothes even in summer — nights get freezing.' },
      { icon: '💵', text: 'Carry cash — ATMs in Rohtang and Solang often malfunction.' },
      { icon: '📱', text: 'BSNL or Airtel works best for connectivity in remote areas.' },
    ]
  },
  goa: {
    title: 'Goa Beach Paradise 🏖️',
    subtitle: 'Sun, sand, and endless good vibes',
    days: [
      {
        num: 1,
        title: 'North Goa Beach Hopping',
        activities: [
          { time: '9:00 AM', name: 'Baga Beach', desc: 'Water sports, sunbathing, shacks', price: 'Free entry' },
          { time: '12:00 PM', name: 'Britto\'s Restaurant', desc: 'Famous beachside seafood lunch', price: '₹600/person' },
          { time: '3:00 PM', name: 'Calangute Beach', desc: 'Parasailing, jet ski', price: '₹800 activities' },
          { time: '7:00 PM', name: 'Tito\'s Lane Nightlife', desc: 'The iconic Goa nightlife strip', price: '₹500-1000' },
        ]
      },
      {
        num: 2,
        title: 'South Goa Serenity',
        activities: [
          { time: '10:00 AM', name: 'Palolem Beach', desc: 'Serene crescent beach, kayaking', price: '₹400 kayak' },
          { time: '1:00 PM', name: 'Butterfly Beach Trek', desc: 'Hidden gem accessible by boat', price: '₹200 boat' },
          { time: '4:00 PM', name: 'Cabo de Rama Fort', desc: 'Colonial fort with Arabian Sea views', price: 'Free' },
          { time: '7:00 PM', name: 'Beach BBQ Dinner', desc: 'Fresh fish and seafood BBQ', price: '₹700/person' },
        ]
      },
      {
        num: 3,
        title: 'Heritage & Departure',
        activities: [
          { time: '9:00 AM', name: 'Old Goa Churches', desc: 'UNESCO heritage Basilica of Bom Jesus', price: 'Free' },
          { time: '11:30 AM', name: 'Spice Plantation Tour', desc: 'Guided tour with Goan lunch', price: '₹600 incl. lunch' },
          { time: '3:00 PM', name: 'Anjuna Flea Market', desc: 'Shopping for souvenirs and clothes', price: 'Free entry' },
          { time: '6:00 PM', name: 'Sunset at Vagator', desc: 'Iconic sunset views from the cliff', price: 'Free' },
        ]
      }
    ],
    hotels: [
      { name: 'Novotel Goa Dona Sylvia', stars: '⭐⭐⭐⭐', price: '₹5,000/night', highlight: 'Beachfront' },
      { name: 'The Leela Goa', stars: '⭐⭐⭐⭐⭐', price: '₹12,000/night', highlight: 'Luxury Resort' },
      { name: 'Zostel Goa', stars: '🛏️ Hostel', price: '₹800/night', highlight: 'Social Hostel' },
    ],
    budget: [
      { label: 'Accommodation', val: '₹6,000' },
      { label: 'Food & Drinks', val: '₹3,500' },
      { label: 'Activities', val: '₹2,500' },
      { label: 'Transport', val: '₹1,500' },
    ],
    tips: [
      { icon: '🌞', text: 'Best time: Nov-Feb for perfect beach weather.' },
      { icon: '🛵', text: 'Rent a scooter (₹300/day) — best way to explore Goa!' },
      { icon: '🍺', text: 'Kingfisher in Goa is 3x cheaper than mainland India.' },
      { icon: '👙', text: 'Beaches close at night — don\'t leave valuables unattended.' },
      { icon: '🐚', text: 'Avoid monsoon (June-Sept) — most shacks are closed.' },
      { icon: '💳', text: 'Most beach shacks are cash-only.' },
    ]
  },
  jaipur: {
    title: 'Jaipur Royal Experience 🏰',
    subtitle: 'The Pink City awaits with its royal heritage',
    days: [
      {
        num: 1,
        title: 'Fort Hopping',
        activities: [
          { time: '8:00 AM', name: 'Amer Fort', desc: 'Majestic hilltop fort, elephant ride', price: '₹200 entry' },
          { time: '11:00 AM', name: 'Jaigarh Fort', desc: 'World\'s largest cannon on wheels', price: '₹100 entry' },
          { time: '1:30 PM', name: 'LMB Restaurant', desc: 'Famous for authentic Rajasthani thali', price: '₹400/person' },
          { time: '4:00 PM', name: 'Hawa Mahal', desc: 'The iconic Palace of Winds', price: '₹50 entry' },
          { time: '7:00 PM', name: 'Chokhi Dhani', desc: 'Rajasthani village cultural experience', price: '₹800 incl. dinner' },
        ]
      },
      {
        num: 2,
        title: 'Old City & Markets',
        activities: [
          { time: '9:00 AM', name: 'City Palace', desc: 'Royal palace museum complex', price: '₹300 entry' },
          { time: '11:00 AM', name: 'Jantar Mantar', desc: 'UNESCO astronomical observatory', price: '₹200 entry' },
          { time: '1:00 PM', name: 'Johari Bazaar', desc: 'Gemstone and jewelry shopping', price: 'Free browsing' },
          { time: '3:00 PM', name: 'Bapu Bazaar', desc: 'Textiles, jutis, handicrafts', price: 'Free browsing' },
          { time: '7:00 PM', name: 'Rooftop Dinner', desc: '1135 AD restaurant at Amer Fort base', price: '₹700/person' },
        ]
      }
    ],
    hotels: [
      { name: 'Trident Jaipur', stars: '⭐⭐⭐⭐⭐', price: '₹7,000/night', highlight: 'Heritage Property' },
      { name: 'Pearl Palace Heritage', stars: '⭐⭐⭐', price: '₹2,000/night', highlight: 'Boutique Hotel' },
      { name: 'Zostel Jaipur', stars: '🛏️ Hostel', price: '₹600/night', highlight: 'Budget Hostel' },
    ],
    budget: [
      { label: 'Accommodation', val: '₹4,000' },
      { label: 'Food & Drinks', val: '₹2,000' },
      { label: 'Entry Fees', val: '₹1,500' },
      { label: 'Transport', val: '₹1,000' },
    ],
    tips: [
      { icon: '🌡️', text: 'Best time: Oct-March. Summers are extremely hot (45°C+).' },
      { icon: '🛺', text: 'Use auto-rickshaws for short distances — negotiate price first.' },
      { icon: '👘', text: 'Dress modestly when visiting temples and forts.' },
      { icon: '📸', text: 'Golden hour at Amer Fort is magical — plan your visit accordingly.' },
      { icon: '💧', text: 'Carry water bottles — it\'s a dry city and you\'ll walk a lot.' },
      { icon: '🛍️', text: 'Always bargain at local markets — start at 40% of asking price.' },
    ]
  }
};

// Default for non-seeded destinations
function getDefaultItinerary(destination) {
  const destName = document.getElementById('plan-destination')?.options[document.getElementById('plan-destination')?.selectedIndex]?.text || destination;
  return {
    title: `${destName} Adventure 🌟`,
    subtitle: 'Your personalized travel experience',
    days: [
      {
        num: 1, title: 'Arrival & Exploration',
        activities: [
          { time: '12:00 PM', name: 'Arrive at Destination', desc: 'Check-in and freshen up', price: 'Free' },
          { time: '3:00 PM', name: 'Local Market Visit', desc: 'Explore the main bazaar and local culture', price: 'Free' },
          { time: '6:00 PM', name: 'Sunset Point', desc: 'Best viewpoint in the area', price: 'Free' },
          { time: '8:00 PM', name: 'Local Restaurant Dinner', desc: 'Try authentic local cuisine', price: '₹300-500' },
        ]
      },
      {
        num: 2, title: 'Main Attractions',
        activities: [
          { time: '9:00 AM', name: 'Main Attraction 1', desc: 'Top-rated spot in the destination', price: '₹100-200' },
          { time: '12:00 PM', name: 'Lunch Break', desc: 'Local cafe or restaurant', price: '₹250-400' },
          { time: '3:00 PM', name: 'Adventure Activity', desc: 'Nature trek or local experience', price: '₹400-600' },
          { time: '7:00 PM', name: 'Evening Entertainment', desc: 'Local events or cultural show', price: '₹200-400' },
        ]
      },
      {
        num: 3, title: 'Hidden Gems & Departure',
        activities: [
          { time: '8:00 AM', name: 'Hidden Gem Visit', desc: 'Off-the-beaten-path experience', price: 'Free' },
          { time: '11:00 AM', name: 'Souvenir Shopping', desc: 'Local handicrafts and memories', price: 'Variable' },
          { time: '1:00 PM', name: 'Farewell Lunch', desc: 'Last meal at your favorite spot', price: '₹300-500' },
          { time: '4:00 PM', name: 'Departure', desc: 'Head back with unforgettable memories!', price: 'Free' },
        ]
      }
    ],
    hotels: [
      { name: 'Local Heritage Hotel', stars: '⭐⭐⭐', price: '₹2,500/night', highlight: 'Central Location' },
      { name: 'Budget Guesthouse', stars: '⭐⭐', price: '₹800/night', highlight: 'Budget-Friendly' },
    ],
    budget: [
      { label: 'Accommodation', val: '₹5,000' },
      { label: 'Food & Drinks', val: '₹2,500' },
      { label: 'Activities', val: '₹2,000' },
      { label: 'Transport', val: '₹1,500' },
    ],
    tips: [
      { icon: '🗓️', text: 'Research the best season before booking your trip.' },
      { icon: '💳', text: 'Carry both cash and cards for flexibility.' },
      { icon: '📱', text: 'Download offline maps before you leave.' },
      { icon: '🧴', text: 'Pack sunscreen and insect repellent.' },
    ]
  };
}

/* ============ GENERATE ITINERARY ============ */
function generateItinerary() {
  const btn = document.getElementById('generate-btn');
  const destSelect = document.getElementById('plan-destination');

  if (!destSelect || !destSelect.value) {
    showToast('Please select a destination first! 🌍', 'error');
    destSelect?.classList.add('shake');
    setTimeout(() => destSelect?.classList.remove('shake'), 500);
    return;
  }

  // Loading state
  btn.textContent = '⏳ Generating your itinerary...';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  const destination = destSelect.value;
  const data = itineraryData[destination] || getDefaultItinerary(destination);

  setTimeout(() => {
    renderItinerary(data);
    btn.innerHTML = '<span>✨</span> Generate My Itinerary';
    btn.disabled = false;
    btn.style.opacity = '1';

    // Show output and scroll to it
    const output = document.getElementById('itinerary-output');
    if (output) {
      output.classList.add('visible');
      setTimeout(() => {
        output.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }

    showToast('🎉 Your itinerary is ready!', 'success', 3000);
  }, 1800);
}

function renderItinerary(data) {
  // Header
  const titleEl = document.getElementById('itin-title');
  const subtitleEl = document.getElementById('itin-subtitle');
  if (titleEl) titleEl.textContent = data.title;
  if (subtitleEl) subtitleEl.textContent = data.subtitle;

  // Day Cards
  const grid = document.getElementById('itin-days-grid');
  if (grid) {
    grid.innerHTML = data.days.map(day => `
      <div class="itin-day-card glass-card reveal">
        <div class="itin-day-num">${day.num}</div>
        <div class="itin-day-title">Day ${day.num}: ${day.title}</div>
        ${day.activities.map(act => `
          <div class="itin-activity">
            <div class="itin-time">${act.time}</div>
            <div class="itin-activity-info">
              <h5>${act.name}</h5>
              <p>${act.desc}</p>
              <div class="itin-price">🎫 ${act.price}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');
  }

  // Budget
  const budgetGrid = document.getElementById('budget-grid');
  if (budgetGrid) {
    budgetGrid.innerHTML = data.budget.map(b => `
      <div class="budget-item">
        <div class="budget-item-label">${b.label}</div>
        <div class="budget-item-val">${b.val}</div>
      </div>
    `).join('');
  }

  // Hotels
  const hotelRecs = document.getElementById('hotel-recs');
  if (hotelRecs) {
    hotelRecs.innerHTML = data.hotels.map(h => `
      <div class="glass-card" style="padding:1.25rem;border-radius:var(--radius-lg);">
        <div style="font-weight:700;font-size:0.95rem;margin-bottom:0.35rem;">${h.name}</div>
        <div style="font-size:0.85rem;margin-bottom:0.5rem;">${h.stars}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:0.5rem;">${h.highlight}</div>
        <div style="font-size:0.9rem;font-weight:700;color:var(--sunset);">${h.price}</div>
      </div>
    `).join('');
  }

  // Tips
  const tipsEl = document.getElementById('travel-tips');
  if (tipsEl) {
    tipsEl.innerHTML = data.tips.map(t => `
      <div class="glass-card" style="padding:1rem;border-radius:var(--radius-md);display:flex;gap:0.75rem;align-items:flex-start;">
        <span style="font-size:1.25rem;">${t.icon}</span>
        <span style="font-size:0.85rem;color:var(--text-secondary);line-height:1.5;">${t.text}</span>
      </div>
    `).join('');
  }

  // Re-trigger scroll reveal for newly inserted elements
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.revealed)').forEach(el => {
      el.classList.add('revealed');
    });
  }, 300);
}

/* ============ MEMORY MODAL ============ */
const memoryData = {
  nainital: {
    title: 'Nainital Trip 🚣',
    desc: 'November 2023 · 18 travelers · 2 Nights / 3 Days',
    images: ['assets/nainital.png', 'assets/manali.png', 'assets/kasol.png', 'assets/rishikesh.png'],
    highlights: ['Naini Lake Sunset', 'Boat Ride', 'Snow View Point', 'Mall Road', 'Tiffin Top', 'Nainital Zoo']
  },
  manali: {
    title: 'Manali Trip 🏔️',
    desc: 'January 2024 · 24 travelers · 3 Nights / 4 Days',
    images: ['assets/manali.png', 'assets/kasol.png', 'assets/nainital.png', 'assets/corbett_hero.png'],
    highlights: ['Rohtang Snow', 'Camping', 'Solang Valley', 'Guitar Nights', 'Vashisht Springs', 'Old Manali']
  },
  rishikesh: {
    title: 'Rishikesh Trip 🌊',
    desc: 'December 2023 · 32 travelers · 2 Nights / 3 Days',
    images: ['assets/rishikesh.png', 'assets/kasol.png', 'assets/manali.png', 'assets/nainital.png'],
    highlights: ['White Water Rafting', 'Bungee Jump', 'Ganga Aarti', 'Laxman Jhula', 'Yoga Session', 'River Camping']
  },
  kasol: {
    title: 'Kasol Trip 🏕️',
    desc: 'October 2023 · 20 travelers · 3 Nights / 4 Days',
    images: ['assets/kasol.png', 'assets/manali.png', 'assets/rishikesh.png', 'assets/nainital.png'],
    highlights: ['Parvati Valley', 'Kheerganga Trek', 'Campfire Nights', 'Guitar Jams', 'River Walk', 'Local Food']
  }
};

function openMemoryModal(dest) {
  const data = memoryData[dest];
  if (!data) return;

  const overlay = document.getElementById('memory-modal-overlay');
  const titleEl = document.getElementById('memory-modal-title');
  const descEl = document.getElementById('memory-modal-desc');
  const galleryEl = document.getElementById('memory-gallery');
  const highlightsEl = document.getElementById('memory-highlights');

  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;

  if (galleryEl) {
    galleryEl.innerHTML = data.images.map(src => `
      <img src="${src}" alt="Memory" loading="lazy" onclick="openLightbox('${src}')" />
    `).join('');
  }

  if (highlightsEl) {
    highlightsEl.innerHTML = data.highlights.map(h => `
      <span class="ptd-tag">${h}</span>
    `).join('');
  }

  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeMemoryModal() {
  const overlay = document.getElementById('memory-modal-overlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  initUserSession();

  // Close memory modal on backdrop click
  const memOverlay = document.getElementById('memory-modal-overlay');
  if (memOverlay) {
    memOverlay.addEventListener('click', (e) => {
      if (e.target === memOverlay) closeMemoryModal();
    });
  }

  // ESC to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMemoryModal();
      toggleSidebar();
    }
  });
});
