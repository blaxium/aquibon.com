/*
=====================================
AQUIBON WEBSITE - ENGINEERING CONSULTING PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Engineering Consulting page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeEngineeringPage();
    initializeEngineeringStats();
    initializeTimelineAnimations();
    initializeEngineeringHero();
    initializeServiceCards();
    initializePortfolioCards();
    initializeEngineeringNavigation();
    initializeEngineeringAnimations();
    initializeEngineeringTracking();
});

// Initialize engineering consulting page
function initializeEngineeringPage() {
    // Setup hero scroll indicator
    const scrollIndicator = document.querySelector('.engineering-hero-scroll .scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const targetSection = document.querySelector('.service-overview-section');
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Track hero scroll click
                if (typeof trackEngineeringInteraction === 'function') {
                    trackEngineeringInteraction('hero_scroll_click', 'Hero Scroll Indicator');
                }
            }
        });
    }
}

// Hero parallax effect
function updateEngineeringHeroParallax() {
    const hero = document.querySelector('.engineering-hero-section');
    const heroImage = document.querySelector('.engineering-hero-image img');
    
    if (!hero || !heroImage) return;
    
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    heroImage.style.transform = `translate3d(0, ${rate}px, 0)`;
}

// Initialize engineering statistics counters
function initializeEngineeringStats() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateEngineeringStatCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

// Animate all engineering statistics
function animateAllEngineeringStats() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    statNumbers.forEach(stat => {
        if (!stat.classList.contains('counted')) {
            animateEngineeringStatCounter(stat);
            stat.classList.add('counted');
        }
    });
}

// Animate individual stat counter
function animateEngineeringStatCounter(element) {
    const target = parseInt(element.getAttribute('data-count'), 10);
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(target * easeOut);
        
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
            
            // Add completed animation class
            element.style.animation = 'countUp 0.6s ease-out';
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Initialize timeline animations
function initializeTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Track timeline milestone view
                const stepNumber = entry.target.querySelector('.timeline-number')?.textContent;
                if (stepNumber && typeof trackEngineeringInteraction === 'function') {
                    trackEngineeringInteraction('timeline_view', `Step ${stepNumber} Viewed`);
                }
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => observer.observe(item));
}

// Initialize engineering hero functionality
function initializeEngineeringHero() {
    // Hero parallax on scroll
    const heroSection = document.querySelector('.engineering-hero-section');
    if (heroSection) {
        let ticking = false;
        
        function updateParallax() {
            updateEngineeringHeroParallax();
            ticking = false;
        }
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }
}

// Initialize service cards interactions
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('click', function() {
            const serviceName = this.querySelector('h3')?.textContent;
            if (serviceName && typeof trackEngineeringInteraction === 'function') {
                trackEngineeringInteraction('service_card_click', serviceName);
            }
        });
    });
}

// Initialize portfolio cards
function initializePortfolioCards() {
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    portfolioCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectTitle = this.querySelector('h4')?.textContent;
            if (projectTitle && typeof trackEngineeringInteraction === 'function') {
                trackEngineeringInteraction('portfolio_click', projectTitle);
            }
        });
    });
}

// Initialize engineering page navigation
function initializeEngineeringNavigation() {
    // Smooth scrolling for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Track internal navigation
                if (typeof trackEngineeringInteraction === 'function') {
                    trackEngineeringInteraction('internal_navigation', targetId);
                }
            }
        });
    });
    
    // Update active navigation on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    function updateActiveNavLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', throttleEngineering(updateActiveNavLink, 100));
}

// Initialize engineering page animations
function initializeEngineeringAnimations() {
    // Initialize AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out',
            once: true,
            offset: 100
        });
    }
    
    // Custom animations for specific elements
    const qualificationCards = document.querySelectorAll('.qualification-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInScale 0.8s ease-out';
            }
        });
    }, { threshold: 0.2 });
    
    qualificationCards.forEach(card => observer.observe(card));
}

// Initialize engineering page tracking
function initializeEngineeringTracking() {
    // Track page view
    if (typeof trackEngineeringPageView === 'function') {
        trackEngineeringPageView();
    }
    
    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            trackEngineeringCTAClick(buttonText);
        });
    });
    
    // Track contact interactions
    initializeEngineeringContactTracking();
    
    // Track scroll milestones
    initializeEngineeringScrollTracking();
}

// Track engineering page views
function trackEngineeringPageView() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': 'Engineering Consulting Services',
            'page_location': window.location.href,
            'custom_map': {
                'metric1': 'engineering_page_views'
            }
        });
    }
    
    console.log('Engineering page view tracked');
}

// Track engineering interactions
function trackEngineeringInteraction(action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': 'Engineering Page',
            'event_label': label,
            'custom_map': {
                'metric2': 'engineering_interactions'
            }
        });
    }
    
    console.log(`Engineering interaction tracked: ${action} - ${label}`);
}

// Track CTA button clicks
function trackEngineeringCTAClick(buttonText) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            'event_category': 'CTA Button',
            'event_label': buttonText,
            'page_title': 'Engineering Consulting Services'
        });
    }
    
    console.log(`CTA click tracked: ${buttonText}`);
}

// Initialize contact interactions tracking
function initializeEngineeringContactTracking() {
    // Phone number clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            trackEngineeringPhoneClick(phoneNumber, 'Engineering Page');
        });
    });
    
    // Email clicks
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function() {
            const email = this.getAttribute('href').replace('mailto:', '');
            trackEngineeringEmailClick(email, 'Engineering Page');
        });
    });
    
    // WhatsApp clicks
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackEngineeringWhatsAppClick('Engineering Page');
        });
    });
}

// Track phone clicks
function trackEngineeringPhoneClick(phoneNumber, source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_click', {
            'event_category': 'Contact',
            'event_label': `${phoneNumber} from ${source}`,
            'custom_map': {
                'metric3': 'phone_clicks'
            }
        });
    }
    
    console.log(`Phone click tracked: ${phoneNumber} from ${source}`);
}

// Track email clicks
function trackEngineeringEmailClick(email, source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'email_click', {
            'event_category': 'Contact',
            'event_label': `${email} from ${source}`,
            'custom_map': {
                'metric4': 'email_clicks'
            }
        });
    }
    
    console.log(`Email click tracked: ${email} from ${source}`);
}

// Track WhatsApp clicks
function trackEngineeringWhatsAppClick(source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'event_category': 'Contact',
            'event_label': `WhatsApp from ${source}`,
            'custom_map': {
                'metric5': 'whatsapp_clicks'
            }
        });
    }
    
    console.log(`WhatsApp click tracked from ${source}`);
}

// Initialize scroll milestone tracking
function initializeEngineeringScrollTracking() {
    const milestones = [25, 50, 75, 90];
    const trackedMilestones = new Set();
    
    function trackScrollMilestone() {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        
        milestones.forEach(milestone => {
            if (scrollPercent >= milestone && !trackedMilestones.has(milestone)) {
                trackedMilestones.add(milestone);
                
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'scroll_milestone', {
                        'event_category': 'Page Engagement',
                        'event_label': `${milestone}% Engineering Page`,
                        'value': milestone
                    });
                }
                
                console.log(`Scroll milestone tracked: ${milestone}%`);
            }
        });
    }
    
    window.addEventListener('scroll', throttleEngineering(trackScrollMilestone, 500));
}

// Throttle function for engineering page
function throttleEngineering(func, limit) {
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
    // Track page load completion
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_load_complete', {
            'event_category': 'Performance',
            'event_label': 'Engineering Consulting Page',
            'custom_map': {
                'metric6': 'page_loads'
            }
        });
    }
    
    // Initialize performance tracking
    if ('performance' in window) {
        const loadTime = Math.round(performance.timing.loadEventEnd - performance.timing.navigationStart);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_load_time', {
                'event_category': 'Performance',
                'event_label': 'Engineering Page Load Time',
                'value': loadTime
            });
        }
        
        console.log(`Engineering page load time: ${loadTime}ms`);
    }
});

// Add custom CSS animations
const engineeringAnimationStyles = `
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
  
  .qualification-card:hover .qualification-icon {
    animation: pulse 0.6s ease-in-out;
  }
  
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.15); }
    100% { transform: scale(1.1); }
  }
`;

// Inject custom styles
const engineeringStyleSheet = document.createElement('style');
engineeringStyleSheet.textContent = engineeringAnimationStyles;
document.head.appendChild(engineeringStyleSheet);

// Export engineering functions for testing and external use
window.AquibonEngineering = {
    initializeEngineeringStats,
    animateEngineeringStatCounter,
    trackEngineeringInteraction,
    trackEngineeringPhoneClick,
    trackEngineeringEmailClick,
    trackEngineeringWhatsAppClick,
    trackEngineeringCTAClick
};

// Enhanced features initialization
document.addEventListener('DOMContentLoaded', function() {
    // Initialize advanced animations
    initializeAdvancedEngineeringAnimations();
    
    // Initialize methodology hover effects
    initializeMethodologyHoverEffects();
    
    // Initialize qualification card interactions
    initializeQualificationCardInteractions();
});

// Initialize advanced animations
function initializeAdvancedEngineeringAnimations() {
    // Stagger animation for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Parallax effect for methodology section
    const methodologySection = document.querySelector('.methodology-section');
    if (methodologySection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.1;
            methodologySection.style.transform = `translate3d(0, ${rate}px, 0)`;
        });
    }
}

// Initialize methodology hover effects
function initializeMethodologyHoverEffects() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        const content = item.querySelector('.timeline-content');
        const number = item.querySelector('.timeline-number');
        
        item.addEventListener('mouseenter', function() {
            content.style.transform = 'scale(1.02)';
            number.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        item.addEventListener('mouseleave', function() {
            content.style.transform = 'scale(1)';
            number.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Initialize qualification card interactions
function initializeQualificationCardInteractions() {
    const qualificationCards = document.querySelectorAll('.qualification-card');
    
    qualificationCards.forEach(card => {
        card.addEventListener('click', function() {
            const qualification = this.querySelector('h4')?.textContent;
            if (qualification && typeof trackEngineeringInteraction === 'function') {
                trackEngineeringInteraction('qualification_view', qualification);
            }
            
            // Add visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-8px)';
            }, 150);
        });
    });
}
