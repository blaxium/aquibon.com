/*
=====================================
AQUIBON WEBSITE - IRRIGATION PRODUCTS PAGE JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Irrigation Products page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeIrrigationProductsPage();
});

// Initialize irrigation products page
function initializeIrrigationProductsPage() {
    console.log('Initializing Irrigation Products page...');
    
    // Initialize components
    initializeIrrigationProductsHero();
    initializeProductFilters();
    initializeProductComparison();
    initializeProductSearch();
    initializeQuoteRequests();
    initializeTechnicalSpecs();
    initializeScrollAnimations();
    initializeIrrigationProductsNavigation();
    initializeIrrigationProductsTracking();
    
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
function initializeIrrigationProductsHero() {
    const heroSection = document.querySelector('.irrigation-products-hero-section');
    if (!heroSection) return;

    // Hero parallax effect
    updateIrrigationProductsHeroParallax();
    
    // Update parallax on scroll
    window.addEventListener('scroll', updateIrrigationProductsHeroParallax);

    // Animate statistics counters
    animateStatCounters();
}

// Hero parallax effect
function updateIrrigationProductsHeroParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-bg-image, .irrigation-products-hero-overlay');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

// Animate statistics counters
function animateStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element) {
    const target = element.textContent;
    const isNumber = /^\d+$/.test(target);
    
    if (isNumber) {
        const finalNumber = parseInt(target);
        let currentNumber = 0;
        const increment = finalNumber / 50;
        
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= finalNumber) {
                currentNumber = finalNumber;
                clearInterval(timer);
            }
            element.textContent = Math.floor(currentNumber);
        }, 40);
    }
}

// Initialize product filters
function initializeProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCategories = document.querySelectorAll('.product-category');

    if (!filterButtons.length || !productCategories.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            filterProducts(filter, productCategories);
            
            // Track filter usage
            trackEvent('Product Filter', 'Filter Applied', filter);
        });
    });
}

// Filter products based on category
function filterProducts(filter, products) {
    products.forEach(product => {
        const category = product.dataset.category;
        const shouldShow = filter === 'all' || category === filter;
        
        if (shouldShow) {
            product.style.display = 'block';
            product.style.opacity = '0';
            setTimeout(() => {
                product.style.opacity = '1';
                product.style.transform = 'translateY(0)';
            }, 100);
        } else {
            product.style.opacity = '0';
            product.style.transform = 'translateY(20px)';
            setTimeout(() => {
                product.style.display = 'none';
            }, 300);
        }
    });
}

// Initialize product search functionality
function initializeProductSearch() {
    const searchInput = document.getElementById('product-search');
    if (!searchInput) return;

    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            searchProducts(searchTerm);
        }, 300);
    });
}

// Search products
function searchProducts(searchTerm) {
    const productCards = document.querySelectorAll('.product-category-card, .product-card');
    let visibleCount = 0;

    productCards.forEach(card => {
        const title = card.querySelector('h3, h4')?.textContent.toLowerCase() || '';
        const description = card.querySelector('p')?.textContent.toLowerCase() || '';
        const features = Array.from(card.querySelectorAll('.category-features li, .crop-tag'))
            .map(item => item.textContent.toLowerCase()).join(' ');
        
        const isMatch = !searchTerm || 
            title.includes(searchTerm) || 
            description.includes(searchTerm) || 
            features.includes(searchTerm);

        const parentCategory = card.closest('.product-category');
        if (parentCategory) {
            if (isMatch) {
                parentCategory.style.display = 'block';
                visibleCount++;
            } else {
                parentCategory.style.display = 'none';
            }
        } else {
            if (isMatch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        }
    });

    // Show no results message if needed
    showNoResultsMessage(visibleCount === 0 && searchTerm);
    
    // Track search
    if (searchTerm) {
        trackEvent('Product Search', 'Search Performed', searchTerm);
    }
}

// Show no results message
function showNoResultsMessage(show) {
    let noResultsMsg = document.querySelector('.no-results-message');
    
    if (show && !noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.className = 'no-results-message text-center py-5';
        noResultsMsg.innerHTML = `
            <div class="no-results-content">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>No products found</h4>
                <p class="text-muted">Try adjusting your search terms or browse our categories.</p>
                <button class="btn btn-primary" onclick="clearSearch()">
                    <i class="fas fa-times"></i> Clear Search
                </button>
            </div>
        `;
        
        const catalogSection = document.querySelector('.product-categories-grid');
        if (catalogSection) {
            catalogSection.appendChild(noResultsMsg);
        }
    } else if (!show && noResultsMsg) {
        noResultsMsg.remove();
    }
}

// Clear search
function clearSearch() {
    const searchInput = document.getElementById('product-search');
    if (searchInput) {
        searchInput.value = '';
        searchProducts('');
    }
}

// Initialize product comparison functionality
function initializeProductComparison() {
    const checkboxes = document.querySelectorAll('.product-selector-grid input[type="checkbox"]');
    const comparisonResults = document.getElementById('comparison-results');
    
    if (!checkboxes.length || !comparisonResults) return;

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateComparison);
    });
}

// Update product comparison
function updateComparison() {
    const selectedProducts = Array.from(document.querySelectorAll('.product-selector-grid input[type="checkbox"]:checked'));
    const comparisonResults = document.getElementById('comparison-results');
    
    if (selectedProducts.length === 0) {
        comparisonResults.style.display = 'none';
        return;
    }

    // Limit to 3 products
    if (selectedProducts.length > 3) {
        selectedProducts[selectedProducts.length - 1].checked = false;
        showNotification('You can compare up to 3 products at a time.', 'warning');
        return;
    }

    // Show comparison table
    comparisonResults.style.display = 'block';
    
    // Build comparison table
    buildComparisonTable(selectedProducts);
    
    // Track comparison usage
    trackEvent('Product Comparison', 'Products Compared', selectedProducts.length.toString());
}

// Build comparison table
function buildComparisonTable(selectedProducts) {
    const header = document.getElementById('comparison-header');
    const body = document.getElementById('comparison-body');
    
    // Product data (in real implementation, this would come from a database)
    const productData = {
        drippers: {
            name: 'Pressure Compensating Drippers',
            efficiency: '95%',
            flowRate: '1-8 L/h',
            pressure: '0.5-4.0 Bar',
            coverage: 'Point source',
            applications: 'Vegetables, Fruits, Greenhouse',
            complexity: 'Low',
            maintenance: 'Low',
            cost: '$0.50 - $2.00'
        },
        dripline: {
            name: 'Self-Flushing Dripline',
            efficiency: '92%',
            flowRate: '1.6-4.0 L/h',
            pressure: '1.0-4.0 Bar',
            coverage: '10-100 cm spacing',
            applications: 'Row Crops, Vegetables',
            complexity: 'Medium',
            maintenance: 'Low',
            cost: '$0.80 - $3.00'
        },
        microsprinklers: {
            name: 'Micro-Sprinklers',
            efficiency: '88%',
            flowRate: '5-200 L/h',
            pressure: '1.0-3.0 Bar',
            coverage: '1-12 m diameter',
            applications: 'Citrus, Orchards, Nurseries',
            complexity: 'Medium',
            maintenance: 'Medium',
            cost: '$5.00 - $25.00'
        },
        popups: {
            name: 'Pop-up Sprinklers',
            efficiency: '75%',
            flowRate: '50-500 L/h',
            pressure: '2.0-5.0 Bar',
            coverage: '3-15 m radius',
            applications: 'Lawns, Sports Fields',
            complexity: 'High',
            maintenance: 'Medium',
            cost: '$15.00 - $80.00'
        }
    };

    // Clear and rebuild header
    header.innerHTML = '<th>Features</th>';
    selectedProducts.forEach(product => {
        const productKey = product.value;
        const productInfo = productData[productKey];
        if (productInfo) {
            header.innerHTML += `<th>${productInfo.name}</th>`;
        }
    });

    // Build comparison rows
    const features = [
        { key: 'efficiency', label: 'Water Efficiency' },
        { key: 'flowRate', label: 'Flow Rate' },
        { key: 'pressure', label: 'Pressure Range' },
        { key: 'coverage', label: 'Coverage Area' },
        { key: 'applications', label: 'Best Applications' },
        { key: 'complexity', label: 'Installation Complexity' },
        { key: 'maintenance', label: 'Maintenance Level' },
        { key: 'cost', label: 'Cost Range' }
    ];

    const rows = body.querySelectorAll('tr');
    features.forEach((feature, index) => {
        if (rows[index]) {
            let rowHtml = `<td><strong>${feature.label}</strong></td>`;
            selectedProducts.forEach(product => {
                const productKey = product.value;
                const productInfo = productData[productKey];
                if (productInfo) {
                    rowHtml += `<td>${productInfo[feature.key]}</td>`;
                }
            });
            rows[index].innerHTML = rowHtml;
        }
    });

    // Scroll to comparison table
    setTimeout(() => {
        document.getElementById('comparison-results').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }, 300);
}

// Initialize quote request functionality
function initializeQuoteRequests() {
    // Quote request buttons are handled by onclick attributes in HTML
    // This function can be extended for additional quote functionality
}

// Request quote function (called from HTML)
function requestQuote(productName) {
    const whatsappNumber = '263773764844';
    const message = `Hello Aquibon! I'm interested in getting a quote for ${productName}. Could you please provide me with pricing and availability information?`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Track quote request
    trackEvent('Quote Request', 'WhatsApp Quote', productName);
    
    // Show confirmation
    showNotification(`Quote request sent for ${productName}. We'll respond via WhatsApp shortly!`, 'success');
}

// View technical specs function (called from HTML)
function viewTechnicalSpecs(productType) {
    // In a real implementation, this would open a modal or navigate to a detailed specs page
    const specUrls = {
        drippers: '#drippers-specs',
        dripline: '#dripline-specs',
        microsprinklers: '#microsprinklers-specs'
    };
    
    const url = specUrls[productType];
    if (url) {
        // For now, show a placeholder modal or notification
        showTechnicalSpecsModal(productType);
    }
    
    // Track specs view
    trackEvent('Technical Specs', 'Specs Viewed', productType);
}

// Show technical specs modal
function showTechnicalSpecsModal(productType) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('techSpecsModal');
    if (!modal) {
        modal = createTechnicalSpecsModal();
        document.body.appendChild(modal);
    }
    
    // Update modal content based on product type
    updateModalContent(productType);
    
    // Show modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

// Create technical specs modal
function createTechnicalSpecsModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'techSpecsModal';
    modal.setAttribute('tabindex', '-1');
    modal.setAttribute('aria-labelledby', 'techSpecsModalLabel');
    modal.setAttribute('aria-hidden', 'true');
    
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="techSpecsModalLabel">Technical Specifications</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body" id="techSpecsContent">
                    <!-- Content will be dynamically loaded -->
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-primary" onclick="requestQuote('Technical Specifications')">Request Quote</button>
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

// Update modal content
function updateModalContent(productType) {
    const content = document.getElementById('techSpecsContent');
    const title = document.getElementById('techSpecsModalLabel');
    
    const specContent = {
        drippers: {
            title: 'Pressure Compensating Drippers - Technical Specifications',
            content: `
                <div class="tech-specs-content">
                    <h6>Flow Rate Specifications</h6>
                    <ul>
                        <li>Available flow rates: 1, 2, 4, 8 L/h</li>
                        <li>Flow tolerance: ±5% at rated pressure</li>
                        <li>Pressure compensation range: 0.5 - 4.0 Bar</li>
                    </ul>
                    
                    <h6>Physical Specifications</h6>
                    <ul>
                        <li>Connection: 4mm barbed inlet</li>
                        <li>Material: UV-resistant plastic</li>
                        <li>Operating temperature: -10°C to +50°C</li>
                        <li>Recommended filtration: 120 mesh minimum</li>
                    </ul>
                    
                    <h6>Installation Guidelines</h6>
                    <ul>
                        <li>Maximum lateral length: 100m</li>
                        <li>Recommended spacing: 30-60cm</li>
                        <li>Maximum elevation difference: 3m</li>
                    </ul>
                </div>
            `
        },
        dripline: {
            title: 'Self-Flushing Dripline - Technical Specifications',
            content: `
                <div class="tech-specs-content">
                    <h6>Flow Rate Specifications</h6>
                    <ul>
                        <li>Available flow rates: 1.6, 2.3, 4.0 L/h</li>
                        <li>Emitter spacing: 10, 20, 30, 40, 50, 100 cm</li>
                        <li>Operating pressure: 1.0 - 4.0 Bar</li>
                    </ul>
                    
                    <h6>Physical Specifications</h6>
                    <ul>
                        <li>Tube diameter: 16mm or 20mm</li>
                        <li>Wall thickness: 0.6mm - 1.0mm</li>
                        <li>Material: LDPE with UV stabilizers</li>
                        <li>Temperature range: -10°C to +50°C</li>
                    </ul>
                    
                    <h6>Self-Flushing Features</h6>
                    <ul>
                        <li>Automatic debris flushing at startup</li>
                        <li>Reduced maintenance requirements</li>
                        <li>Extended operational life</li>
                    </ul>
                </div>
            `
        },
        microsprinklers: {
            title: 'Micro-Sprinklers - Technical Specifications',
            content: `
                <div class="tech-specs-content">
                    <h6>Flow Rate Specifications</h6>
                    <ul>
                        <li>Flow range: 5 - 200 L/h</li>
                        <li>Operating pressure: 1.0 - 3.0 Bar</li>
                        <li>Wetting diameter: 1 - 12 meters</li>
                    </ul>
                    
                    <h6>Spray Patterns</h6>
                    <ul>
                        <li>360° full circle patterns</li>
                        <li>Strip patterns (90°, 180°, 270°)</li>
                        <li>Adjustable angle options available</li>
                    </ul>
                    
                    <h6>Construction</h6>
                    <ul>
                        <li>Body material: UV-resistant ABS plastic</li>
                        <li>Nozzle material: Precision-molded plastic</li>
                        <li>Connection: Standard 4mm barb or threaded</li>
                        <li>Stake height: 15cm, 30cm, 45cm options</li>
                    </ul>
                </div>
            `
        }
    };
    
    const spec = specContent[productType];
    if (spec) {
        title.textContent = spec.title;
        content.innerHTML = spec.content;
    }
}

// Initialize technical specs functionality
function initializeTechnicalSpecs() {
    // Additional technical specs functionality can be added here
}

// Initialize scroll animations
function initializeScrollAnimations() {
    // Animate efficiency bars when they come into view
    const efficiencyBars = document.querySelectorAll('.efficiency-fill');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.style.width || '0%';
                observer.unobserve(entry.target);
            }
        });
    });

    efficiencyBars.forEach(bar => observer.observe(bar));
}

// Initialize navigation enhancements
function initializeIrrigationProductsNavigation() {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize tracking
function initializeIrrigationProductsTracking() {
    // Track page view
    trackPageView('Irrigation Products');
    
    // Track scroll depth
    trackScrollDepth();
    
    // Track time on page
    trackTimeOnPage();
}

// Utility function to track events
function trackEvent(category, action, label) {
    // Google Analytics 4 event tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            page_title: 'Irrigation Products',
            page_location: window.location.href
        });
    }
    
    // Console log for debugging
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track page view
function trackPageView(pageName) {
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: pageName,
            page_location: window.location.href
        });
    }
}

// Track scroll depth
function trackScrollDepth() {
    let maxScroll = 0;
    const milestones = [25, 50, 75, 100];
    const tracked = [];

    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
        
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            
            milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !tracked.includes(milestone)) {
                    tracked.push(milestone);
                    trackEvent('Scroll Depth', 'Milestone Reached', `${milestone}%`);
                }
            });
        }
    });
}

// Track time on page
function trackTimeOnPage() {
    const startTime = Date.now();
    
    // Track on page unload
    window.addEventListener('beforeunload', () => {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        trackEvent('Engagement', 'Time on Page', `${timeOnPage} seconds`);
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification if it doesn't exist
    let notification = document.getElementById('notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'notification';
        notification.className = 'notification';
        document.body.appendChild(notification);
    }
    
    // Set notification content and type
    notification.className = `notification ${type} show`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="hideNotification()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Auto hide after 5 seconds
    setTimeout(hideNotification, 5000);
}

// Hide notification
function hideNotification() {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
}

// Performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData) {
                    const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
                    trackEvent('Performance', 'Page Load Time', `${Math.round(loadTime)}ms`);
                }
            }, 0);
        });
    }
}

// Initialize performance monitoring
monitorPerformance();
