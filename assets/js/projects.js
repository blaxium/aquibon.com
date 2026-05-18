/*
=====================================
AQUIBON WEBSITE - PROJECTS PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Projects page specific functionality
document.addEventListener('DOMContentLoaded', function() {
  initializeProjectsPage();
  initializeProjectFilters();
  initializeProjectStats();
  initializeProjectModals();
  initializeLoadMoreProjects();
  initializeProjectsNavigation();
  initializeProjectsAnimations();
});

// Initialize projects page
function initializeProjectsPage() {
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
  window.addEventListener('scroll', throttleProjects(updateProjectsHeroParallax, 16));
  
  // Track projects page interactions
  trackProjectsPageViews();
}

// Hero parallax effect
function updateProjectsHeroParallax() {
  const heroSection = document.querySelector('.projects-hero-section');
  const heroContent = document.querySelector('.projects-hero-content');
  
  if (!heroSection || !heroContent) return;
  
  const scrolled = window.pageYOffset;
  const heroHeight = heroSection.offsetHeight;
  const parallaxSpeed = 0.5;
  
  if (scrolled <= heroHeight) {
    const yPos = scrolled * parallaxSpeed;
    heroContent.style.transform = `translateY(${yPos}px)`;
  }
}

// Initialize project filtering system
function initializeProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  
  if (filterButtons.length === 0 || projectItems.length === 0) return;
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filter = this.dataset.filter;
      
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Filter projects
      filterProjects(filter, projectItems);
      
      // Track filter usage
      trackProjectFilter(filter);
    });
  });
}

// Filter projects based on category
function filterProjects(filter, projectItems) {
  projectItems.forEach((item, index) => {
    const categories = item.dataset.category ? item.dataset.category.split(' ') : [];
    const shouldShow = filter === 'all' || categories.includes(filter);
    
    if (shouldShow) {
      // Show with animation delay
      setTimeout(() => {
        item.style.display = 'block';
        item.classList.remove('hidden');
        
        // Re-trigger AOS animation
        if (typeof AOS !== 'undefined') {
          AOS.refresh();
        }
      }, index * 100);
    } else {
      // Hide immediately
      item.classList.add('hidden');
      setTimeout(() => {
        if (item.classList.contains('hidden')) {
          item.style.display = 'none';
        }
      }, 300);
    }
  });
}

// Initialize project statistics counters
function initializeProjectStats() {
  const statsNumbers = document.querySelectorAll('.stats-number');
  const statsSection = document.querySelector('.project-stats-section');
  
  if (!statsSection || statsNumbers.length === 0) return;
  
  // Create intersection observer for stats
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateAllProjectStats();
        statsObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });
  
  statsObserver.observe(statsSection);
}

// Animate all project statistics
function animateAllProjectStats() {
  const statsNumbers = document.querySelectorAll('.stats-number');
  
  statsNumbers.forEach((element, index) => {
    setTimeout(() => {
      animateProjectStatCounter(element);
    }, index * 200);
  });
}

// Animate individual stat counter
function animateProjectStatCounter(element) {
  const target = parseInt(element.dataset.target);
  const duration = 2000; // 2 seconds
  const increment = target / (duration / 16); // 60fps
  let current = 0;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    
    // Format the number display
    let displayValue = Math.floor(current);
    if (target >= 100) {
      displayValue = displayValue + '+';
    }
    
    element.textContent = displayValue;
  }, 16);
}

// Initialize project modal functionality
function initializeProjectModals() {
  const modalTriggers = document.querySelectorAll('[data-bs-toggle="modal"]');
  
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const modalId = this.dataset.bsTarget;
      const projectTitle = this.closest('.project-card').querySelector('.project-title').textContent;
      
      // Track modal views
      trackProjectModalView(projectTitle);
    });
  });
  
  // Download tracking
  const downloadLinks = document.querySelectorAll('a[download]');
  downloadLinks.forEach(link => {
    link.addEventListener('click', function() {
      const projectTitle = this.closest('.modal-content, .project-card').querySelector('.project-title, .modal-title').textContent;
      trackProjectDownload(projectTitle);
    });
  });
}

// Initialize load more projects functionality
function initializeLoadMoreProjects() {
  const loadMoreBtn = document.getElementById('loadMoreProjects');
  
  if (!loadMoreBtn) return;
  
  loadMoreBtn.addEventListener('click', function() {
    // In a real implementation, this would load more projects via AJAX
    // For now, we'll simulate loading more projects
    this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Loading...';
    
    setTimeout(() => {
      // Simulate adding more projects
      showMoreProjects();
      this.innerHTML = '<i class="fas fa-plus me-2"></i> Load More Projects';
      
      // Track load more usage
      trackLoadMoreProjects();
    }, 1500);
  });
}

// Simulate showing more projects
function showMoreProjects() {
  // This would typically load real project data
  // For demonstration, we'll show a message
  const gallery = document.getElementById('project-gallery');
  
  if (gallery) {
    const message = document.createElement('div');
    message.className = 'col-12 text-center';
    message.innerHTML = `
      <div class="alert alert-info" role="alert">
        <i class="fas fa-info-circle me-2"></i>
        More projects will be loaded here. In a real implementation, 
        this would fetch additional project data from the server.
      </div>
    `;
    
    gallery.appendChild(message);
    
    // Remove message after 3 seconds
    setTimeout(() => {
      if (message.parentNode) {
        message.parentNode.removeChild(message);
      }
    }, 3000);
  }
}

// Initialize projects page navigation
function initializeProjectsNavigation() {
  // Highlight active section in navigation
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === 'projects.html' || 
        link.classList.contains('active')) {
      link.classList.add('active');
    }
  });
  
  // Setup smooth scrolling for internal anchors
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize projects page animations
function initializeProjectsAnimations() {
  // Enhanced hover effects for project cards
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      // Add subtle animation to metrics
      const metrics = this.querySelectorAll('.metric');
      metrics.forEach((metric, index) => {
        setTimeout(() => {
          metric.style.transform = 'translateY(-2px)';
        }, index * 50);
      });
    });
    
    card.addEventListener('mouseleave', function() {
      // Reset metrics animation
      const metrics = this.querySelectorAll('.metric');
      metrics.forEach(metric => {
        metric.style.transform = 'translateY(0)';
      });
    });
  });
  
  // Testimonial cards rotation effect
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px) rotateY(2deg)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) rotateY(0deg)';
    });
  });
}

// Track projects page views for analytics
function trackProjectsPageViews() {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'page_view', {
      page_title: 'Projects Portfolio',
      page_location: window.location.href
    });
  }
  
  console.log('Projects page viewed');
}

// Track project filter usage
function trackProjectFilter(filter) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'filter_projects', {
      event_category: 'Projects',
      event_label: filter
    });
  }
  
  console.log(`Project filter used: ${filter}`);
}

// Track project modal views
function trackProjectModalView(projectTitle) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'view_project_details', {
      event_category: 'Projects',
      event_label: projectTitle
    });
  }
  
  console.log(`Project modal viewed: ${projectTitle}`);
}

// Track project downloads
function trackProjectDownload(projectTitle) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'download_project_info', {
      event_category: 'Projects',
      event_label: projectTitle
    });
  }
  
  console.log(`Project download: ${projectTitle}`);
}

// Track load more projects usage
function trackLoadMoreProjects() {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'load_more_projects', {
      event_category: 'Projects'
    });
  }
  
  console.log('Load more projects clicked');
}

// Throttle function for performance optimization
function throttleProjects(func, limit) {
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

// Initialize contact form tracking for CTA buttons
function initializeCTATracking() {
  const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
  
  ctaButtons.forEach(button => {
    button.addEventListener('click', function() {
      const buttonText = this.textContent.trim();
      trackCTAClick(buttonText);
    });
  });
}

// Track CTA button clicks
function trackCTAClick(buttonText) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'cta_click', {
      event_category: 'Projects',
      event_label: buttonText
    });
  }
  
  console.log(`CTA clicked: ${buttonText}`);
}

// Initialize search functionality (for future enhancement)
function initializeProjectSearch() {
  const searchInput = document.getElementById('projectSearch');
  
  if (!searchInput) return;
  
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase().trim();
    const projectItems = document.querySelectorAll('.project-item');
    
    projectItems.forEach(item => {
      const title = item.querySelector('.project-title').textContent.toLowerCase();
      const description = item.querySelector('.project-description').textContent.toLowerCase();
      const location = item.querySelector('.project-location').textContent.toLowerCase();
      
      const matches = title.includes(searchTerm) || 
                     description.includes(searchTerm) || 
                     location.includes(searchTerm);
      
      if (matches || searchTerm === '') {
        item.style.display = 'block';
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
        item.style.display = 'none';
      }
    });
    
    // Track search usage
    if (searchTerm.length > 2) {
      trackProjectSearch(searchTerm);
    }
  });
}

// Track project search usage
function trackProjectSearch(searchTerm) {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'search_projects', {
      event_category: 'Projects',
      event_label: searchTerm
    });
  }
  
  console.log(`Project search: ${searchTerm}`);
}

// Initialize all tracking on page load
window.addEventListener('load', function() {
  initializeCTATracking();
  
  // Initialize any additional features
  if (document.getElementById('projectSearch')) {
    initializeProjectSearch();
  }
});

// Export projects functions for testing and external use
window.AquibonProjects = {
  initializeProjectFilters,
  filterProjects,
  animateProjectStatCounter,
  trackProjectFilter,
  trackProjectModalView,
  trackProjectDownload
};

// Initialize testimonials carousel (if needed)
function initializeTestimonialsCarousel() {
  // This could be enhanced with a carousel library like Swiper.js
  const testimonials = document.querySelectorAll('.testimonial-card');
  
  if (testimonials.length > 3) {
    // Initialize carousel for better UX on mobile
    // Implementation would depend on chosen carousel library
    console.log('Testimonials carousel ready for implementation');
  }
}

// Initialize project image lazy loading enhancement
function initializeProjectImageLazyLoading() {
  const projectImages = document.querySelectorAll('.project-image img');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        
        // Add loading animation
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        // Simulate image loading
        setTimeout(() => {
          img.style.opacity = '1';
        }, 100);
        
        imageObserver.unobserve(img);
      }
    });
  }, {
    threshold: 0.1
  });
  
  projectImages.forEach(img => {
    imageObserver.observe(img);
  });
}

// Call enhanced features
document.addEventListener('DOMContentLoaded', function() {
  initializeTestimonialsCarousel();
  initializeProjectImageLazyLoading();
});
