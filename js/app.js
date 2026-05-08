/**
 * TRAVEL PLANNER JAVASCRIPT
 * Optimized for mobile responsiveness and performance.
 */

// --- DATA ---
const DESTINATIONS = [
  { id: 1, name: 'Bali, Indonesia', price: 1200, img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80' },
  { id: 2, name: 'Paris, France', price: 1500, img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80' },
  { id: 3, name: 'Tokyo, Japan', price: 1300, img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80' },
  { id: 4, name: 'Swiss Alps', price: 2000, img: 'https://images.unsplash.com/photo-1531219432768-9f540ce91ef3?w=600&q=80' }
];

const ACTIVITIES = [
  { id: 1, name: 'Surfing Lesson', price: 100 },
  { id: 2, name: 'Museum Visit', price: 50 },
  { id: 3, name: 'Mountain Hike', price: 80 },
  { id: 4, name: 'Gourmet Dinner', price: 120 }
];

// --- STATE ---
let selectedDests = [];
let selectedActs = [];

// --- DOM ELEMENTS ---
const destGrid = document.getElementById('destinations-grid');
const actGrid = document.getElementById('activities-grid');
const destListEl = document.getElementById('dest-list');
const startDateInput = document.getElementById('start-date');
const endDateInput = document.getElementById('end-date');
const dateError = document.getElementById('date-error');
const destCostEl = document.getElementById('dest-cost');
const actCostEl = document.getElementById('act-cost');
const totalCostEl = document.getElementById('total-cost');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// --- INITIALIZE ---
document.addEventListener('DOMContentLoaded', () => {
  renderDestinations();
  renderActivities();
  setupDateValidation();
  setupMobileMenu();
  
  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  startDateInput.min = today;
  endDateInput.min = today;
});

// MOBILE MENU LOGIC
function setupMobileMenu() {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon between Bars and X
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
      icon.classList.replace('fa-xmark', 'fa-bars');
    }
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
    });
  });
}

// 1. DESTINATION SELECTION
function renderDestinations() {
  destGrid.innerHTML = '';
  DESTINATIONS.forEach(dest => {
    const isSelected = selectedDests.find(d => d.id === dest.id);
    const card = document.createElement('div');
    card.className = `dest-card ${isSelected ? 'selected' : ''}`;
    card.innerHTML = `
      <img src="${dest.img}" alt="${dest.name}">
      <div class="dest-card__info">
        <h3>${dest.name}</h3>
        <p>$${dest.price}</p>
      </div>
    `;
    card.onclick = () => toggleDestination(dest);
    destGrid.appendChild(card);
  });
  updateSummary();
}

function toggleDestination(dest) {
  const index = selectedDests.findIndex(d => d.id === dest.id);
  if (index === -1) {
    selectedDests.push(dest);
  } else {
    selectedDests.splice(index, 1);
  }
  renderDestinations();
  calculateBudget();
}

// 2. DATE SELECTION & VALIDATION
function setupDateValidation() {
  const validate = () => {
    const start = new Date(startDateInput.value);
    const end = new Date(endDateInput.value);
    if (startDateInput.value && endDateInput.value && end < start) {
      dateError.innerText = "Error: Invalid return date.";
      endDateInput.value = '';
    } else {
      dateError.innerText = "";
    }
  };
  startDateInput.onchange = validate;
  endDateInput.onchange = validate;
}

// 3. ACTIVITY SELECTION
function renderActivities() {
  actGrid.innerHTML = '';
  ACTIVITIES.forEach(act => {
    const isSelected = selectedActs.find(a => a.id === act.id);
    const card = document.createElement('div');
    card.className = 'act-card';
    card.innerHTML = `
      <h3>${act.name}</h3>
      <p>$${act.price}</p>
      <button class="btn-act ${isSelected ? 'remove' : ''}">
        ${isSelected ? 'Remove' : 'Add to Plan'}
      </button>
    `;
    card.querySelector('button').onclick = (e) => {
      e.stopPropagation();
      toggleActivity(act);
    };
    actGrid.appendChild(card);
  });
}

function toggleActivity(act) {
  const index = selectedActs.findIndex(a => a.id === act.id);
  if (index === -1) {
    selectedActs.push(act);
  } else {
    selectedActs.splice(index, 1);
  }
  renderActivities();
  calculateBudget();
}

// 4. BUDGET CALCULATOR
function calculateBudget() {
  const destTotal = selectedDests.reduce((sum, d) => sum + d.price, 0);
  const actTotal = selectedActs.reduce((sum, a) => sum + a.price, 0);
  
  destCostEl.innerText = `$${destTotal}`;
  actCostEl.innerText = `$${actTotal}`;
  totalCostEl.innerText = `$${destTotal + actTotal}`;
}

// UI UPDATE FOR SELECTED LIST
function updateSummary() {
  destListEl.innerHTML = '';
  if (selectedDests.length === 0) {
    destListEl.innerHTML = '<span class="empty-text">No destinations selected.</span>';
    return;
  }
  selectedDests.forEach(d => {
    const tag = document.createElement('span');
    tag.innerText = d.name;
    destListEl.appendChild(tag);
  });
}
