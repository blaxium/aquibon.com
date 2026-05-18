/*
=====================================
AQUIBON WEBSITE - ABOUT PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// About page specific functionality
document.addEventListener('DOMContentLoaded', function() {
  initializeAboutPage();
  initializeStatsCounters();
  initializeTimelineAnimations();
  initializeTeamCards();
  initializeCertificationCards();
  initializeScrollAnimations();
  initializeAboutNavigation();
});

// Initialize about page
function initializeAboutPage() {
  // Setup hero scroll indicator
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }
  
  // Initialize parallax effect for hero section
  window.addEventListener('scroll', throttleAbout(updateAboutHeroParallax, 16));
  
  // Track about page interactions
  trackAboutPageViews();
}

// Hero parallax effect
function updateAboutHeroParallax() {
  const heroSection = document.querySelector('.about-hero-section');
  const heroContent = document.querySelector('.about-hero-content');
  
  if (!heroSection || !heroContent) return;
  
  const scrolled = window.pageYOffset;
  const heroHeight = heroSection.offsetHeight;
  const parallaxSpeed = 0.5;
  
  if (scrolled <= heroHeight) {
    const yPos = scrolled * parallaxSpeed;
    heroContent.style.transform = `translateY(${yPos}px)`;
  }
}

// Initialize statistics counters
function initializeStatsCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsSection = document.querySelector('.stats-overview');
  
  if (!statsSection || statNumbers.length === 0) return;
  
  // Create intersection observer for stats
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateAllAboutStats();
        statsObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });
  
  statsObserver.observe(statsSection);
}

// Animate all statistics
function animateAllAboutStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach((element, index) => {
    setTimeout(() => {
      animateAboutStatCounter(element);
    }, index * 200);
  });
}

// Animate individual stat counter
function animateAboutStatCounter(element) {
  const target = parseInt(element.getAttribute('data-target') || element.textContent.replace(/[^\d]/g, ''));
  const suffix = element.textContent.includes('+') ? '+' : '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current) + suffix;
  }, 16);
  
  // Add animation class
  element.style.animation = 'countUp 0.6s ease-out';
}

// Initialize timeline animations
function initializeTimelineAnimations() {
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  if (timelineItems.length === 0) return;
  
  // Create intersection observer for timeline items
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        timelineObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });
  
  timelineItems.forEach(item => {
    timelineObserver.observe(item);
  });
}

// Initialize team cards interactions
function initializeTeamCards() {
  const teamCards = document.querySelectorAll('.team-card');
  
  teamCards.forEach(card => {
    const teamImage = card.querySelector('.team-image');
    const teamOverlay = card.querySelector('.team-overlay');
    
    if (teamImage && teamOverlay) {
      // Add hover effects
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
      
      // Track team member views
      card.addEventListener('click', function() {
        const memberName = this.querySelector('h4')?.textContent || 'Unknown';
        trackTeamMemberView(memberName);
      });
    }
  });
}

// Initialize certification cards
function initializeCertificationCards() {
  const certCards = document.querySelectorAll('.certification-card');
  
  certCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
    
    // Track certification clicks
    card.addEventListener('click', function() {
      const certName = this.querySelector('h5')?.textContent || 'Unknown';
      trackCertificationView(certName);
    });
  });
}

// Initialize scroll animations
function initializeScrollAnimations() {
  // Value cards animation
  const valueCards = document.querySelectorAll('.value-card');
  
  const valueObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'slideInUp 0.6s ease-out';
        valueObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.3
  });
  
  valueCards.forEach(card => {
    valueObserver.observe(card);
  });
  
  // Mission and vision cards
  const missionVisionCards = document.querySelectorAll('.mission-card, .vision-card');
  
  const mvObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInScale 0.8s ease-out';
        mvObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.4
  });
  
  missionVisionCards.forEach(card => {
    mvObserver.observe(card);
  });
}

// Initialize about page navigation
function initializeAboutNavigation() {
  // Highlight active section
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;
        updateActiveNavLink(sectionId);
      }
    });
  }, {
    threshold: 0.3
  });
  
  sections.forEach(section => {
    sectionObserver.observe(section);
  });
  
  // Smooth scroll for internal links
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Update active navigation link
function updateActiveNavLink(sectionId) {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${sectionId}`) {
      link.classList.add('active');
    }
  });
}

// Track about page views
function trackAboutPageViews() {
  // Track page view
  if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
      page_title: 'About Us',
      page_location: window.location.href
    });
  }
  
  // Track scroll depth
  let maxScroll = 0;
  window.addEventListener('scroll', throttleAbout(() => {
    const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    if (scrollPercent > maxScroll) {
      maxScroll = scrollPercent;
      
      // Track milestone scrolls
      if (maxScroll >= 25 && maxScroll < 50) {
        trackScrollMilestone('25%');
      } else if (maxScroll >= 50 && maxScroll < 75) {
        trackScrollMilestone('50%');
      } else if (maxScroll >= 75 && maxScroll < 90) {
        trackScrollMilestone('75%');
      } else if (maxScroll >= 90) {
        trackScrollMilestone('90%');
      }
    }
  }, 500));
}

// Track team member views
function trackTeamMemberView(memberName) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'team_member_view', {
      event_category: 'About Page',
      event_label: memberName,
      value: 1
    });
  }
  
  console.log(`Team member viewed: ${memberName}`);
}

// Track certification views
function trackCertificationView(certName) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'certification_view', {
      event_category: 'About Page',
      event_label: certName,
      value: 1
    });
  }
  
  console.log(`Certification viewed: ${certName}`);
}

// Track scroll milestones
function trackScrollMilestone(milestone) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'scroll_milestone', {
      event_category: 'About Page',
      event_label: milestone,
      value: parseInt(milestone)
    });
  }
  
  console.log(`Scroll milestone reached: ${milestone}`);
}

// Track CTA button clicks
function trackAboutCTAClicks() {
  const ctaButtons = document.querySelectorAll('.about-cta-section .btn');
  
  ctaButtons.forEach(button => {
    button.addEventListener('click', function() {
      const buttonText = this.textContent.trim();
      
      if (typeof gtag !== 'undefined') {
        gtag('event', 'cta_click', {
          event_category: 'About Page',
          event_label: buttonText,
          value: 1
        });
      }
      
      console.log(`About CTA clicked: ${buttonText}`);
    });
  });
}

// Initialize contact interactions tracking
function initializeContactTracking() {
  // Track phone number clicks
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(link => {
    link.addEventListener('click', function() {
      const phoneNumber = this.getAttribute('href').replace('tel:', '');
      trackPhoneClick(phoneNumber, 'About Page');
    });
  });
  
  // Track email clicks
  const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
  emailLinks.forEach(link => {
    link.addEventListener('click', function() {
      const email = this.getAttribute('href').replace('mailto:', '');
      trackEmailClick(email, 'About Page');
    });
  });
  
  // Track social media clicks
  const socialLinks = document.querySelectorAll('.social-links a');
  socialLinks.forEach(link => {
    link.addEventListener('click', function() {
      const platform = getSocialPlatform(this.getAttribute('href'));
      trackSocialClick(platform, 'About Page');
    });
  });
}

// Phone click tracking
function trackPhoneClick(phoneNumber, source) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'phone_click', {
      event_category: source,
      event_label: phoneNumber,
      value: 1
    });
  }
  
  console.log(`Phone clicked from ${source}: ${phoneNumber}`);
}

// Email click tracking
function trackEmailClick(email, source) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'email_click', {
      event_category: source,
      event_label: email,
      value: 1
    });
  }
  
  console.log(`Email clicked from ${source}: ${email}`);
}

// Social media click tracking
function trackSocialClick(platform, source) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'social_click', {
      event_category: source,
      event_label: platform,
      value: 1
    });
  }
  
  console.log(`Social media clicked from ${source}: ${platform}`);
}

// Get social media platform from URL
function getSocialPlatform(url) {
  if (url.includes('facebook')) return 'Facebook';
  if (url.includes('twitter')) return 'Twitter';
  if (url.includes('whatsapp') || url.includes('wa.me')) return 'WhatsApp';
  if (url.includes('linkedin')) return 'LinkedIn';
  if (url.includes('instagram')) return 'Instagram';
  if (url.includes('mailto:')) return 'Email';
  return 'Unknown';
}

// Throttle function for about page
function throttleAbout(func, limit) {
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
  initializeContactTracking();
  trackAboutCTAClicks();
});

// Add custom CSS animations
const aboutAnimationStyles = `
  @keyframes countUp {
    0% { transform: scale(0.8); opacity: 0; }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); opacity: 1; }
  }
  
  @keyframes slideInUp {
    0% { transform: translateY(50px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
  
  @keyframes fadeInScale {
    0% { transform: scale(0.9); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
  
  .timeline-item.animate-in {
    animation: slideInUp 0.8s ease-out;
  }
`;

// Inject custom styles
const aboutStyleSheet = document.createElement('style');
aboutStyleSheet.textContent = aboutAnimationStyles;
document.head.appendChild(aboutStyleSheet);

// Export about page functions for testing
window.AquibonAbout = {
  initializeAboutPage,
  initializeStatsCounters,
  animateAboutStatCounter,
  trackTeamMemberView,
  trackCertificationView,
  trackScrollMilestone,
  trackPhoneClick,
  trackEmailClick,
  trackSocialClick
};
