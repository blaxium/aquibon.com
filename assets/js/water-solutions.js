/*
=====================================
AQUIBON WEBSITE - WATER SOLUTIONS PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Water Solutions page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeWaterSolutionsPage();
    initializeWaterStatsCounters();
    initializeServiceCards();
    initializeCapacityCalculator();
    initializeScrollAnimations();
    initializeWaterNavigation();
    initializeWaterTracking();
});

// Initialize water solutions page
function initializeWaterSolutionsPage() {
    // Setup hero scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('#water-services').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Initialize parallax effect for hero section
    window.addEventListener('scroll', throttleWater(updateWaterHeroParallax, 16));
    
    // Track water solutions page views
    trackWaterPageViews();
    
    // Initialize FAQ tracking
    initializeFAQTracking();
}

// Hero parallax effect
function updateWaterHeroParallax() {
    const heroSection = document.querySelector('.water-hero-section');
    if (heroSection) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        const heroImage = heroSection.querySelector('.hero-bg-image');
        if (heroImage) {
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    }
}

// Initialize water statistics counters
function initializeWaterStatsCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateWaterStatCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Animate individual stat counter
function animateWaterStatCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
    
    // Add animation class
    element.style.animation = 'countUp 0.6s ease-out';
}

// Initialize service cards interactions
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Track service card clicks
        const learnMoreBtn = card.querySelector('.btn');
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', function(e) {
                const serviceName = card.querySelector('h3').textContent;
                trackServiceCardClick(serviceName);
            });
        }
    });
}

// Initialize capacity calculator
function initializeCapacityCalculator() {
    const householdSelect = document.getElementById('householdSize');
    const usageSelect = document.getElementById('usage');
    
    // Add change listeners for real-time calculation
    if (householdSelect && usageSelect) {
        householdSelect.addEventListener('change', calculateCapacity);
        usageSelect.addEventListener('change', calculateCapacity);
    }
}

// Calculate recommended water storage capacity
function calculateCapacity() {
    const householdSize = parseInt(document.getElementById('householdSize').value);
    const usageType = document.getElementById('usage').value;
    const resultDiv = document.getElementById('capacity-result');
    
    let dailyUsage;
    switch(usageType) {
        case 'basic':
            dailyUsage = 200;
            break;
        case 'standard':
            dailyUsage = 300;
            break;
        case 'high':
            dailyUsage = 400;
            break;
        default:
            dailyUsage = 300;
    }
    
    const totalDaily = householdSize * dailyUsage;
    const recommendedCapacity = Math.ceil(totalDaily * 3 / 1000) * 1000; // 3 days storage, rounded to nearest 1000L
    
    resultDiv.innerHTML = `
        <h6><i class="fas fa-calculator text-primary"></i> Recommended Capacity</h6>
        <p><strong>${recommendedCapacity.toLocaleString()}L tank</strong></p>
        <small class="text-muted">
            Based on ${totalDaily}L daily usage (${householdSize} people × ${dailyUsage}L) with 3-day storage buffer
        </small>
    `;
    
    resultDiv.classList.add('show');
    
    // Track calculator usage
    trackCapacityCalculation(householdSize, usageType, recommendedCapacity);
}

// Initialize scroll animations
function initializeScrollAnimations() {
    const processSteps = document.querySelectorAll('.process-step');
    const benefitItems = document.querySelectorAll('.benefit-item');
    const storageTypes = document.querySelectorAll('.storage-type');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all animatable elements
    [...processSteps, ...benefitItems, ...storageTypes].forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
    });
}

// Initialize water solutions page navigation
function initializeWaterNavigation() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Track internal navigation
                trackInternalNavigation(targetId);
            }
        });
    });
    
    // Highlight active section in navigation
    window.addEventListener('scroll', throttleWater(highlightActiveWaterSection, 100));
}

// Highlight active section in navigation
function highlightActiveWaterSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            // Update navigation if exists
            const navLink = document.querySelector(`a[href="#${sectionId}"]`);
            if (navLink) {
                document.querySelectorAll('a[href^="#"]').forEach(link => {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        }
    });
}

// Initialize FAQ tracking
function initializeFAQTracking() {
    const faqButtons = document.querySelectorAll('.accordion-button');
    
    faqButtons.forEach(button => {
        button.addEventListener('click', function() {
            const questionText = this.textContent.trim();
            trackFAQClick(questionText);
        });
    });
}

// Initialize water solutions tracking
function initializeWaterTracking() {
    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.cta-buttons .btn, .hero-cta .btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            trackWaterCTAClick(buttonText);
        });
    });
    
    // Track phone number clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            trackPhoneClick(phoneNumber, 'water-solutions');
        });
    });
    
    // Track email clicks
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function() {
            const email = this.getAttribute('href').replace('mailto:', '');
            trackEmailClick(email, 'water-solutions');
        });
    });
    
    // Track WhatsApp clicks
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackWhatsAppClick('water-solutions');
        });
    });
}

// Track water solutions page views
function trackWaterPageViews() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: 'Water Solutions',
            page_location: window.location.href
        });
    }
    
    if (typeof fbq !== 'undefined') {
        fbq('track', 'ViewContent', {
            content_name: 'Water Solutions Page',
            content_category: 'Services'
        });
    }
    
    console.log('Water Solutions page view tracked');
}

// Track service card clicks
function trackServiceCardClick(serviceName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            event_category: 'Water Services',
            event_label: serviceName,
            value: 1
        });
    }
    
    console.log(`Water service clicked: ${serviceName}`);
}

// Track capacity calculator usage
function trackCapacityCalculation(householdSize, usageType, recommendedCapacity) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'calculator_use', {
            event_category: 'Water Calculator',
            event_label: `${householdSize} people - ${usageType} usage`,
            value: recommendedCapacity
        });
    }
    
    console.log(`Capacity calculated: ${recommendedCapacity}L for ${householdSize} people (${usageType})`);
}

// Track FAQ interactions
function trackFAQClick(questionText) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'faq_click', {
            event_category: 'Water FAQ',
            event_label: questionText.substring(0, 50)
        });
    }
    
    console.log(`FAQ clicked: ${questionText}`);
}

// Track CTA button clicks
function trackWaterCTAClick(buttonText) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            event_category: 'Water CTA',
            event_label: buttonText,
            value: 1
        });
    }
    
    console.log(`Water CTA clicked: ${buttonText}`);
}

// Track internal navigation
function trackInternalNavigation(targetId) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'internal_navigation', {
            event_category: 'Water Solutions Navigation',
            event_label: targetId
        });
    }
    
    console.log(`Internal navigation: ${targetId}`);
}

// Track phone clicks
function trackPhoneClick(phoneNumber, source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_click', {
            event_category: 'Contact',
            event_label: `${phoneNumber} - ${source}`,
            value: 1
        });
    }
    
    console.log(`Phone clicked from ${source}: ${phoneNumber}`);
}

// Track email clicks
function trackEmailClick(email, source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'email_click', {
            event_category: 'Contact',
            event_label: `${email} - ${source}`,
            value: 1
        });
    }
    
    console.log(`Email clicked from ${source}: ${email}`);
}

// Track WhatsApp clicks
function trackWhatsAppClick(source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            event_category: 'Contact',
            event_label: `WhatsApp - ${source}`,
            value: 1
        });
    }
    
    console.log(`WhatsApp clicked from ${source}`);
}

// Throttle function for water solutions page
function throttleWater(func, limit) {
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

// Enhanced service card interactions
function enhanceServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        // Add ripple effect on click
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize enhanced features
document.addEventListener('DOMContentLoaded', function() {
    enhanceServiceCards();
    
    // Add ripple effect styles
    const rippleStyles = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(46, 125, 50, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = rippleStyles;
    document.head.appendChild(styleSheet);
});

// Initialize all tracking when page loads
window.addEventListener('load', function() {
    console.log('Water Solutions page fully loaded');
    
    // Track page load time
    const loadTime = performance.now();
    if (typeof gtag !== 'undefined') {
        gtag('event', 'timing_complete', {
            name: 'page_load',
            value: Math.round(loadTime)
        });
    }
});

// Export water solutions functions for testing and external use
window.AquibonWaterSolutions = {
    initializeWaterSolutionsPage,
    initializeWaterStatsCounters,
    animateWaterStatCounter,
    calculateCapacity,
    trackServiceCardClick,
    trackCapacityCalculation,
    trackFAQClick,
    trackWaterCTAClick,
    trackPhoneClick,
    trackEmailClick,
    trackWhatsAppClick
};

// Make calculator function globally accessible
window.calculateCapacity = calculateCapacity;
