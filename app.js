/*
  =========================================
  AURA DENTAL STUDIO - PREMIUM CLIENT CODE
  =========================================
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- INITS & DOCK STATS ---
  initTheme();
  initHeaderScroll();
  initSmileSlider();
  initServicesFilter();
  initBookingWizard();
  initPatientPortal();
  initStatusIndicator();
  initMockMap();
});

// ==========================================
// 1. THEME MANAGEMENT (LIGHT / DARK)
// ==========================================
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    showToast('Theme Updated', `Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
  });
}

// ==========================================
// 2. HEADER SCROLL DYNAMICS
// ==========================================
function initHeaderScroll() {
  const header = document.querySelector('.header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// ==========================================
// 3. BEFORE & AFTER COMPARE SLIDER
// ==========================================
function initSmileSlider() {
  const container = document.querySelector('.slider-container');
  const imgAfter = document.querySelector('.img-after');
  const handle = document.querySelector('.slider-handle');

  if (!container || !imgAfter || !handle) return;

  let isSliding = false;

  const moveSlider = (clientX) => {
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;

    // Bounds check
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;

    imgAfter.style.clipPath = `polygon(0 0, ${percentage}% 0, ${percentage}% 100%, 0 100%)`;
    handle.style.left = `${percentage}%`;
  };

  // Mouse Events
  handle.addEventListener('mousedown', () => isSliding = true);
  window.addEventListener('mouseup', () => isSliding = false);
  window.addEventListener('mousemove', (e) => {
    if (!isSliding) return;
    moveSlider(e.clientX);
  });

  // Touch Events for Mobile
  handle.addEventListener('touchstart', () => isSliding = true);
  window.addEventListener('touchend', () => isSliding = false);
  window.addEventListener('touchmove', (e) => {
    if (!isSliding) return;
    moveSlider(e.touches[0].clientX);
  });

  // Tap-to-move inside container
  container.addEventListener('click', (e) => {
    if (e.target === handle || handle.contains(e.target)) return;
    moveSlider(e.clientX);
  });
}

// ==========================================
// 4. SERVICES CATEGORY FILTER
// ==========================================
const SERVICE_DATA = {
  cosmetic: [
    { title: 'Signature Porcelain Veneers', price: '$1,200/tooth', desc: 'Handcrafted wafer-thin porcelain shells bonded to the front of teeth to dramatically enhance your smile aesthetic.', features: ['Stain-resistant porcelain', 'Custom shade matching', '10+ Year average lifetime'] },
    { title: 'Professional Laser Teeth Whitening', price: '$450/session', desc: 'Medical-grade bleaching combined with specialized light therapy to brighten smiles up to 8 shades in a single hour.', features: ['Instant clinical results', 'Sensitivity reduction formula', 'Includes take-home whitening tray'] },
    { title: 'Invisalign® Clear Aligners', price: '$4,200+', desc: 'Virtually invisible aligner trays that gently shift your teeth into proper alignment without wires or metallic brackets.', features: ['Fully removable trays', 'Digital 3D scans included', 'Shorter treatment duration'] }
  ],
  orthodontics: [
    { title: 'Advanced Clear Ceramic Braces', price: '$3,800+', desc: 'Sleek cosmetic braces made of translucent composite materials that match your tooth color, reducing visual profile.', features: ['High durability', 'Discreet aesthetic', 'Effective for complex alignment'] },
    { title: 'Early Preventive Orthodontics', price: '$2,100+', desc: 'Intercepting developmental alignment and structural issues in growing children to simplify future adult therapy.', features: ['Palatal expanders', 'Habit breaking appliances', 'Growth guidance assessments'] }
  ],
  restorative: [
    { title: 'High-Fidelity Dental Implants', price: '$2,800/implant', desc: 'State-of-the-art titanium roots implanted surgically into the jawbone, completed with custom ceramic crowns.', features: ['Looks & functions like natural teeth', 'Preserves bone structure', 'Lifetime structural guarantee'] },
    { title: 'Premium Ceramic Dental Crowns', price: '$950/crown', desc: 'Full-coverage tooth restorations using milled dental grade ceramics to repair extensively broken or weakened teeth.', features: ['Metal-free material', 'High fracture toughness', 'Digital color-matching analysis'] },
    { title: 'Biocompatible Inlays & Onlays', price: '$650/tooth', desc: 'Custom lab-crafted porcelain fillings that restore severe cavities while conserving healthy natural tooth tooth enamel.', features: ['Superior tooth strength retention', 'Perfect margin seals', 'Aesthetic look'] }
  ],
  preventive: [
    { title: 'Comprehensive Diagnostic Clean & Exam', price: '$180/visit', desc: 'Ultrasonic scaling, enamel polishing, digital cavity-detecting X-rays, and customized systemic oral health counseling.', features: ['Thorough plaque & calculus removal', 'Oral cancer screenings', 'Personalized cleaning guidelines'] },
    { title: 'Fluoride Therapy & Dental Sealants', price: '$90/visit', desc: 'Protective mineral applications designed to fortify tooth structures and seal deep grooves against decay-causing bacteria.', features: ['Deep protective barriers', 'Re-mineralizes weak enamel', 'Highly recommended for kids'] }
  ]
};

function initServicesFilter() {
  const tabsContainer = document.querySelector('.services-tabs');
  const gridContainer = document.querySelector('.services-grid');

  if (!tabsContainer || !gridContainer) return;

  const renderServices = (category) => {
    gridContainer.innerHTML = '';
    const items = SERVICE_DATA[category] || [];

    items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'service-card';
      
      let featuresHTML = '';
      item.features.forEach(feat => {
        featuresHTML += `<li>
          <svg fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
          ${feat}
        </li>`;
      });

      card.innerHTML = `
        <div class="service-icon">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <ul class="service-features">${featuresHTML}</ul>
        <div class="service-meta">
          <div class="service-price">
            <span class="price-label">ESTIMATED FEES</span>
            <span class="price-value">${item.price}</span>
          </div>
          <button class="btn btn-secondary btn-sm service-book-trigger" data-service="${item.title}">Book Service</button>
        </div>
      `;

      gridContainer.appendChild(card);
    });

    // Add event listeners to the direct booking buttons inside cards
    const bookButtons = gridContainer.querySelectorAll('.service-book-trigger');
    bookButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const serviceName = e.target.getAttribute('data-service');
        const bookingSection = document.getElementById('booking');
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: 'smooth' });
          // Pre-select service in booking wizard
          preselectWizardService(serviceName);
        }
      });
    });
  };

  // Tab Toggle Logic
  tabsContainer.addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab-btn')) return;

    tabsContainer.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const category = e.target.getAttribute('data-category');
    renderServices(category);
  });

  // Initial load
  renderServices('cosmetic');
}

// ==========================================
// 5. APPOINTMENT BOOKING WIZARD SYSTEM
// ==========================================
const BOOKING_SERVICES = [
  { id: 's1', name: 'Comprehensive Exam & Clean', price: 180, duration: '60 mins' },
  { id: 's2', name: 'Professional Laser Teeth Whitening', price: 450, duration: '60 mins' },
  { id: 's3', name: 'Signature Porcelain Veneer', price: 1200, duration: '90 mins' },
  { id: 's4', name: 'High-Fidelity Dental Implant', price: 2800, duration: '120 mins' },
  { id: 's5', name: 'Invisalign consultation', price: 0, duration: '30 mins' },
  { id: 's6', name: 'Premium Ceramic Dental Crown', price: 950, duration: '90 mins' }
];

const CLINIC_DOCTORS = [
  { id: 'd1', name: 'Dr. Evelyn Sterling, DDS', title: 'Cosmetic & Aesthetic Dentistry Expert', rating: 4.9, reviews: 142, img: 'assets/dentist_female.jpg' },
  { id: 'd2', name: 'Dr. Marcus Vance, DMD, MSD', title: 'Orthodontics & Facial Orthopedics Specialist', rating: 4.8, reviews: 98, img: 'assets/dentist_male.jpg' }
];

let bookingState = {
  step: 1,
  service: null,
  doctor: null,
  date: null,
  time: null,
  patient: { name: '', email: '', phone: '', notes: '' }
};

function initBookingWizard() {
  const stepPanes = document.querySelectorAll('.wizard-step');
  const dots = document.querySelectorAll('.step-dot');
  const prevBtn = document.getElementById('wizard-prev');
  const nextBtn = document.getElementById('wizard-next');

  if (!stepPanes.length || !nextBtn || !prevBtn) return;

  // Render Service Options in Booking step 1
  const bookingServicesGrid = document.querySelector('.booking-services-grid');
  if (bookingServicesGrid) {
    bookingServicesGrid.innerHTML = '';
    BOOKING_SERVICES.forEach(serv => {
      const div = document.createElement('div');
      div.className = 'booking-service-item';
      div.setAttribute('data-id', serv.id);
      div.innerHTML = `
        <div class="bs-name">${serv.name}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted)">Duration: ${serv.duration}</div>
        <div class="bs-price">${serv.price > 0 ? `$${serv.price}` : 'Complimentary'}</div>
      `;
      div.addEventListener('click', () => {
        bookingServicesGrid.querySelectorAll('.booking-service-item').forEach(el => el.classList.remove('selected'));
        div.classList.add('selected');
        bookingState.service = serv;
        checkStepValidity();
      });
      bookingServicesGrid.appendChild(div);
    });
  }

  // Render Doctor Options in Booking step 2
  const bookingDoctorsGrid = document.querySelector('.booking-doctors-grid');
  if (bookingDoctorsGrid) {
    bookingDoctorsGrid.innerHTML = '';
    CLINIC_DOCTORS.forEach(doc => {
      const div = document.createElement('div');
      div.className = 'booking-doctor-card';
      div.setAttribute('data-id', doc.id);
      div.innerHTML = `
        <img class="bd-avatar" src="${doc.img}" alt="${doc.name}" onerror="this.src='data:image/svg+xml;utf8,<svg fill=%22%23247277%22 xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22><path d=%22M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z%22/></svg>'">
        <div class="bd-info">
          <div class="bd-name">${doc.name}</div>
          <div class="bd-title">${doc.title}</div>
          <div class="bd-rating">
            <svg style="width:14px;height:14px" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            ${doc.rating} (${doc.reviews} reviews)
          </div>
        </div>
      `;
      div.addEventListener('click', () => {
        bookingDoctorsGrid.querySelectorAll('.booking-doctor-card').forEach(el => el.classList.remove('selected'));
        div.classList.add('selected');
        bookingState.doctor = doc;
        checkStepValidity();
      });
      bookingDoctorsGrid.appendChild(div);
    });
  }

  // Set up Calendar widget
  setupCalendar();

  // Navigation handlers
  nextBtn.addEventListener('click', () => {
    if (bookingState.step < 5) {
      if (bookingState.step === 4) {
        // Form submission check
        if (submitPatientForm()) {
          goToStep(5);
          triggerBookingFinalized();
        }
      } else {
        goToStep(bookingState.step + 1);
      }
    } else {
      // Finalized reset
      resetBookingWizard();
      goToStep(1);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (bookingState.step > 1 && bookingState.step < 5) {
      goToStep(bookingState.step - 1);
    }
  });

  // Init state buttons
  checkStepValidity();
}

function goToStep(targetStep) {
  const stepPanes = document.querySelectorAll('.wizard-step');
  const dots = document.querySelectorAll('.step-dot');
  const prevBtn = document.getElementById('wizard-prev');
  const nextBtn = document.getElementById('wizard-next');

  stepPanes.forEach(pane => pane.classList.remove('active'));
  document.getElementById(`step-${targetStep}`).classList.add('active');

  // Update dots
  dots.forEach((dot, index) => {
    dot.classList.remove('active', 'completed');
    if (index + 1 === targetStep) {
      dot.classList.add('active');
    } else if (index + 1 < targetStep) {
      dot.classList.add('completed');
    }
  });

  bookingState.step = targetStep;

  // Nav buttons styling
  if (targetStep === 5) {
    prevBtn.style.display = 'none';
    nextBtn.textContent = 'Book Another Visit';
    nextBtn.className = 'btn btn-primary';
    nextBtn.removeAttribute('disabled');
  } else {
    prevBtn.style.display = targetStep === 1 ? 'none' : 'block';
    nextBtn.textContent = targetStep === 4 ? 'Confirm Appointment' : 'Continue';
    nextBtn.className = 'btn btn-primary';
    checkStepValidity();
  }
}

function checkStepValidity() {
  const nextBtn = document.getElementById('wizard-next');
  if (!nextBtn) return;

  let isValid = false;

  switch (bookingState.step) {
    case 1:
      isValid = bookingState.service !== null;
      break;
    case 2:
      isValid = bookingState.doctor !== null;
      break;
    case 3:
      isValid = bookingState.date !== null && bookingState.time !== null;
      break;
    case 4:
      // Form fields checked at submission time
      isValid = true;
      break;
    default:
      isValid = true;
  }

  if (isValid) {
    nextBtn.removeAttribute('disabled');
  } else {
    nextBtn.setAttribute('disabled', 'true');
  }
}

// Global hook to select a service from outside the booking wizard (Services Explorer Section)
function preselectWizardService(serviceName) {
  const match = BOOKING_SERVICES.find(s => s.name.toLowerCase().includes(serviceName.toLowerCase()) || serviceName.toLowerCase().includes(s.name.toLowerCase()));
  if (match) {
    bookingState.service = match;
    const servicesGrid = document.querySelector('.booking-services-grid');
    if (servicesGrid) {
      const items = servicesGrid.querySelectorAll('.booking-service-item');
      items.forEach(item => {
        const itemId = item.getAttribute('data-id');
        if (itemId === match.id) {
          item.classList.add('selected');
        } else {
          item.classList.remove('selected');
        }
      });
    }
    checkStepValidity();
    goToStep(1);
    showToast('Service Selected', `${match.name} added to your booking wizard.`, 'success');
  }
}

// --- Scheduler / Calendar Mechanics ---
let currentCalMonth = new Date().getMonth();
let currentCalYear = new Date().getFullYear();

function setupCalendar() {
  const calendarGrid = document.querySelector('.calendar-grid');
  const monthTitle = document.querySelector('.calendar-title');
  const prevMonthBtn = document.getElementById('cal-prev');
  const nextMonthBtn = document.getElementById('cal-next');

  if (!calendarGrid || !monthTitle) return;

  const renderMonth = (month, year) => {
    // Clear previous numbers, keep labels
    const labels = calendarGrid.querySelectorAll('.cal-day-label');
    calendarGrid.innerHTML = '';
    labels.forEach(lbl => calendarGrid.appendChild(lbl));

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthTitle.textContent = `${monthNames[month]} ${year}`;

    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    // Fill in empty slots
    for (let i = 0; i < firstDayIndex; i++) {
      const empty = document.createElement('div');
      empty.className = 'cal-day disabled';
      calendarGrid.appendChild(empty);
    }

    // Fill days
    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day';
      cell.textContent = day;

      const cellDate = new Date(year, month, day);

      // Disable Sundays and past dates
      const isSunday = cellDate.getDay() === 0;
      const isPast = cellDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());

      if (isSunday || isPast) {
        cell.classList.add('disabled');
      } else {
        // Highlight Today
        if (cellDate.toDateString() === today.toDateString()) {
          cell.classList.add('today');
        }

        // Highlight selected
        if (bookingState.date && bookingState.date.toDateString() === cellDate.toDateString()) {
          cell.classList.add('selected');
        }

        cell.addEventListener('click', () => {
          calendarGrid.querySelectorAll('.cal-day').forEach(el => el.classList.remove('selected'));
          cell.classList.add('selected');
          bookingState.date = cellDate;
          generateTimeSlots(cellDate);
          bookingState.time = null; // Reset time when date changes
          checkStepValidity();
        });
      }

      calendarGrid.appendChild(cell);
    }
  };

  prevMonthBtn.addEventListener('click', () => {
    currentCalMonth--;
    if (currentCalMonth < 0) {
      currentCalMonth = 11;
      currentCalYear--;
    }
    renderMonth(currentCalMonth, currentCalYear);
  });

  nextMonthBtn.addEventListener('click', () => {
    currentCalMonth++;
    if (currentCalMonth > 11) {
      currentCalMonth = 0;
      currentCalYear++;
    }
    renderMonth(currentCalMonth, currentCalYear);
  });

  renderMonth(currentCalMonth, currentCalYear);
}

function generateTimeSlots(selectedDate) {
  const slotsGrid = document.querySelector('.slots-grid');
  if (!slotsGrid) return;

  slotsGrid.innerHTML = '';
  const slots = [
    '09:00 AM', '09:45 AM', '10:30 AM', '11:15 AM', 
    '01:00 PM', '01:45 PM', '02:30 PM', '03:15 PM', 
    '04:00 PM', '04:45 PM'
  ];

  slots.forEach(time => {
    const slot = document.createElement('div');
    slot.className = 'time-slot';
    slot.textContent = time;

    // Simulate some random slots as already booked (taken)
    const seed = selectedDate.getDate() + time.charCodeAt(0);
    const isTaken = (seed % 3 === 0); // Deterministic-ish booked slots

    if (isTaken) {
      slot.classList.add('taken');
    } else {
      if (bookingState.time === time) {
        slot.classList.add('selected');
      }

      slot.addEventListener('click', () => {
        slotsGrid.querySelectorAll('.time-slot').forEach(el => el.classList.remove('selected'));
        slot.classList.add('selected');
        bookingState.time = time;
        checkStepValidity();
      });
    }

    slotsGrid.appendChild(slot);
  });
}

function submitPatientForm() {
  const nameInput = document.getElementById('patient-name');
  const emailInput = document.getElementById('patient-email');
  const phoneInput = document.getElementById('patient-phone');
  const notesInput = document.getElementById('patient-notes');

  if (!nameInput || !emailInput || !phoneInput) return false;

  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();
  const phoneVal = phoneInput.value.trim();

  // Basic validation
  if (!nameVal || !emailVal || !phoneVal) {
    showToast('Validation Error', 'Please fill in all mandatory patient fields.', 'info');
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    showToast('Validation Error', 'Please enter a valid email address.', 'info');
    return false;
  }

  bookingState.patient = {
    name: nameVal,
    email: emailVal,
    phone: phoneVal,
    notes: notesInput ? notesInput.value.trim() : ''
  };

  return true;
}

function triggerBookingFinalized() {
  // Populate Confirmation panel details
  const apService = document.getElementById('ap-service');
  const apDoctor = document.getElementById('ap-doctor');
  const apDateTime = document.getElementById('ap-datetime');
  const apPatient = document.getElementById('ap-patient');
  const apReceipt = document.getElementById('ap-receipt');

  if (apService) apService.textContent = bookingState.service.name;
  if (apDoctor) apDoctor.textContent = bookingState.doctor.name;
  if (apDateTime) apDateTime.textContent = `${bookingState.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} at ${bookingState.time}`;
  if (apPatient) apPatient.textContent = bookingState.patient.name;
  if (apReceipt) apReceipt.textContent = bookingState.service.price > 0 ? `$${bookingState.service.price}.00` : 'Complimentary';

  // Add the newly booked appointment into patient portal database
  const nextAppt = {
    service: bookingState.service.name,
    doctor: bookingState.doctor.name,
    date: bookingState.date.toLocaleDateString(),
    time: bookingState.time,
    status: 'Confirmed'
  };

  localStorage.setItem('aura_appointment', JSON.stringify(nextAppt));
  updateUpcomingAppointmentsUI(nextAppt);

  // Trigger toast
  showToast('Booking Successful!', `Your appointment for ${bookingState.service.name} has been confirmed.`, 'success');

  // Trigger simulated text message notification popup after 3 seconds
  setTimeout(() => {
    showSmsNotification(bookingState.patient.phone, `Aura Studio: Hi ${bookingState.patient.name.split(' ')[0]}, your booking on ${bookingState.date.toLocaleDateString()} at ${bookingState.time} with ${bookingState.doctor.name.split(',')[0]} is confirmed! See you then.`);
  }, 3000);
}

function resetBookingWizard() {
  bookingState = {
    step: 1,
    service: null,
    doctor: null,
    date: null,
    time: null,
    patient: { name: '', email: '', phone: '', notes: '' }
  };

  // Reset UI elements
  document.querySelectorAll('.booking-services-grid .booking-service-item').forEach(el => el.classList.remove('selected'));
  document.querySelectorAll('.booking-doctors-grid .booking-doctor-card').forEach(el => el.classList.remove('selected'));
  document.querySelectorAll('.calendar-grid .cal-day').forEach(el => el.classList.remove('selected'));
  const slotsGrid = document.querySelector('.slots-grid');
  if (slotsGrid) slotsGrid.innerHTML = '<div style="color:var(--text-muted);font-size:0.85rem">Please select a date from the calendar...</div>';
  
  // Clear inputs
  const inputs = ['patient-name', 'patient-email', 'patient-phone', 'patient-notes'];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  checkStepValidity();
}

// ==========================================
// 6. PATIENT PORTAL & DENTAL CHART SYSTEM
// ==========================================
// Initial pre-loaded teeth statuses for the anatomical interactive chart
const INITIAL_TEETH_DATA = [
  { num: 1, status: 'healthy', name: 'Upper Right Third Molar (Wisdom)' },
  { num: 2, status: 'healthy', name: 'Upper Right Second Molar' },
  { num: 3, status: 'treated', name: 'Upper Right First Molar', note: 'Porcelain crown placed in 2024' },
  { num: 4, status: 'healthy', name: 'Upper Right Second Premolar' },
  { num: 5, status: 'healthy', name: 'Upper Right First Premolar' },
  { num: 6, status: 'healthy', name: 'Upper Right Canine' },
  { num: 7, status: 'healthy', name: 'Upper Right Lateral Incisor' },
  { num: 8, status: 'healthy', name: 'Upper Right Central Incisor' },
  { num: 9, status: 'healthy', name: 'Upper Left Central Incisor' },
  { num: 10, status: 'healthy', name: 'Upper Left Lateral Incisor' },
  { num: 11, status: 'healthy', name: 'Upper Left Canine' },
  { num: 12, status: 'healthy', name: 'Upper Left First Premolar' },
  { num: 13, status: 'needed', name: 'Upper Left Second Premolar', note: 'Incipient cavity on occlusal surface. Recommended fillings.' },
  { num: 14, status: 'treated', name: 'Upper Left First Molar', note: 'Composite filling placed in 2023' },
  { num: 15, status: 'healthy', name: 'Upper Left Second Molar' },
  { num: 16, status: 'healthy', name: 'Upper Left Third Molar (Wisdom)' },
  { num: 17, status: 'healthy', name: 'Lower Left Third Molar (Wisdom)' },
  { num: 18, status: 'healthy', name: 'Lower Left Second Molar' },
  { num: 19, status: 'treated', name: 'Lower Left First Molar', note: 'Gold crown restoration in 2021' },
  { num: 20, status: 'healthy', name: 'Lower Left Second Premolar' },
  { num: 21, status: 'healthy', name: 'Lower Left First Premolar' },
  { num: 22, status: 'healthy', name: 'Lower Left Canine' },
  { num: 23, status: 'healthy', name: 'Lower Left Lateral Incisor' },
  { num: 24, status: 'healthy', name: 'Lower Left Central Incisor' },
  { num: 25, status: 'healthy', name: 'Lower Right Central Incisor' },
  { num: 26, status: 'healthy', name: 'Lower Right Lateral Incisor' },
  { num: 27, status: 'healthy', name: 'Lower Right Canine' },
  { num: 28, status: 'healthy', name: 'Lower Right First Premolar' },
  { num: 29, status: 'healthy', name: 'Lower Right Second Premolar' },
  { num: 30, status: 'needed', name: 'Lower Right First Molar', note: 'Minor enamel decalcification. Monitor closely or sealant.' },
  { num: 31, status: 'healthy', name: 'Lower Right Second Molar' },
  { num: 32, status: 'healthy', name: 'Lower Right Third Molar (Wisdom)' }
];

function initPatientPortal() {
  const loginOverlay = document.querySelector('.portal-login-overlay');
  const loginBtn = document.getElementById('portal-login-btn');
  const phoneInput = document.getElementById('portal-phone-input');
  
  const paneButtons = document.querySelectorAll('.portal-nav-btn');
  const panes = document.querySelectorAll('.portal-pane');

  if (!loginOverlay || !loginBtn || !phoneInput) return;

  // Login handler (OTP authentication mockup)
  loginBtn.addEventListener('click', () => {
    const phone = phoneInput.value.trim();
    if (!phone) {
      showToast('Login Error', 'Please enter your phone number to sign in.', 'info');
      return;
    }

    // Prompt for code
    const mockCode = '1234';
    const userCode = prompt("Enter 4-digit code sent to your phone (Enter '1234' for demo access):");

    if (userCode === mockCode || userCode) {
      loginOverlay.style.display = 'none';
      showToast('Logged In Successfully', 'Welcome back, Arthur Pendelton.', 'success');
      loadPatientPortalSession();
    } else {
      showToast('Authentication Failed', 'Incorrect authorization code.', 'info');
    }
  });

  // Pane Navigation
  paneButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      paneButtons.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const paneId = btn.getAttribute('data-pane');
      document.getElementById(`pane-${paneId}`).classList.add('active');
    });
  });

  // Setup the interactive dental chart
  buildDentalChart();
}

function loadPatientPortalSession() {
  const savedAppt = localStorage.getItem('aura_appointment');
  if (savedAppt) {
    const appt = JSON.parse(savedAppt);
    updateUpcomingAppointmentsUI(appt);
  }
}

function updateUpcomingAppointmentsUI(appt) {
  const upcomingWrapper = document.getElementById('upcoming-appointments-wrapper');
  if (!upcomingWrapper) return;

  upcomingWrapper.innerHTML = `
    <div class="upcoming-card">
      <div>
        <h4 style="font-size:1.15rem;margin-bottom:0.25rem">${appt.service}</h4>
        <p style="color:var(--text-muted);font-size:0.85rem">${appt.doctor}</p>
        <div style="margin-top:0.5rem;font-weight:600;font-size:0.95rem;color:var(--accent-teal)">
          ${appt.date} at ${appt.time}
        </div>
      </div>
      <div>
        <span class="bill-status status-paid" style="background-color:hsl(145, 60%, 90%);color:hsl(145, 60%, 30%)">
          ${appt.status}
        </span>
      </div>
    </div>
  `;
}

function buildDentalChart() {
  const row1 = document.querySelector('.teeth-row-upper');
  const row2 = document.querySelector('.teeth-row-lower');
  const nameEl = document.getElementById('selected-tooth-name');
  const statusEl = document.getElementById('selected-tooth-status');
  const noteEl = document.getElementById('selected-tooth-notes');

  if (!row1 || !row2 || !nameEl || !statusEl || !noteEl) return;

  // Clear rows
  row1.innerHTML = '';
  row2.innerHTML = '';

  // Tooth SVG shape path
  const toothPath = 'M12 2C9.5 2 7.5 4 7.5 6.5c0 .8.2 1.5.5 2.1C6.2 9.5 5 11.5 5 14c0 3.3 2.7 6 6 6 .3 0 .6-.1.8-.1.4.6.9 1.1 1.6 1.3.4.1.8.1 1.2 0 .7-.2 1.2-.7 1.6-1.3.2 0 .5.1.8.1 3.3 0 6-2.7 6-6 0-2.5-1.2-4.5-3-5.4.3-.6.5-1.3.5-2.1C20.5 4 18.5 2 16 2h-4zm0 2h4c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5H8.5c-1.4 0-2.5-1.1-2.5-2.5S7.1 4 8.5 4h3.5zm-5 7.5c0-1.4 1.1-2.5 2.5-2.5h5c1.4 0 2.5 1.1 2.5 2.5V14c0 2.2-1.8 4-4 4h-2c-2.2 0-4-1.8-4-4v-2.5z';

  INITIAL_TEETH_DATA.forEach(tooth => {
    const block = document.createElement('div');
    block.className = 'tooth-block';
    block.setAttribute('data-num', tooth.num);
    block.setAttribute('data-status', tooth.status);

    block.innerHTML = `
      <span class="tooth-num">${tooth.num}</span>
      <svg class="tooth-icon" viewBox="0 0 24 24">
        <path d="${toothPath}"/>
      </svg>
    `;

    // Click handler to select tooth
    block.addEventListener('click', () => {
      document.querySelectorAll('.tooth-block').forEach(el => el.style.boxShadow = 'none');
      block.style.boxShadow = '0 0 0 2px var(--accent-gold)';

      // Display details
      nameEl.textContent = `Tooth #${tooth.num} - ${tooth.name}`;
      statusEl.textContent = tooth.status.toUpperCase();
      
      // Dynamic badge style
      statusEl.className = '';
      if (tooth.status === 'healthy') statusEl.style.color = 'hsl(145, 60%, 40%)';
      if (tooth.status === 'treated') statusEl.style.color = 'hsl(42, 60%, 45%)';
      if (tooth.status === 'needed') statusEl.style.color = 'hsl(0, 60%, 50%)';

      noteEl.textContent = tooth.note || 'Tooth structure is sound. Normal alignment, no plaque accumulation or active decay detected.';
    });

    // Append to upper (1-16) or lower (17-32) rows
    if (tooth.num <= 16) {
      row1.appendChild(block);
    } else {
      row2.appendChild(block);
    }
  });

  // Pre-trigger selection of first treated molar (Tooth #3)
  const defaultTooth = row1.querySelector('[data-num="3"]');
  if (defaultTooth) {
    defaultTooth.click();
  }
}

// ==========================================
// 7. CLINIC DYNAMIC BUSINESS HOURS INDICATOR
// ==========================================
function initStatusIndicator() {
  const widget = document.getElementById('status-indicator-widget');
  if (!widget) return;

  const updateStatus = () => {
    const pulse = widget.querySelector('.status-pulse');
    const title = widget.querySelector('.status-title');
    const meta = widget.querySelector('.status-meta');

    if (!pulse || !title || !meta) return;

    const now = new Date();
    const day = now.getDay(); // 0 is Sunday, 6 is Saturday
    const hour = now.getHours();
    const min = now.getMinutes();
    const timeVal = hour * 60 + min; // current minutes of the day

    let isOpen = false;
    let nextStatusText = '';

    // Schedule: Mon-Fri: 8:00 AM - 6:00 PM (480 mins - 1080 mins)
    //           Sat: 9:00 AM - 3:00 PM (540 mins - 900 mins)
    //           Sun: Closed

    if (day >= 1 && day <= 5) { // Weekdays
      if (timeVal >= 480 && timeVal < 1080) {
        isOpen = true;
        const closesInMins = 1080 - timeVal;
        const closesHr = Math.floor(closesInMins / 60);
        const closesMin = closesInMins % 60;
        nextStatusText = `We are Open! Closes in ${closesHr}h ${closesMin}m (at 6:00 PM)`;
      } else {
        isOpen = false;
        if (timeVal < 480) {
          const opensInMins = 480 - timeVal;
          nextStatusText = `Closed now. Opens in ${Math.floor(opensInMins / 60)}h ${opensInMins % 60}m (at 8:00 AM)`;
        } else {
          nextStatusText = `Closed. Opens tomorrow at 8:00 AM`;
        }
      }
    } else if (day === 6) { // Saturday
      if (timeVal >= 540 && timeVal < 900) {
        isOpen = true;
        const closesInMins = 900 - timeVal;
        nextStatusText = `We are Open! Closes in ${Math.floor(closesInMins / 60)}h ${closesInMins % 60}m (at 3:00 PM)`;
      } else {
        isOpen = false;
        nextStatusText = `Closed. Opens Monday at 8:00 AM`;
      }
    } else { // Sunday
      isOpen = false;
      nextStatusText = `Closed. Opens Monday at 8:00 AM`;
    }

    if (isOpen) {
      pulse.className = 'status-pulse open';
      title.textContent = 'OPEN NOW';
      meta.textContent = nextStatusText;
    } else {
      pulse.className = 'status-pulse closed';
      title.textContent = 'CLOSED NOW';
      meta.textContent = nextStatusText;
    }
  };

  updateStatus();
  setInterval(updateStatus, 60000); // Update every minute
}

// ==========================================
// 8. INTERACTIVE CANVAS CLINIC LAYOUT MAP
// ==========================================
function initMockMap() {
  const container = document.getElementById('map-canvas-container');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'mock-map-canvas';
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  
  const resizeCanvas = () => {
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    drawMap();
  };

  const drawMap = () => {
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Draw stylish abstract map background
    ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? 'hsl(184, 25%, 8%)' : 'hsl(184, 45%, 96%)';
    ctx.fillRect(0, 0, w, h);

    // Grid lines for premium architectural blueprint style
    ctx.strokeStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(13,35,37,0.03)';
    ctx.lineWidth = 1;
    const gridSize = 25;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Draw clinic rooms / blueprint layouts
    ctx.strokeStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(13,35,37,0.08)';
    ctx.lineWidth = 2;

    const drawRoom = (rx, ry, rw, rh, label) => {
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(255,255,255,0.01)' : 'rgba(13,35,37,0.01)';
      ctx.fillRect(rx, ry, rw, rh);

      // Label
      ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(255,255,255,0.3)' : 'rgba(13,35,37,0.3)';
      ctx.font = '500 11px "Plus Jakarta Sans"';
      ctx.fillText(label, rx + 10, ry + 20);
    };

    // Construct simple room layouts
    drawRoom(20, 20, w * 0.4, h * 0.45, "RECEPTION & WAITING LOUNGE");
    drawRoom(w * 0.45, 20, w * 0.5, h * 0.22, "STERILIZATION & DIGITAL LAB");
    drawRoom(w * 0.45, h * 0.26, w * 0.24, h * 0.35, "OPERATORY 01");
    drawRoom(w * 0.71, h * 0.26, w * 0.24, h * 0.35, "OPERATORY 02");
    drawRoom(20, h * 0.5, w * 0.4, h * 0.4, "CONSULTATION OFFICE");
    drawRoom(w * 0.45, h * 0.65, w * 0.5, h * 0.25, "CONFERENCE & STAFF ROOM");

    // Clinic pin locator
    const px = w * 0.25;
    const py = h * 0.25;

    // Pin pulse wave
    const time = Date.now() * 0.002;
    const pulseRadius = 15 + Math.sin(time) * 5;

    ctx.fillStyle = 'rgba(199, 153, 64, 0.15)';
    ctx.beginPath();
    ctx.arc(px, py, pulseRadius, 0, Math.PI * 2);
    ctx.fill();

    // Pin solid center
    ctx.fillStyle = 'hsl(42, 55%, 52%)'; // Gold pin
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#fff' : 'hsl(184, 55%, 18%)';
    ctx.font = '600 12px "Outfit"';
    ctx.fillText("Aura Dental Studio", px + 12, py + 4);
  };

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Simple animation loop for pin pulse
  const anim = () => {
    drawMap();
    requestAnimationFrame(anim);
  };
  requestAnimationFrame(anim);
}

// ==========================================
// 9. TOAST NOTIFICATION & POPUP SYSTEMS
// ==========================================
function showToast(title, message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      <svg style="width:20px;height:20px;color:hsl(145, 60%, 45%)" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
    </div>
    <div class="toast-info-text">
      <h5>${title}</h5>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  // Fade out and remove
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

function showSmsNotification(phone, message) {
  // Create SMS slide-up panel mockup on screen bottom right
  const smsPanel = document.createElement('div');
  smsPanel.style.position = 'fixed';
  smsPanel.style.bottom = '2rem';
  smsPanel.style.left = '2rem';
  smsPanel.style.zIndex = '3000';
  smsPanel.style.backgroundColor = '#1c1c1e'; // Dark iOS-style message
  smsPanel.style.color = '#fff';
  smsPanel.style.padding = '1.25rem';
  smsPanel.style.borderRadius = '14px';
  smsPanel.style.width = '320px';
  smsPanel.style.boxShadow = '0 10px 40px rgba(0,0,0,0.5)';
  smsPanel.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  smsPanel.style.border = '1px solid #2c2c2e';
  smsPanel.style.transform = 'translateY(150%)';
  smsPanel.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';

  smsPanel.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;font-size:0.75rem;color:#8e8e93;font-weight:600">
      <span>MESSAGES</span>
      <span>now</span>
    </div>
    <div style="font-weight:700;font-size:0.9rem;margin-bottom:0.25rem">AURA DENTAL STUDIO</div>
    <div style="font-size:0.85rem;line-height:1.4;color:#e5e5ea">${message}</div>
    <div style="margin-top:0.75rem;text-align:right">
      <button id="close-sms-btn" style="background:none;border:none;color:#0a84ff;font-weight:600;font-size:0.85rem;cursor:pointer">Dismiss</button>
    </div>
  `;

  document.body.appendChild(smsPanel);

  // Trigger slide up
  setTimeout(() => {
    smsPanel.style.transform = 'translateY(0)';
  }, 100);

  // Dismiss handler
  smsPanel.querySelector('#close-sms-btn').addEventListener('click', () => {
    smsPanel.style.transform = 'translateY(150%)';
    setTimeout(() => {
      smsPanel.remove();
    }, 400);
  });
}
