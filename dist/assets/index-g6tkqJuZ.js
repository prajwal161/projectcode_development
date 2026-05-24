(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))e(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&e(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function e(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const l=[{id:"rct",name:"Root Canal Therapy (RCT)",category:"restorative",duration:"45-60 min",cost:"₹4,500 - ₹8,500",description:"Rescue infected teeth and eliminate toothache.",icon:"⚡"},{id:"implants",name:"Premium Dental Implants",category:"restorative",duration:"90-120 min",cost:"₹25,000 - ₹45,000",description:"Restore chewing efficiency with bio-compatible ceramic implants.",icon:"🦷"},{id:"whitening",name:"Laser Teeth Whitening",category:"cosmetic",duration:"45 min",cost:"₹6,000 - ₹9,000",description:"Brighten teeth by up to 8 shades in a single clinical session.",icon:"✨"},{id:"aligners",name:"Invisalign Clear Aligners",category:"cosmetic",duration:"30 min",cost:"₹1,20,000 - ₹2,50,000",description:"Perfect alignment invisibly without metal braces.",icon:"🦷"},{id:"scaling",name:"Advanced Hygiene & Scaling",category:"preventive",duration:"30-45 min",cost:"₹1,500 - ₹3,000",description:"Prevent periodontal disease with ultrasonic airflow cleaning.",icon:"🧼"},{id:"surgery",name:"Oral Surgery & Extractions",category:"restorative",duration:"45-90 min",cost:"₹2,500 - ₹6,000",description:"Pain-free clinical removal of wisdom or damaged teeth.",icon:"🩹"}],r=[{id:"sharada",name:"Dr. Sharada Hegde",specialty:"Chief Endodontist & Director",bio:"BDS, MDS. 15+ years experience.",icon:"👩‍⚕️"},{id:"rohan",name:"Dr. Rohan Shetty",specialty:"Oral & Implant Surgeon",bio:"MDS in Maxillofacial Surgery. Specialist in implants.",icon:"👨‍⚕️"},{id:"ananya",name:"Dr. Ananya Sen",specialty:"Orthodontist & Aesthetic Dentist",bio:"Smile designing and Invisalign specialist.",icon:"👩‍⚕️"}];let o=JSON.parse(localStorage.getItem("sharada_clinic_appointments"))||[];document.addEventListener("DOMContentLoaded",()=>{d(),m(),v(),g(),u(),document.getElementById("diagnosticPanel").style.display="none",document.getElementById("diagRecommend").style.display="none",window.addEventListener("scroll",h);const i=new Date;i.setDate(i.getDate()+1)});function d(){const i=document.getElementById("header");window.addEventListener("scroll",()=>{window.scrollY>50?i.classList.add("scrolled"):i.classList.remove("scrolled")})}function m(){const i=document.getElementById("menuToggle"),n=document.getElementById("navLinks");i.addEventListener("click",()=>{n.classList.toggle("active")}),n.querySelectorAll("a").forEach(t=>{t.addEventListener("click",()=>{n.classList.remove("active")})})}function h(){const i=document.querySelectorAll("section"),n=document.querySelectorAll(".nav-links a");let t="";i.forEach(e=>{const s=e.offsetTop;window.pageYOffset>=s-150&&(t=e.getAttribute("id"))}),n.forEach(e=>{e.classList.remove("active"),e.getAttribute("href").substring(1)===t&&e.classList.add("active")})}function u(i){document.querySelectorAll(".issue-btn").forEach(n=>{n.disabled=!0,n.classList.toggle("disabled",!0)})}function g(){const i=document.getElementById("treatmentsBookingGrid");i.innerHTML=l.map(t=>`
    <div class="booking-item-card" data-treatment-name="${t.name}" onclick="selectWizardTreatment(this)">
      <div class="booking-item-icon">
        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2-2 0-2.9 1.9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>
      </div>
      <div class="booking-item-details">
        <h4>${t.name}</h4>
        <p>${t.duration} &bull; ${t.cost}</p>
      </div>
    </div>
  `).join("");const n=document.getElementById("dentistsBookingGrid");n.innerHTML=r.map(t=>`
    <div class="dentist-booking-card" data-dentist-name="${t.name}" onclick="selectWizardDentist(this)">
      <div class="dentist-booking-avatar">
        <span style="font-size: 1.5rem;">${t.icon}</span>
      </div>
      <div class="dentist-booking-info">
        <h4>${t.name}</h4>
        <p>${t.specialty}</p>
      </div>
    </div>
  `).join("")}function v(i="all"){const n=document.getElementById("dashboardList");document.querySelectorAll(".dash-filter-btn").forEach(e=>{e.classList.remove("active"),e.getAttribute("onclick").includes(i)&&e.classList.add("active")});let t=o;if(i==="active"?t=o.filter(e=>e.status==="Confirmed"):i==="canceled"&&(t=o.filter(e=>e.status==="Canceled")),t.length===0){n.innerHTML=`
      <div class="dash-empty-state glass-card">
        <svg class="empty-state-icon" viewBox="0 0 24 24">
          <path d="M19 4H18V2H16V4H8V2H6V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4M19 20H5V9H19V20M5 7V6H19V7H5M12 11H17V13H12V11M12 15H17V17H12V15Z"/>
        </svg>
        <h4>No Clinic Appointments Found</h4>
        <p>You do not have any registered slots in this filter category. Open the scheduler wizard to book a new appointment.</p>
        <button class="btn btn-primary" onclick="openBookingWizard()">Schedule Appointment Now</button>
      </div>
    `;return}n.innerHTML=t.map(e=>`
    <div class="booking-ticket glass-card">
      <div class="ticket-main">
        <div class="ticket-header">
          <div class="ticket-clinic-info">
            <svg class="ticket-clinic-icon" viewBox="0 0 24 24"><path d="M12,2C10.5,2 9.2,3.5 9,5.5C8.8,7.5 9.8,9 11,9.8C8,10.5 6,13 6,16C6,19.3 8.7,22 12,22C15.3,22 18,19.3 18,16C18,13 16,10.5 13,9.8C14.2,9 15.2,7.5 15,5.5C14.8,3.5 13.5,2 12,2Z"/></svg>
            <span>Sharada Dental Chambers</span>
          </div>
          <span class="ticket-status-badge ${e.status==="Confirmed"?"status-confirmed":"status-canceled"}">
            ${e.status}
          </span>
        </div>
        
        <div class="ticket-grid">
          <div class="ticket-cell">
            <span class="ticket-label">Treatment Type</span>
            <span class="ticket-value">${e.treatment}</span>
          </div>
          <div class="ticket-cell">
            <span class="ticket-label">Specialist Consultant</span>
            <span class="ticket-value">${e.dentist}</span>
          </div>
          <div class="ticket-cell">
            <span class="ticket-label">Schedule Slot</span>
            <span class="ticket-value">${e.date} <br>at ${e.slot}</span>
          </div>
        </div>
        
        <div class="ticket-footer">
          <div class="ticket-ref">Ref Ticket: <span>${e.ref}</span></div>
          <div class="ticket-actions">
            ${e.status==="Confirmed"?`
              <button class="btn btn-secondary" style="font-size: 0.78rem; padding: 6px 12px; border-color: rgba(244, 63, 94, 0.3); color: var(--accent-rose);" onclick="cancelAppointment('${e.ref}')">Cancel Booking</button>
            `:`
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
        <div class="stub-code">${e.ref}</div>
      </div>
    </div>
  `).join("")}
