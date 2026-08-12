/**
 * Raise Grand Family Restaurant - Interactive Logic Controller
 * Custom JavaScript for Sticky Navigation, Interactive Menu Filters,
 * Modals (Reservation & Lightbox), WhatsApp Order Integration, and Scroll Reveals.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. Sticky Header & Active Navigation Links
     ========================================== */
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Update active link on scroll
    let current = '';
    const sections = document.querySelectorAll('section, header');
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href').substring(1);
      if (href === current || (current === 'home' && href === '')) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================
     2. Mobile Toggle Menu
     ========================================== */
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active');
      
      // Animate hamburger lines
      const spans = mobileToggle.querySelectorAll('span');
      if (mobileToggle.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -8px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  /* ==========================================
     3. Menu Category Filter Tabs
     ========================================== */
  const menuTabs = document.querySelectorAll('.menu-tab-btn');
  const menuGrids = document.querySelectorAll('.menu-grid');
  
  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      menuTabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');
      
      const targetCategory = tab.getAttribute('data-category');
      
      // Transition out active grids, then transition in target grid
      menuGrids.forEach(grid => {
        grid.style.opacity = '0';
        grid.style.transform = 'translateY(15px)';
        setTimeout(() => {
          grid.classList.remove('active');
          if (grid.getAttribute('id') === `cat-${targetCategory}`) {
            grid.classList.add('active');
            // Allow layout repaint before styling transition
            setTimeout(() => {
              grid.style.opacity = '1';
              grid.style.transform = 'translateY(0)';
            }, 50);
          }
        }, 300);
      });
    });
  });

  /* ==========================================
     4. Modals Controller (General Open/Close)
     ========================================== */
  const openModals = [];
  
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scroll
      openModals.push(modal);
    }
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
      // If no other modals are open, unlock scroll
      const index = openModals.indexOf(modal);
      if (index > -1) {
        openModals.splice(index, 1);
      }
      if (openModals.length === 0) {
        document.body.style.overflow = '';
      }
    }
  }

  // Close modal when clicking on overlay
  document.querySelectorAll('.modal').forEach(modal => {
    const overlay = modal.querySelector('.modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => {
        closeModal(modal.getAttribute('id'));
      });
    }
  });

  /* ==========================================
     5. Table Reservation Modal Setup
     ========================================== */
  const reserveTriggers = document.querySelectorAll('.btn-reserve-trigger');
  const closeReserveBtn = document.getElementById('closeReserveBtn');
  const reserveModal = document.getElementById('reserveModal');

  // Set default reservation date to tomorrow
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    // Restrict date input to today onwards
    const todayStr = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', todayStr);
  }

  reserveTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      openModal('reserveModal');
    });
  });

  if (closeReserveBtn) {
    closeReserveBtn.addEventListener('click', () => {
      closeModal('reserveModal');
    });
  }

  /* ==========================================
     6. Photo Gallery Lightbox Modal
     ========================================== */
  const galleryItems = document.querySelectorAll('.gallery-trigger');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgPath = item.getAttribute('data-image');
      const captionText = item.getAttribute('data-caption');
      
      if (lightboxImg && lightboxCaption) {
        lightboxImg.src = imgPath;
        lightboxCaption.textContent = captionText;
        openModal('lightboxModal');
      }
    });
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', () => {
      closeModal('lightboxModal');
    });
  }

  /* ==========================================
     7. Booking / Inquiry Form Submissions
     ========================================== */
  const contactForm = document.getElementById('contactForm');
  const reservationForm = document.getElementById('reservationForm');
  const successModal = document.getElementById('successModal');
  const successModalMsg = document.getElementById('successModalMsg');
  const closeSuccessBtn = document.getElementById('closeSuccessBtn');
  const successCloseBtn = document.getElementById('successCloseBtn');

  // Contact Form Submit Handler
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('formName').value;
      const phone = document.getElementById('formPhone').value;
      const msg = document.getElementById('formMsg').value;
      
      // Update success modal content
      if (successModalMsg) {
        successModalMsg.innerHTML = `Thank you, <strong>${name}</strong>! We have received your inquiry.<br><br>Our team will get in touch with you shortly at <strong>${phone}</strong> regarding your request.`;
      }
      
      // Show success modal
      openModal('successModal');
      
      // Reset form
      contactForm.reset();
    });
  }

  // Reservation Form Submit Handler
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('resName').value;
      const phone = document.getElementById('resPhone').value;
      const guests = document.getElementById('resGuests').value;
      const sectionSel = document.getElementById('resSection');
      const section = sectionSel.options[sectionSel.selectedIndex].text;
      const date = document.getElementById('resDate').value;
      const timeSel = document.getElementById('resTime');
      const time = timeSel.options[timeSel.selectedIndex].text;
      
      // Format reservation date nicely
      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

      // Close reservation modal
      closeModal('reserveModal');
      
      // Update success modal content
      if (successModalMsg) {
        successModalMsg.innerHTML = `Table booking request received for <strong>${name}</strong>!<br><br>
          <strong>Reservation Summary:</strong><br>
          📅 Date: ${formattedDate}<br>
          ⏰ Time: ${time}<br>
          👥 Party: ${guests} guests<br>
          📍 Seating: ${section}<br><br>
          We will contact you immediately at <strong>${phone}</strong> to confirm your booking. See you soon!`;
      }
      
      // Show success modal
      openModal('successModal');
      
      // Reset form
      reservationForm.reset();
    });
  }

  // Close Success Modal hooks
  [closeSuccessBtn, successCloseBtn].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        closeModal('successModal');
      });
    }
  });

  /* ==========================================
     8. WhatsApp Order Integration
     ========================================== */
  const orderButtons = document.querySelectorAll('.btn-order-trigger');
  
  orderButtons.forEach(button => {
    button.addEventListener('click', () => {
      const dishName = button.getAttribute('data-dish');
      const phoneNumber = "919999999999"; // Restaurant WhatsApp Phone Number (International Format)
      const encodedMsg = encodeURIComponent(`Hello Raise Grand Family Restaurant! I would like to place an order for "${dishName}" from your menu. Please share total bill details and delivery time options.`);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMsg}`;
      
      // Open WhatsApp tab
      window.open(whatsappUrl, '_blank');
    });
  });

  /* ==========================================
     9. Scroll Reveal Animations (Intersection Observer)
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Reveal once only
        }
      });
    }, {
      root: null,
      threshold: 0.15, // Trigger when 15% visible
      rootMargin: "0px 0px -50px 0px"
    });
    
    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: activate all reveals immediately if browser doesn't support Observer
    revealElements.forEach(el => {
      el.classList.add('active');
    });
  }
});
