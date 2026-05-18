/*
=====================================
AQUIBON WEBSITE - SOLAR PRODUCTS PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Solar products page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeSolarProductsPage();
});

// Initialize solar products page
function initializeSolarProductsPage() {
    updateSolarHeroParallax();
    initializeProductFilters();
    initializeProductSearch();
    initializeProductComparison();
    initializeProductModals();
    initializeROICalculator();
    initializeWarrantyViewer();
    initializeSolarProductsNavigation();
    initializeSolarProductsAnimations();
    initializeCTATracking();
    
    // Setup scroll events
    window.addEventListener('scroll', throttleSolarProducts(updateSolarHeroParallax, 16));
}

// Hero parallax effect
function updateSolarHeroParallax() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.solar-hero-image img');
    
    if (heroImage) {
        const rate = scrolled * -0.5;
        heroImage.style.transform = `translate3d(0, ${rate}px, 0)`;
    }
}

// Initialize product filtering system (same as water products)
function initializeProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productItems = document.querySelectorAll('.product-item');
    const searchInput = document.getElementById('productSearch');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            filterProducts(filter, productItems);
            
            // Track filter usage
            trackProductFilter(filter);
        });
    });
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchProducts(searchTerm, productItems);
            trackProductSearch(searchTerm);
        });
    }
}

// Filter products based on category
function filterProducts(filter, productItems) {
    productItems.forEach(item => {
        if (filter === 'all' || item.classList.contains(filter)) {
            item.style.display = 'block';
            item.classList.remove('hidden');
            
            // Animate item appearance
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.display = 'none';
                item.classList.add('hidden');
            }, 300);
        }
    });
}

// Search products
function searchProducts(searchTerm, productItems) {
    productItems.forEach(item => {
        const productName = item.querySelector('.product-title').textContent.toLowerCase();
        const productDesc = item.querySelector('.product-description').textContent.toLowerCase();
        const productSpecs = item.querySelector('.product-specs').textContent.toLowerCase();
        
        const matchesSearch = productName.includes(searchTerm) || 
                            productDesc.includes(searchTerm) || 
                            productSpecs.includes(searchTerm);
        
        if (matchesSearch) {
            item.style.display = 'block';
            item.classList.remove('hidden');
        } else {
            item.style.display = 'none';
            item.classList.add('hidden');
        }
    });
}

// Initialize product search functionality
function initializeProductSearch() {
    const searchContainer = document.querySelector('.product-search');
    const clearSearchBtn = document.getElementById('clearSearch');
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            const searchInput = document.getElementById('productSearch');
            searchInput.value = '';
            
            // Show all products
            const productItems = document.querySelectorAll('.product-item');
            productItems.forEach(item => {
                item.style.display = 'block';
                item.classList.remove('hidden');
            });
            
            // Hide clear button
            this.style.display = 'none';
        });
    }
}

// Initialize product comparison features (same as water products)
function initializeProductComparison() {
    const compareButtons = document.querySelectorAll('.compare-btn');
    const comparisonPanel = document.getElementById('comparisonPanel');
    const comparedProducts = new Set();
    
    compareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            const productCard = this.closest('.product-card');
            
            if (comparedProducts.has(productId)) {
                // Remove from comparison
                comparedProducts.delete(productId);
                this.classList.remove('active');
                this.innerHTML = '<i class="fas fa-plus"></i> Compare';
                removeFromComparison(productId);
            } else if (comparedProducts.size < 3) {
                // Add to comparison (max 3 products)
                comparedProducts.add(productId);
                this.classList.add('active');
                this.innerHTML = '<i class="fas fa-check"></i> Added';
                addToComparison(productId, productCard);
            } else {
                showNotification('Maximum 3 products can be compared at once', 'warning');
            }
            
            // Update comparison panel visibility
            updateComparisonPanel(comparedProducts);
            
            // Track comparison usage
            trackProductComparison(productId, comparedProducts.has(productId));
        });
    });
    
    // Initialize comparison panel controls
    const viewComparisonBtn = document.getElementById('viewComparison');
    const clearComparisonBtn = document.getElementById('clearComparison');
    
    if (viewComparisonBtn) {
        viewComparisonBtn.addEventListener('click', function() {
            showComparisonModal(Array.from(comparedProducts));
        });
    }
    
    if (clearComparisonBtn) {
        clearComparisonBtn.addEventListener('click', function() {
            clearAllComparisons(compareButtons, comparedProducts);
        });
    }
}

// Add product to comparison
function addToComparison(productId, productCard) {
    const comparisonItems = document.getElementById('comparisonItems');
    const productName = productCard.querySelector('.product-title').textContent;
    const productImage = productCard.querySelector('.product-image img').src;
    
    const comparisonItem = document.createElement('div');
    comparisonItem.className = 'comparison-item';
    comparisonItem.setAttribute('data-product-id', productId);
    comparisonItem.innerHTML = `
        <img src="${productImage}" alt="${productName}" class="comparison-image">
        <span class="comparison-name">${productName}</span>
        <button class="remove-comparison" data-product-id="${productId}">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    comparisonItems.appendChild(comparisonItem);
    
    // Add remove functionality
    const removeBtn = comparisonItem.querySelector('.remove-comparison');
    removeBtn.addEventListener('click', function() {
        const productId = this.getAttribute('data-product-id');
        const compareBtn = document.querySelector(`[data-product-id="${productId}"].compare-btn`);
        if (compareBtn) {
            compareBtn.click(); // Trigger the main compare button logic
        }
    });
}

// Remove product from comparison
function removeFromComparison(productId) {
    const comparisonItem = document.querySelector(`[data-product-id="${productId}"].comparison-item`);
    if (comparisonItem) {
        comparisonItem.remove();
    }
}

// Update comparison panel visibility
function updateComparisonPanel(comparedProducts) {
    const comparisonPanel = document.getElementById('comparisonPanel');
    const compareCount = document.getElementById('compareCount');
    
    if (comparedProducts.size > 0) {
        comparisonPanel.classList.add('show');
        compareCount.textContent = comparedProducts.size;
    } else {
        comparisonPanel.classList.remove('show');
    }
}

// Clear all comparisons
function clearAllComparisons(compareButtons, comparedProducts) {
    comparedProducts.clear();
    
    compareButtons.forEach(button => {
        button.classList.remove('active');
        button.innerHTML = '<i class="fas fa-plus"></i> Compare';
    });
    
    document.getElementById('comparisonItems').innerHTML = '';
    updateComparisonPanel(comparedProducts);
}

// Show comparison modal
function showComparisonModal(productIds) {
    const modal = document.getElementById('comparisonModal') || createComparisonModal();
    const modalBody = modal.querySelector('.modal-body');
    
    // Build comparison table
    modalBody.innerHTML = generateSolarComparisonTable(productIds);
    
    // Show modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    // Track modal view
    trackComparisonModalView(productIds);
}

// Generate solar comparison table
function generateSolarComparisonTable(productIds) {
    // Sample solar product specifications
    const sampleSolarSpecs = {
        'panel-1': {
            name: 'Canadian Solar 450W Panel',
            image: 'assets/images/brands/canadian-solar.png',
            type: 'Monocrystalline Solar Panel',
            power: '450W',
            efficiency: '21.2%',
            voltage: '41.4V',
            current: '10.87A',
            warranty: '25 years',
            price: 'Contact for quote'
        },
        'inverter-1': {
            name: 'Fronius Primo 5.0',
            image: 'assets/images/brands/fronius.png',
            type: 'Grid-Tie Inverter',
            power: '5000W',
            efficiency: '97.2%',
            voltage: '230V AC',
            mppt: '2 MPPT',
            warranty: '5 years',
            price: 'Contact for quote'
        }
        // Add more solar products as needed
    };
    
    let tableHTML = 
        '<div class="comparison-table-container">' +
            '<table class="table table-bordered comparison-table">' +
                '<thead>' +
                    '<tr>' +
                        '<th>Specification</th>';
    
    productIds.forEach(id => {
        const product = sampleSolarSpecs[id] || { name: 'Product Not Found' };
        tableHTML += '<th class="product-column">' + product.name + '</th>';
    });
    
    tableHTML += 
                    '</tr>' +
                '</thead>' +
                '<tbody>' +
                    '<tr>' +
                        '<td><strong>Image</strong></td>';
    
    productIds.forEach(id => {
        const product = sampleSolarSpecs[id] || {};
        tableHTML += 
            '<td class="text-center">' +
                '<img src="' + (product.image || 'assets/images/placeholder.jpg') + '"' + 
                     ' alt="' + (product.name || '') + '" class="comparison-product-image">' +
            '</td>';
    });
    
    // Add specification rows for solar products
    const specs = ['type', 'power', 'efficiency', 'voltage', 'warranty'];
    
    specs.forEach(spec => {
        tableHTML += 
            '<tr>' +
                '<td><strong>' + spec.charAt(0).toUpperCase() + spec.slice(1) + '</strong></td>';
        
        productIds.forEach(id => {
            const product = sampleSolarSpecs[id] || {};
            tableHTML += '<td>' + (product[spec] || 'N/A') + '</td>';
        });
        
        tableHTML += '</tr>';
    });
    
    tableHTML += 
                '</tbody>' +
            '</table>' +
        '</div>';
    
    return tableHTML;
}

// Create comparison modal
function createComparisonModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'comparisonModal';
    modal.innerHTML = `
        <div class="modal-dialog modal-xl">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Solar Product Comparison</h5>
    modal.innerHTML = 
        '<div class="modal-dialog modal-xl">' +
            '<div class="modal-content">' +
                '<div class="modal-header">' +
                    '<h5 class="modal-title">Solar Product Comparison</h5>' +
                    '<button type="button" class="btn-close" data-bs-dismiss="modal"></button>' +
                '</div>' +
                '<div class="modal-body"></div>' +
                '<div class="modal-footer">' +
                    '<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>' +
                    '<button type="button" class="btn btn-primary" onclick="downloadComparison()">' +
                        '<i class="fas fa-download"></i> Download PDF' +
                    '</button>' +
                '</div>' +
            '</div>' +
        '</div>';
// Initialize product modals
function initializeProductModals() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const viewDetailsBtn = card.querySelector('.view-details-btn');
        const downloadBtn = card.querySelector('.download-specs-btn');
        const requestQuoteBtn = card.querySelector('.request-quote-btn');
        
        if (viewDetailsBtn) {
            viewDetailsBtn.addEventListener('click', function() {
                const productId = this.getAttribute('data-product-id');
                showProductModal(productId);
                trackProductModalView(productId);
            });
        }
        
        if (downloadBtn) {
            downloadBtn.addEventListener('click', function() {
                const productId = this.getAttribute('data-product-id');
                downloadProductSpecs(productId);
                trackProductDownload(productId);
            });
        }
        
        if (requestQuoteBtn) {
            requestQuoteBtn.addEventListener('click', function() {
                const productId = this.getAttribute('data-product-id');
                openQuoteRequest(productId);
                trackQuoteRequest(productId);
            });
        }
    });
}

// Initialize ROI Calculator (specific to solar products)
function initializeROICalculator() {
    const roiForm = document.getElementById('roiCalculatorForm');
    
    if (roiForm) {
        roiForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const inputs = {
                monthlyBill: parseFloat(formData.get('monthlyBill')) || 0,
                systemSize: parseFloat(formData.get('systemSize')) || 0,
                costPerWatt: parseFloat(formData.get('costPerWatt')) || 1.5,
                electricityRate: parseFloat(formData.get('electricityRate')) || 0.15,
                escalationRate: parseFloat(formData.get('escalationRate')) || 0.03,
                incentives: parseFloat(formData.get('incentives')) || 0
            };
            
            calculateROI(inputs);
        });
    }
}

// Calculate ROI for solar systems
function calculateROI(inputs) {
    const systemCost = inputs.systemSize * inputs.costPerWatt * 1000; // Convert kW to W
    const netSystemCost = systemCost - inputs.incentives;
    const annualProduction = inputs.systemSize * 1500; // Rough estimate for Zimbabwe
    const firstYearSavings = annualProduction * inputs.electricityRate;
    
    // Calculate payback period
    const paybackPeriod = netSystemCost / firstYearSavings;
    
    // Calculate 25-year savings
    let totalSavings = 0;
    let currentSavings = firstYearSavings;
    
    for (let year = 1; year <= 25; year++) {
        totalSavings += currentSavings;
        currentSavings *= (1 + inputs.escalationRate);
    }
    
    const netProfit = totalSavings - netSystemCost;
    const roi = (netProfit / netSystemCost) * 100;
    
    displayROIResults({
        systemCost: systemCost,
        netSystemCost: netSystemCost,
        paybackPeriod: paybackPeriod,
        firstYearSavings: firstYearSavings,
        totalSavings: totalSavings,
        netProfit: netProfit,
        roi: roi
    });
}

// Display ROI calculation results
function displayROIResults(results) {
    const resultsContainer = document.getElementById('roiResults');
    
    const resultsHTML = `
        <div class="roi-results">
            <h5>Your Solar Investment Analysis</h5>
            <div class="row g-3">
                <div class="col-md-6">
                    <div class="result-card">
    const resultsHTML = 
        '<div class="roi-results">' +
            '<h5>Your Solar Investment Analysis</h5>' +
            '<div class="row g-3">' +
                '<div class="col-md-6">' +
                    '<div class="result-card">' +
                        '<h6>System Cost</h6>' +
                        '<div class="result-value">$' + results.systemCost.toLocaleString() + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="col-md-6">' +
                    '<div class="result-card">' +
                        '<h6>Net Cost (After Incentives)</h6>' +
                        '<div class="result-value">$' + results.netSystemCost.toLocaleString() + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="col-md-6">' +
                    '<div class="result-card">' +
                        '<h6>Payback Period</h6>' +
                        '<div class="result-value">' + results.paybackPeriod.toFixed(1) + ' years</div>' +
                    '</div>' +
                '</div>' +
                '<div class="col-md-6">' +
                    '<div class="result-card">' +
                        '<h6>First Year Savings</h6>' +
                        '<div class="result-value">$' + results.firstYearSavings.toLocaleString() + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="col-md-6">' +
                    '<div class="result-card">' +
                        '<h6>25-Year Savings</h6>' +
                        '<div class="result-value">$' + results.totalSavings.toLocaleString() + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="col-md-6">' +
                    '<div class="result-card highlight">' +
                        '<h6>Return on Investment</h6>' +
                        '<div class="result-value">' + results.roi.toFixed(0) + '%</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="roi-actions">' +
                '<button class="btn btn-primary" onclick="generateROIReport()">' +
                    '<i class="fas fa-download"></i> Download Report' +
                '</button>' +
                '<button class="btn btn-outline-primary" onclick="scheduleConsultation()">' +
                    '<i class="fas fa-calendar"></i> Schedule Consultation' +
                '</button>' +
            '</div>' +
        '</div>';
}

// Initialize warranty viewer
function initializeWarrantyViewer() {
    const warrantyButtons = document.querySelectorAll('.warranty-btn');
    
    warrantyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            showWarrantyInfo(productId);
        });
    });
}

// Show warranty information
function showWarrantyInfo(productId) {
    // This would typically fetch warranty data from a database
    const warrantyModal = document.getElementById('warrantyModal') || createWarrantyModal();
    const modalBody = warrantyModal.querySelector('.modal-body');
    
    // Sample warranty information
    const warrantyInfo = {
        'panel-1': {
            productWarranty: '12 years',
            performanceWarranty: '25 years',
            degradation: '0.5% per year',
            coverage: 'Manufacturing defects, power output guarantee',
            terms: 'Standard warranty terms apply. Registration required within 30 days.'
        }
    };
    
    const info = warrantyInfo[productId] || {
        productWarranty: 'Contact for details',
        performanceWarranty: 'Contact for details',
        degradation: 'Contact for details',
        coverage: 'Contact for details',
        terms: 'Contact for details'
    };
    
    modalBody.innerHTML = `
        <div class="warranty-info">
            <div class="warranty-section">
                <h6>Product Warranty</h6>
                <p>${info.productWarranty}</p>
            </div>
            <div class="warranty-section">
    modalBody.innerHTML = 
        '<div class="warranty-info">' +
            '<div class="warranty-section">' +
                '<h6>Product Warranty</h6>' +
                '<p>' + info.productWarranty + '</p>' +
            '</div>' +
            '<div class="warranty-section">' +
                '<h6>Performance Warranty</h6>' +
                '<p>' + info.performanceWarranty + '</p>' +
            '</div>' +
            '<div class="warranty-section">' +
                '<h6>Annual Degradation</h6>' +
                '<p>' + info.degradation + '</p>' +
            '</div>' +
            '<div class="warranty-section">' +
                '<h6>Coverage</h6>' +
                '<p>' + info.coverage + '</p>' +
            '</div>' +
            '<div class="warranty-section">' +
                '<h6>Terms & Conditions</h6>' +
                '<p>' + info.terms + '</p>' +
            '</div>' +
        '</div>';
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'warrantyModal';
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Warranty Information</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body"></div>
    modal.innerHTML = 
        '<div class="modal-dialog">' +
            '<div class="modal-content">' +
                '<div class="modal-header">' +
                    '<h5 class="modal-title">Warranty Information</h5>' +
                    '<button type="button" class="btn-close" data-bs-dismiss="modal"></button>' +
                '</div>' +
                '<div class="modal-body"></div>' +
                '<div class="modal-footer">' +
                    '<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>' +
                    '<button type="button" class="btn btn-primary" onclick="downloadWarrantyDocument()">' +
                        '<i class="fas fa-download"></i> Download Warranty' +
                    '</button>' +
                '</div>' +
            '</div>' +
        '</div>';
    const navLinks = document.querySelectorAll('.page-nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize solar products animations
function initializeSolarProductsAnimations() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });
    
    // Custom animations for product cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all product cards
    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// Show notification (same as water products)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    notification.className = 'notification notification-' + type;
    notification.innerHTML = 
        '<div class="notification-content">' +
            '<i class="fas fa-' + (type === 'warning' ? 'exclamation-triangle' : 'info-circle') + '"></i>' +
            '<span>' + message + '</span>' +
            '<button class="notification-close">&times;</button>' +
        '</div>';
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

// Initialize CTA tracking
function initializeCTATracking() {
    const ctaButtons = document.querySelectorAll('.cta-btn, .btn-primary, .btn-orange');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            trackCTAClick(buttonText);
        });
    });
}

// Tracking functions
function trackProductFilter(filter) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_product_filter', {
            'event_category': 'Solar Product Interaction',
            'event_label': filter,
            'page_location': window.location.href
        });
    }
}

function trackProductSearch(searchTerm) {
    if (typeof gtag !== 'undefined' && searchTerm.length > 2) {
        gtag('event', 'solar_product_search', {
            'search_term': searchTerm,
            'event_category': 'Solar Product Search',
            'page_location': window.location.href
        });
    }
}

function trackProductComparison(productId, added) {
    if (typeof gtag !== 'undefined') {
        gtag('event', added ? 'add_to_solar_comparison' : 'remove_from_solar_comparison', {
            'event_category': 'Solar Product Comparison',
            'event_label': productId,
            'page_location': window.location.href
        });
    }
}

function trackComparisonModalView(productIds) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'view_solar_comparison', {
            'event_category': 'Solar Product Comparison',
            'event_label': productIds.join(','),
            'page_location': window.location.href
        });
    }
}

function trackProductModalView(productId) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'view_solar_product_details', {
            'event_category': 'Solar Product Interaction',
            'event_label': productId,
            'page_location': window.location.href
        });
    }
}

function trackProductDownload(productId) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'download_solar_specs', {
            'event_category': 'Solar Product Downloads',
            'event_label': productId,
            'page_location': window.location.href
        });
    }
}

function trackQuoteRequest(productId) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'request_solar_quote', {
            'event_category': 'Solar Lead Generation',
            'event_label': productId,
            'page_location': window.location.href
        });
    }
}

function trackROICalculation(results) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_roi_calculation', {
            'event_category': 'Solar Tools',
            'event_label': `ROI: ${results.roi.toFixed(0)}%`,
            'value': Math.round(results.roi),
            'page_location': window.location.href
        });
    }
}

function trackCTAClick(buttonText) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'solar_cta_click', {
            'event_label': 'ROI: ' + results.roi.toFixed(0) + '%',
            'event_label': buttonText,
            'page_location': window.location.href
        });
    }
}

// Throttle function for performance optimization
function throttleSolarProducts(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Placeholder functions for actions
function downloadProductSpecs(productId) {
    console.log(`Downloading solar specs for product: ${productId}`);
    showNotification('Solar specification download initiated', 'info');
}

function openQuoteRequest(productId) {
    window.location.href = `contact.html?product=${productId}&type=solar`;
}

function showProductModal(productId) {
    console.log(`Showing solar modal for product: ${productId}`);
    console.log('Downloading solar specs for product: ' + productId);

function downloadComparison() {
    console.log('Downloading solar comparison PDF...');
    showNotification('Solar comparison download initiated', 'info');
    window.location.href = 'contact.html?product=' + productId + '&type=solar';

function generateROIReport() {
    console.log('Generating ROI report...');
    console.log('Showing solar modal for product: ' + productId);
}

function scheduleConsultation() {
    window.location.href = 'contact.html?service=consultation&type=solar';
}

function downloadWarrantyDocument() {
    console.log('Downloading warranty document...');
    showNotification('Warranty document download initiated', 'info');
}

// Initialize all tracking on page load
window.addEventListener('load', function() {
    // Track page view
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': document.title,
            'page_location': window.location.href
        });
    }
    
    // Initialize lazy loading for product images
    const productImages = document.querySelectorAll('.product-image img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    productImages.forEach(img => imageObserver.observe(img));
});

// Export functions for testing and external use
window.AquibonSolarProducts = {
    filterProducts,
    searchProducts,
    calculateROI,
    trackProductFilter,
    trackProductSearch,
    trackProductComparison,
    showNotification
};
