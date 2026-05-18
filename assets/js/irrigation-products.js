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
    const comparisonSection = document.getElementById('comparison-products');
    if (!comparisonSection) return;

    // Sample irrigation products data for comparison
    const irrigationProducts = [
        {
            id: 'drip-system-basic',
            name: 'Basic Drip Irrigation Kit',
            category: 'drip',
            image: 'assets/images/placeholder.jpg',
            specs: {
                'Coverage Area': '100-500 sqm',
                'Water Efficiency': '95%',
                'Pressure Rating': '1-3 Bar',
                'Installation Time': '2-4 hours',
                'Warranty': '2 years',
                'Price Range': '$200-400'
            }
        },
        {
            id: 'drip-system-advanced',
            name: 'Advanced Drip System',
            category: 'drip',
            image: 'assets/images/placeholder.jpg',
            specs: {
                'Coverage Area': '500-2000 sqm',
                'Water Efficiency': '98%',
                'Pressure Rating': '1-5 Bar',
                'Installation Time': '4-8 hours',
                'Warranty': '5 years',
                'Price Range': '$800-1500'
            }
        },
        {
            id: 'sprinkler-rotary',
            name: 'Rotary Sprinkler System',
            category: 'sprinkler',
            image: 'assets/images/placeholder.jpg',
            specs: {
                'Coverage Area': '200-1000 sqm',
                'Water Efficiency': '85%',
                'Pressure Rating': '2-4 Bar',
                'Installation Time': '3-6 hours',
                'Warranty': '3 years',
                'Price Range': '$400-800'
            }
        },
        {
            id: 'smart-controller',
            name: 'Smart WiFi Controller',
            category: 'controllers',
            image: 'assets/images/placeholder.jpg',
            specs: {
                'Coverage Area': 'Unlimited zones',
                'Water Efficiency': 'Up to 50% savings',
                'Pressure Rating': 'N/A',
                'Installation Time': '1-2 hours',
                'Warranty': '3 years',
                'Price Range': '$300-600'
            }
        },
        {
            id: 'soil-sensor',
            name: 'Soil Moisture Sensor',
            category: 'sensors',
            image: 'assets/images/placeholder.jpg',
            specs: {
                'Coverage Area': '10-50 sqm per sensor',
                'Water Efficiency': '30% savings',
                'Pressure Rating': 'N/A',
                'Installation Time': '30 minutes',
                'Warranty': '2 years',
                'Price Range': '$100-200'
            }
        },
        {
            id: 'pipe-hdpe',
            name: 'HDPE Irrigation Pipes',
            category: 'pipes',
            image: 'assets/images/placeholder.jpg',
            specs: {
                'Coverage Area': 'As needed',
                'Water Efficiency': 'No leakage',
                'Pressure Rating': '6-16 Bar',
                'Installation Time': 'Variable',
                'Warranty': '10 years',
                'Price Range': '$5-15 per meter'
            }
        }
    ];

    // Create product selector grid
    createProductSelector(irrigationProducts, comparisonSection);
    
    // Initialize comparison functionality
    initializeComparisonLogic(irrigationProducts);
}

// Create product selector for comparison
function createProductSelector(products, container) {
    container.innerHTML = products.map(product => `
        <div class="selector-item">
            <input type="checkbox" id="product-${product.id}" value="${product.id}" data-product='${JSON.stringify(product)}'>
            <label for="product-${product.id}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span>${product.name}</span>
            </label>
        </div>
    `).join('');
}

// Initialize comparison logic
function initializeComparisonLogic(products) {
    const checkboxes = document.querySelectorAll('#comparison-products input[type="checkbox"]');
    const comparisonTable = document.getElementById('comparison-table');
    let selectedProducts = [];

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const productData = JSON.parse(this.dataset.product);
            
            if (this.checked) {
                if (selectedProducts.length < 3) {
                    selectedProducts.push(productData);
                } else {
                    this.checked = false;
                    showNotification('You can compare up to 3 products at a time', 'warning');
                    return;
                }
            } else {
                selectedProducts = selectedProducts.filter(p => p.id !== productData.id);
            }

            updateComparisonTable(selectedProducts, comparisonTable);
            trackEvent('Product Comparison', 'Product Selected', productData.name);
        });
    });
}

// Update comparison table
function updateComparisonTable(products, container) {
    if (products.length === 0) {
        container.style.display = 'none';
        return;
    }

    container.style.display = 'block';
    
    // Get all unique specification keys
    const allSpecs = [...new Set(products.flatMap(p => Object.keys(p.specs)))];
    
    const tableHTML = `
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Specification</th>
                    ${products.map(p => `<th>${p.name}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                ${allSpecs.map(spec => `
                    <tr>
                        <td>${spec}</td>
                        ${products.map(p => `<td>${p.specs[spec] || 'N/A'}</td>`).join('')}
                    </tr>
                `).join('')}
                <tr class="action-row">
                    <td><strong>Actions</strong></td>
                    ${products.map(p => `
                        <td>
                            <a href="https://wa.me/263773764844?text=Hello%20Aquibon!%20I'm%20interested%20in%20the%20${encodeURIComponent(p.name)}.%20Could%20you%20please%20provide%20me%20with%20detailed%20specifications%20and%20pricing%3F" 
                               target="_blank" rel="noopener" class="btn btn-sm btn-primary">
                                <i class="fab fa-whatsapp"></i> Get Quote
                            </a>
                        </td>
                    `).join('')}
                </tr>
            </tbody>
        </table>
    `;
    
    container.innerHTML = tableHTML;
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
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; max-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Enhanced product category card interactions
function initializeProductCategoryCards() {
    const categoryCards = document.querySelectorAll('.product-category-card');
    
    categoryCards.forEach(card => {
        // Add mouseenter effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        // Add mouseleave effect
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click tracking
        const button = card.querySelector('.btn');
        if (button) {
            button.addEventListener('click', function(e) {
                const categoryName = card.querySelector('h3').textContent;
                trackEvent('Product Category', 'Category Clicked', categoryName);
            });
        }
    });
}

// Initialize enhanced card interactions
document.addEventListener('DOMContentLoaded', function() {
    initializeProductCategoryCards();
});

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
    window.addEventListener('scroll', throttle(updateIrrigationProductsHeroParallax, 16));
    
    // Animate stats numbers
    animateStatsNumbers();
}

// Update hero parallax effect
function updateIrrigationProductsHeroParallax() {
    const heroImage = document.querySelector('.irrigation-products-hero-image');
    if (!heroImage) return;
    
    const scrollTop = window.pageYOffset;
    const rate = scrollTop * -0.5;
    
    heroImage.style.transform = `translateY(${rate}px)`;
}

// Animate statistics numbers
function animateStatsNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Animate individual number
function animateNumber(element) {
    const finalValue = element.textContent;
    const numericValue = parseInt(finalValue.replace(/\D/g, ''));
    const suffix = finalValue.replace(/\d/g, '');
    
    let currentValue = 0;
    const increment = numericValue / 50;
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= numericValue) {
            element.textContent = finalValue;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(currentValue) + suffix;
        }
    }, 40);
}

// Initialize product filtering system
function initializeProductFilters() {
    // Placeholder for Part 2 - Product filtering functionality
    console.log('Product filters will be initialized in Part 2');
}

// Initialize product comparison system
function initializeProductComparison() {
    // Placeholder for Part 2 - Product comparison functionality
    console.log('Product comparison will be initialized in Part 2');
}

// Initialize scroll animations
function initializeScrollAnimations() {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('#main-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Fade in animations for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => sectionObserver.observe(section));
}

// Initialize navigation enhancements
function initializeIrrigationProductsNavigation() {
    // Update active navigation item
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.href.includes('irrigation-products.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Update dropdown active state
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        if (item.href.includes('irrigation-products.html')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Initialize tracking and analytics
function initializeIrrigationProductsTracking() {
    // Page view tracking
    trackPageView('irrigation-products');
    
    // Track CTA clicks
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-outline-light');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            trackEvent('irrigation_products_cta_click', {
                button_text: buttonText,
                button_location: getButtonLocation(this)
            });
        });
    });
    
    // Track scroll depth
    trackScrollDepth();
}

// Track page view
function trackPageView(page) {
    // Google Analytics 4 tracking
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_MEASUREMENT_ID', {
            page_title: 'Irrigation Products & Equipment',
            page_location: window.location.href
        });
    }
    
    console.log(`Page view tracked: ${page}`);
}

// Track events
function trackEvent(eventName, parameters = {}) {
    // Google Analytics 4 event tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, parameters);
    }
    
    console.log(`Event tracked: ${eventName}`, parameters);
}

// Get button location context
function getButtonLocation(button) {
    const section = button.closest('section');
    if (section) {
        return section.className.split(' ')[0] || 'unknown';
    }
    return 'unknown';
}

// Track scroll depth
function trackScrollDepth() {
    let maxScroll = 0;
    const milestones = [25, 50, 75, 100];
    const trackedMilestones = new Set();
    
    window.addEventListener('scroll', throttle(() => {
        const scrollPercent = Math.round(
            (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );
        
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            
            milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !trackedMilestones.has(milestone)) {
                    trackedMilestones.add(milestone);
                    trackEvent('scroll_depth', {
                        percent: milestone,
                        page: 'irrigation-products'
                    });
                }
            });
        }
    }, 100));
}

// Utility function: Throttle
function throttle(func, limit) {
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

// Utility function: Debounce
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Performance monitoring
function monitorPagePerformance() {
    window.addEventListener('load', function() {
        // Wait a bit for everything to settle
        setTimeout(() => {
            if ('performance' in window) {
                const perfData = performance.getEntriesByType('navigation')[0];
                const pageLoadTime = perfData.loadEventEnd - perfData.loadEventStart;
                
                trackEvent('page_performance', {
                    page_load_time: Math.round(pageLoadTime),
                    page: 'irrigation-products'
                });
                
                console.log(`Page load time: ${Math.round(pageLoadTime)}ms`);
            }
        }, 1000);
    });
}

// Initialize performance monitoring
monitorPagePerformance();

// Error handling
window.addEventListener('error', function(event) {
    console.error('JavaScript error on irrigation products page:', event.error);
    
    // Track errors
    trackEvent('javascript_error', {
        error_message: event.message,
        error_source: event.filename,
        error_line: event.lineno,
        page: 'irrigation-products'
    });
});

// Accessibility enhancements
function enhanceAccessibility() {
    // Add ARIA labels for dynamic content
    const dynamicButtons = document.querySelectorAll('[data-bs-toggle]');
    dynamicButtons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            const text = button.textContent.trim() || button.title || 'Interactive element';
            button.setAttribute('aria-label', text);
        }
    });
    
    // Enhance keyboard navigation
    document.addEventListener('keydown', function(e) {
        // ESC key handling
        if (e.key === 'Escape') {
            // Close any open dropdowns or modals
            const openDropdowns = document.querySelectorAll('.dropdown-menu.show');
            openDropdowns.forEach(dropdown => {
                const toggle = dropdown.previousElementSibling;
                if (toggle) {
                    toggle.click();
                }
            });
        }
    });
}

// Initialize accessibility enhancements
enhanceAccessibility();

// SEO enhancements
function enhanceSEO() {
    // Update meta description based on content
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && !metaDescription.content) {
        metaDescription.content = 'Professional irrigation products & equipment catalog - drip systems, sprinkler systems, controllers, sensors, and irrigation accessories by Aquibon Pvt Ltd.';
    }
    
    // Add canonical URL
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
        const canonical = document.createElement('link');
        canonical.rel = 'canonical';
        canonical.href = window.location.href;
        document.head.appendChild(canonical);
    }
    
    // Update page title if needed
    if (document.title === '') {
        document.title = 'Irrigation Products & Equipment - Drip & Sprinkler Systems | Aquibon Zimbabwe';
    }
}

// Initialize SEO enhancements
enhanceSEO();

// Mobile optimizations
function optimizeForMobile() {
    // Touch events for better mobile interaction
    const interactiveElements = document.querySelectorAll('.irrigation-product-card, .filter-btn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        }, { passive: true });
    });
    
    // Prevent zoom on input focus (iOS)
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            if (window.innerWidth < 768) {
                const viewport = document.querySelector('meta[name="viewport"]');
                if (viewport) {
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
                }
            }
        });
        
        input.addEventListener('blur', function() {
            if (window.innerWidth < 768) {
                const viewport = document.querySelector('meta[name="viewport"]');
                if (viewport) {
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
                }
            }
        });
    });
}

// Initialize mobile optimizations
optimizeForMobile();

console.log('Aquibon Irrigation Products page JavaScript loaded successfully');
