/**
 * IRONVAULT FITNESS - Main Application Script
 * Vanilla JavaScript for interactive functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 0. Configurable Demo Placeholders (WhatsApp & Social Links)
  // --------------------------------------------------------------------------
  const SITE_CONFIG = {
    whatsapp: {
      // Replace with your business WhatsApp number in international format (no '+' or spaces)
      phone: '919876543210',
      message: 'Hi IRONVAULT Fitness! I would like to learn more about memberships.'
    },
    socials: {
      instagram: 'https://www.instagram.com/ironvaultfitness.demo/',
      facebook: 'https://www.facebook.com/ironvaultfitness.demo/',
      youtube: 'https://www.youtube.com/@ironvaultfitnessdemo',
      x: 'https://x.com/ironvault_demo',
      linkedin: 'https://www.linkedin.com/company/ironvaultfitness-demo/'
    }
  };

  // Apply configurable WhatsApp CTA URL
  const whatsappCta = document.getElementById('whatsapp-cta');
  if (whatsappCta) {
    const rawPhone = (whatsappCta.dataset.whatsappPhone || SITE_CONFIG.whatsapp.phone).replace(/\D/g, '');
    const message = whatsappCta.dataset.whatsappMessage || SITE_CONFIG.whatsapp.message;
    whatsappCta.href = `https://wa.me/${rawPhone}?text=${encodeURIComponent(message)}`;
  }

  // Apply configurable social media URLs
  document.querySelectorAll('[data-social]').forEach(link => {
    const platform = link.getAttribute('data-social');
    if (platform && SITE_CONFIG.socials[platform]) {
      link.href = SITE_CONFIG.socials[platform];
    }
  });

  // --------------------------------------------------------------------------
  // 1. Sticky Navigation & Header State
  // --------------------------------------------------------------------------
  const header = document.querySelector('.header');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --------------------------------------------------------------------------
  // 2. Mobile Navigation Toggle & Off-Screen Accessibility
  // --------------------------------------------------------------------------
  if (navToggle && navMenu) {
    const mobileQuery = window.matchMedia('(max-width: 868px)');

    const syncNavVisibilityState = () => {
      if (mobileQuery.matches) {
        const isOpen = navMenu.classList.contains('open');
        navMenu.setAttribute('aria-hidden', String(!isOpen));
      } else {
        navMenu.classList.remove('open');
        navMenu.removeAttribute('aria-hidden');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
    };

    const closeMobileMenu = () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
        syncNavVisibilityState();
      }
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      const icon = navToggle.querySelector('i');
      if (icon) {
        if (isOpen) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-xmark');
        } else {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
        }
      }
      syncNavVisibilityState();
      if (isOpen && navLinks[0]) {
        navLinks[0].focus();
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileMenu();
        navToggle.focus();
      }
    });

    mobileQuery.addEventListener('change', syncNavVisibilityState);
    syncNavVisibilityState();
  }

  // --------------------------------------------------------------------------
  // 3. Active Link Highlight on Scroll
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  
  const highlightActiveSection = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        targetNavLink?.classList.add('active');
      } else {
        targetNavLink?.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', highlightActiveSection, { passive: true });

  // --------------------------------------------------------------------------
  // 4. Testimonials Slider
  // --------------------------------------------------------------------------
  const track = document.querySelector('.testimonials-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const nextBtn = document.querySelector('.slider-btn.next');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const dotsContainer = document.querySelector('.slider-dots');

  if (track && slides.length > 0) {
    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;

    // Create pagination dots
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.classList.add('dot');
      dot.setAttribute('aria-label', `Go to testimonial ${idx + 1}`);
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(idx);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    const updateSlider = () => {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    };

    const goToSlide = (index) => {
      currentIndex = (index + totalSlides) % totalSlides;
      updateSlider();
    };

    const nextSlide = () => {
      goToSlide(currentIndex + 1);
    };

    const prevSlide = () => {
      goToSlide(currentIndex - 1);
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        restartAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        restartAutoplay();
      });
    }

    const startAutoplay = () => {
      autoSlideInterval = setInterval(nextSlide, 5500);
    };

    const restartAutoplay = () => {
      clearInterval(autoSlideInterval);
      startAutoplay();
    };

    startAutoplay();

    // Pause on hover & touch swipe support
    const sliderContainer = document.querySelector('.testimonials-slider-container');
    if (sliderContainer) {
      let touchStartX = 0;
      sliderContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
      sliderContainer.addEventListener('mouseleave', startAutoplay);
      sliderContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
        clearInterval(autoSlideInterval);
      }, { passive: true });
      sliderContainer.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) nextSlide();
          else prevSlide();
        }
        startAutoplay();
      }, { passive: true });
    }
  }

  // --------------------------------------------------------------------------
  // 5. Gallery Filter Functionality
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 10);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. Shared Form Validation Helpers
  // --------------------------------------------------------------------------
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone) => {
    const trimmed = phone.trim();
    const digits = trimmed.replace(/\D/g, '');
    return /^\+?[\d\s\-\(\)]{10,20}$/.test(trimmed) && digits.length >= 10 && digits.length <= 15;
  };

  const showError = (input, message) => {
    input.classList.add('error');
    input.setAttribute('aria-invalid', 'true');
    const errEl = input.parentElement?.querySelector('.error-message');
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.add('visible');
    }
  };

  const clearError = (input) => {
    input.classList.remove('error');
    input.removeAttribute('aria-invalid');
    const errEl = input.parentElement?.querySelector('.error-message');
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('visible');
    }
  };

  const clearFormErrors = (fields) => {
    fields.forEach(field => {
      if (field) clearError(field);
    });
  };

  const bindClearOnInput = (fields) => {
    fields.forEach(field => {
      if (!field) return;
      field.addEventListener('input', () => clearError(field));
    });
  };

  // --------------------------------------------------------------------------
  // 7. Membership Modal Functionality (Focus Trap + Validation Parity)
  // --------------------------------------------------------------------------
  const membershipButtons = document.querySelectorAll('.pricing-card .btn');
  const modalBackdrop = document.querySelector('.modal-backdrop');
  const modalClose = document.querySelector('.modal-close');
  const modalPlanTitle = document.querySelector('#modal-plan-name');
  const modalPlanInput = document.querySelector('#modal-plan-input');
  const modalForm = document.querySelector('#membership-modal-form');
  const modalFeedback = document.querySelector('#modal-feedback');
  const backgroundRegions = document.querySelectorAll('header, main, footer');

  if (modalBackdrop && modalClose) {
    let lastFocusedElement = null;
    let modalAutoCloseTimer = null;

    const modalName = document.getElementById('modal-member-name');
    const modalEmail = document.getElementById('modal-member-email');
    const modalPhone = document.getElementById('modal-member-phone');
    const modalFields = [modalName, modalEmail, modalPhone];
    bindClearOnInput(modalFields);

    const setBackgroundHidden = (hidden) => {
      backgroundRegions.forEach(region => {
        if (hidden) {
          region.setAttribute('aria-hidden', 'true');
          if ('inert' in region) region.inert = true;
        } else {
          region.removeAttribute('aria-hidden');
          if ('inert' in region) region.inert = false;
        }
      });
    };

    const closeModal = () => {
      if (modalAutoCloseTimer) {
        clearTimeout(modalAutoCloseTimer);
        modalAutoCloseTimer = null;
      }
      modalBackdrop.classList.remove('active');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      setBackgroundHidden(false);
      if (modalForm) modalForm.reset();
      clearFormErrors(modalFields);
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
        lastFocusedElement = null;
      }
    };

    membershipButtons.forEach(button => {
      button.addEventListener('click', () => {
        if (modalAutoCloseTimer) {
          clearTimeout(modalAutoCloseTimer);
          modalAutoCloseTimer = null;
        }
        lastFocusedElement = button;
        const planName = button.getAttribute('data-plan') || 'Premium Training';
        if (modalPlanTitle) modalPlanTitle.textContent = planName;
        if (modalPlanInput) modalPlanInput.value = planName;
        if (modalFeedback) {
          modalFeedback.style.display = 'none';
          modalFeedback.className = 'form-feedback';
        }
        clearFormErrors(modalFields);
        modalBackdrop.classList.add('active');
        modalBackdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setBackgroundHidden(true);
        modalName?.focus();
      });
    });

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!modalBackdrop.classList.contains('active')) return;

      if (e.key === 'Escape') {
        closeModal();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = Array.from(
          modalBackdrop.querySelectorAll('button:not([disabled]), input:not([type="hidden"]):not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    if (modalForm) {
      modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        if (!modalName.value.trim() || modalName.value.trim().length < 2) {
          showError(modalName, 'Please enter a valid full name.');
          isValid = false;
        } else {
          clearError(modalName);
        }

        if (!modalEmail.value.trim() || !validateEmail(modalEmail.value.trim())) {
          showError(modalEmail, 'Please provide a valid email address.');
          isValid = false;
        } else {
          clearError(modalEmail);
        }

        if (!modalPhone.value.trim() || !validatePhone(modalPhone.value)) {
          showError(modalPhone, 'Please enter a valid phone number (10-15 digits).');
          isValid = false;
        } else {
          clearError(modalPhone);
        }

        if (!isValid) return;

        if (modalFeedback) {
          modalFeedback.textContent = `Thank you, ${modalName.value.trim()}! Your request for the ${modalPlanInput.value} membership pass has been registered. Our gym manager will reach out shortly.`;
          modalFeedback.className = 'form-feedback success';
          modalFeedback.style.display = 'block';
          modalForm.reset();
          modalAutoCloseTimer = setTimeout(closeModal, 3000);
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // 8. Contact Form Validation & Clear Feedback
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');

    bindClearOnInput([nameInput, emailInput, phoneInput, messageInput]);

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      if (!nameInput.value.trim()) {
        showError(nameInput, 'Full name is required.');
        isValid = false;
      } else if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Please enter a valid full name.');
        isValid = false;
      } else {
        clearError(nameInput);
      }

      if (!emailInput.value.trim()) {
        showError(emailInput, 'Email address is required.');
        isValid = false;
      } else if (!validateEmail(emailInput.value.trim())) {
        showError(emailInput, 'Please provide a valid email address.');
        isValid = false;
      } else {
        clearError(emailInput);
      }

      if (!phoneInput.value.trim()) {
        showError(phoneInput, 'Phone number is required.');
        isValid = false;
      } else if (!validatePhone(phoneInput.value)) {
        showError(phoneInput, 'Please enter a valid phone number (10-15 digits).');
        isValid = false;
      } else {
        clearError(phoneInput);
      }

      if (!messageInput.value.trim()) {
        showError(messageInput, 'Message cannot be empty.');
        isValid = false;
      } else if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'Message should be at least 10 characters long.');
        isValid = false;
      } else {
        clearError(messageInput);
      }

      if (isValid) {
        const userName = nameInput.value.trim();
        formFeedback.textContent = `Thank you, ${userName}! Your message has been received successfully. A coach from IRONVAULT will get back to you within 24 hours.`;
        formFeedback.className = 'form-feedback success';
        formFeedback.style.display = 'block';

        contactForm.reset();
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => {
          formFeedback.style.display = 'none';
        }, 8000);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. Dynamic Copyright Year
  // --------------------------------------------------------------------------
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 9. Scroll Reveal Animations (Intersection Observer)
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver isn't available
    revealElements.forEach(el => el.classList.add('active'));
  }
});
