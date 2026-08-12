/**
 * Infinity Family Salon - Interactive Scripts
 * Features:
 * - Dynamic "Open/Closed Now" Status
 * - Category-based Service Filtering
 * - Testimonial Slider
 * - Custom Gallery Lightbox
 * - Scroll Reveal via Intersection Observer
 * - WhatsApp Booking Redirection & Local Caching
 * - Navigation Scroll Tracking
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initOpenStatus();
  initServiceFilters();
  initReviewsSlider();
  initGalleryLightbox();
  initScrollReveal();
  initBookingForm();
  initActiveNavLinkOnScroll();
});

/* --- NAVBAR LOGIC --- */
function initNavbar() {
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav .nav-link');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  });

  // Close mobile menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });
}

/* --- DYNAMIC OPEN/CLOSED STATUS --- */
function initOpenStatus() {
  const hours = {
    1: { day: 'Monday', start: '07:00', end: '22:30' },
    2: { day: 'Tuesday', start: '07:30', end: '17:00' },
    3: { day: 'Wednesday', start: '07:00', end: '22:00' },
    4: { day: 'Thursday', start: '07:00', end: '22:00' },
    5: { day: 'Friday', start: '07:00', end: '22:00' },
    6: { day: 'Saturday', start: '07:00', end: '22:00' },
    0: { day: 'Sunday', start: '07:00', end: '22:00' }
  };

  const now = new Date();
  const currentDayIndex = now.getDay(); // 0 is Sunday, 1 is Monday, etc.
  const currentTimeString = now.toTimeString().substring(0, 5); // "HH:MM"
  
  // Highlight today's hours in list
  const hoursRows = document.querySelectorAll('.hours-row');
  hoursRows.forEach(row => {
    const dayName = row.dataset.day;
    if (dayName === hours[currentDayIndex].day) {
      row.classList.add('today');
      
      // Create status badge
      const todayHours = hours[currentDayIndex];
      const statusSpan = document.createElement('span');
      statusSpan.style.marginLeft = '8px';
      statusSpan.style.fontSize = '0.75rem';
      statusSpan.style.padding = '2px 8px';
      statusSpan.style.borderRadius = '50px';
      statusSpan.style.fontWeight = 'bold';
      statusSpan.style.textTransform = 'uppercase';

      if (currentTimeString >= todayHours.start && currentTimeString <= todayHours.end) {
        statusSpan.textContent = 'Open Now';
        statusSpan.style.backgroundColor = 'rgba(46, 117, 89, 0.12)';
        statusSpan.style.color = '#2e7559';
        statusSpan.style.border = '1px solid rgba(46, 117, 89, 0.3)';
      } else {
        statusSpan.textContent = 'Closed Now';
        statusSpan.style.backgroundColor = 'rgba(211, 47, 47, 0.12)';
        statusSpan.style.color = '#d32f2f';
        statusSpan.style.border = '1px solid rgba(211, 47, 47, 0.3)';
      }
      
      row.querySelector('.hours-day').appendChild(statusSpan);
    }
  });
}

/* --- SERVICES FILTERING --- */
function initServiceFilters() {
  const tabs = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.service-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      // Filter cards
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* --- TESTIMONIALS SLIDER --- */
function initReviewsSlider() {
  const wrapper = document.querySelector('.reviews-wrapper');
  const slides = document.querySelectorAll('.review-slide');
  const dotsContainer = document.querySelector('.reviews-dots');
  
  if (!wrapper || slides.length === 0) return;
  
  let currentIndex = 0;
  let autoPlayTimer = null;
  const autoPlayDelay = 5000;

  // Create dot indicators
  slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoPlay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.reviews-dots .dot');

  function goToSlide(index) {
    currentIndex = index;
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Update dots
    dots.forEach(d => d.classList.remove('active'));
    if (dots[currentIndex]) {
      dots[currentIndex].classList.add('active');
    }
  }

  function nextSlide() {
    let nextIdx = (currentIndex + 1) % slides.length;
    goToSlide(nextIdx);
  }

  function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, autoPlayDelay);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  startAutoPlay();

  // Support swipe/drag on mobile
  let startX = 0;
  let endX = 0;

  wrapper.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  wrapper.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diff = startX - endX;
    const threshold = 50; // min swipe distance in px
    if (diff > threshold) {
      // swipe left (next)
      let nextIdx = (currentIndex + 1) % slides.length;
      goToSlide(nextIdx);
      resetAutoPlay();
    } else if (diff < -threshold) {
      // swipe right (prev)
      let prevIdx = (currentIndex - 1 + slides.length) % slides.length;
      goToSlide(prevIdx);
      resetAutoPlay();
    }
  }
}

/* --- GALLERY LIGHTBOX --- */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery-img');
      const title = item.querySelector('.gallery-title').textContent;
      const category = item.querySelector('.gallery-category').textContent;

      lightboxImg.src = img.src;
      lightboxCaption.innerHTML = `<span style="color:#D4AF37; font-size:0.8rem; text-transform:uppercase; letter-spacing:2px; font-family:'Inter'; display:block; margin-bottom:5px;">${category}</span>${title}`;
      
      lightbox.classList.add('active');
      document.body.classList.add('no-scroll');
    });
  });

  // Close lightbox actions
  const closeBox = () => {
    lightbox.classList.remove('active');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      lightboxImg.src = '';
      lightboxCaption.textContent = '';
    }, 300);
  };

  lightboxClose.addEventListener('click', closeBox);
  
  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      closeBox();
    }
  });

  // Escape key support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeBox();
    }
  });
}

/* --- SCROLL REVEAL ANIMATIONS --- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve after showing
        observerInstance.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    observer.observe(el);
  });
}

/* --- BOOKING FORM & WHATSAPP INTEGRATION --- */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const responseDiv = document.getElementById('formResponse');

  if (!form) return;

  // Restore cached name & phone if exists
  const cachedName = localStorage.getItem('salon_customer_name');
  const cachedPhone = localStorage.getItem('salon_customer_phone');
  if (cachedName) form.querySelector('#bookingName').value = cachedName;
  if (cachedPhone) form.querySelector('#bookingPhone').value = cachedPhone;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#bookingName').value.trim();
    const phone = form.querySelector('#bookingPhone').value.trim();
    const service = form.querySelector('#bookingService').value;
    const date = form.querySelector('#bookingDate').value;
    const message = form.querySelector('#bookingMessage').value.trim();

    // Validation
    if (!name || !phone || !service || !date) {
      showResponse('Please fill in all required fields.', 'error');
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/[\s-+]/g, '').slice(-10))) {
      showResponse('Please enter a valid 10-digit phone number.', 'error');
      return;
    }

    // Cache user credentials for future convenience
    localStorage.setItem('salon_customer_name', name);
    localStorage.setItem('salon_customer_phone', phone);

    // Show success message in UI
    showResponse('Appointment request received! Opening WhatsApp to coordinate details...', 'success');
    
    // Construct WhatsApp message text
    const textStr = `Hello Infinity Family Salon, I'd like to book an appointment!

*Booking details:*
• *Name:* ${name}
• *Phone:* ${phone}
• *Service:* ${service}
• *Date:* ${date}
${message ? `• *Message:* ${message}` : ''}

Please confirm availability. Thank you!`;

    const encodedText = encodeURIComponent(textStr);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=919963945885&text=${encodedText}`;

    // Redirect to WhatsApp after 1.5 seconds
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      form.reset();
      
      // Keep name/phone filled after reset
      form.querySelector('#bookingName').value = name;
      form.querySelector('#bookingPhone').value = phone;
    }, 1500);
  });

  function showResponse(msg, type) {
    responseDiv.textContent = msg;
    responseDiv.className = `form-response ${type}`;
    
    // Scroll to response
    responseDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (type === 'error') {
      setTimeout(() => {
        responseDiv.style.display = 'none';
      }, 5000);
    }
  }
}

/* --- ACTIVE LINK TRACKING ON SCROLL --- */
function initActiveNavLinkOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link, .mobile-nav .nav-link');

  window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120; // offset for sticky header
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}
