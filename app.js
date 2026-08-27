// Main JavaScript Application for Abhay & Associates
// Features: Dynamic WhatsApp Lead Capture, Google Form Integration, Active ScrollSpy, Progress Bar, and 3D Card Tilt

// ==========================================
// 1. CONFIGURATION: WhatsApp & Google Forms
// ==========================================
const WHATSAPP_CONFIG = {
  phone: "917563953111", // Primary WhatsApp Number
  companyName: "Abhay & Associates"
};

const GOOGLE_FORM_CONFIG = {
  // To connect your live Google Form:
  // 1. Paste your Google Form URL below.
  // 2. Data is captured directly into your Google Sheets with ZERO custom backend needed!
  // 3. Redundantly saved into localStorage and instantly dispatched to WhatsApp.
  formActionUrl: "", // e.g. "https://docs.google.com/forms/d/e/1FAIpQLSd.../formResponse"
  entryIds: {
    name: "entry.2005620554",
    phone: "entry.1166974658",
    scope: "entry.839337160",
    message: "entry.1065046570"
  },
  directFormUrl: "https://forms.google.com" // Direct link for clients preferring the Google Form interface
};

document.addEventListener('DOMContentLoaded', () => {
  // --- Page Loader Screen ---
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 1200);
  }

  // --- Top Scroll Progress Bar & Navbar Scroll State ---
  const progressBar = document.getElementById('scroll-progress-bar');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolledPercent = (winScroll / height) * 100;
    
    if (progressBar) {
      progressBar.style.width = scrolledPercent + '%';
    }

    // Navbar Scrolled Glass State
    if (winScroll > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- Active Section ScrollSpy for Navbar ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  function updateActiveSectionIndicator() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 180;
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveSectionIndicator);
  updateActiveSectionIndicator();

  // --- Smooth 3D Perspective Tilt (ONLY for cards, NOT the contact form) ---
  const tiltElements = document.querySelectorAll('.service-card, .process-card, .stat-card, .contact-whatsapp-box');
  
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    tiltElements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px) scale3d(1.015, 1.015, 1.015)`;
        el.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease';
      });
      
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale3d(1, 1, 1)';
        el.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease';
      });
    });
  }

  // --- Mobile Hamburger Menu ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksContainer = document.getElementById('nav-links');

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinksContainer.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
      });
    });
  }

  // --- Hero Slider / Carousel with Smooth Crossfade ---
  const slides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;
  const slideInterval = 5500;

  function nextSlide() {
    if (slides.length <= 1) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  if (slides.length > 0) {
    setInterval(nextSlide, slideInterval);
  }

  // --- Dynamic Gallery Render & Filter (Architectural Dynamic Staggered Grid) ---
  const galleryGrid = document.getElementById('gallery-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  let activeFilteredData = typeof galleryData !== 'undefined' ? [...galleryData] : [];

  const categoryNames = {
    'living-room': 'Living Room',
    'bedroom': 'Bedroom & Storage',
    'kitchen': 'Modular Kitchen',
    'commercial': 'Commercial & Entrances'
  };

  function renderGallery(filterCategory = 'all') {
    const existingItems = document.querySelectorAll('.gallery-item');
    if (existingItems.length > 0) {
      existingItems.forEach(item => {
        item.classList.remove('reveal-in');
        item.classList.add('reveal-out');
      });
      setTimeout(() => {
        buildGallery(filterCategory);
      }, 250);
    } else {
      buildGallery(filterCategory);
    }
  }

  function buildGallery(filterCategory) {
    if (!galleryGrid || typeof galleryData === 'undefined') return;
    galleryGrid.innerHTML = '';
    
    if (filterCategory === 'all') {
      activeFilteredData = [...galleryData];
    } else {
      activeFilteredData = galleryData.filter(item => item.category === filterCategory);
    }

    activeFilteredData.forEach((item, index) => {
      const galleryItem = document.createElement('div');
      galleryItem.className = 'gallery-item reveal-in';
      galleryItem.dataset.category = item.category;
      galleryItem.dataset.index = index;

      const delay = Math.min(index * 30, 600);
      galleryItem.style.animationDelay = `${delay}ms`;

      galleryItem.innerHTML = `
        <img src="${item.src}" alt="${item.title}" loading="lazy">
        <div class="gallery-overlay">
          <h4>${item.title}</h4>
          <p>${categoryNames[item.category] || item.category}</p>
        </div>
      `;

      galleryItem.addEventListener('click', () => {
        openLightbox(index);
      });

      galleryGrid.appendChild(galleryItem);
    });

    initializeScrollReveal();
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterButtons.forEach(button => button.classList.remove('active'));
      e.currentTarget.classList.add('active');
      const filterValue = e.currentTarget.getAttribute('data-filter');
      renderGallery(filterValue);
    });
  });

  if (typeof galleryData !== 'undefined') {
    renderGallery('all');
  }

  // --- Fullscreen Lightbox Modal ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let currentImageIndex = 0;

  function openLightbox(index) {
    if (!lightbox) return;
    currentImageIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.classList.remove('loaded');
  }

  function updateLightboxContent() {
    const item = activeFilteredData[currentImageIndex];
    if (!item || !lightboxImg) return;

    lightboxImg.classList.remove('loaded');
    lightboxImg.src = item.src;
    lightboxImg.onload = () => {
      lightboxImg.classList.add('loaded');
    };
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCategory) lightboxCategory.textContent = categoryNames[item.category] || item.category;
  }

  function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + activeFilteredData.length) % activeFilteredData.length;
    updateLightboxContent();
  }

  function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % activeFilteredData.length;
    updateLightboxContent();
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  // --- Animated Number Counters for Stats ---
  const statsSection = document.getElementById('about');
  const statNumbers = document.querySelectorAll('.stat-card .num');
  let statsAnimated = false;

  function animateCounters() {
    statNumbers.forEach(stat => {
      const text = stat.textContent.trim();
      const target = parseInt(text.replace('+', '').replace('%', ''));
      const hasPlus = text.includes('+');
      const hasPercent = text.includes('%');
      let count = 0;
      const duration = 1800; 
      const stepTime = 30;
      const steps = duration / stepTime;
      const increment = Math.ceil(target / steps);

      const updateCount = () => {
        count += increment;
        if (count >= target) {
          stat.textContent = target + (hasPlus ? '+' : '') + (hasPercent ? '%' : '');
        } else {
          stat.textContent = count + (hasPlus ? '+' : '') + (hasPercent ? '%' : '');
          setTimeout(updateCount, stepTime);
        }
      };
      updateCount();
    });
  }

  function initializeScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          if (entry.target.id === 'about' && !statsAnimated) {
            animateCounters();
            statsAnimated = true;
          }
          observer.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
    if (statsSection) revealObserver.observe(statsSection);
  }

  initializeScrollReveal();

  // =========================================================================
  // 2. WHATSAPP CUSTOM MESSAGE GENERATOR & GOOGLE FORM LEAD CAPTURE
  // =========================================================================

  function openCustomWhatsApp({ name, phone, scope, message }) {
    const cleanPhone = phone ? phone.trim() : "Not provided";
    const cleanName = name ? name.trim() : "Valued Client";
    const cleanScope = scope ? scope.trim() : "Interior & Furniture Project";
    const cleanMessage = message ? message.trim() : "Interested in master contracting consultation, design catalog, and quotation.";

    const formattedMessage = 
      `Hello ${WHATSAPP_CONFIG.companyName}!\n\n` +
      `I would like to discuss an interior design & furniture contracting project.\n\n` +
      `📋 *Client Contact Details:*\n` +
      `👤 *Name:* ${cleanName}\n` +
      `📞 *Contact Number:* ${cleanPhone}\n` +
      `🏷️ *Project Scope:* ${cleanScope}\n` +
      `💬 *Project Requirements:* ${cleanMessage}\n\n` +
      `Please contact me regarding estimation, 3D designs, and turnkey execution. Thank you!`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(formattedMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  function saveLeadLocally(leadData) {
    try {
      const existing = JSON.parse(localStorage.getItem('abhay_associates_leads') || '[]');
      existing.push({
        ...leadData,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('abhay_associates_leads', JSON.stringify(existing));
    } catch (e) {
      console.warn("Local storage save error:", e);
    }
  }

  async function submitToGoogleForm({ name, phone, scope, message }) {
    if (!GOOGLE_FORM_CONFIG.formActionUrl) {
      return true;
    }

    const formData = new FormData();
    formData.append(GOOGLE_FORM_CONFIG.entryIds.name, name);
    formData.append(GOOGLE_FORM_CONFIG.entryIds.phone, phone);
    formData.append(GOOGLE_FORM_CONFIG.entryIds.scope, scope);
    formData.append(GOOGLE_FORM_CONFIG.entryIds.message, message);

    try {
      await fetch(GOOGLE_FORM_CONFIG.formActionUrl, {
        method: "POST",
        mode: "no-cors",
        body: formData
      });
      return true;
    } catch (error) {
      console.error("Google Form async submission:", error);
      return false;
    }
  }

  // --- Main Consultation Form Handler ---
  const projectForm = document.getElementById('project-form');
  const formStatusAlert = document.getElementById('form-status-alert');
  const formSubmitBtn = document.getElementById('form-submit-btn');

  if (projectForm) {
    projectForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const scope = document.getElementById('project-type').value;
      const message = document.getElementById('message').value.trim();

      if (!name || !phone) {
        alert("Please fill in your Name and Contact Number.");
        return;
      }

      if (formSubmitBtn) {
        formSubmitBtn.disabled = true;
        formSubmitBtn.innerHTML = `<span>Saving & Opening WhatsApp...</span>`;
      }

      const leadPayload = { name, phone, scope, message };

      saveLeadLocally(leadPayload);
      await submitToGoogleForm(leadPayload);

      if (formStatusAlert) {
        formStatusAlert.className = "form-status-alert success show";
        formStatusAlert.innerHTML = `
          <strong>✓ Thank you, ${name}!</strong> Your consultation request has been recorded. 
          Opening WhatsApp with your pre-filled inquiry to connect directly with Abhay Dambir...
        `;
      }

      setTimeout(() => {
        openCustomWhatsApp(leadPayload);
        
        projectForm.reset();
        if (formSubmitBtn) {
          formSubmitBtn.disabled = false;
          formSubmitBtn.innerHTML = `
            <span>Submit Consultation & Open WhatsApp</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          `;
        }
      }, 800);
    });
  }

  // =========================================================================
  // 3. QUICK WHATSAPP INQUIRY MODAL
  // =========================================================================
  const quickModal = document.getElementById('quick-whatsapp-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalForm = document.getElementById('modal-whatsapp-form');
  const modalScopeSelect = document.getElementById('modal-user-scope');
  const modalNameInput = document.getElementById('modal-user-name');

  function openQuickWhatsAppModal(preferredScope = null) {
    if (!quickModal) return;
    if (preferredScope && modalScopeSelect) {
      for (let i = 0; i < modalScopeSelect.options.length; i++) {
        if (modalScopeSelect.options[i].value.toLowerCase().includes(preferredScope.toLowerCase())) {
          modalScopeSelect.selectedIndex = i;
          break;
        }
      }
    }
    quickModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      if (modalNameInput) modalNameInput.focus();
    }, 200);
  }

  function closeQuickWhatsAppModal() {
    if (!quickModal) return;
    quickModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeQuickWhatsAppModal);
  if (quickModal) {
    quickModal.addEventListener('click', (e) => {
      if (e.target === quickModal) closeQuickWhatsAppModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && quickModal && quickModal.classList.contains('active')) {
      closeQuickWhatsAppModal();
    }
  });

  const triggers = [
    document.getElementById('floating-whatsapp-trigger'), 
    document.getElementById('navbar-whatsapp-trigger'), 
    document.getElementById('hero-whatsapp-trigger'), 
    document.getElementById('contact-whatsapp-trigger'), 
    document.getElementById('footer-whatsapp-trigger')
  ];

  triggers.forEach(trigger => {
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openQuickWhatsAppModal();
      });
    }
  });

  const serviceLinks = document.querySelectorAll('.service-link');
  serviceLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const scope = link.getAttribute('data-scope');
      const projectTypeSelect = document.getElementById('project-type');
      if (projectTypeSelect && scope) {
        for (let i = 0; i < projectTypeSelect.options.length; i++) {
          if (projectTypeSelect.options[i].value.toLowerCase().includes(scope.toLowerCase())) {
            projectTypeSelect.selectedIndex = i;
            break;
          }
        }
      }
    });
  });

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modal-user-name').value.trim();
      const phone = document.getElementById('modal-user-phone').value.trim();
      const scope = document.getElementById('modal-user-scope').value;

      if (!name || !phone) {
        alert("Please enter your name and phone number.");
        return;
      }

      saveLeadLocally({ name, phone, scope, message: "Quick WhatsApp consultation request from popup." });
      submitToGoogleForm({ name, phone, scope, message: "Quick WhatsApp consultation popup" });

      closeQuickWhatsAppModal();
      modalForm.reset();

      openCustomWhatsApp({
        name,
        phone,
        scope,
        message: "I would like immediate estimation and design consultation."
      });
    });
  }
});
