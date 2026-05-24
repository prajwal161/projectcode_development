/* --- DATA COLLECTIONS (CLINIC SCHEMA) --- */
const TREATMENTS = [
  { id: 'rct', name: 'Root Canal Therapy (RCT)', category: 'restorative', duration: '45-60 min', cost: '₹4,500 - ₹8,500', description: 'Rescue infected teeth and eliminate toothache.', icon: '⚡' },
  { id: 'implants', name: 'Premium Dental Implants', category: 'restorative', duration: '90-120 min', cost: '₹25,000 - ₹45,000', description: 'Restore chewing efficiency with bio-compatible ceramic implants.', icon: '🦷' },
  { id: 'whitening', name: 'Laser Teeth Whitening', category: 'cosmetic', duration: '45 min', cost: '₹6,000 - ₹9,000', description: 'Brighten teeth by up to 8 shades in a single clinical session.', icon: '✨' },
  { id: 'aligners', name: 'Invisalign Clear Aligners', category: 'cosmetic', duration: '30 min', cost: '₹1,20,000 - ₹2,50,000', description: 'Perfect alignment invisibly without metal braces.', icon: '🦷' },
  { id: 'scaling', name: 'Advanced Hygiene & Scaling', category: 'preventive', duration: '30-45 min', cost: '₹1,500 - ₹3,000', description: 'Prevent periodontal disease with ultrasonic airflow cleaning.', icon: '🧼' },
  { id: 'surgery', name: 'Oral Surgery & Extractions', category: 'restorative', duration: '45-90 min', cost: '₹2,500 - ₹6,000', description: 'Pain-free clinical removal of wisdom or damaged teeth.', icon: '🩹' }
];

const DENTISTS = [
  { id: 'sharada', name: 'Dr. Sharada Hegde', specialty: 'Chief Endodontist & Director', bio: 'BDS, MDS. 15+ years experience.', icon: '👩‍⚕️' },
  { id: 'rohan', name: 'Dr. Rohan Shetty', specialty: 'Oral & Implant Surgeon', bio: 'MDS in Maxillofacial Surgery. Specialist in implants.', icon: '👨‍⚕️' },
  { id: 'ananya', name: 'Dr. Ananya Sen', specialty: 'Orthodontist & Aesthetic Dentist', bio: 'Smile designing and Invisalign specialist.', icon: '👩‍⚕️' }
];

/* --- CORE APPLICATION STATE --- */
let selectedToothId = null;
let recommendedService = '';
let appointments = JSON.parse(localStorage.getItem('sharada_clinic_appointments')) || [];

let bookingData = {
  treatment: '',
  dentist: '',
  date: null, // Date object
  slot: '',
  name: '',
  phone: '',
  email: '',
  note: '',
  ref: ''
};

let activeWizardStep = 1;
let currentMonth = new Date(); // tracks calendar month view
let selectedCalendarDate = new Date(); // tracks highlighted slot date

/* --- INITIALIZATION & ROUTING SETUP --- */
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  renderDashboardList();
  initWizardDataSetup();
  setIssueButtonsState(false);
  document.getElementById('diagnosticPanel').style.display = 'none';
  document.getElementById('diagRecommend').style.display = 'none';
  
  // Highlight active link on scroll
  window.addEventListener('scroll', highlightNavOnScroll);
  
  // Set default calendar date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  selectedCalendarDate = tomorrow;
  bookingData.date = tomorrow;
});

/* Navbar Scrolled Blur Effect */
function initNavbarScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* Mobile Menu Toggle */
function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  
  // Close menu when clicking link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

/* Scroll Active Highlights */
function highlightNavOnScroll() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  let currentSec = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.pageYOffset >= sectionTop - 150) {
      currentSec = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === currentSec) {
      link.classList.add('active');
    }
  });
}

/* --- INTERACTIVE TOOTH MAP SYSTEM --- */
function setIssueButtonsState(enabled) {
  document.querySelectorAll('.issue-btn').forEach(btn => {
    btn.disabled = !enabled;
    btn.classList.toggle('disabled', !enabled);
  });
}

function clickTooth(element) {
  // Clear other selections
  document.querySelectorAll('.tooth-group').forEach(grp => grp.classList.remove('selected'));
  
  // Mark clicked
  element.classList.add('selected');
  selectedToothId = element.getAttribute('data-tooth-id');
  
  // Show Diagnostic Panel, Hide initial prompt
  document.getElementById('mapPrompt').style.display = 'none';
  const panel = document.getElementById('diagnosticPanel');
  panel.style.display = 'block';
  
  // Update badge label
  document.getElementById('toothBadge').textContent = `Tooth #${selectedToothId}`;
  
  // Clear any recommendation until symptom is picked
  document.getElementById('diagRecommend').style.display = 'none';
  document.querySelectorAll('.issue-btn').forEach(btn => btn.classList.remove('active'));
  setIssueButtonsState(true);
}

function selectToothIssue(issueType) {
  if (!selectedToothId) {
    alert('Please select a tooth first to view a diagnosis.');
    return;
  }

  // Highlight selected symptom button
  document.querySelectorAll('.issue-btn').forEach(btn => btn.classList.remove('active'));
  event.currentTarget.classList.add('active');
  
  // Calculate recommended service
  let recText = '';
  if (issueType === 'pain') {
    recommendedService = 'Root Canal Therapy (RCT)';
    recText = `Based on your sensitivity or pain in <strong>Tooth #${selectedToothId}</strong>, our endodontists recommend <strong>Root Canal Therapy (RCT)</strong>. It relieves pain by biologically cleaning and sealing the root canals.`;
  } else if (issueType === 'cavity') {
    recommendedService = 'Advanced Hygiene & Scaling';
    recText = `Based on signs of decay or a cavity on <strong>Tooth #${selectedToothId}</strong>, we suggest booking an <strong>Advanced Hygiene & Scaling</strong> session for diagnostic assessment or minor restorative fillings.`;
  } else if (issueType === 'missing') {
    recommendedService = 'Premium Dental Implants';
    recText = `For the empty socket area around <strong>Tooth #${selectedToothId}</strong>, our implantologist recommends a bio-compatible <strong>Premium Dental Implant</strong> to restore chewing efficiency and jaw stability permanently.`;
  } else if (issueType === 'cosmetic') {
    recommendedService = 'Laser Teeth Whitening';
    recText = `For minor alignment or discoloration around <strong>Tooth #${selectedToothId}</strong>, we recommend our specialized <strong>Laser Teeth Whitening</strong> or **Invisalign Clear Aligners** treatment.`;
  }
  
  // Display recommendation
  document.getElementById('recommendText').innerHTML = recText;
  document.getElementById('diagRecommend').style.display = 'block';
  
  // Visual Flag in SVG
  const selectedToothGroup = document.querySelector(`.tooth-group[data-tooth-id="${selectedToothId}"]`);
  if (selectedToothGroup) {
    selectedToothGroup.classList.add('diagnosed-issue');
  }
}

function bookRecommendedService() {
  // Prefill wizard with tooth recommendations
  bookingData.treatment = recommendedService;
  
  // Pre-fill symptom notes
  document.getElementById('bookingNote').value = `Diagnostic indicator: Clicked Tooth #${selectedToothId} on the visual tooth map expressing symptoms. Recommended: ${recommendedService}.`;
  
  // Launch Wizard directly to Step 2
  openBookingWizard(true);
}

/* --- APPOINTMENT BOOKING WIZARD MODAL --- */
function openBookingWizard(skippedStep1 = false) {
  document.getElementById('bookingModal').classList.add('active');
  activeWizardStep = skippedStep1 ? 2 : 1;
  updateWizardDisplay();
  renderCalendar();
}

function closeBookingWizard() {
  document.getElementById('bookingModal').classList.remove('active');
  // Reset booking form data (excluding persistent fields)
  bookingData.slot = '';
  document.querySelectorAll('.slot-btn').forEach(btn => btn.classList.remove('selected'));
  
  // Clear visual highlights from tooth map
  document.querySelectorAll('.tooth-group').forEach(grp => {
    grp.classList.remove('selected');
    grp.classList.remove('diagnosed-issue');
  });
  document.getElementById('diagnosticPanel').style.display = 'none';
  document.getElementById('mapPrompt').style.display = 'flex';
}

function initWizardDataSetup() {
  // Render Step 1 Treatments grid
  const treatmentGrid = document.getElementById('treatmentsBookingGrid');
  treatmentGrid.innerHTML = TREATMENTS.map(treat => `
    <div class="booking-item-card" data-treatment-name="${treat.name}" onclick="selectWizardTreatment(this)">
      <div class="booking-item-icon">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2-2 0-2.9 1.9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>
      </div>
      <div class="booking-item-details">
        <h4>${treat.name}</h4>
        <p>${treat.duration} &bull; ${treat.cost}</p>
      </div>
    </div>
  `).join('');
  
  // Render Step 2 Dentists grid
  const dentistGrid = document.getElementById('dentistsBookingGrid');
  dentistGrid.innerHTML = DENTISTS.map(doc => `
    <div class="dentist-booking-card" data-dentist-name="${doc.name}" onclick="selectWizardDentist(this)">
      <div class="dentist-booking-avatar">
        <span style="font-size: 1.5rem;">${doc.icon}</span>
      </div>
      <div class="dentist-booking-info">
        <h4>${doc.name}</h4>
        <p>${doc.specialty}</p>
      </div>
    </div>
  `).join('');
}

function selectWizardTreatment(element) {
  document.querySelectorAll('.booking-item-card').forEach(c => c.classList.remove('selected'));
  element.classList.add('selected');
  bookingData.treatment = element.getAttribute('data-treatment-name');
}

function selectWizardDentist(element) {
  document.querySelectorAll('.dentist-booking-card').forEach(c => c.classList.remove('selected'));
  element.classList.add('selected');
  bookingData.dentist = element.getAttribute('data-dentist-name');
}

/* Update wizard modal steps display state */
function updateWizardDisplay() {
  // Hide all step blocks
  document.querySelectorAll('.wizard-step').forEach(step => step.classList.remove('active'));
  
  // Show active step
  document.getElementById(`step${activeWizardStep}`).classList.add('active');
  
  // Update wizard progress classes
  for (let i = 1; i <= 5; i++) {
    const indicator = document.getElementById(`stepIndicator${i}`);
    if (i < activeWizardStep) {
      indicator.classList.add('completed');
      indicator.classList.remove('active');
    } else if (i === activeWizardStep) {
      indicator.classList.add('active');
      indicator.classList.remove('completed');
    } else {
      indicator.classList.remove('active');
      indicator.classList.remove('completed');
    }
  }
  
  // Update progress bar length
  const fillPercentage = ((activeWizardStep - 1) / 4) * 100;
  document.getElementById('progressBarFill').style.width = `${fillPercentage}%`;
  
  // Manage Navigation Buttons
  const prevBtn = document.getElementById('wizardPrevBtn');
  const nextBtn = document.getElementById('wizardNextBtn');
  const footer = document.getElementById('wizardFooter');
  
  // Hide/Show footer on confirmation step
  if (activeWizardStep === 5) {
    footer.style.display = 'none';
  } else {
    footer.style.display = 'flex';
  }
  
  // Disable / Enable back button
  if (activeWizardStep === 1) {
    prevBtn.style.visibility = 'hidden';
  } else {
    prevBtn.style.visibility = 'visible';
  }
  
  // Next button label adjustments
  if (activeWizardStep === 4) {
    nextBtn.textContent = 'Confirm Booking';
  } else {
    nextBtn.textContent = 'Next Step';
  }
  
  // Pre-highlight selection items on step load
  if (activeWizardStep === 1 && bookingData.treatment) {
    const card = document.querySelector(`.booking-item-card[data-treatment-name="${bookingData.treatment}"]`);
    if (card) card.classList.add('selected');
  }
  if (activeWizardStep === 2 && bookingData.dentist) {
    const card = document.querySelector(`.dentist-booking-card[data-dentist-name="${bookingData.dentist}"]`);
    if (card) card.classList.add('selected');
  }
}

function navigateWizardStep(direction) {
  const nextStep = activeWizardStep + direction;
  
  // Field Validations before step transitions
  if (direction === 1) {
    if (activeWizardStep === 1 && !bookingData.treatment) {
      alert('Please select a dental treatment to proceed.');
      return;
    }
    if (activeWizardStep === 2 && !bookingData.dentist) {
      alert('Please choose a specialized dentist to proceed.');
      return;
    }
    if (activeWizardStep === 3) {
      if (!bookingData.date) {
        alert('Please choose a booking date.');
        return;
      }
      if (!bookingData.slot) {
        alert('Please select an available time slot.');
        return;
      }
    }
    if (activeWizardStep === 4) {
      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const email = document.getElementById('bookingEmail').value.trim();
      const note = document.getElementById('bookingNote').value.trim();
      
      if (!name || !phone || !email) {
        alert('Please complete all required fields (*).');
        return;
      }
      
      // Save details to booking data
      bookingData.name = name;
      bookingData.phone = phone;
      bookingData.email = email;
      bookingData.note = note;
      bookingData.ref = `SDC-${Math.floor(100000 + Math.random() * 900000)}`;
      
      // Submit Booking
      submitAppointment();
      return;
    }
  }
  
  activeWizardStep = nextStep;
  updateWizardDisplay();
}

/* Submit logic, saving to localstorage array */
function submitAppointment() {
  const newAppointment = {
    ref: bookingData.ref,
    treatment: bookingData.treatment,
    dentist: bookingData.dentist,
    date: bookingData.date.toDateString(),
    slot: bookingData.slot,
    patientName: bookingData.name,
    patientPhone: bookingData.phone,
    patientEmail: bookingData.email,
    patientNote: bookingData.note,
    status: 'Confirmed',
    timestamp: new Date().toISOString()
  };
  
  appointments.unshift(newAppointment);
  localStorage.setItem('sharada_clinic_appointments', JSON.stringify(appointments));
  
  // Populate success receipt fields
  const recDiv = document.getElementById('successReceipt');
  recDiv.innerHTML = `
    <div class="receipt-row">
      <span class="receipt-label">Ref Code:</span>
      <span class="receipt-value" style="color: var(--accent-gold); font-family: monospace;">${newAppointment.ref}</span>
    </div>
    <div class="receipt-row">
      <span class="receipt-label">Patient Name:</span>
      <span class="receipt-value">${newAppointment.patientName}</span>
    </div>
    <div class="receipt-row">
      <span class="receipt-label">Treatment:</span>
      <span class="receipt-value">${newAppointment.treatment}</span>
    </div>
    <div class="receipt-row">
      <span class="receipt-label">Specialist:</span>
      <span class="receipt-value">${newAppointment.dentist}</span>
    </div>
    <div class="receipt-row">
      <span class="receipt-label">Date & Time:</span>
      <span class="receipt-value">${newAppointment.date} at ${newAppointment.slot}</span>
    </div>
  `;
  
  // Re-render user dashboard list
  renderDashboardList();
  
  // Advance to success page
  activeWizardStep = 5;
  updateWizardDisplay();
}

/* --- INTERACTIVE CALENDAR RENDERING --- */
function renderCalendar() {
  const calendarDays = document.getElementById('calendarDays');
  const monthYearDisplay = document.getElementById('calendarMonthYear');
  
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  
  // Set month label
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  monthYearDisplay.textContent = `${monthNames[month]} ${year}`;
  
  calendarDays.innerHTML = '';
  
  // Get first day of the month (1-indexed Sunday-Saturday, adjusting to Monday-Sunday layout)
  // standard js: 0 = Sunday, 1 = Monday...
  const firstDayIndex = new Date(year, month, 1).getDay();
  // Adjust starting index to align with Mo-Su header (Mo=0, Tu=1... Su=6)
  const adjustedStartIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
  
  // Total days in current month
  const totalDays = new Date(year, month + 1, 0).getDate();
  
  // Render empty placeholder slots before start day
  for (let i = 0; i < adjustedStartIndex; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'calendar-day empty';
    calendarDays.appendChild(emptyCell);
  }
  
  const today = new Date();
  today.setHours(0,0,0,0);
  
  // Render actual month day cells
  for (let day = 1; day <= totalDays; day++) {
    const dayCell = document.createElement('div');
    dayCell.className = 'calendar-day';
    dayCell.textContent = day;
    
    const cellDate = new Date(year, month, day);
    cellDate.setHours(0,0,0,0);
    
    // Check if cell is in the past
    if (cellDate < today) {
      dayCell.classList.add('past');
    }
    
    // Check if Sunday (usually closed)
    if (cellDate.getDay() === 0) {
      dayCell.classList.add('sunday');
    }
    
    // Check if matching currently active calendar date highlight
    if (selectedCalendarDate && cellDate.toDateString() === selectedCalendarDate.toDateString()) {
      dayCell.classList.add('selected-date');
    }
    
    // Add Click listener if cell is valid
    if (cellDate >= today && cellDate.getDay() !== 0) {
      dayCell.addEventListener('click', () => {
        document.querySelectorAll('.calendar-day').forEach(c => c.classList.remove('selected-date'));
        dayCell.classList.add('selected-date');
        
        selectedCalendarDate = cellDate;
        bookingData.date = cellDate;
        
        // Update display text
        document.getElementById('slotsSelectedDateDisplay').textContent = cellDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        
        // Trigger live slots refresh
        renderTimeSlots();
      });
    }
    
    calendarDays.appendChild(dayCell);
  }
  
  // Load time slots on calendar draw
  document.getElementById('slotsSelectedDateDisplay').textContent = selectedCalendarDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  renderTimeSlots();
}

function changeMonth(direction) {
  currentMonth.setMonth(currentMonth.getMonth() + direction);
  renderCalendar();
}

/* Dynamic Live Slot Picker Generator with deterministic randomness */
function renderTimeSlots() {
  const morningGrid = document.getElementById('morningSlotsGrid');
  const afternoonGrid = document.getElementById('afternoonSlotsGrid');
  
  const morningTimes = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"];
  const afternoonTimes = ["02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM"];
  
  // Unique seed for slot availability based on dentist + date
  const docName = bookingData.dentist || 'any';
  const dateStr = selectedCalendarDate.toDateString();
  const seedString = `${docName}-${dateStr}`;
  
  const generateHTML = (timeArray) => {
    return timeArray.map(time => {
      // Deterministic pseudo-random indicator of taken slots based on seed string hash
      let hashCode = 0;
      const combined = seedString + time;
      for (let i = 0; i < combined.length; i++) {
        hashCode = combined.charCodeAt(i) + ((hashCode << 5) - hashCode);
      }
      // If code is divisible by 3, mark as booked (30% occupancy simulation)
      const isTaken = Math.abs(hashCode) % 3 === 0;
      
      const isSelected = bookingData.slot === time;
      
      return `
        <button class="slot-btn ${isTaken ? 'taken' : ''} ${isSelected ? 'selected' : ''}" 
                ${isTaken ? 'disabled' : ''} 
                onclick="selectBookingSlot(this, '${time}')">
          ${time}
        </button>
      `;
    }).join('');
  };
  
  morningGrid.innerHTML = generateHTML(morningTimes);
  afternoonGrid.innerHTML = generateHTML(afternoonTimes);
}

function selectBookingSlot(element, timeStr) {
  document.querySelectorAll('.slot-btn').forEach(btn => btn.classList.remove('selected'));
  element.classList.add('selected');
  bookingData.slot = timeStr;
}

/* --- PATIENT CARE DASHBOARD --- */
function renderDashboardList(filterType = 'all') {
  const listDiv = document.getElementById('dashboardList');
  
  // Highlight active filter tab in dashboard
  document.querySelectorAll('.dash-filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('onclick').includes(filterType)) {
      btn.classList.add('active');
    }
  });
  
  // Filter appointments
  let filtered = appointments;
  if (filterType === 'active') {
    filtered = appointments.filter(app => app.status === 'Confirmed');
  } else if (filterType === 'canceled') {
    filtered = appointments.filter(app => app.status === 'Canceled');
  }
  
  if (filtered.length === 0) {
    listDiv.innerHTML = `
      <div class="dash-empty-state glass-card">
        <svg class="empty-state-icon" viewBox="0 0 24 24">
          <path d="M19 4H18V2H16V4H8V2H6V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4M19 20H5V9H19V20M5 7V6H19V7H5M12 11H17V13H12V11M12 15H17V17H12V15Z"/>
        </svg>
        <h4>No Clinic Appointments Found</h4>
        <p>You do not have any registered slots in this filter category. Open the scheduler wizard to book a new appointment.</p>
        <button class="btn btn-primary" onclick="openBookingWizard()">Schedule Appointment Now</button>
      </div>
    `;
    return;
  }
  
  listDiv.innerHTML = filtered.map(app => `
    <div class="booking-ticket glass-card">
      <div class="ticket-main">
        <div class="ticket-header">
          <div class="ticket-clinic-info">
            <svg class="ticket-clinic-icon" viewBox="0 0 24 24"><path d="M12,2C10.5,2 9.2,3.5 9,5.5C8.8,7.5 9.8,9 11,9.8C8,10.5 6,13 6,16C6,19.3 8.7,22 12,22C15.3,22 18,19.3 18,16C18,13 16,10.5 13,9.8C14.2,9 15.2,7.5 15,5.5C14.8,3.5 13.5,2 12,2Z"/></svg>
            <span>Sharada Dental Chambers</span>
          </div>
          <span class="ticket-status-badge ${app.status === 'Confirmed' ? 'status-confirmed' : 'status-canceled'}">
            ${app.status}
          </span>
        </div>
        
        <div class="ticket-grid">
          <div class="ticket-cell">
            <span class="ticket-label">Treatment Type</span>
            <span class="ticket-value">${app.treatment}</span>
          </div>
          <div class="ticket-cell">
            <span class="ticket-label">Specialist Consultant</span>
            <span class="ticket-value">${app.dentist}</span>
          </div>
          <div class="ticket-cell">
            <span class="ticket-label">Schedule Slot</span>
            <span class="ticket-value">${app.date} <br>at ${app.slot}</span>
          </div>
        </div>
        
        <div class="ticket-footer">
          <div class="ticket-ref">Ref Ticket: <span>${app.ref}</span></div>
          <div class="ticket-actions">
            ${app.status === 'Confirmed' ? `
              <button class="btn btn-secondary" style="font-size: 0.78rem; padding: 6px 12px; border-color: rgba(244, 63, 94, 0.3); color: var(--accent-rose);" onclick="cancelAppointment('${app.ref}')">Cancel Booking</button>
            ` : `
              <span style="font-size: 0.75rem; color: var(--text-muted); font-style: italic;">Booking Inactive</span>
            `}
          </div>
        </div>
      </div>
      
      <div class="ticket-stub">
        <!-- Render a mock mini visual barcode in SVG -->
        <div class="stub-barcode">
          <svg viewBox="0 0 100 100">
            <!-- Mock barcode vertical lines patterns -->
            <rect x="10" y="10" width="3" height="80" fill="#000" />
            <rect x="15" y="10" width="6" height="80" fill="#000" />
            <rect x="23" y="10" width="2" height="80" fill="#000" />
            <rect x="28" y="10" width="4" height="80" fill="#000" />
            <rect x="35" y="10" width="7" height="80" fill="#000" />
            <rect x="44" y="10" width="2" height="80" fill="#000" />
            <rect x="48" y="10" width="5" height="80" fill="#000" />
            <rect x="56" y="10" width="1" height="80" fill="#000" />
            <rect x="60" y="10" width="6" height="80" fill="#000" />
            <rect x="69" y="10" width="3" height="80" fill="#000" />
            <rect x="74" y="10" width="4" height="80" fill="#000" />
            <rect x="80" y="10" width="8" height="80" fill="#000" />
            <rect x="90" y="10" width="2" height="80" fill="#000" />
          </svg>
        </div>
        <div class="stub-code">${app.ref}</div>
      </div>
    </div>
  `).join('');
}

function filterDashboard(type) {
  renderDashboardList(type);
}

function cancelAppointment(refCode) {
  if (!confirm('Are you sure you want to cancel this clinic dental appointment? This action is immediate.')) {
    return;
  }
  
  appointments = appointments.map(app => {
    if (app.ref === refCode) {
      app.status = 'Canceled';
    }
    return app;
  });
  
  localStorage.setItem('sharada_clinic_appointments', JSON.stringify(appointments));
  renderDashboardList();
}

/* Download Booking slip details mock */
function downloadMockPass() {
  const latestApp = appointments[0];
  if (!latestApp) return;
  
  const textContent = `
========================================
    SHARADA DENTAL CLINIC RECEIPT
========================================
Booking Reference: ${latestApp.ref}
Status: ${latestApp.status}
Date Created: ${new Date(latestApp.timestamp).toLocaleString()}

Patient Details:
Name: ${latestApp.patientName}
Phone: ${latestApp.patientPhone}
Email: ${latestApp.patientEmail}

Appointment Details:
Treatment: ${latestApp.treatment}
Dentist: ${latestApp.dentist}
Date: ${latestApp.date}
Time Slot: ${latestApp.slot}

Location:
Sharada Dental Plaza, 2nd Floor,
Main Arch Road, Bangalore, India
Emergency Helpline: +91 99008 12345
========================================
Please bring this slip during your check-in.
Thank you for trusting Sharada Dental Care!
`;

  const blob = new Blob([textContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Sharada_Dental_Booking_${latestApp.ref}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* --- SERVICES PORTFOLIO FILTER --- */
function filterServices(category) {
  // Highlight active tab
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('onclick').includes(category)) {
      btn.classList.add('active');
    }
  });
  
  // Show / Hide Service cards
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category || (category === 'cosmetic' && cardCat === 'cosmetic')) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

/* Triggers from card clinical links directly to booking */
function activateServiceBooking(serviceName) {
  bookingData.treatment = serviceName;
  openBookingWizard(true); // skip step 1
}

function activateDoctorBooking(doctorName) {
  bookingData.dentist = doctorName;
  openBookingWizard(false); // don't skip step 1 but dentist is prefilled!
}

/* --- FLOATING CHATBOT VIRTUAL HELPER --- */
function toggleChatPanel() {
  const panel = document.getElementById('chatPanel');
  panel.classList.toggle('active');
  
  // Clear unread count badge
  document.getElementById('chatUnreadCount').style.display = 'none';
}

function botTriggerQuery(queryText) {
  // Add user message to UI
  addChatMessage(queryText, 'user');
  
  // Process Response
  setTimeout(() => {
    processBotReply(queryText);
  }, 500);
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const query = input.value.trim();
  if (!query) return;
  
  addChatMessage(query, 'user');
  input.value = '';
  
  setTimeout(() => {
    processBotReply(query);
  }, 500);
}

function addChatMessage(text, sender) {
  const chatBody = document.getElementById('chatBody');
  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg msg-${sender}`;
  msgDiv.innerHTML = text;
  
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function processBotReply(userQuery) {
  const query = userQuery.toLowerCase();
  let response = '';
  
  if (query.includes('pain') || query.includes('ache') || query.includes('hurt') || query.includes('sensitive')) {
    response = `It sounds like you might have an active tooth infection or deep cavity. 
    Our clinic specialized in **micro-Root Canal Treatment (RCT)** headed by **Dr. Sharada Hegde**, which relieves toothaches almost instantly. 
    <br><br>You can click on our visual **Interactive Diagnosis** section on the home page to select the exact tooth or click below to schedule an assessment.
    <br><button class="btn btn-primary" style="margin-top:8px; font-size:0.75rem; padding: 6px 12px;" onclick="activateServiceBooking('Root Canal Therapy (RCT)')">Book RCT Evaluation</button>`;
  } else if (query.includes('bleeding') || query.includes('gum') || query.includes('swollen') || query.includes('clean') || query.includes('scaling')) {
    response = `Bleeding or swollen gums are typical indicators of gingivitis or plaque accumulation. 
    We highly recommend our **Advanced Scaling & Ultrasonic Hygiene Care** to fully cleanse plaque layers and sanitize gums.
    <br><br><button class="btn btn-primary" style="margin-top:8px; font-size:0.75rem; padding: 6px 12px;" onclick="activateServiceBooking('Advanced Hygiene & Scaling')">Book Scaling Appointment</button>`;
  } else if (query.includes('implant') || query.includes('missing') || query.includes('gap') || query.includes('extractions')) {
    response = `For missing teeth, **Dr. Rohan Shetty** (Oral & Maxillofacial Implant Surgeon) offers bio-ceramic permanent **Dental Implants** that restore chewing functions flawlessly. 
    <br><br><button class="btn btn-primary" style="margin-top:8px; font-size:0.75rem; padding: 6px 12px;" onclick="activateServiceBooking('Premium Dental Implants')">Book Implant Consultation</button>`;
  } else if (query.includes('whitening') || query.includes('yellow') || query.includes('stain') || query.includes('cost') || query.includes('price')) {
    response = `For a brighter smile, we offer **Laser Teeth Whitening** (clinical duration 45 mins, costs ₹6,000 - ₹9,000) which brightens enamel by up to 8 shades safely. 
    We also offer **Invisalign alignment systems** for crooked teeth.
    <br><br><button class="btn btn-primary" style="margin-top:8px; font-size:0.75rem; padding: 6px 12px;" onclick="activateServiceBooking('Laser Teeth Whitening')">Book Smile Design</button>`;
  } else if (query.includes('book') || query.includes('appointment') || query.includes('schedule') || query.includes('visit')) {
    response = `Sure, I can help you schedule a dental visit right away! Let's launch the interactive Booking Wizard modal.
    <br><br><button class="btn btn-primary" style="margin-top:2px; font-size:0.75rem; padding: 6px 12px;" onclick="openBookingWizard()">Open Booking Wizard</button>`;
  } else {
    response = `Thank you for reaching out! Sharada Dental Clinic is open Monday - Saturday, 9:00 AM - 8:00 PM. 
    We provide comprehensive dental care including biological root canals, dental implants, laser whitening, and Invisalign aligners.
    <br><br>Feel free to ask about any specific symptoms (e.g., "bleeding gums", "toothache") or click below to book a schedule.
    <br><br><button class="btn btn-secondary" style="font-size:0.75rem; padding: 6px 12px;" onclick="openBookingWizard()">Schedule Live Slot</button>`;
  }
  
  addChatMessage(response, 'bot');
}
