// ==========================================================================
// NIKSHITHA RESTAURANT - APPLICATION JS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMenuFilters();
  initTestimonialCarousel();
  initFaqAccordions();
  initOrderModal();
  initScrollSpyAndReveal();
});

// ==========================================================================
// 1. STICKY NAV & MOBILE MENU
// ==========================================================================
function initNavigation() {
  const header = document.getElementById('header');
  const burgerMenu = document.getElementById('burgerMenu');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const floatingBtn = document.getElementById('floatingOrderBtn');

  // Sticky Navbar & Floating Action Button on Scroll
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    if (scrollPos > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }

    if (scrollPos > 400) {
      floatingBtn.classList.add('visible');
    } else {
      floatingBtn.classList.remove('visible');
    }
  });

  // Mobile Drawer Toggle
  burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close Mobile Menu on Link Click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burgerMenu.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ==========================================================================
// 2. DYNAMIC MENU FILTERING
// ==========================================================================
const MENU_DATA = {
  biryanis: [
    { name: "Chicken Dum Biryani", price: "₹280", veg: false, image: "assets/images/hero_biryani.png", desc: "Aromatic Basmati rice layered with chicken, slow-cooked in traditional dum style." },
    { name: "Special Chicken Biryani", price: "₹310", veg: false, image: "assets/images/hero_biryani.png", desc: "Basmati rice cooked in rich spices, topped with tender deep-fried spiced chicken pieces." },
    { name: "Boneless Chicken Biryani", price: "₹320", veg: false, image: "assets/images/hero_biryani.png", desc: "Long-grain rice cooked with succulent, juicy boneless chicken chunks." },
    { name: "Natu Kodi Biryani", price: "₹360", veg: false, image: "assets/images/hero_biryani.png", desc: "Traditional country chicken slow-cooked with fiery local spices and rice." },
    { name: "Fish Biryani", price: "₹340", veg: false, image: "assets/images/seafood_fry.png", desc: "Fragrant rice layered with spiced fish fillets, cooked to perfection on a low flame." },
    { name: "Mutton Biryani", price: "₹360", veg: false, image: "assets/images/hero_biryani.png", desc: "Tender, juicy mutton pieces slow dum-cooked with royal Andhra spices." },
    { name: "Special Mixed Non-Veg Biryani", price: "₹390", veg: false, image: "assets/images/hero_biryani.png", desc: "Assorted meat pieces cooked together in our chef's special spice mix." }
  ],
  "veg-combos": [
    { name: "Family Combo", price: "₹279", veg: true, image: "assets/images/paneer_dish.png", desc: "Butter Paneer Masala + 3 Butter Naans." },
    { name: "Malai Kofta + Phulka", price: "₹289", veg: true, image: "assets/images/paneer_dish.png", desc: "Creamy Malai Kofta served with 4 soft Phulkas." },
    { name: "Butter Paneer Masala + Phulka", price: "₹279", veg: true, image: "assets/images/paneer_dish.png", desc: "Butter Paneer Masala served with 4 soft Phulkas." },
    { name: "Kaju Paneer + Phulka", price: "₹299", veg: true, image: "assets/images/paneer_dish.png", desc: "Rich Kaju Paneer served with 4 soft Phulkas." }
  ],
  "nonveg-combos": [
    { name: "Natu Kodi Curry + Chapati Combo", price: "₹349", veg: false, image: "assets/images/dining_experience.png", desc: "Fiery country chicken curry served with 4 soft Chapatis." },
    { name: "Egg Curry + Chapati Combo", price: "₹229", veg: false, image: "assets/images/dining_experience.png", desc: "Classic Egg Curry served with 3 soft Chapatis." }
  ],
  "veg-starters": [
    { name: "Mushroom 65", price: "₹200", veg: true, image: "assets/images/paneer_dish.png", desc: "Crisp mushroom buttons tossed in tempered spices and ginger-garlic sauce." },
    { name: "Paneer 65", price: "₹220", veg: true, image: "assets/images/paneer_dish.png", desc: "Deep-fried paneer cubes tossed with tempered curry leaves and yogurt." }
  ],
  "nonveg-starters": [
    { name: "Chicken 65", price: "₹260", veg: false, image: "assets/images/spices.png", desc: "Deep-fried chicken chunks tossed in a spicy, seasoned red yogurt sauce." },
    { name: "Pepper Chicken", price: "₹270", veg: false, image: "assets/images/spices.png", desc: "Dry stir-fried chicken chunks seasoned with freshly ground black pepper and curry leaves." },
    { name: "Chicken 555", price: "₹280", veg: false, image: "assets/images/spices.png", desc: "Battered chicken strips cooked with garlic, green chilies, and crispy cashews." },
    { name: "Chilli Chicken", price: "₹260", veg: false, image: "assets/images/spices.png", desc: "Sautéed chicken stir-fried with onions, bell peppers, soy sauce, and chilies." },
    { name: "Fish Fry", price: "₹300", veg: false, image: "assets/images/seafood_fry.png", desc: "Crispy tawa pan-fried fish steaks marinated in traditional Andhra spices." },
    { name: "Apollo Prawns", price: "₹340", veg: false, image: "assets/images/seafood_fry.png", desc: "Spicy, crispy prawns tossed in curried garlic yoghurt seasoning." },
    { name: "Natukodi Fry", price: "₹340", veg: false, image: "assets/images/spices.png", desc: "Dry stir-fry of country chicken with dry coconut flakes, garlic, and red chilies." }
  ],
  "main-course": [
    { name: "Butter Paneer Masala", price: "₹240", veg: true, image: "assets/images/paneer_dish.png", desc: "Fresh cottage cheese cubes simmered in a rich, buttery tomato cream gravy." },
    { name: "Malai Kofta", price: "₹250", veg: true, image: "assets/images/paneer_dish.png", desc: "Delicate paneer dumplings stuffed with dry fruits, served in a rich cashew sauce." },
    { name: "Kaju Paneer", price: "₹260", veg: true, image: "assets/images/paneer_dish.png", desc: "Cubes of paneer and whole cashews prepared in a traditional cream gravy." },
    { name: "Veg Kolhapuri", price: "₹200", veg: true, image: "assets/images/paneer_dish.png", desc: "Fiery mixed vegetables cooked with ground dry coconut and red chilies." },
    { name: "Natu Kodi Curry", price: "₹310", veg: false, image: "assets/images/spices.png", desc: "Traditional country chicken simmered in a hot chili curry base." },
    { name: "Egg Curry", price: "₹190", veg: false, image: "assets/images/spices.png", desc: "Hard-boiled eggs cooked in a flavorful caramelized onion and tomato sauce." }
  ],
  "fried-rice": [
    { name: "Veg Fried Rice", price: "₹180", veg: true, image: "assets/images/hero_biryani.png", desc: "Fluffy basmati rice tossed with fresh chopped vegetables and soy seasoning." },
    { name: "Egg Fried Rice", price: "₹200", veg: false, image: "assets/images/hero_biryani.png", desc: "Scrambled eggs stir-fried with fragrant rice, vegetables, and pepper." },
    { name: "Chicken Fried Rice", price: "₹240", veg: false, image: "assets/images/hero_biryani.png", desc: "Fragrant rice tossed with stir-fried chicken bits, green onions, and spices." }
  ],
  breads: [
    { name: "Butter Naan", price: "₹50", veg: true, image: "assets/images/paneer_dish.png", desc: "Freshly baked refined flour flatbread brushed with premium melted butter." },
    { name: "Phulka (4 pcs)", price: "₹60", veg: true, image: "assets/images/paneer_dish.png", desc: "Soft, puffed, flame-roasted whole wheat flatbreads served hot." },
    { name: "Chapati (3 pcs)", price: "₹50", veg: true, image: "assets/images/paneer_dish.png", desc: "Traditional pan-roasted whole wheat thin flatbreads." }
  ],
  "family-packs": [
    { name: "Chicken Dum Family Pack", price: "₹650", veg: false, image: "assets/images/dining_experience.png", desc: "Double portion of Chicken Dum Biryani, serves 3-4, with raita and salan." },
    { name: "Natu Kodi Family Pack", price: "₹790", veg: false, image: "assets/images/dining_experience.png", desc: "Double country chicken biryani, serves 3-4, with flatbreads." },
    { name: "Mutton Dum Family Pack", price: "₹850", veg: false, image: "assets/images/dining_experience.png", desc: "Generous Mutton Dum Biryani, serves 3-4, packed warm." },
    { name: "Special Fish Family Pack", price: "₹750", veg: false, image: "assets/images/dining_experience.png", desc: "Andhra special fish biryani platter, serves 3-4." },
    { name: "Special Prawn Family Pack", price: "₹790", veg: false, image: "assets/images/dining_experience.png", desc: "Crispy prawn layered rice platter, serves 3-4." }
  ]
};

function initMenuFilters() {
  const tabBtns = document.querySelectorAll('.menu-tab-btn');
  const grid = document.getElementById('menuGrid');

  function renderCategory(catName) {
    const items = MENU_DATA[catName] || [];
    
    // Add fade out class
    grid.style.opacity = 0;
    grid.style.transform = 'translateY(15px)';

    setTimeout(() => {
      grid.innerHTML = '';
      
      items.forEach(item => {
        const badgeClass = item.veg ? 'badge-veg' : 'badge-nonveg';
        const itemHtml = `
          <div class="menu-item-row">
            <div class="menu-item-img-col">
              <div class="menu-item-icon-col">
                <span class="food-badge ${badgeClass}"></span>
              </div>
              <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="menu-item-info">
              <div class="menu-item-head">
                <h4 class="menu-item-title">${item.name}</h4>
                <span class="menu-item-dots"></span>
                <span class="menu-item-price">${item.price}</span>
              </div>
              <p class="menu-item-description">${item.desc}</p>
            </div>
          </div>
        `;
        grid.insertAdjacentHTML('beforeend', itemHtml);
      });

      // Fade back in
      grid.style.opacity = 1;
      grid.style.transform = 'translateY(0)';
    }, 250);
  }

  // Bind Buttons
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const cat = btn.getAttribute('data-category');
      renderCategory(cat);
    });
  });

  // Initial Render (Biryanis)
  renderCategory('biryanis');
}

// ==========================================================================
// 3. TESTIMONIAL CAROUSEL
// ==========================================================================
function initTestimonialCarousel() {
  const track = document.getElementById('reviewsTrack');
  const slides = Array.from(track.children);
  const nextBtn = document.getElementById('carouselNextBtn');
  const prevBtn = document.getElementById('carouselPrevBtn');
  const dotsContainer = document.getElementById('carouselDots');
  const dots = Array.from(dotsContainer.children);
  
  let currentIndex = 0;
  let autoPlayInterval;

  const updateSlidePosition = () => {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Update Dots
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextSlide = () => {
    if (currentIndex === slides.length - 1) {
      currentIndex = 0;
    } else {
      currentIndex++;
    }
    updateSlidePosition();
  };

  const prevSlide = () => {
    if (currentIndex === 0) {
      currentIndex = slides.length - 1;
    } else {
      currentIndex--;
    }
    updateSlidePosition();
  };

  // Nav Clicks
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });

  // Dot Clicks
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentIndex = index;
      updateSlidePosition();
      resetAutoPlay();
    });
  });

  // Touch Swipe Support
  let startX = 0;
  let endX = 0;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  track.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
  });

  function handleSwipe() {
    const threshold = 50;
    if (startX - endX > threshold) {
      // Swipe Left -> Next
      nextSlide();
      resetAutoPlay();
    } else if (endX - startX > threshold) {
      // Swipe Right -> Prev
      prevSlide();
      resetAutoPlay();
    }
  }

  // Autoplay
  const startAutoPlay = () => {
    autoPlayInterval = setInterval(nextSlide, 5000);
  };

  const stopAutoPlay = () => {
    clearInterval(autoPlayInterval);
  };

  const resetAutoPlay = () => {
    stopAutoPlay();
    startAutoPlay();
  };

  // Stop auto play when hovering
  const carouselWrapper = document.querySelector('.reviews-carousel-wrapper');
  carouselWrapper.addEventListener('mouseenter', stopAutoPlay);
  carouselWrapper.addEventListener('mouseleave', startAutoPlay);

  startAutoPlay();
}

// ==========================================================================
// 4. FAQ ACCORDIONS
// ==========================================================================
function initFaqAccordions() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    const answer = item.querySelector('.faq-answer');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items first (collapsible)
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
        otherItem.querySelector('.faq-toggle-icon i').className = 'fa-solid fa-plus';
      });

      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        item.querySelector('.faq-toggle-icon i').className = 'fa-solid fa-minus';
      }
    });
  });
}

// ==========================================================================
// 5. INTERACTIVE ORDER / BOOKING MODAL
// ==========================================================================
function initOrderModal() {
  const modal = document.getElementById('orderModal');
  const openButtons = document.querySelectorAll('.open-order-modal');
  const closeButton = document.getElementById('modalCloseBtn');
  const serviceSelect = document.getElementById('serviceType');
  const modalTitle = document.getElementById('modalTitle');
  
  const deliveryFields = document.getElementById('deliveryFields');
  const tableFields = document.getElementById('tableFields');
  const orderForm = document.getElementById('orderForm');
  const resDateInput = document.getElementById('resDate');

  // Set default reservation date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  resDateInput.value = tomorrowStr;
  resDateInput.min = tomorrowStr;

  // Open Modal
  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock body scroll

      // Pre-set selection depending on button clicked
      if (btn.textContent.toLowerCase().includes('table') || btn.textContent.toLowerCase().includes('reserve')) {
        serviceSelect.value = 'table';
      } else {
        serviceSelect.value = 'delivery';
      }
      triggerFormToggle();
    });
  });

  // Close Modal
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeButton.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Handle service type dropdown switch
  function triggerFormToggle() {
    const val = serviceSelect.value;

    if (val === 'table') {
      modalTitle.textContent = "Book A Table";
      tableFields.style.display = 'block';
      deliveryFields.style.display = 'none';
      document.getElementById('deliveryItemSelect').removeAttribute('required');
    } else {
      modalTitle.textContent = val === 'takeaway' ? "Quick Takeaway" : "Order Online";
      tableFields.style.display = 'none';
      deliveryFields.style.display = 'block';
    }
  }

  serviceSelect.addEventListener('change', triggerFormToggle);

  // Form Submit Submission Simulation
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = orderForm.querySelector('input[placeholder="Enter your name"]').value;
    const phone = orderForm.querySelector('input[placeholder="Enter mobile number"]').value;
    const type = serviceSelect.value;

    let alertMessage = "";

    if (type === 'table') {
      const guests = tableFields.querySelector('input[type="number"]').value;
      const date = tableFields.querySelector('input[type="date"]').value;
      const time = tableFields.querySelector('input[type="time"]').value;
      
      alertMessage = `✨ Table Reserved Successfully! ✨\n\nName: ${name}\nGuests: ${guests}\nDate: ${date}\nTime: ${time}\n\nA confirmation SMS has been sent to ${phone}. We look forward to hosting your family!`;
    } else {
      // Collect selected items
      const select = document.getElementById('deliveryItemSelect');
      const selectedOptions = Array.from(select.selectedOptions).map(opt => opt.text.split(' - ')[0]);
      const itemsList = selectedOptions.length > 0 ? selectedOptions.join(', ') : "Chef's Andhra Special Combo";
      const wordType = type === 'takeaway' ? 'Takeaway counter' : 'Delivery address';

      alertMessage = `🎉 Order Confirmed! 🎉\n\nThank you, ${name}!\nYour order containing [${itemsList}] has been placed.\nOur kitchen is preparing it fresh.\n\nType: ${type.toUpperCase()}\nEstimated Prep Time: 25-30 mins.\nAn SMS tracker has been sent to ${phone}.`;
    }

    // Modern feedback message in modal
    const modalBody = modal.querySelector('.modal-body');
    const originalBodyHtml = modalBody.innerHTML;
    
    modalBody.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem;">
        <div style="width: 70px; height: 70px; background: rgba(212, 162, 76, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto; color: var(--color-gold); font-size: 2.2rem;">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <h3 style="font-family: var(--font-headings); font-size: 1.6rem; color: var(--color-charcoal); margin-bottom: 1rem;">Thank You!</h3>
        <p style="color: var(--color-text-muted); font-size: 0.95rem; line-height: 1.6; margin-bottom: 2rem; white-space: pre-line;">${alertMessage}</p>
        <button class="btn btn-primary" id="successModalCloseBtn" style="width: 100%;">Awesome</button>
      </div>
    `;

    document.getElementById('successModalCloseBtn').addEventListener('click', () => {
      closeModal();
      // Restore form after animations complete
      setTimeout(() => {
        modalBody.innerHTML = originalBodyHtml;
        initOrderModal(); // Rebind events
      }, 500);
    });
  });
}

// ==========================================================================
// 6. SCROLL REVEAL & LINK ACTIVE SPY
// ==========================================================================
function initScrollSpyAndReveal() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const reveals = document.querySelectorAll('.reveal');

  // Intersection Observer for scroll reveal fade-ins
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(element => {
    revealObserver.observe(element);
  });

  // Scroll spy active links
  window.addEventListener('scroll', () => {
    let currentSectionId = 'home';
    const scrollPos = window.scrollY + 120; // offset

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href').substring(1);
      if (href === currentSectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  });
}
