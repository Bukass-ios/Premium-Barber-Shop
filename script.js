// HAMBURGER MENU TOGGLE
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const headerEl = document.querySelector('.navbar');

// Accessibility initial state
if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
if (navMenu) navMenu.setAttribute('aria-hidden', 'true');

function syncMenuState() {
  const opened = navMenu.classList.contains('active');
  if (hamburger) hamburger.setAttribute('aria-expanded', opened ? 'true' : 'false');
  if (navMenu) navMenu.setAttribute('aria-hidden', opened ? 'false' : 'true');
  if (headerEl) headerEl.classList.toggle('menu-open', opened);
  // disable page scroll while menu is open
  document.body.classList.toggle('no-scroll', opened);
}

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
  syncMenuState();
});

// Ensure mobile nav sits directly under the header by setting a CSS variable
function updateHeaderHeightVar() {
  const header = document.querySelector('.navbar');
  if (!header) return;
  // Use the bottom value so the menu will be placed directly below the header
  const bottom = header.getBoundingClientRect().bottom;
  document.documentElement.style.setProperty('--header-height', `${Math.round(bottom)}px`);
}

// Set on load and update on resize/orientation change
window.addEventListener('DOMContentLoaded', updateHeaderHeightVar);
window.addEventListener('resize', updateHeaderHeightVar);
window.addEventListener('orientationchange', updateHeaderHeightVar);

// Close menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    syncMenuState();
  });
});

// ensure ARIA/menu sync on load
window.addEventListener('DOMContentLoaded', syncMenuState);

//Date Picker logic

const today = new Date();
const year = today.getFullYear();

// Months are 0-indexed, so we add 1
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
const formattedDate = `${year}-${month}-${day}`;

document.getElementById(`date`).setAttribute("min", formattedDate);

// END DATE PICKER LOGIC

// TIME PICKER LOGIC (09:30 AM - 08:30 PM)
const now = new Date();
let hours = now.getHours();
let minutes = now.getMinutes();

// 1. Round minutes to the next 15-minute interval
if (minutes % 15 !== 0) {
    minutes = Math.ceil(minutes / 15) * 15;
    if (minutes === 60) {
        minutes = 0;
        hours += 1;
    }
}

// 2. Format current rounded time
let formattedHours = String(hours).padStart(2, '0');
let formattedMinutes = String(minutes).padStart(2, '0');
let currentTime = `${formattedHours}:${formattedMinutes}`;

// 3. BUSINESS HOURS LOGIC
const openingTime = "09:30";
const closingTime = "20:30"; // 8:30 PM

// Decide the 'min' value:
// If current time is earlier than 9:30 AM, set min to 09:30
// If current time is during business hours, use the rounded current time
let finalMin = (currentTime < openingTime) ? openingTime : currentTime;

const timeInput = document.getElementById('time');

// 4. Apply attributes
timeInput.setAttribute('min', finalMin);
timeInput.setAttribute('max', closingTime);

// Optional: Set default value to the minimum allowed time
timeInput.value = finalMin;

// END TIME PICKER LOGIC

// BOOKING FORM HANDLER
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const service = document.getElementById("service").value;
  const barber = document.getElementById("barber").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;

  const phone = "233206178482"; // CHANGE to your WhatsApp number

  const message = `Hello The Sharp Cut 👋%0A
Name: ${name}%0A
Service: ${service}%0A
Barber: ${barber}%0A
Date: ${date}%0A
Time: ${time}%0A
I would like to book an appointment.`;

  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  bookingForm.reset();
});

// SCROLL ANIMATIONS
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, observerOptions);

// Observe service cards, testimonials, and gallery items
document
  .querySelectorAll(".service-card, .testimonial, .gallery-grid img")
  .forEach((el) => {
    el.classList.add("scroll-animate");
    observer.observe(el);
  });

// ACTIVE NAV LINK ON SCROLL
window.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});
