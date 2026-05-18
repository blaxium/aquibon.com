/*
=====================================
AQUIBON WEBSITE - MAIN JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Global variables
let scrollProgress = null;
let scrollToTopBtn = null;
let mainNav = null;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeComponents();
  setupEventListeners();
  initializeAnimations();
});

// Initialize all components
function initializeComponents() {
  scrollProgress = document.getElementById('scroll-progress');
  scrollToTopBtn = document.getElementById('scroll-to-top');
  mainNav = document.getElementById('main-nav');
  
  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100,
      delay: 100
    });
  }
  
  // Initialize smooth scrolling for anchor links
  initializeSmoothScrolling();
  
  // Initialize scroll indicators
  updateScrollProgress();
  updateScrollToTopVisibility();
  updateNavigationState();
  
  // Enhanced navigation functionality
  enhanceNavigation();
  
  // Contact tracking
  trackPhoneClicks();
  trackWhatsAppClicks();
  trackEmailClicks();
}

// Set up all event listeners
function setupEventListeners() {
  // Scroll events
  window.addEventListener('scroll', throttle(handleScroll, 16));
  
  // Scroll to top button
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', scrollToTop);
  }
  
  // Navigation dropdown events
  setupNavigationEvents();
  
  // Form validation events
  setupFormValidation();
  
  // Resize events
  window.addEventListener('resize', throttle(handleResize, 250));
  
  // Load events
  window.addEventListener('load', handlePageLoad);
}

// Handle scroll events
function handleScroll() {
  updateScrollProgress();
  updateScrollToTopVisibility();
  updateNavigationState();
  updateAnimations();
}

// Update scroll progress indicator
function updateScrollProgress() {
  if (!scrollProgress) return;
  
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  
  scrollProgress.style.width = scrolled + '%';
}

// Update scroll to top button visibility
function updateScrollToTopVisibility() {
  if (!scrollToTopBtn) return;
  
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 500) {
    scrollToTopBtn.classList.add('visible');
  } else {
    scrollToTopBtn.classList.remove('visible');
  }
}

// Update navigation state on scroll
function updateNavigationState() {
  if (!mainNav) return;
  
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 100) {
    mainNav.classList.add('scrolled');
  } else {
    mainNav.classList.remove('scrolled');
  }
}

// Scroll to top function
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Initialize smooth scrolling for anchor links
function initializeSmoothScrolling() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Skip empty anchors
      if (href === '#' || href === '#!') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Setup navigation events
function setupNavigationEvents() {
  // Close mobile menu when clicking on links
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navToggler = document.querySelector('.navbar-toggler');
  const navCollapse = document.querySelector('.navbar-collapse');
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        if (navToggler) {
          navToggler.click();
        }
      }
    });
  });
  
  // Enhanced dropdown functionality
  setupDropdownEvents();
}

// Enhanced dropdown functionality with proper hover and click support
function setupDropdownEvents() {
  const dropdowns = document.querySelectorAll('.dropdown');
  let activeDropdown = null;
  let hoverTimeout = null;
  
  dropdowns.forEach(dropdown => {
    const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');
    
    if (!dropdownToggle || !dropdownMenu) return;
    
    // Click handler for all devices
    dropdownToggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const isCurrentlyOpen = dropdown.classList.contains('show');
      
      // Close all other dropdowns
      closeAllDropdowns();
      
      // Toggle current dropdown
      if (!isCurrentlyOpen) {
        openDropdown(dropdown);
      }
    });
    
    // Hover handlers for desktop only
    if (window.innerWidth >= 992) {
      dropdown.addEventListener('mouseenter', () => {
        if (hoverTimeout) {
          clearTimeout(hoverTimeout);
        }
        
        // Close other dropdowns immediately
        dropdowns.forEach(otherDropdown => {
          if (otherDropdown !== dropdown) {
            closeDropdown(otherDropdown);
          }
        });
        
        // Open current dropdown
        openDropdown(dropdown);
      });
      
      dropdown.addEventListener('mouseleave', () => {
        hoverTimeout = setTimeout(() => {
          closeDropdown(dropdown);
        }, 150); // Small delay to prevent flickering
      });
    }
    
    // Prevent dropdown from closing when clicking inside
    dropdownMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
      closeAllDropdowns();
    }
  });
  
  // Close dropdowns on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDropdowns();
    }
  });
  
  // Helper functions
  function openDropdown(dropdown) {
    const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');
    
    dropdown.classList.add('show');
    dropdownToggle.classList.add('show');
    dropdownMenu.classList.add('show');
    dropdownToggle.setAttribute('aria-expanded', 'true');
    
    activeDropdown = dropdown;
  }
  
  function closeDropdown(dropdown) {
    const dropdownToggle = dropdown.querySelector('.dropdown-toggle');
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');
    
    dropdown.classList.remove('show');
    dropdownToggle.classList.remove('show');
    dropdownMenu.classList.remove('show');
    dropdownToggle.setAttribute('aria-expanded', 'false');
    
    if (activeDropdown === dropdown) {
      activeDropdown = null;
    }
  }
  
  function closeAllDropdowns() {
    dropdowns.forEach(dropdown => {
      closeDropdown(dropdown);
    });
    
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
    }
  }
  
  // Handle window resize to reinitialize hover behavior
  window.addEventListener('resize', throttle(() => {
    if (window.innerWidth < 992) {
      closeAllDropdowns();
    }
  }, 250));
}

// Ensure dropdowns are properly initialized when DOM is ready
function ensureDropdownsInitialized() {
  // Wait for DOM to be fully ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDropdowns);
  } else {
    initializeDropdowns();
  }
}

function initializeDropdowns() {
  // Small delay to ensure all CSS and other scripts are loaded
  setTimeout(() => {
    setupDropdownEvents();
  }, 100);
}

// Call the initialization
ensureDropdownsInitialized();

// Initialize dropdown debugging (remove in production)
function debugDropdowns() {
  if (typeof console !== 'undefined' && console.log) {
    const dropdowns = document.querySelectorAll('.dropdown');
    console.log('Aquibon Dropdowns initialized:', dropdowns.length);
    
    dropdowns.forEach((dropdown, index) => {
      const toggle = dropdown.querySelector('.dropdown-toggle');
      const menu = dropdown.querySelector('.dropdown-menu');
      console.log(`Dropdown ${index + 1}:`, {
        element: dropdown,
        toggle: toggle,
        menu: menu,
        hasToggle: !!toggle,
        hasMenu: !!menu
      });
    });
  }
}

// Call debug function in development
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  setTimeout(debugDropdowns, 1000);
}

// Setup form validation
function setupFormValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      if (!validateForm(this)) {
        e.preventDefault();
        e.stopPropagation();
      }
      
      this.classList.add('was-validated');
    });
  });
}

// Basic form validation
function validateForm(form) {
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      isValid = false;
      showFieldError(field, 'This field is required');
    } else if (field.type === 'email' && !isValidEmail(field.value)) {
      isValid = false;
      showFieldError(field, 'Please enter a valid email address');
    } else {
      clearFieldError(field);
    }
  });
  
  return isValid;
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show field error
function showFieldError(field, message) {
  clearFieldError(field);
  
  field.classList.add('is-invalid');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'invalid-feedback';
  errorDiv.textContent = message;
  
  field.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(field) {
  field.classList.remove('is-invalid');
  
  const errorDiv = field.parentNode.querySelector('.invalid-feedback');
  if (errorDiv) {
    errorDiv.remove();
  }
}

// Initialize animations
function initializeAnimations() {
  // Intersection Observer for custom animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe animated elements
  const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
  animatedElements.forEach(el => observer.observe(el));
}

// Update animations on scroll
function updateAnimations() {
  // Counter animations
  const counters = document.querySelectorAll('.stat-number');
  
  counters.forEach(counter => {
    if (isElementInViewport(counter) && !counter.classList.contains('animated')) {
      animateCounter(counter);
      counter.classList.add('animated');
    }
  });
}

// Animate counter numbers
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target') || element.textContent.replace(/[^\d]/g, ''));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    
    element.textContent = Math.floor(current).toLocaleString() + (element.textContent.includes('+') ? '+' : '');
  }, 16);
}

// Check if element is in viewport
function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Handle page resize
function handleResize() {
  // Recalculate scroll progress
  updateScrollProgress();
  
  // Reinitialize navigation events for desktop/mobile
  setupNavigationEvents();
}

// Handle page load
function handlePageLoad() {
  // Hide loading states
  document.body.classList.add('loaded');
  
  // Preload critical images
  preloadImages();
  
  // Initialize lazy loading
  initializeLazyLoading();
}

// Preload critical images
function preloadImages() {
  const criticalImages = [
    'assets/images/AquibonLogo.png',
    'assets/images/hero.png',
    'assets/images/logo-lorentz.png'
  ];
  
  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

// Initialize lazy loading for images
function initializeLazyLoading() {
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });
  
  lazyImages.forEach(img => imageObserver.observe(img));
}

// Enhanced navigation functionality for better user experience
function enhanceNavigation() {
  const navbar = document.querySelector('.main-nav');
  const topHeader = document.querySelector('.top-header');
  
  // Hide/show top header on scroll for mobile
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (window.innerWidth <= 768) {
      if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        if (topHeader) {
          topHeader.style.transform = 'translateY(-100%)';
        }
      } else {
        // Scrolling up
        if (topHeader) {
          topHeader.style.transform = 'translateY(0)';
        }
      }
    }
    
    lastScrollTop = scrollTop;
  });
  
  // Active menu item highlighting
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && (currentPath.includes(href) || (currentPath === '/' && href === 'index.html'))) {
      link.classList.add('active');
    }
  });
  
  // Keyboard navigation support
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
  
  dropdownToggles.forEach(toggle => {
    toggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle.click();
      }
    });
  });
}

// Phone number click tracking (for analytics)
function trackPhoneClicks() {
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  
  phoneLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Track phone click event
      if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_call', {
          event_category: 'contact',
          event_label: link.href
        });
      }
    });
  });
}

// WhatsApp click tracking
function trackWhatsAppClicks() {
  const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me"]');
  
  whatsappLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Track WhatsApp click event
      if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
          event_category: 'contact',
          event_label: link.href
        });
      }
    });
  });
}

// Email click tracking
function trackEmailClicks() {
  const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
  
  emailLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Track email click event
      if (typeof gtag !== 'undefined') {
        gtag('event', 'email_click', {
          event_category: 'contact',
          event_label: link.href
        });
      }
    });
  });
}

// Throttle function for performance
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Debounce function for performance
function debounce(func, wait, immediate) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Utility functions
const utils = {
  // Add class with animation
  addClass: function(element, className) {
    if (element) {
      element.classList.add(className);
    }
  },
  
  // Remove class with animation
  removeClass: function(element, className) {
    if (element) {
      element.classList.remove(className);
    }
  },
  
  // Toggle class
  toggleClass: function(element, className) {
    if (element) {
      element.classList.toggle(className);
    }
  },
  
  // Get element height
  getHeight: function(element) {
    return element ? element.offsetHeight : 0;
  },
  
  // Get scroll position
  getScrollTop: function() {
    return window.pageYOffset || document.documentElement.scrollTop;
  },
  
  // Check if device is mobile
  isMobile: function() {
    return window.innerWidth < 768;
  },
  
  // Check if device is tablet
  isTablet: function() {
    return window.innerWidth >= 768 && window.innerWidth < 1024;
  },
  
  // Check if device is desktop
  isDesktop: function() {
    return window.innerWidth >= 1024;
  }
};

// Export for use in other modules
window.AquibonUtils = utils;
