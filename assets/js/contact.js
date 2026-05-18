/*
=====================================
AQUIBON WEBSITE - CONTACT PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Contact page specific functionality
document.addEventListener('DOMContentLoaded', function() {
  initializeContactPage();
  initializeContactForm();
  initializeContactTracking();
  initializeMapInteractions();
  initializeScrollAnimations();
  initializeContactNavigation();
});

// Initialize contact page
function initializeContactPage() {
  // Setup hero scroll indicator
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function(e) {
      e.preventDefault();
      const contactMethods = document.querySelector('.contact-methods-section');
      if (contactMethods) {
        contactMethods.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }
  
  // Initialize parallax effect for hero section
  window.addEventListener('scroll', throttleContact(updateContactHeroParallax, 16));
  
  // Track contact page views
  trackContactPageViews();
}

// Hero parallax effect
function updateContactHeroParallax() {
  const heroSection = document.querySelector('.contact-hero-section');
  const heroContent = document.querySelector('.contact-hero-content');
  
  if (!heroSection || !heroContent) return;
  
  const scrolled = window.pageYOffset;
  const heroHeight = heroSection.offsetHeight;
  const scrollPercent = scrolled / heroHeight;
  
  if (scrollPercent <= 1) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    heroContent.style.opacity = 1 - scrollPercent * 0.5;
  }
}

// Initialize contact form functionality
function initializeContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;
  
  // Form submission handler
  contactForm.addEventListener('submit', handleContactFormSubmit);
  
  // Real-time validation
  const formControls = contactForm.querySelectorAll('.form-control, .form-select');
  formControls.forEach(control => {
    control.addEventListener('blur', function() {
      validateField(this);
    });
    
    control.addEventListener('input', function() {
      clearFieldError(this);
    });
  });
  
  // Auto-format phone number
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
      formatPhoneNumber(e.target);
    });
  }
  
  // Character counter for message field
  const messageField = document.getElementById('message');
  if (messageField) {
    addCharacterCounter(messageField);
  }
}

// Handle contact form submission
function handleContactFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const formData = new FormData(form);
  const isValid = validateContactForm(form);
  
  if (!isValid) {
    showFormError('Please correct the highlighted fields and try again.');
    return;
  }
  
  // Show loading state
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = submitButton.innerHTML;
  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitButton.disabled = true;
  
  // Simulate form submission (replace with actual API call)
  setTimeout(() => {
    // Track form submission
    trackContactFormSubmission(formData);
    
    // Show success message
    showFormSuccess('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.');
    
    // Reset form
    form.reset();
    clearAllFieldErrors(form);
    
    // Restore button
    submitButton.innerHTML = originalText;
    submitButton.disabled = false;
    
    // Scroll to success message
    const successMessage = document.querySelector('.form-success-message');
    if (successMessage) {
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 2000);
}

// Validate entire contact form
function validateContactForm(form) {
  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');
  
  requiredFields.forEach(field => {
    if (!validateField(field)) {
      isValid = false;
    }
  });
  
  return isValid;
}

// Validate individual field
function validateField(field) {
  const value = field.value.trim();
  const fieldType = field.type;
  const fieldName = field.name;
  
  // Clear previous errors
  clearFieldError(field);
  
  // Check if required field is empty
  if (field.required && !value) {
    showFieldError(field, `${getFieldLabel(field)} is required.`);
    return false;
  }
  
  // Skip validation if field is empty and not required
  if (!value && !field.required) {
    return true;
  }
  
  // Email validation
  if (fieldType === 'email' || fieldName === 'email') {
    if (!isValidEmail(value)) {
      showFieldError(field, 'Please enter a valid email address.');
      return false;
    }
  }
  
  // Phone validation
  if (fieldName === 'phone') {
    if (!isValidPhone(value)) {
      showFieldError(field, 'Please enter a valid phone number.');
      return false;
    }
  }
  
  // Name validation
  if (fieldName === 'firstName' || fieldName === 'lastName') {
    if (value.length < 2) {
      showFieldError(field, `${getFieldLabel(field)} must be at least 2 characters.`);
      return false;
    }
  }
  
  // Message validation
  if (fieldName === 'message') {
    if (value.length < 10) {
      showFieldError(field, 'Message must be at least 10 characters.');
      return false;
    }
  }
  
  return true;
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Phone validation (supports various formats)
function isValidPhone(phone) {
  const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Format phone number as user types
function formatPhoneNumber(input) {
  let value = input.value.replace(/\D/g, '');
  
  // Add Zimbabwe country code if not present
  if (value.length > 0 && !value.startsWith('263')) {
    if (value.startsWith('0')) {
      value = '263' + value.substring(1);
    }
  }
  
  // Format the number
  if (value.length > 3) {
    if (value.startsWith('263')) {
      value = '+263 ' + value.substring(3);
      if (value.length > 8) {
        value = value.substring(0, 8) + ' ' + value.substring(8);
      }
      if (value.length > 12) {
        value = value.substring(0, 12) + ' ' + value.substring(12);
      }
    }
  }
  
  input.value = value;
}

// Add character counter to textarea
function addCharacterCounter(textarea) {
  const maxLength = 500;
  const counter = document.createElement('div');
  counter.className = 'character-counter';
  counter.style.cssText = 'text-align: right; font-size: 0.875rem; color: var(--text-gray); margin-top: 0.25rem;';
  
  const updateCounter = () => {
    const remaining = maxLength - textarea.value.length;
    counter.textContent = `${remaining} characters remaining`;
    counter.style.color = remaining < 50 ? '#dc3545' : 'var(--text-gray)';
  };
  
  textarea.setAttribute('maxlength', maxLength);
  textarea.parentNode.appendChild(counter);
  textarea.addEventListener('input', updateCounter);
  updateCounter();
}

// Get field label text
function getFieldLabel(field) {
  const label = document.querySelector(`label[for="${field.id}"]`);
  return label ? label.textContent.replace('*', '').trim() : field.name;
}

// Show field error
function showFieldError(field, message) {
  field.classList.add('is-invalid');
  let feedback = field.parentNode.querySelector('.invalid-feedback');
  if (!feedback) {
    feedback = document.createElement('div');
    feedback.className = 'invalid-feedback';
    field.parentNode.appendChild(feedback);
  }
  feedback.textContent = message;
}

// Clear field error
function clearFieldError(field) {
  field.classList.remove('is-invalid');
  const feedback = field.parentNode.querySelector('.invalid-feedback');
  if (feedback) {
    feedback.textContent = '';
  }
}

// Clear all field errors
function clearAllFieldErrors(form) {
  const invalidFields = form.querySelectorAll('.is-invalid');
  invalidFields.forEach(field => clearFieldError(field));
}

// Show form success message
function showFormSuccess(message) {
  // Remove existing messages
  removeFormMessages();
  
  const successDiv = document.createElement('div');
  successDiv.className = 'alert alert-success form-success-message';
  successDiv.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <strong>Success!</strong> ${message}
  `;
  
  const form = document.getElementById('contactForm');
  form.parentNode.insertBefore(successDiv, form);
  
  // Auto-remove after 10 seconds
  setTimeout(() => {
    successDiv.remove();
  }, 10000);
}

// Show form error message
function showFormError(message) {
  // Remove existing messages
  removeFormMessages();
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'alert alert-danger form-error-message';
  errorDiv.innerHTML = `
    <i class="fas fa-exclamation-triangle"></i>
    <strong>Error:</strong> ${message}
  `;
  
  const form = document.getElementById('contactForm');
  form.parentNode.insertBefore(errorDiv, form);
  
  // Auto-remove after 8 seconds
  setTimeout(() => {
    errorDiv.remove();
  }, 8000);
}

// Remove form messages
function removeFormMessages() {
  const messages = document.querySelectorAll('.form-success-message, .form-error-message');
  messages.forEach(message => message.remove());
}

// Initialize contact tracking
function initializeContactTracking() {
  // Track phone clicks
  const phoneLinks = document.querySelectorAll('.phone-link');
  phoneLinks.forEach(link => {
    link.addEventListener('click', function() {
      const phoneNumber = this.textContent.trim();
      trackPhoneClick(phoneNumber, 'contact-page');
    });
  });
  
  // Track email clicks
  const emailLinks = document.querySelectorAll('.email-link');
  emailLinks.forEach(link => {
    link.addEventListener('click', function() {
      const email = this.textContent.trim();
      trackEmailClick(email, 'contact-page');
    });
  });
  
  // Track WhatsApp clicks
  const whatsappLinks = document.querySelectorAll('.whatsapp-link');
  whatsappLinks.forEach(link => {
    link.addEventListener('click', function() {
      trackWhatsAppClick('contact-page');
    });
  });
  
  // Track emergency contact clicks
  const emergencyLinks = document.querySelectorAll('.emergency-link');
  emergencyLinks.forEach(link => {
    link.addEventListener('click', function() {
      trackEmergencyContact();
    });
  });
  
  // Track map interactions
  const mapContainer = document.querySelector('.map-container');
  if (mapContainer) {
    mapContainer.addEventListener('click', function() {
      trackMapInteraction();
    });
  }
  
  // Track directions clicks
  const directionsLinks = document.querySelectorAll('a[href*="maps.google.com"]');
  directionsLinks.forEach(link => {
    link.addEventListener('click', function() {
      trackDirectionsClick();
    });
  });
}

// Initialize map interactions
function initializeMapInteractions() {
  const mapContainer = document.querySelector('.contact-map');
  if (!mapContainer) return;
  
  // Add hover effects
  mapContainer.addEventListener('mouseenter', function() {
    this.style.cursor = 'pointer';
  });
  
  // Prevent iframe from capturing scroll on mobile
  const iframe = mapContainer.querySelector('iframe');
  if (iframe) {
    iframe.addEventListener('load', function() {
      // Add click overlay for mobile
      if (window.innerWidth <= 768) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 5;
          cursor: pointer;
        `;
        overlay.addEventListener('click', function() {
          const mapsUrl = iframe.src.replace('/embed?', '/maps?');
          window.open(mapsUrl, '_blank');
        });
        mapContainer.style.position = 'relative';
        mapContainer.appendChild(overlay);
      }
    });
  }
}

// Initialize scroll animations
function initializeScrollAnimations() {
  // Animate contact cards on scroll
  const contactCards = document.querySelectorAll('.contact-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.transform = 'translateY(0)';
          entry.target.style.opacity = '1';
        }, index * 100);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '50px'
  });
  
  contactCards.forEach(card => {
    card.style.transform = 'translateY(30px)';
    card.style.opacity = '0';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
}

// Initialize contact page navigation
function initializeContactNavigation() {
  // Smooth scroll to form sections
  const formLinks = document.querySelectorAll('a[href="#contact-forms"]');
  formLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector('#contact-forms');
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Update active navigation state
  window.addEventListener('scroll', throttleContact(updateContactNavigation, 100));
}

// Update contact navigation state
function updateContactNavigation() {
  const sections = document.querySelectorAll('section[id], section[class*="section"]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 200;
    if (pageYOffset >= sectionTop) {
      current = section.id || section.className.split(' ')[0];
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === 'contact.html' || 
        link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// Tracking functions
function trackContactPageViews() {
  if (typeof gtag === 'function') {
    gtag('event', 'page_view', {
      page_title: 'Contact Page',
      page_location: window.location.href
    });
  }
  console.log('Contact page viewed');
}

function trackContactFormSubmission(formData) {
  const serviceType = formData.get('serviceType');
  const location = formData.get('location');
  
  if (typeof gtag === 'function') {
    gtag('event', 'form_submit', {
      event_category: 'Contact',
      event_label: serviceType,
      custom_parameter_1: location
    });
  }
  console.log('Contact form submitted:', { serviceType, location });
}

function trackPhoneClick(phoneNumber, source) {
  if (typeof gtag === 'function') {
    gtag('event', 'phone_click', {
      event_category: 'Contact',
      event_label: phoneNumber,
      custom_parameter_1: source
    });
  }
  console.log('Phone clicked:', phoneNumber, 'from', source);
}

function trackEmailClick(email, source) {
  if (typeof gtag === 'function') {
    gtag('event', 'email_click', {
      event_category: 'Contact',
      event_label: email,
      custom_parameter_1: source
    });
  }
  console.log('Email clicked:', email, 'from', source);
}

function trackWhatsAppClick(source) {
  if (typeof gtag === 'function') {
    gtag('event', 'whatsapp_click', {
      event_category: 'Contact',
      event_label: 'WhatsApp',
      custom_parameter_1: source
    });
  }
  console.log('WhatsApp clicked from', source);
}

function trackEmergencyContact() {
  if (typeof gtag === 'function') {
    gtag('event', 'emergency_contact', {
      event_category: 'Contact',
      event_label: 'Emergency Hotline'
    });
  }
  console.log('Emergency contact clicked');
}

function trackMapInteraction() {
  if (typeof gtag === 'function') {
    gtag('event', 'map_interaction', {
      event_category: 'Contact',
      event_label: 'Office Location Map'
    });
  }
  console.log('Map interaction tracked');
}

function trackDirectionsClick() {
  if (typeof gtag === 'function') {
    gtag('event', 'directions_click', {
      event_category: 'Contact',
      event_label: 'Get Directions'
    });
  }
  console.log('Directions clicked');
}

// Throttle function for contact page
function throttleContact(func, limit) {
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

// Initialize contact tracking when page loads
window.addEventListener('load', function() {
  // Track page load time
  const loadTime = performance.now();
  console.log('Contact page loaded in:', Math.round(loadTime), 'ms');
  
  // Track user interactions
  document.addEventListener('click', function(e) {
    const target = e.target;
    
    // Track CTA button clicks
    if (target.classList.contains('btn') && target.textContent.includes('Call')) {
      if (typeof gtag === 'function') {
        gtag('event', 'cta_click', {
          event_category: 'Contact',
          event_label: 'Call Now Button'
        });
      }
    }
  });
});

// Export contact functions for testing
window.AquibonContact = {
  initializeContactForm,
  validateContactForm,
  validateField,
  trackContactFormSubmission,
  trackPhoneClick,
  trackEmailClick,
  trackWhatsAppClick,
  isValidEmail,
  isValidPhone
};

// Handle page visibility changes for analytics
document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === 'hidden') {
    // Track time spent on page
    const timeSpent = performance.now();
    console.log('Time spent on contact page:', Math.round(timeSpent / 1000), 'seconds');
  }
});

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', function() {
  // Add skip links for form sections
  const skipToForm = document.createElement('a');
  skipToForm.href = '#contact-forms';
  skipToForm.className = 'skip-link';
  skipToForm.textContent = 'Skip to contact form';
  skipToForm.style.cssText = `
    position: absolute;
    left: -9999px;
    z-index: 999;
    padding: 8px 16px;
    background: var(--primary-green);
    color: white;
    text-decoration: none;
  `;
  skipToForm.addEventListener('focus', function() {
    this.style.left = '10px';
    this.style.top = '10px';
  });
  skipToForm.addEventListener('blur', function() {
    this.style.left = '-9999px';
  });
  
  document.body.insertBefore(skipToForm, document.body.firstChild);
  
  // Announce form submission results to screen readers
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.setAttribute('aria-atomic', 'true');
  announcer.className = 'sr-only';
  document.body.appendChild(announcer);
  
  // Store reference for use in form submission
  window.accessibilityAnnouncer = announcer;
});
