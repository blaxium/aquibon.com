/*
=====================================
AQUIBON WEBSITE - HOMEPAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Homepage specific functionality
document.addEventListener('DOMContentLoaded', function() {
  initializeHeroSection();
  initializeStatsCounters();
  initializeServiceCards();
  initializePartnersSection();
  initializeContactMap();
  initializeHomepageNavigation();
  initializeProductsSection();
  initializeProductAnimations();
});

// Initialize hero section
function initializeHeroSection() {
  const heroVideo = document.querySelector('.hero-video');
  const heroSlider = document.querySelector('.hero-slider');
  
  // Setup video autoplay and loop
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.autoplay = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;
    
    // Ensure video plays on mobile devices
    heroVideo.addEventListener('loadedmetadata', function() {
      this.play().catch(e => {
        console.log('Video autoplay prevented:', e);
        // Fallback to static background if video fails
        this.style.display = 'none';
      });
    });
  }
  
  // Initialize hero text slider if needed
  if (heroSlider) {
    initializeHeroSlider();
  }
  
  // Add parallax effect to hero content
  window.addEventListener('scroll', throttleHero(updateHeroParallax, 16));
}

// Initialize hero text slider
function initializeHeroSlider() {
  const slides = [
    {
      title: "Empowering Zimbabwe Through Sustainable Water & Solar Solutions",
      subtitle: "Your trusted partner for borehole drilling, solar installations, and irrigation systems across Zimbabwe and beyond"
    },
    {
      title: "Professional Borehole Drilling Services",
      subtitle: "Expert water source solutions with modern equipment and proven techniques for reliable water access"
    }
  ];
  
  let currentSlide = 0;
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  
  if (!heroTitle || !heroSubtitle) return;
  
  // Auto-advance slides
  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateHeroSlide(slides[currentSlide]);
  }, 8000);
  
  function updateHeroSlide(slide) {
    // Fade out
    heroTitle.style.opacity = '0';
    heroSubtitle.style.opacity = '0';
    
    setTimeout(() => {
      // Update text
      heroTitle.textContent = slide.title;
      heroSubtitle.textContent = slide.subtitle;
      
      // Fade in
      heroTitle.style.opacity = '1';
      heroSubtitle.style.opacity = '1';
    }, 500);
  }
}

// Hero parallax effect
function updateHeroParallax() {
  const heroContent = document.querySelector('.hero-content');
  if (!heroContent) return;
  
  const scrolled = window.pageYOffset;
  const parallax = scrolled * 0.3;
  
  heroContent.style.transform = `translateY(${parallax}px)`;
}

// Initialize statistics counters
function initializeStatsCounters() {
  // Observer for when stats section comes into view
  const statsSection = document.querySelector('.stats-grid');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          animateAllStats();
          entry.target.classList.add('animated');
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
  }
}

// Animate all statistics
function animateAllStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach((element, index) => {
    setTimeout(() => {
      animateStatCounter(element);
    }, index * 200);
  });
}

// Animate individual stat counter
function animateStatCounter(element) {
  const target = parseInt(element.getAttribute('data-target') || element.textContent.replace(/[^\d]/g, ''));
  const suffix = element.getAttribute('data-suffix') || '';
  const prefix = element.getAttribute('data-prefix') || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    
    element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
  }, 16);
  
  // Add pulsing animation
  element.style.animation = 'pulse 0.6s ease-in-out';
}

// Initialize service cards interactions
function initializeServiceCards() {
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
    // Add hover sound effect (optional)
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
    
    // Add click tracking
    card.addEventListener('click', function() {
      const serviceName = this.querySelector('.service-title').textContent;
      trackServiceClick(serviceName);
    });
  });
}

// Initialize partners section
function initializePartnersSection() {
  const partnerCards = document.querySelectorAll('.partner-card');
  
  partnerCards.forEach(card => {
    const logo = card.querySelector('.partner-logo');
    
    if (logo) {
      // Add loading state
      logo.addEventListener('load', function() {
        this.style.opacity = '1';
      });
      
      // Error handling for images
      logo.addEventListener('error', function() {
        this.src = 'assets/images/placeholder.jpg';
      });
    }
  });
}

// Initialize contact map
function initializeContactMap() {
  const mapContainer = document.querySelector('.map-container');
  if (!mapContainer) return;
  
  // Google Maps iframe setup
  const mapSrc = 'https://maps.app.goo.gl/kFKUyofQb4DgJnTV9';
  const iframe = mapContainer.querySelector('iframe');
  
  if (iframe) {
    // Add loading state
    iframe.addEventListener('load', function() {
      this.style.opacity = '1';
    });
  }
  
  // Contact form handling
  const contactForms = document.querySelectorAll('.contact-form');
  contactForms.forEach(form => {
    form.addEventListener('submit', handleContactFormSubmit);
  });
}

// Handle contact form submission
function handleContactFormSubmit(e) {
  e.preventDefault();
  
  const form = e.target;
  const formData = new FormData(form);
  const submitBtn = form.querySelector('button[type="submit"]');
  
  // Show loading state
  if (submitBtn) {
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
  }
  
  // Simulate form submission (replace with actual endpoint)
  setTimeout(() => {
    showSuccessMessage('Thank you! Your message has been sent successfully.');
    form.reset();
    
    if (submitBtn) {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }, 2000);
}

// Show success message
function showSuccessMessage(message) {
  const alertDiv = document.createElement('div');
  alertDiv.className = 'alert alert-success alert-dismissible fade show';
  alertDiv.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
  
  const form = document.querySelector('.contact-form');
  if (form) {
    form.parentNode.insertBefore(alertDiv, form);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      alertDiv.remove();
    }, 5000);
  }
}

// Track service clicks for analytics
function trackServiceClick(serviceName) {
  // Google Analytics event tracking (when implemented)
  if (typeof gtag !== 'undefined') {
    gtag('event', 'service_click', {
      'service_name': serviceName,
      'page_location': window.location.href
    });
  }
  
  console.log('Service clicked:', serviceName);
}

// Phone number click tracking
function initializePhoneTracking() {
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  
  phoneLinks.forEach(link => {
    link.addEventListener('click', function() {
      const phoneNumber = this.href.replace('tel:', '');
      trackPhoneClick(phoneNumber);
    });
  });
}

// Track phone clicks
function trackPhoneClick(phoneNumber) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'phone_click', {
      'phone_number': phoneNumber,
      'page_location': window.location.href
    });
  }
  
  console.log('Phone clicked:', phoneNumber);
}

// Initialize WhatsApp tracking
function initializeWhatsAppTracking() {
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]');
  
  whatsappLinks.forEach(link => {
    link.addEventListener('click', function() {
      trackWhatsAppClick();
    });
  });
}

// Track WhatsApp clicks
function trackWhatsAppClick() {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'whatsapp_click', {
      'page_location': window.location.href
    });
  }
  
  console.log('WhatsApp clicked');
}

// Initialize social media tracking
function initializeSocialTracking() {
  const socialLinks = document.querySelectorAll('.social-links a, .footer-social a');
  
  socialLinks.forEach(link => {
    link.addEventListener('click', function() {
      const platform = getSocialPlatform(this.href);
      trackSocialClick(platform);
    });
  });
}

// Get social media platform from URL
function getSocialPlatform(url) {
  if (url.includes('facebook')) return 'facebook';
  if (url.includes('twitter')) return 'twitter';
  if (url.includes('linkedin')) return 'linkedin';
  if (url.includes('instagram')) return 'instagram';
  if (url.includes('youtube')) return 'youtube';
  return 'other';
}

// Track social media clicks
function trackSocialClick(platform) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'social_click', {
      'platform': platform,
      'page_location': window.location.href
    });
  }
  
  console.log('Social clicked:', platform);
}

// Throttle function specifically for hero animations
function throttleHero(func, limit) {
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

// Navigation specific functionality for homepage
function initializeHomepageNavigation() {
  // Set active navigation for homepage
  const homeNavLink = document.querySelector('.nav-link[href="index.html"]');
  if (homeNavLink) {
    homeNavLink.classList.add('active');
  }
  
  // Initialize homepage specific animations
  initializeHomepageAnimations();
  
  // Initialize call-to-action tracking
  initializeCTATracking();
  
  // Highlight active section in navigation
  highlightActiveSection();
}

// Homepage specific animations
function initializeHomepageAnimations() {
  // Stagger animation for navigation items
  const navItems = document.querySelectorAll('.navbar-nav .nav-item');
  navItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
  });
  
  // Enhanced logo animation
  const logo = document.querySelector('.navbar-brand__logo');
  if (logo) {
    logo.addEventListener('mouseenter', () => {
      logo.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    logo.addEventListener('mouseleave', () => {
      logo.style.transform = 'scale(1) rotate(0deg)';
    });
  }
}

// Track CTA button clicks
function initializeCTATracking() {
  const ctaButtons = document.querySelectorAll('.navbar-cta .btn');
  
  ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const buttonText = this.textContent.trim();
      
      // Track CTA click event
      if (typeof gtag !== 'undefined') {
        gtag('event', 'cta_click', {
          event_category: 'engagement',
          event_label: buttonText,
          event_location: 'header'
        });
      }
      
      // Add visual feedback
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
}

// Highlight active section in navigation
function highlightActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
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

// Initialize products section interactions
function initializeProductsSection() {
  // Product category hover effects
  const productCategories = document.querySelectorAll('.product-category');
  
  productCategories.forEach(category => {
    // Add smooth hover animations
    category.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    category.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
  
  // Product item interactions
  const productItems = document.querySelectorAll('.product-item');
  
  productItems.forEach(item => {
    item.addEventListener('click', function() {
      // Add click feedback
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
  
  // Brand logo interactions
  const brandItems = document.querySelectorAll('.brand-item');
  
  brandItems.forEach(brand => {
    brand.addEventListener('mouseenter', function() {
      const logo = this.querySelector('.brand-logo');
      if (logo) {
        logo.style.transform = 'scale(1.1)';
      }
    });
    
    brand.addEventListener('mouseleave', function() {
      const logo = this.querySelector('.brand-logo');
      if (logo) {
        logo.style.transform = 'scale(1)';
      }
    });
  });
  
  // Smooth scroll to products section
  const productsLinks = document.querySelectorAll('a[href="#products"]');
  
  productsLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const productsSection = document.getElementById('products');
      if (productsSection) {
        productsSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize product category animations on scroll
function initializeProductAnimations() {
  // Intersection Observer for product categories
  const productObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        
        // Stagger animation for product items
        const productItems = entry.target.querySelectorAll('.product-item');
        productItems.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, index * 100);
        });
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // Observe product categories
  const productCategories = document.querySelectorAll('.product-category');
  productCategories.forEach(category => {
    productObserver.observe(category);
    
    // Set initial state for product items
    const productItems = category.querySelectorAll('.product-item');
    productItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
  });
}

// Initialize product search/filter functionality (for future enhancement)
function initializeProductSearch() {
  // This can be expanded later for product filtering
  const searchInput = document.querySelector('.product-search');
  const productItems = document.querySelectorAll('.product-item');
  
  if (searchInput && productItems.length > 0) {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      
      productItems.forEach(item => {
        const title = item.querySelector('h4').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
          item.style.display = 'block';
          item.style.opacity = '1';
        } else {
          item.style.display = 'none';
          item.style.opacity = '0';
        }
      });
    });
  }
}

// Initialize all tracking on page load
window.addEventListener('load', function() {
  initializePhoneTracking();
  initializeWhatsAppTracking();
  initializeSocialTracking();
});

// Initialize scroll indicator functionality
const scrollIndicator = document.querySelector('.hero-scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      // Smooth scroll to the next section (services section)
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
    
    // Add keyboard accessibility
    scrollIndicator.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
    
    // Make it focusable
    scrollIndicator.setAttribute('tabindex', '0');
    scrollIndicator.setAttribute('role', 'button');
    scrollIndicator.setAttribute('aria-label', 'Scroll to next section');
  }

// Export homepage functions for testing
window.AquibonHomepage = {
  initializeHeroSection,
  initializeStatsCounters,
  animateStatCounter,
  trackServiceClick,
  trackPhoneClick,
  trackWhatsAppClick,
  trackSocialClick
};
