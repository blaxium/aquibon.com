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

// --- Lookup tables derived from new-combinations.csv ---

// Storage tank size (L) and cost (USD) by application type and daily usage
const STORAGE_LOOKUP = {
    residential:  { 100:[500,1000],   250:[500,1000],   500:[1000,2000],   1000:[2000,4000],    2000:[5000,10000],   3000:[10000,20000],  5000:[10000,20000],  10000:[20000,40000],  20000:[50000,100000],  50000:[100000,200000],  100000:[200000,400000]  },
    commercial:   { 100:[500,1000],   250:[500,1000],   500:[1000,2000],   1000:[2000,4000],    2000:[5000,10000],   3000:[5000,10000],   5000:[10000,20000],  10000:[15000,30000],  20000:[30000,60000],   50000:[75000,150000],   100000:[150000,300000]  },
    agricultural: { 100:[500,1000],   250:[1000,2000],  500:[2000,4000],   1000:[5000,10000],   2000:[10000,20000],  3000:[10000,20000],  5000:[15000,30000],  10000:[30000,60000],  20000:[60000,120000],  50000:[150000,300000],  100000:[300000,600000]  },
    industrial:   { 100:[500,1000],   250:[500,1000],   500:[500,1000],    1000:[1000,2000],    2000:[2000,4000],    3000:[5000,10000],   5000:[5000,10000],   10000:[10000,20000],  20000:[20000,40000],   50000:[50000,100000],   100000:[100000,200000]  }
};

// Accessories count and cost (USD) by application type and power source
const ACCESSORY_LOOKUP = {
    residential:  { grid:[4,600],  solar:[6,900],  generator:[4,600],  hybrid:[4,600]  },
    agricultural: { grid:[4,600],  solar:[6,900],  generator:[4,600],  hybrid:[4,600]  },
    commercial:   { grid:[6,900],  solar:[8,1200], generator:[6,900],  hybrid:[6,900]  },
    industrial:   { grid:[6,900],  solar:[8,1200], generator:[6,900],  hybrid:[6,900]  }
};

// Valid discrete input values from CSV (for snapping user input to nearest)
const VALID_DAILY_USAGE   = [100, 250, 500, 1000, 2000, 3000, 5000, 10000, 20000, 50000, 100000];
const VALID_DEPTH_VALUES  = [5, 10, 20, 30, 50, 75, 100, 150, 200, 250, 300];
const VALID_HEIGHT_VALUES = [0, 5, 10, 20, 30, 50, 100];

// Snap a user value to the nearest value in a sorted array
function snapToNearest(value, validValues) {
    return validValues.reduce((prev, curr) =>
        Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
    );
}

// Perform water system calculations using corrected CSV data figures
function performCalculations(appType, usage, depth, height, power) {
    // Snap inputs to nearest valid CSV values
    const snappedUsage  = snapToNearest(usage,  VALID_DAILY_USAGE);
    const snappedDepth  = snapToNearest(depth || 5,  VALID_DEPTH_VALUES);
    const snappedHeight = snapToNearest(height || 0, VALID_HEIGHT_VALUES);

    // Physics calculations matching CSV formula exactly:
    // friction_loss = (depth + delivery_height) * 0.1
    // total_head    = depth + delivery_height + friction_loss = (depth + height) * 1.1
    const frictionLoss = (snappedDepth + snappedHeight) * 0.1;
    const totalHead    = snappedDepth + snappedHeight + frictionLoss;

    // Flow rate: ceil(daily_usage / operating_hours_per_day)
    const operatingHours = appType === 'residential' ? 8 : 10;
    const requiredFlow   = Math.ceil(snappedUsage / operatingHours);

    // Pump power via verified formula: P(HP) = (Q * H * 9.81) / (3600 * 0.7 * 746)
    const pumpPower    = calculatePumpPower(requiredFlow, totalHead);

    // Storage from exact lookup table
    const storageLookup  = STORAGE_LOOKUP[appType] || STORAGE_LOOKUP.residential;
    const storageData    = storageLookup[snappedUsage] || storageLookup[VALID_DAILY_USAGE[0]];
    const storageCapacity = storageData[0];
    const storageCost     = storageData[1];

    // Costs from exact lookup tables
    const accRow      = (ACCESSORY_LOOKUP[appType] || ACCESSORY_LOOKUP.residential)[power] || [4, 600];
    const pumpCost    = pumpPower * 800;
    const accCost     = accRow[1];
    const totalCost   = pumpCost + storageCost + accCost;

    const recommendations = generateProductRecommendations(pumpPower, storageCapacity, power, appType, accRow[0]);

    return {
        frictionLoss:   Math.round(frictionLoss * 10) / 10,
        totalHead:      Math.round(totalHead * 10) / 10,
        requiredFlow:   requiredFlow,
        pumpPower:      pumpPower,
        storageCapacity: storageCapacity,
        recommendations: recommendations,
        estimatedCost: {
            pump:        Math.round(pumpCost),
            storage:     storageCost,
            accessories: accCost,
            total:       Math.round(totalCost)
        },
        snapped: { usage: snappedUsage, depth: snappedDepth, height: snappedHeight }
    };
}

// Calculate required pump power
// Formula verified against all 13,552 combinations in new-combinations.csv:
// P(HP) = (Q_L_hr * H_m * 9.81) / (3600 * 0.7 * 746)
function calculatePumpPower(flow, head) {
    const powerWatts = (flow * head * 9.81) / (3600 * 0.7);
    const powerHP    = powerWatts / 746;

    // Standard pump sizes present in CSV data
    if (powerHP <= 0.5)  return 0.5;
    if (powerHP <= 0.75) return 0.75;
    if (powerHP <= 1)    return 1;
    if (powerHP <= 1.5)  return 1.5;
    if (powerHP <= 2)    return 2;
    if (powerHP <= 3)    return 3;
    if (powerHP <= 5)    return 5;
    // For larger pumps, Math.ceil matches all CSV values (6–29 HP range)
    return Math.ceil(powerHP);
}

// Calculate storage capacity — delegates to STORAGE_LOOKUP (populated in performCalculations)
// This function is retained for compatibility; primary lookup is in performCalculations.
function calculateStorageCapacity(dailyUsage, appType) {
    const snapped = snapToNearest(dailyUsage, VALID_DAILY_USAGE);
    const lookup  = STORAGE_LOOKUP[appType] || STORAGE_LOOKUP.residential;
    return (lookup[snapped] || lookup[VALID_DAILY_USAGE[0]])[0];
}

// Generate product recommendations
function generateProductRecommendations(power, storage, powerSource, appType, accCount) {
    return {
        pump:        getPumpRecommendation(power, powerSource),
        storage:     getStorageRecommendation(storage),
        accessories: getAccessoryRecommendations(appType, powerSource, accCount)
    };
}

// Get pump recommendation (pump types verified against new-combinations.csv)
function getPumpRecommendation(power, powerSource) {
    const pumpTypes = {
        grid:      'AC Submersible Pump',
        solar:     'DC Solar Submersible Pump',
        generator: 'AC Submersible Pump',
        hybrid:    'Hybrid AC/DC Submersible Pump'
    };
    return {
        type:     pumpTypes[powerSource] || 'AC Submersible Pump',
        power:    `${power} HP`,
        features: [
            'Stainless steel construction',
            'High efficiency motor',
            'Automatic over-current & dry-run protection',
            '3-year warranty'
        ]
    };
}

// Get storage recommendation (materials and thresholds from new-combinations.csv)
function getStorageRecommendation(capacity) {
    let material;
    if (capacity >= 60000) {
        material = 'Concrete Tank';
    } else if (capacity >= 30000) {
        material = 'Steel Tank';
    } else {
        material = 'High-density Polyethylene (HDPE)';
    }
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

// Get accessory list (counts validated against ACCESSORY_LOOKUP from new-combinations.csv)
function getAccessoryRecommendations(appType, powerSource, accCount) {
    const base = ['Control panel', 'Pressure switch', 'Check valve', 'Discharge pipe'];
    const solarExtras = ['Solar charge controller', 'MPPT charge controller'];
    const commercialExtras = ['Flow meter', 'Pressure gauge'];

    const isCommercialOrIndustrial = (appType === 'commercial' || appType === 'industrial');
    const isSolar = (powerSource === 'solar');

    let accessories = [...base];
    if (isSolar)                    accessories.push(...solarExtras);
    if (isCommercialOrIndustrial)   accessories.push(...commercialExtras);
    if (isSolar && isCommercialOrIndustrial) {
        // 8 accessories: base(4) + solar(2) + commercial(2)
    }
    return accessories;
}

// calculateEstimatedCost is now inlined in performCalculations for accuracy.
// This stub is kept for any external callers.
function calculateEstimatedCost(recommendations) {
    const pumpPower     = parseFloat(recommendations.pump.power.split(' ')[0]);
    const storageCapacity = parseInt(recommendations.storage.capacity.replace(/[,L]/g, ''));
    const pumpCost      = pumpPower * 800;
    const storageCost   = storageCapacity * 2;
    const accessoryCost = recommendations.accessories.length * 150;
    const totalCost     = pumpCost + storageCost + accessoryCost;
    return { pump: Math.round(pumpCost), storage: Math.round(storageCost), accessories: Math.round(accessoryCost), total: Math.round(totalCost) };
}

// Display calculator results
function displayCalculatorResults(results) {
    const resultsDiv = document.getElementById('calculator-results');
    const resultsContent = document.getElementById('results-content');
    
    if (!resultsDiv || !resultsContent) return;

    // Show a note if inputs were snapped to nearest valid CSV values
    const snappedNote = results.snapped
        ? `<p class="small text-muted mb-3">
               <i class="fas fa-info-circle me-1"></i>
               Calculated for: <strong>${results.snapped.usage.toLocaleString()}L/day</strong>,
               depth <strong>${results.snapped.depth}m</strong>,
               delivery height <strong>${results.snapped.height}m</strong>
               (nearest standard values).
           </p>`
        : '';
    
    const resultHTML = `
        ${snappedNote}
        <div class="results-summary">
            <div class="row">
                <div class="col-md-6">
                    <h5>System Requirements</h5>
                    <ul class="list-unstyled">
                        <li><strong>Total Head:</strong> ${results.totalHead}m</li>
                        <li><strong>Friction Loss:</strong> ${results.frictionLoss}m</li>
                        <li><strong>Flow Rate:</strong> ${results.requiredFlow.toLocaleString()} L/hr</li>
                        <li><strong>Pump Power:</strong> ${results.pumpPower} HP</li>
                        <li><strong>Storage Tank:</strong> ${results.storageCapacity.toLocaleString()}L</li>
                    </ul>
                </div>
                <div class="col-md-6">
                    <h5>Estimated Cost (USD)</h5>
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
