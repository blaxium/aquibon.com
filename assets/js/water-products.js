/*
=====================================
AQUIBON WEBSITE - WATER PRODUCTS PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Water Products page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeWaterProductsPage();
});

// Initialize water products page
function initializeWaterProductsPage() {
    console.log('Initializing Water Products page...');
    
    // Initialize components
    initializeWaterProductsHero();
    initializeProductCategories();
    initializeProductCalculator();
    initializeScrollAnimations();
    initializeWaterProductsNavigation();
    initializeWaterProductsTracking();
    
    // Initialize AOS animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-out-cubic'
        });
    }
}

// Initialize hero section functionality
function initializeWaterProductsHero() {
    const heroSection = document.querySelector('.water-products-hero-section');
    if (!heroSection) return;

    // Hero parallax effect
    updateWaterProductsHeroParallax();
    
    // Update parallax on scroll
    window.addEventListener('scroll', throttleWaterProducts(updateWaterProductsHeroParallax, 16));
    
    // Smooth scroll for hero CTA buttons
    const ctaButtons = heroSection.querySelectorAll('.hero-cta-buttons a[href^="#"]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Track CTA click
                trackWaterProductsCTAClick(this.textContent.trim());
            }
        });
    });
    
    // Scroll indicator functionality
    const scrollIndicator = heroSection.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const categoriesSection = document.getElementById('product-categories');
            if (categoriesSection) {
                categoriesSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// Hero parallax effect
function updateWaterProductsHeroParallax() {
    const heroSection = document.querySelector('.water-products-hero-section');
    if (!heroSection) return;

    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    const yPos = -(scrolled * parallaxSpeed);
    
    const heroImage = heroSection.querySelector('.hero-bg-image');
    if (heroImage) {
        heroImage.style.transform = `translate3d(0, ${yPos}px, 0)`;
    }
}

// Initialize product categories interactions
function initializeProductCategories() {
    const categoryCards = document.querySelectorAll('.product-category-card');
    
    categoryCards.forEach(card => {
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Handle category button clicks
        const categoryButton = card.querySelector('.btn');
        if (categoryButton) {
            categoryButton.addEventListener('click', function(e) {
                e.preventDefault();
                const href = this.getAttribute('href');
                
                if (href && href.startsWith('#')) {
                    const targetSection = document.querySelector(href);
                    if (targetSection) {
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
                
                // Track category click
                const categoryTitle = card.querySelector('h3').textContent;
                trackCategoryClick(categoryTitle);
            });
        }
    });
}

// Initialize product calculator functionality
function initializeProductCalculator() {
    const calculatorForm = document.getElementById('water-product-calculator');
    const resultsDiv = document.getElementById('calculator-results');
    const resultsContent = document.getElementById('results-content');
    const requestQuoteBtn = document.getElementById('request-quote');
    
    if (!calculatorForm) return;
    
    calculatorForm.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateWaterProducts();
    });
    
    if (requestQuoteBtn) {
        requestQuoteBtn.addEventListener('click', function() {
            requestDetailedQuote();
        });
    }
    
    // Add real-time validation
    const formInputs = calculatorForm.querySelectorAll('input, select');
    formInputs.forEach(input => {
        input.addEventListener('change', function() {
            validateCalculatorInput(this);
        });
    });
}

// Calculate water product requirements
function calculateWaterProducts() {
    const form = document.getElementById('water-product-calculator');
    const formData = new FormData(form);
    
    const applicationType = formData.get('application-type');
    const dailyUsage = parseInt(formData.get('daily-usage'));
    const boreholeDepth = parseInt(formData.get('borehole-depth')) || 0;
    const deliveryHeight = parseInt(formData.get('delivery-height')) || 0;
    const powerSource = formData.get('power-source');
    
    // Calculate requirements
    const results = performCalculations(applicationType, dailyUsage, boreholeDepth, deliveryHeight, powerSource);
    
    // Display results
    displayCalculatorResults(results);
    
    // Track calculator usage
    trackCalculatorUsage(applicationType, dailyUsage, powerSource);
}

// Perform water system calculations
function performCalculations(appType, usage, depth, height, power) {
    // Calculate total head (depth + delivery height + friction losses)
    const frictionLoss = Math.max(depth + height) * 0.1; // 10% friction loss estimation
    const totalHead = depth + height + frictionLoss;
    
    // Calculate required flow rate (L/hour)
    const operatingHours = appType === 'residential' ? 8 : 10;
    const requiredFlow = Math.ceil(usage / operatingHours);
    
    // Determine pump power requirements
    let pumpPower = calculatePumpPower(requiredFlow, totalHead);
    
    // Storage tank recommendations
    const storageCapacity = calculateStorageCapacity(usage, appType);
    
    // Product recommendations
    const recommendations = generateProductRecommendations(pumpPower, storageCapacity, power, appType);
    
    return {
        totalHead: Math.round(totalHead),
        requiredFlow: requiredFlow,
        pumpPower: pumpPower,
        storageCapacity: storageCapacity,
        recommendations: recommendations,
        estimatedCost: calculateEstimatedCost(recommendations)
    };
}

// Calculate required pump power
function calculatePumpPower(flow, head) {
    // Simplified pump power calculation: P = (Q × H × ρ × g) / (3600 × η)
    // Where Q = flow (L/h), H = head (m), ρ = water density, g = gravity, η = efficiency
    const efficiency = 0.7; // 70% efficiency assumption
    const powerWatts = (flow * head * 9.81) / (3600 * efficiency);
    const powerHP = powerWatts / 746; // Convert to HP
    
    // Round to nearest standard pump size
    if (powerHP <= 0.5) return 0.5;
    if (powerHP <= 0.75) return 0.75;
    if (powerHP <= 1) return 1;
    if (powerHP <= 1.5) return 1.5;
    if (powerHP <= 2) return 2;
    if (powerHP <= 3) return 3;
    if (powerHP <= 5) return 5;
    return Math.ceil(powerHP);
}

// Calculate storage capacity
function calculateStorageCapacity(dailyUsage, appType) {
    let multiplier;
    switch (appType) {
        case 'residential':
            multiplier = 2; // 2 days storage
            break;
        case 'commercial':
            multiplier = 1.5; // 1.5 days storage
            break;
        case 'agricultural':
            multiplier = 3; // 3 days storage for irrigation
            break;
        case 'industrial':
            multiplier = 1; // 1 day storage
            break;
        default:
            multiplier = 2;
    }
    
    const capacity = dailyUsage * multiplier;
    
    // Round to nearest standard tank size
    const standardSizes = [500, 1000, 2000, 5000, 10000, 15000, 20000, 25000, 30000, 50000];
    return standardSizes.find(size => size >= capacity) || Math.ceil(capacity / 1000) * 1000;
}

// Generate product recommendations
function generateProductRecommendations(power, storage, powerSource, appType) {
    const recommendations = {
        pump: getPumpRecommendation(power, powerSource),
        storage: getStorageRecommendation(storage),
        accessories: getAccessoryRecommendations(appType, powerSource)
    };
    
    return recommendations;
}

// Get pump recommendation
function getPumpRecommendation(power, powerSource) {
    const pumpTypes = {
        'grid': 'AC Submersible Pump',
        'solar': 'DC Solar Submersible Pump',
        'generator': 'AC Submersible Pump',
        'hybrid': 'Hybrid AC/DC Submersible Pump'
    };
    
    return {
        type: pumpTypes[powerSource] || 'AC Submersible Pump',
        power: `${power} HP`,
        features: [
            'Stainless steel construction',
            'High efficiency motor',
            'Automatic protection',
            '3-year warranty'
        ]
    };
}

// Get storage recommendation
function getStorageRecommendation(capacity) {
    let material = 'High-density polyethylene';
    if (capacity > 20000) material = 'Steel tank';
    if (capacity > 50000) material = 'Concrete tank';
    
    return {
        capacity: `${capacity.toLocaleString()}L`,
        material: material,
        features: [
            'UV-resistant material',
            'Food-grade certified',
            'Reinforced structure',
            '10-year warranty'
        ]
    };
}

// Get accessory recommendations
function getAccessoryRecommendations(appType, powerSource) {
    const accessories = [
        'Control panel',
        'Pressure switch',
        'Check valve',
        'Discharge pipe'
    ];
    
    if (powerSource === 'solar') {
        accessories.push('Solar controller', 'MPPT charge controller');
    }
    
    if (appType === 'commercial' || appType === 'industrial') {
        accessories.push('Flow meter', 'Pressure gauge');
    }
    
    return accessories;
}

// Calculate estimated cost
function calculateEstimatedCost(recommendations) {
    // Simplified cost calculation based on components
    const pumpPower = parseFloat(recommendations.pump.power.split(' ')[0]);
    const storageCapacity = parseInt(recommendations.storage.capacity.replace(/[,L]/g, ''));
    
    const pumpCost = pumpPower * 800; // $800 per HP approximation
    const storageCost = storageCapacity * 2; // $2 per liter approximation
    const accessoryCost = recommendations.accessories.length * 150; // $150 per accessory
    
    const totalCost = pumpCost + storageCost + accessoryCost;
    
    return {
        pump: Math.round(pumpCost),
        storage: Math.round(storageCost),
        accessories: Math.round(accessoryCost),
        total: Math.round(totalCost)
    };
}

// Display calculator results
function displayCalculatorResults(results) {
    const resultsDiv = document.getElementById('calculator-results');
    const resultsContent = document.getElementById('results-content');
    
    if (!resultsDiv || !resultsContent) return;
    
    const resultHTML = `
        <div class="results-summary">
            <div class="row">
                <div class="col-md-6">
                    <h5>System Requirements</h5>
                    <ul class="list-unstyled">
                        <li><strong>Total Head:</strong> ${results.totalHead}m</li>
                        <li><strong>Flow Rate:</strong> ${results.requiredFlow}L/hour</li>
                        <li><strong>Pump Power:</strong> ${results.pumpPower}HP</li>
                        <li><strong>Storage:</strong> ${results.storageCapacity.toLocaleString()}L</li>
                    </ul>
                </div>
                <div class="col-md-6">
                    <h5>Estimated Cost</h5>
                    <ul class="list-unstyled">
                        <li><strong>Pump:</strong> $${results.estimatedCost.pump.toLocaleString()}</li>
                        <li><strong>Storage:</strong> $${results.estimatedCost.storage.toLocaleString()}</li>
                        <li><strong>Accessories:</strong> $${results.estimatedCost.accessories.toLocaleString()}</li>
                        <li class="border-top pt-2 mt-2"><strong>Total:</strong> $${results.estimatedCost.total.toLocaleString()}</li>
                    </ul>
                </div>
            </div>
        </div>
        
        <div class="recommendations mt-4">
            <h5>Recommended Products</h5>
            <div class="row">
                <div class="col-md-4">
                    <div class="recommendation-card">
                        <h6>Pump System</h6>
                        <p><strong>${results.recommendations.pump.type}</strong></p>
                        <p>Power: ${results.recommendations.pump.power}</p>
                        <small class="text-muted">
                            ${results.recommendations.pump.features.join(', ')}
                        </small>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="recommendation-card">
                        <h6>Storage System</h6>
                        <p><strong>${results.recommendations.storage.capacity} Tank</strong></p>
                        <p>Material: ${results.recommendations.storage.material}</p>
                        <small class="text-muted">
                            ${results.recommendations.storage.features.join(', ')}
                        </small>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="recommendation-card">
                        <h6>Accessories</h6>
                        <ul class="small list-unstyled">
                            ${results.recommendations.accessories.map(acc => `<li>• ${acc}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    resultsContent.innerHTML = resultHTML;
    resultsDiv.style.display = 'block';
    
    // Scroll to results
    resultsDiv.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
}

// Validate calculator input
function validateCalculatorInput(input) {
    const value = input.value;
    const type = input.type;
    
    // Clear previous errors
    clearInputError(input);
    
    if (type === 'number') {
        const numValue = parseFloat(value);
        const min = parseFloat(input.min);
        const max = parseFloat(input.max);
        
        if (isNaN(numValue)) {
            showInputError(input, 'Please enter a valid number');
            return false;
        }
        
        if (min && numValue < min) {
            showInputError(input, `Value must be at least ${min}`);
            return false;
        }
        
        if (max && numValue > max) {
            showInputError(input, `Value must not exceed ${max}`);
            return false;
        }
    }
    
    return true;
}

// Show input error
function showInputError(input, message) {
    input.classList.add('is-invalid');
    
    let errorDiv = input.parentNode.querySelector('.invalid-feedback');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        input.parentNode.appendChild(errorDiv);
    }
    
    errorDiv.textContent = message;
}

// Clear input error
function clearInputError(input) {
    input.classList.remove('is-invalid');
    const errorDiv = input.parentNode.querySelector('.invalid-feedback');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Request detailed quote
function requestDetailedQuote() {
    const calculatorForm = document.getElementById('water-product-calculator');
    const formData = new FormData(calculatorForm);
    
    // Prepare quote request data
    const quoteData = {
        applicationType: formData.get('application-type'),
        dailyUsage: formData.get('daily-usage'),
        boreholeDepth: formData.get('borehole-depth'),
        deliveryHeight: formData.get('delivery-height'),
        powerSource: formData.get('power-source')
    };
    
    // Create WhatsApp message
    const message = createQuoteRequestMessage(quoteData);
    const whatsappUrl = `https://wa.me/263773764844?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Track quote request
    trackQuoteRequest(quoteData);
}

// Create quote request message
function createQuoteRequestMessage(data) {
    return `Hello Aquibon!

I'm interested in getting a detailed quote for a water system with the following requirements:

• Application Type: ${data.applicationType}
• Daily Water Usage: ${data.dailyUsage} liters
• Borehole Depth: ${data.boreholeDepth || 'Not specified'} meters
• Delivery Height: ${data.deliveryHeight || 'Not specified'} meters
• Power Source: ${data.powerSource}

Could you please provide me with detailed product specifications and pricing?

Thank you!`;
}

// Initialize scroll animations
function initializeScrollAnimations() {
    // Intersection Observer for scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.product-category-card, .specs-card');
    animateElements.forEach(el => observer.observe(el));
}

// Initialize water products navigation
function initializeWaterProductsNavigation() {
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
                trackInternalNavigation(targetId);
            }
        });
    });
}

// Initialize water products tracking
function initializeWaterProductsTracking() {
    // Track page view
    trackWaterProductsPageView();
    
    // Track contact interactions
    initializeContactTracking();
}

// Tracking functions
function trackWaterProductsPageView() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: 'Water Products',
            page_location: window.location.href
        });
    }
    
    console.log('Water Products page view tracked');
}

function trackCategoryClick(categoryName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'category_click', {
            event_category: 'Water Products',
            event_label: categoryName
        });
    }
    
    console.log(`Category clicked: ${categoryName}`);
}

function trackCalculatorUsage(appType, usage, power) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'calculator_use', {
            event_category: 'Water Products',
            event_label: `${appType}_${usage}L_${power}`,
            value: parseInt(usage)
        });
    }
    
    console.log(`Calculator used: ${appType}, ${usage}L, ${power}`);
}

function trackQuoteRequest(data) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'quote_request', {
            event_category: 'Water Products',
            event_label: data.applicationType,
            value: parseInt(data.dailyUsage)
        });
    }
    
    console.log('Quote request tracked:', data);
}

function trackWaterProductsCTAClick(buttonText) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'cta_click', {
            event_category: 'Water Products',
            event_label: buttonText
        });
    }
    
    console.log(`CTA clicked: ${buttonText}`);
}

function trackInternalNavigation(targetId) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'internal_navigation', {
            event_category: 'Water Products',
            event_label: targetId
        });
    }
    
    console.log(`Internal navigation: ${targetId}`);
}

// Initialize contact tracking
function initializeContactTracking() {
    // Track phone clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            trackPhoneClick(phoneNumber, 'Water Products');
        });
    });
    
    // Track email clicks
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function() {
            const email = this.getAttribute('href').replace('mailto:', '');
            trackEmailClick(email, 'Water Products');
        });
    });
    
    // Track WhatsApp clicks
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackWhatsAppClick('Water Products');
        });
    });
}

function trackPhoneClick(phoneNumber, source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_click', {
            event_category: 'Contact',
            event_label: `${source} - ${phoneNumber}`
        });
    }
    
    console.log(`Phone clicked: ${phoneNumber} from ${source}`);
}

function trackEmailClick(email, source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'email_click', {
            event_category: 'Contact',
            event_label: `${source} - ${email}`
        });
    }
    
    console.log(`Email clicked: ${email} from ${source}`);
}

function trackWhatsAppClick(source) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            event_category: 'Contact',
            event_label: source
        });
    }
    
    console.log(`WhatsApp clicked from ${source}`);
}

// Throttle function for performance optimization
function throttleWaterProducts(func, limit) {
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

// Export for debugging
window.WaterProductsPage = {
    calculateWaterProducts,
    trackCategoryClick,
    trackCalculatorUsage,
    trackQuoteRequest
};
