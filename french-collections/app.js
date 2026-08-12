/**
 * FRENCH COLLECTIONS - Premium Men's Fashion Boutique
 * Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Professional Loading Animation
  const loader = document.querySelector('.loader-wrapper');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }, 1800);
  }

  // 2. Sticky Header Scroll Behavior
  const header = document.querySelector('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled

  // 3. Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavClose = document.getElementById('mobile-nav-close');
  const drawerOverlay = document.getElementById('drawer-overlay');

  const openMobileNav = () => {
    mobileNav.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileNav = () => {
    mobileNav.classList.remove('active');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileNav);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);

  // 4. Products Database (Curated & Premium Men's Clothing)
  const products = [
    {
      id: 'fc-01',
      name: 'Premium Linen Spread Collar Shirt',
      category: 'shirts',
      price: '₹1,899',
      originalPrice: '₹2,699',
      tag: 'New Season',
      image: 'assets/shirt_linen.png',
      secondaryImage: 'assets/shirt_linen.png',
      desc: 'Crafted from premium 100% Belgian organic linen, this spread collar shirt offers supreme breathability and an effortless drape. Ideal for warm days and stylish nights.',
      fabric: '100% Organic Linen',
      fit: 'Modern Slim Fit',
      style: 'Solid Linen Casual',
      care: 'Machine wash cold, line dry in shade'
    },
    {
      id: 'fc-02',
      name: 'Classic Vintage Check Shirt',
      category: 'shirts',
      price: '₹1,599',
      originalPrice: '₹2,299',
      tag: 'Trending',
      image: 'assets/shirt_check.png',
      secondaryImage: 'assets/shirt_check.png',
      desc: 'Our vintage check pattern is woven from fine long-staple cotton fibers. Designed with a soft-rolled button-down collar and single-cuff tailoring.',
      fabric: '100% Long-Staple Cotton',
      fit: 'Regular Fit',
      style: 'Checks Casual',
      care: 'Warm wash with similar colors'
    },
    {
      id: 'fc-03',
      name: 'Minimalist Mercerized Cotton Tee',
      category: 't-shirts',
      price: '₹999',
      originalPrice: '₹1,499',
      tag: 'Essentials',
      image: 'assets/category_tshirts.png',
      secondaryImage: 'assets/category_tshirts.png',
      desc: 'An everyday essential styled with a refined silk-like luster. Made from double-mercerized organic cotton for enhanced strength and rich color retention.',
      fabric: '100% Mercerized Cotton',
      fit: 'Relaxed Fit',
      style: 'Premium Crew Neck',
      care: 'Gentle cycle, flat dry'
    },
    {
      id: 'fc-04',
      name: 'Textured Knitted Polo',
      category: 'polos',
      price: '₹1,299',
      originalPrice: '₹1,899',
      tag: 'Best Seller',
      image: 'assets/category_polos.png',
      secondaryImage: 'assets/category_polos.png',
      desc: 'Elevate your casual wear with our knitted polo. Featuring a refined open-collar design, breathable knit texture, and premium ribbing details.',
      fabric: 'Pima Cotton Blend',
      fit: 'Athletic Slim Fit',
      style: 'Knitted Resort Collar',
      care: 'Do not tumble dry, dry flat'
    },
    {
      id: 'fc-05',
      name: 'Tailored Cotton-Linen Trousers',
      category: 'pants',
      price: '₹2,199',
      originalPrice: '₹2,999',
      tag: 'Premium',
      image: 'assets/category_pants.png',
      secondaryImage: 'assets/category_pants.png',
      desc: 'Perfect balance of casual drape and tailoring. Designed with a drawcord waistband, zip fly, and subtle pleats for contemporary fashion aesthetics.',
      fabric: '55% Linen, 45% Cotton',
      fit: 'Tapered Modern Fit',
      style: 'Flat-front drawstring pants',
      care: 'Dry clean recommended'
    },
    {
      id: 'fc-06',
      name: 'Japanese Selvedge Denim Jeans',
      category: 'jeans',
      price: '₹2,499',
      originalPrice: '₹3,499',
      tag: 'Crafted',
      image: 'assets/category_jeans.png',
      secondaryImage: 'assets/category_jeans.png',
      desc: 'Authentic 13.5oz selvedge denim woven on traditional vintage looms. Features raw texture, copper rivet details, and deep indigo dyes that wear beautifully over time.',
      fabric: '100% Selvedge Cotton Denim',
      fit: 'Slim Straight Fit',
      style: 'Classic 5-pocket denim',
      care: 'Wash cold inside out, sparingly'
    },
    {
      id: 'fc-07',
      name: 'Botanical Print Resort Shirt',
      category: 'shirts',
      price: '₹1,699',
      originalPrice: '₹2,399',
      tag: 'New Arrival',
      image: 'assets/shirt_print.png',
      secondaryImage: 'assets/shirt_print.png',
      desc: 'A summer staple featuring an elegant, hand-painted botanical illustration. Extremely soft feel with a fluid drape and camp collar detail.',
      fabric: '100% Premium Tencel Viscose',
      fit: 'Relaxed Resort Fit',
      style: 'Camp Collar Hawaiian Style',
      care: 'Cold hand wash, cool iron'
    },
    {
      id: 'fc-08',
      name: 'Bold Bengal Stripe Shirt',
      category: 'shirts',
      price: '₹1,599',
      originalPrice: '₹2,199',
      tag: 'Smart Casual',
      image: 'assets/shirt_stripe.png',
      secondaryImage: 'assets/shirt_stripe.png',
      desc: 'A versatile striped shirt that transitions flawlessly from office to casual dining. Woven with a soft sateen finish for comfort and wrinkle-resistance.',
      fabric: '100% Egyptian Cotton Giza',
      fit: 'Modern Tailored Fit',
      style: 'Button-Down Bengali Stripes',
      care: 'Warm wash, easy iron'
    }
  ];

  // 5. Build Product Cards Grid
  const productsGrid = document.getElementById('products-grid');
  
  const createProductCardHTML = (prod) => {
    const originalPriceHTML = prod.originalPrice ? `<del>${prod.originalPrice}</del>` : '';
    const tagHTML = prod.tag ? `<div class="product-tag ${prod.tag === 'New Season' || prod.tag === 'Premium' ? 'accent-tag' : ''}">${prod.tag}</div>` : '';
    
    return `
      <div class="product-card reveal reveal-slide-up" data-category="${prod.category}">
        <div class="product-media">
          ${tagHTML}
          <img class="product-card-img" src="${prod.image}" alt="${prod.name}">
          <img class="product-card-img secondary" src="${prod.secondaryImage}" alt="${prod.name}">
          <div class="product-actions">
            <button class="product-quickview-btn" data-id="${prod.id}">Quick View</button>
          </div>
        </div>
        <div class="product-details">
          <div class="product-category">${prod.category.replace('-', ' ')}</div>
          <h3 class="product-name">${prod.name}</h3>
          <div class="product-price">
            ${originalPriceHTML}
            <span>${prod.price}</span>
          </div>
        </div>
      </div>
    `;
  };

  const renderProducts = (categoryFilter = 'all') => {
    if (!productsGrid) return;
    
    // Clear grid
    productsGrid.innerHTML = '';
    
    // Filter items
    const filteredProducts = categoryFilter === 'all' 
      ? products 
      : products.filter(p => p.category === categoryFilter);
    
    // Render
    filteredProducts.forEach(prod => {
      productsGrid.insertAdjacentHTML('beforeend', createProductCardHTML(prod));
    });
    
    // Re-initialize intersection observer for new cards
    initScrollReveal();
    initQuickViewTriggers();
  };

  // 6. Product Filter Tab Actions
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Set active tab class
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const filterValue = e.target.getAttribute('data-filter');
      
      // Add subtle grid animation exit
      productsGrid.style.opacity = '0';
      productsGrid.style.transform = 'translateY(10px)';
      
      setTimeout(() => {
        renderProducts(filterValue);
        productsGrid.style.opacity = '1';
        productsGrid.style.transform = 'translateY(0)';
      }, 300);
    });
  });

  // Render initial products
  renderProducts('all');

  // 7. Quick View Drawer Setup
  const qvDrawer = document.getElementById('qv-drawer');
  const qvCloseBtn = document.getElementById('qv-close');
  
  const openQVDrawer = (prodId) => {
    const product = products.find(p => p.id === prodId);
    if (!product) return;
    
    const qvBody = document.getElementById('qv-body');
    if (!qvBody) return;
    
    // Fill details
    const originalHTML = product.originalPrice ? `<del style="color:var(--text-gray); font-size: 16px; font-weight:400; margin-right:10px;">${product.originalPrice}</del>` : '';
    
    qvBody.innerHTML = `
      <div class="qv-grid">
        <div class="qv-media">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="qv-meta">
          <h2>${product.name}</h2>
          <div class="qv-price">
            ${originalHTML}
            <span>${product.price}</span>
          </div>
          <p class="qv-desc">${product.desc}</p>
          
          <div class="qv-spec">
            <p><span>Fabric:</span> ${product.fabric}</p>
          </div>
          <div class="qv-spec">
            <p><span>Fit:</span> ${product.fit}</p>
          </div>
          <div class="qv-spec">
            <p><span>Style Details:</span> ${product.style}</p>
          </div>
          <div class="qv-spec" style="border-bottom: 1px solid var(--border-color)">
            <p><span>Care:</span> ${product.care}</p>
          </div>
          
          <div class="qv-action-box">
            <a href="#contact" class="btn btn-primary" style="width: 100%;" id="qv-enquire-btn">
              Enquire About Item
            </a>
          </div>
        </div>
      </div>
    `;
    
    // Open drawer
    qvDrawer.classList.add('active');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Close drawer when clicking enquire link
    const qvEnquireBtn = document.getElementById('qv-enquire-btn');
    if (qvEnquireBtn) {
      qvEnquireBtn.addEventListener('click', () => {
        closeQVDrawer();
        setTimeout(() => {
          const messageTextarea = document.getElementById('contact-message');
          if (messageTextarea) {
            messageTextarea.value = `Hello French Collections! I am interested in inquiring about: ${product.name} (${product.id}) priced at ${product.price}. Please provide availability.`;
            messageTextarea.focus();
            
            // Trigger floating label effect
            messageTextarea.dispatchEvent(new Event('input'));
          }
        }, 600);
      });
    }
  };

  const closeQVDrawer = () => {
    qvDrawer.classList.remove('active');
    if (!mobileNav.classList.contains('active')) {
      drawerOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  function initQuickViewTriggers() {
    const qvButtons = document.querySelectorAll('.product-quickview-btn');
    qvButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const prodId = e.target.getAttribute('data-id');
        openQVDrawer(prodId);
      });
    });
  }

  if (qvCloseBtn) qvCloseBtn.addEventListener('click', closeQVDrawer);
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', () => {
      closeMobileNav();
      closeQVDrawer();
    });
  }

  // 8. Contact Form Handling & Custom Validation
  const contactForm = document.getElementById('enquiry-form');
  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('contact-name');
      const phoneInput = document.getElementById('contact-phone');
      const messageInput = document.getElementById('contact-message');
      
      let hasError = false;
      
      // Clear previous error styles
      [nameInput, phoneInput, messageInput].forEach(inp => {
        if (inp) inp.style.borderBottomColor = '';
      });
      
      // Simple custom validation
      if (!nameInput.value.trim()) {
        nameInput.style.borderBottomColor = 'red';
        hasError = true;
      }
      
      const phoneRegex = /^[6-9]\d{9}$/; // Basic Indian mobile phone check (10 digits starting with 6-9)
      if (!phoneInput.value.trim() || !phoneRegex.test(phoneInput.value.trim().replace(/[\s-]/g, ''))) {
        phoneInput.style.borderBottomColor = 'red';
        hasError = true;
      }
      
      if (!messageInput.value.trim()) {
        messageInput.style.borderBottomColor = 'red';
        hasError = true;
      }
      
      if (hasError) {
        alert('Please fill in the fields correctly. Phone number should be a valid 10-digit number.');
        return;
      }
      
      // If validation succeeds, simulate AJAX submission
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending Enquiry...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        // Reset submit button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success modal
        successModal.classList.add('active');
        
        // Reset form
        contactForm.reset();
        
        // Reset floating label positions
        document.querySelectorAll('.form-input').forEach(input => {
          input.dispatchEvent(new Event('placeholder-shown'));
        });
      }, 1500);
    });
  }
  
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });
  }

  // Handle floating labels initialization check on change/input
  document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('input', (e) => {
      if (e.target.value.trim() !== "") {
        e.target.placeholder = " "; // triggers label float
      } else {
        e.target.placeholder = ""; 
      }
    });
  });

  // 9. Trending Carousel Navigation logic
  const slider = document.getElementById('trending-slider');
  const prevBtn = document.getElementById('trending-prev');
  const nextBtn = document.getElementById('trending-next');
  
  if (slider && prevBtn && nextBtn) {
    let scrollPosition = 0;
    
    const updateButtons = () => {
      const cardWidth = slider.querySelector('.trending-card').offsetWidth + 30; // Card width + gap
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      
      if (scrollPosition <= 0) {
        prevBtn.classList.add('disabled');
      } else {
        prevBtn.classList.remove('disabled');
      }
      
      if (scrollPosition >= maxScroll) {
        nextBtn.classList.add('disabled');
      } else {
        nextBtn.classList.remove('disabled');
      }
    };
    
    nextBtn.addEventListener('click', () => {
      const cardWidth = slider.querySelector('.trending-card').offsetWidth + 30;
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      scrollPosition = Math.min(scrollPosition + cardWidth, maxScroll);
      slider.style.transform = `translateX(-${scrollPosition}px)`;
      updateButtons();
    });
    
    prevBtn.addEventListener('click', () => {
      const cardWidth = slider.querySelector('.trending-card').offsetWidth + 30;
      scrollPosition = Math.max(scrollPosition - cardWidth, 0);
      slider.style.transform = `translateX(-${scrollPosition}px)`;
      updateButtons();
    });
    
    // Adjust on window resize
    window.addEventListener('resize', () => {
      scrollPosition = 0;
      slider.style.transform = `translateX(0px)`;
      updateButtons();
    });
    
    setTimeout(updateButtons, 500); // delay to let styles render
  }

  // 10. IntersectionObserver for Reveal on Scroll animations
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal, .reveal-fade');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Stop observing after animation triggers
        }
      });
    }, {
      root: null, // viewport
      threshold: 0.15, // trigger when 15% visible
      rootMargin: "0px 0px -50px 0px"
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
  }
  
  initScrollReveal();

  // Close drawers on click links inside mobile nav
  const mobLinks = document.querySelectorAll('.mobile-nav-link');
  mobLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });
});
