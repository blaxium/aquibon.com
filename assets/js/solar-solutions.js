/*
=====================================
AQUIBON WEBSITE - SOLAR SOLUTIONS PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Solar Solutions page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeSolarPage();
    initializeSolarCalculator();
    initializeSolarStats();
    initializeSolarPackages();
    initializeSolarTestimonials();
    initializeSolarNavigation();
    initializeSolarAnimations();
    initializeSolarTracking();
});

// Initialize solar solutions page
function initializeSolarPage() {
    // Setup hero scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const targetSection = document.querySelector('#solar-overview');
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Initialize parallax effect for hero section
    window.addEventListener('scroll', throttleSolar(updateSolarHeroParallax, 16));
    
    // Track solar page interactions
    trackSolarPageViews();
    
    // Initialize service category hover effects
    initializeServiceCategoryEffects();
}

// Hero parallax effect
function updateSolarHeroParallax() {
    const heroSection = document.querySelector('.solar-hero-section');
    if (!heroSection) return;
    
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    
    const heroImage = heroSection.querySelector('.hero-bg-image');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
    
    const heroContent = heroSection.querySelector('.solar-hero-content');
    if (heroContent) {
        const opacity = Math.max(0, 1 - scrolled / (heroSection.offsetHeight * 0.8));
        heroContent.style.opacity = opacity;
    }
}

// Initialize solar calculator functionality
function initializeSolarCalculator() {
    const calculatorForm = document.querySelector('#solar-calculator-form');
    if (!calculatorForm) return;
    
    const inputs = calculatorForm.querySelectorAll('input, select');
    const resultsContainer = document.querySelector('.calculator-results');
    
    inputs.forEach(input => {
        input.addEventListener('input', calculateSolarSavings);
        input.addEventListener('change', calculateSolarSavings);
    });
    
    // Initial calculation
    calculateSolarSavings();
}

// Calculate solar savings based on user inputs
function calculateSolarSavings() {
    const monthlyBill = parseFloat(document.getElementById('monthlyBill')?.value || 0);
    const roofSize = parseFloat(document.getElementById('roofSize')?.value || 0);
    const energyUsage = parseFloat(document.getElementById('energyUsage')?.value || 0);
    const systemType = document.getElementById('systemType')?.value || 'grid-tied';
    
    if (monthlyBill <= 0) return;
    
    // Basic calculation formulas (simplified for demo)
    const annualBill = monthlyBill * 12;
    const systemSize = Math.min(roofSize * 0.15, energyUsage / 1200); // kW
    const systemCost = systemSize * 1200; // USD per kW (approximate)
    const annualSavings = annualBill * 0.8; // 80% reduction
    const paybackPeriod = systemCost / annualSavings;
    const co2Reduction = systemSize * 1.5; // tons per year
    
    // Update results display
    updateCalculatorResults({
        systemSize: systemSize.toFixed(1),
        systemCost: systemCost.toFixed(0),
        annualSavings: annualSavings.toFixed(0),
        paybackPeriod: paybackPeriod.toFixed(1),
        co2Reduction: co2Reduction.toFixed(1)
    });
    
    // Track calculator usage
    trackSolarCalculatorUsage(monthlyBill, systemSize);
}

// Update calculator results display
function updateCalculatorResults(results) {
    const resultsContainer = document.querySelector('.calculator-results');
    if (!resultsContainer) return;
    
    resultsContainer.innerHTML = `
        <div class="result-item">
            <span>Recommended System Size:</span>
            <span class="result-value">${results.systemSize} kW</span>
        </div>
        <div class="result-item">
            <span>Estimated System Cost:</span>
            <span class="result-value">$${results.systemCost}</span>
        </div>
        <div class="result-item">
            <span>Annual Savings:</span>
            <span class="result-value">$${results.annualSavings}</span>
        </div>
        <div class="result-item">
            <span>Payback Period:</span>
            <span class="result-value">${results.paybackPeriod} years</span>
        </div>
        <div class="result-item">
            <span>CO₂ Reduction:</span>
            <span class="result-value">${results.co2Reduction} tons/year</span>
        </div>
    `;
    
    // Animate results
    const resultItems = resultsContainer.querySelectorAll('.result-item');
    resultItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize solar statistics counters
function initializeSolarStats() {
    const statsElements = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -10% 0px'
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateSolarStatCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    statsElements.forEach(stat => {
        if (stat) {
            statsObserver.observe(stat);
        }
    });
}

// Animate individual solar stat counter
function animateSolarStatCounter(element) {
    const target = parseInt(element.getAttribute('data-target')) || 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format the number based on its size
        let displayValue;
        if (target >= 1000) {
            displayValue = Math.floor(current).toLocaleString();
        } else {
            displayValue = Math.floor(current);
        }
        
        element.textContent = displayValue;
        
        // Add visual effect
        element.style.transform = `scale(${1 + (current / target) * 0.1})`;
        
    }, 16);
    
    // Reset scale after animation
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, duration + 200);
}

// Initialize solar packages interactions
function initializeSolarPackages() {
    const packageCards = document.querySelectorAll('.package-card');
    
    packageCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add glow effect to featured packages
            if (this.classList.contains('featured')) {
                this.style.boxShadow = '0 20px 60px rgba(46, 125, 50, 0.3), 0 0 0 2px var(--primary-green)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('featured')) {
                this.style.boxShadow = '';
            }
        });
        
        // Track package interest
        const packageBtn = card.querySelector('.btn');
        if (packageBtn) {
            packageBtn.addEventListener('click', function() {
                const packageName = card.querySelector('.package-name')?.textContent || 'Unknown';
                trackSolarPackageInterest(packageName);
            });
        }
    });
}

// Initialize service category effects
function initializeServiceCategoryEffects() {
    const serviceCategories = document.querySelectorAll('.service-category');
    
    serviceCategories.forEach(category => {
        const serviceItems = category.querySelectorAll('.service-item');
        
        // Staggered animation on hover
        category.addEventListener('mouseenter', function() {
            serviceItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.transform = 'translateX(5px)';
                    item.style.paddingLeft = '0.5rem';
                }, index * 50);
            });
        });
        
        category.addEventListener('mouseleave', function() {
            serviceItems.forEach(item => {
                item.style.transform = '';
                item.style.paddingLeft = '';
            });
        });
    });
}

// Initialize solar testimonials carousel (if implemented)
function initializeSolarTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    // Add intersection observer for testimonials
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -10% 0px'
    };
    
    const testimonialObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);
    
    testimonialCards.forEach(card => {
        card.style.transform = 'translateY(30px)';
        card.style.opacity = '0';
        card.style.transition = 'all 0.6s ease';
        testimonialObserver.observe(card);
    });
}

// Initialize solar page navigation
function initializeSolarNavigation() {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 100; // Account for fixed header
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Track navigation usage
                trackSolarNavigation(targetId);
            }
        });
    });
    
    // Highlight active section in navigation
    window.addEventListener('scroll', throttleSolar(highlightActiveSolarSection, 100));
}

// Highlight active section in navigation
function highlightActiveSolarSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height) {
            // Update navigation if needed
            const navLink = document.querySelector(`a[href="#${id}"]`);
            if (navLink) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        }
    });
}

// Initialize solar page animations
function initializeSolarAnimations() {
    // Add custom animations for solar elements
    const benefitCards = document.querySelectorAll('.benefit-card');
    const serviceCategories = document.querySelectorAll('.service-category');
    
    // Staggered animation for benefit cards
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -5% 0px'
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                
                if (entry.target.classList.contains('benefit-card')) {
                    const delay = Array.from(benefitCards).indexOf(entry.target) * 100;
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, delay);
                }
                
                if (entry.target.classList.contains('service-category')) {
                    const delay = Array.from(serviceCategories).indexOf(entry.target) * 150;
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, delay);
                }
            }
        });
    }, observerOptions);
    
    // Setup initial states and observe elements
    benefitCards.forEach(card => {
        card.style.transform = 'translateY(30px)';
        card.style.opacity = '0';
        card.style.transition = 'all 0.6s ease';
        animationObserver.observe(card);
    });
    
    serviceCategories.forEach(category => {
        category.style.transform = 'translateY(30px)';
        category.style.opacity = '0';
        category.style.transition = 'all 0.8s ease';
        animationObserver.observe(category);
    });
}

// Initialize solar tracking for analytics
function initializeSolarTracking() {
    // Track CTA button clicks
    const ctaButtons = document.querySelectorAll('.hero-cta-buttons .btn, .cta-buttons .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            trackSolarCTAClick(buttonText);
        });
    });
    
    // Track phone number clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            trackSolarPhoneClick(phoneNumber);
        });
    });
    
    // Track email clicks
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function() {
            const email = this.getAttribute('href').replace('mailto:', '');
            trackSolarEmailClick(email);
        });
    });
    
    // Track social media clicks
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function() {
            const platform = getSolarSocialPlatform(this.getAttribute('href'));
            trackSolarSocialClick(platform);
        });
    });
}

// Track solar page views for analytics
function trackSolarPageViews() {
    // Google Analytics or other tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: 'Solar Solutions',
            page_location: window.location.href,
            page_path: '/solar-solutions.html'
        });
    }
    
    console.log('Solar Solutions page view tracked');
}

// Track solar calculator usage
function trackSolarCalculatorUsage(monthlyBill, systemSize) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_calculator_use', {
            event_category: 'Solar Tools',
            event_label: 'Calculator Usage',
            monthly_bill: monthlyBill,
            system_size: systemSize
        });
    }
    
    console.log('Solar calculator usage tracked:', { monthlyBill, systemSize });
}

// Track solar package interest
function trackSolarPackageInterest(packageName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_package_interest', {
            event_category: 'Solar Packages',
            event_label: packageName,
            value: 1
        });
    }
    
    console.log('Solar package interest tracked:', packageName);
}

// Track solar navigation usage
function trackSolarNavigation(sectionId) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_navigation', {
            event_category: 'Solar Navigation',
            event_label: sectionId
        });
    }
    
    console.log('Solar navigation tracked:', sectionId);
}

// Track solar CTA clicks
function trackSolarCTAClick(buttonText) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_cta_click', {
            event_category: 'Solar CTA',
            event_label: buttonText
        });
    }
    
    console.log('Solar CTA click tracked:', buttonText);
}

// Track solar phone clicks
function trackSolarPhoneClick(phoneNumber) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_phone_click', {
            event_category: 'Solar Contact',
            event_label: 'Phone Call',
            phone_number: phoneNumber
        });
    }
    
    console.log('Solar phone click tracked:', phoneNumber);
}

// Track solar email clicks
function trackSolarEmailClick(email) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_email_click', {
            event_category: 'Solar Contact',
            event_label: 'Email',
            email: email
        });
    }
    
    console.log('Solar email click tracked:', email);
}

// Track solar social media clicks
function trackSolarSocialClick(platform) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_social_click', {
            event_category: 'Solar Social',
            event_label: platform
        });
    }
    
    console.log('Solar social click tracked:', platform);
}

// Get social media platform from URL
function getSolarSocialPlatform(url) {
    if (url.includes('facebook.com')) return 'Facebook';
    if (url.includes('twitter.com')) return 'Twitter';
    if (url.includes('whatsapp') || url.includes('wa.me')) return 'WhatsApp';
    if (url.includes('linkedin.com')) return 'LinkedIn';
    if (url.includes('instagram.com')) return 'Instagram';
    return 'Other';
}

// Throttle function for performance optimization
function throttleSolar(func, limit) {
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

// Initialize contact form handling for solar inquiries
function initializeSolarContactForms() {
    const solarForms = document.querySelectorAll('.solar-contact-form');
    
    solarForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Track solar inquiry
            trackSolarInquiry(data);
            
            // Show success message
            showSolarSuccessMessage('Thank you for your solar inquiry! We\'ll contact you within 24 hours.');
        });
    });
}

// Track solar inquiries
function trackSolarInquiry(data) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_inquiry', {
            event_category: 'Solar Lead',
            event_label: 'Form Submission',
            system_type: data.systemType || 'unknown'
        });
    }
    
    console.log('Solar inquiry tracked:', data);
}

// Show success message for solar forms
function showSolarSuccessMessage(message) {
    // Create and show success notification
    const notification = document.createElement('div');
    notification.className = 'solar-success-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-green);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(46, 125, 50, 0.3);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Initialize all tracking on page load
window.addEventListener('load', function() {
    // Track page load time
    const loadTime = performance.now();
    
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_page_load_time', {
            event_category: 'Solar Performance',
            event_label: 'Page Load',
            value: Math.round(loadTime)
        });
    }
    
    console.log('Solar Solutions page loaded in:', Math.round(loadTime), 'ms');
});

// Export solar functions for testing and external use
window.AquibonSolar = {
    initializeSolarCalculator,
    calculateSolarSavings,
    animateSolarStatCounter,
    trackSolarPackageInterest,
    trackSolarCTAClick,
    trackSolarPhoneClick,
    trackSolarEmailClick,
    trackSolarSocialClick
};

// Initialize enhanced features
document.addEventListener('DOMContentLoaded', function() {
    initializeSolarContactForms();
    
    // Add solar-specific keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Press 'C' for calculator
        if (e.key.toLowerCase() === 'c' && !e.ctrlKey && !e.altKey) {
            const calculator = document.querySelector('#solar-calculator');
            if (calculator) {
                calculator.scrollIntoView({ behavior: 'smooth' });
                const firstInput = calculator.querySelector('input');
                if (firstInput) firstInput.focus();
            }
        }
        
        // Press 'P' for packages
        if (e.key.toLowerCase() === 'p' && !e.ctrlKey && !e.altKey) {
            const packages = document.querySelector('#solar-packages');
            if (packages) {
                packages.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
