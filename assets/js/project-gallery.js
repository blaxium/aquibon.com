/*
=====================================
AQUIBON WEBSITE - PROJECT GALLERY JAVASCRIPT
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

'use strict';

// Global variables
let currentLightboxIndex = 0;
let currentProjectImages = [];

// Initialize project gallery functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeProjectGallery();
    initializeProjectModals();
    initializeImageLightbox();
    renderProjectCards();
    
    // Global cleanup function for any modal issues
    window.addEventListener('click', function(e) {
        const lightbox = document.getElementById('imageLightbox');
        if (lightbox && lightbox.classList.contains('active') && e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Ensure body scroll is restored on page focus
    window.addEventListener('focus', function() {
        const lightbox = document.getElementById('imageLightbox');
        const projectModal = document.getElementById('projectModal');
        
        // Check if no modals are open and clean up
        if ((!lightbox || !lightbox.classList.contains('active')) && 
            (!projectModal || !projectModal.classList.contains('show'))) {
            cleanupModalEffects();
        }
    });
});

// Cleanup function for modal effects
function cleanupModalEffects() {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    document.body.classList.remove('modal-open');
    
    // Remove any leftover backdrop elements
    const backdrops = document.querySelectorAll('.modal-backdrop');
    backdrops.forEach(backdrop => {
        if (backdrop.parentNode) {
            backdrop.parentNode.removeChild(backdrop);
        }
    });
    
    // Ensure lightbox is hidden
    const lightbox = document.getElementById('imageLightbox');
    if (lightbox && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
        lightbox.style.display = 'none';
    }
}

// Initialize project gallery
function initializeProjectGallery() {
    console.log('Initializing Aquibon Project Gallery...');
    
    // Add click event listeners to project action buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('project-btn-view') || e.target.closest('.project-btn-view')) {
            e.preventDefault();
            const projectId = e.target.getAttribute('data-project-id') || e.target.closest('.project-btn-view').getAttribute('data-project-id');
            openProjectModal(projectId);
        }
        
        if (e.target.classList.contains('project-btn-quote') || e.target.closest('.project-btn-quote')) {
            e.preventDefault();
            const projectId = e.target.getAttribute('data-project-id') || e.target.closest('.project-btn-quote').getAttribute('data-project-id');
            sendProjectQuote(projectId);
        }
        
        if (e.target.classList.contains('project-btn-call') || e.target.closest('.project-btn-call')) {
            e.preventDefault();
            makeProjectCall();
        }
    });
}

// Initialize project modals
function initializeProjectModals() {
    // Create modal container if it doesn't exist
    if (!document.getElementById('projectModal')) {
        createProjectModal();
    }
    
    // Add Bootstrap modal event listeners to handle cleanup
    document.addEventListener('hidden.bs.modal', function (e) {
        if (e.target.id === 'projectModal') {
            // Clean up any modal artifacts using the cleanup function
            cleanupModalEffects();
            
            console.log('Project modal cleanup completed');
        }
    });
}

// Create project modal
function createProjectModal() {
    const modalHTML = `
        <div class="modal fade project-modal" id="projectModal" tabindex="-1" aria-labelledby="projectModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="projectModalLabel">Project Details</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="modal-project-info">
                            <div class="modal-project-meta" id="projectMeta">
                                <!-- Project metadata will be inserted here -->
                            </div>
                            <div class="modal-project-overview" id="projectOverview">
                                <!-- Project overview will be inserted here -->
                            </div>
                            <div class="modal-project-results" id="projectResults">
                                <!-- Project results will be inserted here -->
                            </div>
                        </div>
                        <div class="project-gallery-section">
                            <div class="gallery-header">
                                <h5>Project Gallery</h5>
                                <p class="gallery-subtitle">Click on any image to view in full screen</p>
                            </div>
                            <div class="project-gallery-grid" id="projectGallery">
                                <!-- Project images will be inserted here -->
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="modal-action-buttons">
                            <a href="#" class="modal-action-btn modal-btn-quote" id="modalQuoteBtn">
                                <i class="fab fa-whatsapp"></i> Get A Quote
                            </a>
                            <a href="tel:+263773764844" class="modal-action-btn modal-btn-call">
                                <i class="fas fa-phone"></i> Call Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Initialize image lightbox
function initializeImageLightbox() {
    // Create lightbox if it doesn't exist
    if (!document.getElementById('imageLightbox')) {
        createImageLightbox();
    }
    
    // Add event listeners for lightbox
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('gallery-item') || e.target.closest('.gallery-item')) {
            e.preventDefault();
            const galleryItem = e.target.classList.contains('gallery-item') ? e.target : e.target.closest('.gallery-item');
            const imageIndex = parseInt(galleryItem.getAttribute('data-index'));
            openLightbox(imageIndex);
        }
    });
    
    // Keyboard navigation for lightbox
    document.addEventListener('keydown', function(e) {
        const lightbox = document.getElementById('imageLightbox');
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                previousImage();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            }
        }
    });
}

// Create image lightbox
function createImageLightbox() {
    const lightboxHTML = `
        <div class="image-lightbox" id="imageLightbox" style="display: none;">
            <div class="lightbox-content">
                <button class="lightbox-close" onclick="closeLightbox()">&times;</button>
                <button class="lightbox-nav lightbox-prev" onclick="previousImage()">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <img class="lightbox-image" id="lightboxImage" src="" alt="Project Image">
                <button class="lightbox-nav lightbox-next" onclick="nextImage()">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', lightboxHTML);
    
    // Add click outside to close functionality
    const lightbox = document.getElementById('imageLightbox');
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Render project cards with data from projects-data.js
function renderProjectCards() {
    const projectGallery = document.getElementById('project-gallery');
    if (!projectGallery || typeof projectsData === 'undefined') {
        console.warn('Project gallery container or project data not found');
        return;
    }
    
    // Clear existing content
    projectGallery.innerHTML = '';
    
    // Render each project
    projectsData.forEach((project, index) => {
        const projectCard = createProjectCard(project, index);
        projectGallery.appendChild(projectCard);
    });
    
    // Reinitialize AOS animations if available
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Create individual project card
function createProjectCard(project, index) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 mb-4 project-item';
    col.setAttribute('data-category', project.filters.join(' '));
    col.setAttribute('data-aos', 'fade-up');
    col.setAttribute('data-aos-delay', (index + 1) * 100);
    
    // Get first two key results for display
    const resultsKeys = Object.keys(project.results);
    const firstResult = resultsKeys[0] ? { key: resultsKeys[0], value: project.results[resultsKeys[0]] } : null;
    const secondResult = resultsKeys[1] ? { key: resultsKeys[1], value: project.results[resultsKeys[1]] } : null;
    
    col.innerHTML = `
        <div class="project-card">
            <div class="project-image-container">
                <img src="${project.featured}" alt="${project.name}" class="project-featured-image" loading="lazy">
                <div class="project-category-badge">${project.category}</div>
                <div class="project-location-badge">${project.location}</div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.name}</h3>
                <p class="project-overview">${project.overview}</p>
                ${firstResult && secondResult ? `
                <div class="project-results">
                    <div class="result-item">
                        <div class="result-value">${firstResult.value}</div>
                        <div class="result-label">${formatResultLabel(firstResult.key)}</div>
                    </div>
                    <div class="result-item">
                        <div class="result-value">${secondResult.value}</div>
                        <div class="result-label">${formatResultLabel(secondResult.key)}</div>
                    </div>
                </div>
                ` : ''}
                <div class="project-actions">
                    <button class="project-btn project-btn-view" data-project-id="${project.id}">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="project-btn project-btn-quote" data-project-id="${project.id}">
                        <i class="fab fa-whatsapp"></i> Quote
                    </button>
                    <a href="tel:+263773764844" class="project-btn project-btn-call">
                        <i class="fas fa-phone"></i> Call
                    </a>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Format result labels for display
function formatResultLabel(key) {
    const labelMap = {
        'depth': 'Depth',
        'yield': 'Yield',
        'beneficiaries': 'Beneficiaries',
        'duration': 'Duration'
    };
    return labelMap[key] || key.charAt(0).toUpperCase() + key.slice(1);
}

// Open project modal with project details
function openProjectModal(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) {
        console.error('Project not found:', projectId);
        return;
    }
    
    // Update modal content
    updateModalContent(project);
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('projectModal'));
    modal.show();
    
    // Track modal view
    trackProjectModalView(project.name);
}

// Update modal content with project data
function updateModalContent(project) {
    // Update modal title
    document.getElementById('projectModalLabel').textContent = project.name;
    
    // Update project metadata
    const projectMeta = document.getElementById('projectMeta');
    projectMeta.innerHTML = `
        <div class="meta-item">
            <div class="meta-label">Category</div>
            <div class="meta-value">${project.category}</div>
        </div>
        <div class="meta-item">
            <div class="meta-label">Location</div>
            <div class="meta-value">${project.location}</div>
        </div>
        <div class="meta-item">
            <div class="meta-label">Duration</div>
            <div class="meta-value">${project.results.duration || 'N/A'}</div>
        </div>
        <div class="meta-item">
            <div class="meta-label">Beneficiaries</div>
            <div class="meta-value">${project.results.beneficiaries || 'N/A'}</div>
        </div>
    `;
    
    // Update project overview
    const projectOverview = document.getElementById('projectOverview');
    projectOverview.innerHTML = `
        <h5>Project Overview</h5>
        <p>${project.projectOverview}</p>
    `;
    
    // Update project results
    const projectResults = document.getElementById('projectResults');
    const resultsHTML = Object.keys(project.results).map(key => `
        <div class="result-card">
            <div class="result-value">${project.results[key]}</div>
            <div class="result-label">${formatResultLabel(key)}</div>
        </div>
    `).join('');
    
    projectResults.innerHTML = `
        <h5>Project Results & Impact</h5>
        <div class="results-grid">
            ${resultsHTML}
        </div>
    `;
    
    // Update project gallery
    updateProjectGallery(project.images, project.name);
    
    // Update quote button
    const modalQuoteBtn = document.getElementById('modalQuoteBtn');
    modalQuoteBtn.setAttribute('data-project-id', project.id);
    modalQuoteBtn.onclick = () => sendProjectQuote(project.id);
}

// Update project gallery in modal
function updateProjectGallery(images, projectName) {
    const projectGallery = document.getElementById('projectGallery');
    currentProjectImages = images;
    
    const galleryHTML = images.map((image, index) => `
        <div class="gallery-item" data-index="${index}">
            <img src="${image}" alt="${projectName} - Image ${index + 1}" loading="lazy">
            <div class="gallery-item-overlay">
                <h6 class="gallery-item-title">${projectName} - Image ${index + 1}</h6>
            </div>
        </div>
    `).join('');
    
    projectGallery.innerHTML = galleryHTML;
}

// Open image lightbox
function openLightbox(index) {
    const lightbox = document.getElementById('imageLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    currentLightboxIndex = index;
    lightboxImage.src = currentProjectImages[index];
    
    // Make sure the lightbox is visible before adding active class
    lightbox.style.display = 'flex';
    
    // Use setTimeout to ensure proper animation
    setTimeout(() => {
        lightbox.classList.add('active');
    }, 10);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Close image lightbox
function closeLightbox() {
    const lightbox = document.getElementById('imageLightbox');
    if (!lightbox) return;
    
    lightbox.classList.remove('active');
    
    // Use cleanup function for consistent behavior
    cleanupModalEffects();
    
    // Ensure the lightbox is completely hidden with animation
    setTimeout(() => {
        if (lightbox && !lightbox.classList.contains('active')) {
            lightbox.style.display = 'none';
        }
    }, 300);
    
    console.log('Lightbox closed and cleaned up');
}

// Navigate to previous image
function previousImage() {
    if (currentProjectImages.length === 0) return;
    
    currentLightboxIndex = (currentLightboxIndex - 1 + currentProjectImages.length) % currentProjectImages.length;
    document.getElementById('lightboxImage').src = currentProjectImages[currentLightboxIndex];
}

// Navigate to next image
function nextImage() {
    if (currentProjectImages.length === 0) return;
    
    currentLightboxIndex = (currentLightboxIndex + 1) % currentProjectImages.length;
    document.getElementById('lightboxImage').src = currentProjectImages[currentLightboxIndex];
}

// Send project quote via WhatsApp
function sendProjectQuote(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) {
        console.error('Project not found for quote:', projectId);
        return;
    }
    
    const whatsappNumber = '263773764844';
    const message = project.whatsappMessage;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Track quote request
    trackProjectQuoteRequest(project.name);
    
    // Show confirmation notification
    showNotification(`Quote request sent for ${project.name}. We'll respond via WhatsApp shortly!`, 'success');
}

// Make project call
function makeProjectCall() {
    // Track call attempt
    trackProjectCallAttempt();
    
    // Show confirmation for mobile devices
    if (isMobileDevice()) {
        showNotification('Initiating call to +263 773 764 844...', 'info');
    }
}

// Check if device is mobile
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--white);
                border-radius: 8px;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
                z-index: 10000;
                max-width: 400px;
                animation: slideInRight 0.3s ease;
            }
            .notification-success { border-left: 4px solid var(--primary-green); }
            .notification-info { border-left: 4px solid var(--secondary-blue); }
            .notification-warning { border-left: 4px solid var(--accent-orange); }
            .notification-error { border-left: 4px solid #f44336; }
            .notification-content {
                display: flex;
                align-items: center;
                padding: 15px 20px;
                gap: 12px;
            }
            .notification-content i {
                font-size: 1.2rem;
                color: var(--primary-green);
            }
            .notification-success .notification-content i { color: var(--primary-green); }
            .notification-info .notification-content i { color: var(--secondary-blue); }
            .notification-warning .notification-content i { color: var(--accent-orange); }
            .notification-error .notification-content i { color: #f44336; }
            .notification-content span {
                flex: 1;
                color: var(--text-gray);
                font-size: 0.95rem;
            }
            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: var(--text-gray);
                cursor: pointer;
                opacity: 0.7;
            }
            .notification-close:hover { opacity: 1; }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'info': 'info-circle',
        'warning': 'exclamation-triangle',
        'error': 'times-circle'
    };
    return icons[type] || 'info-circle';
}

// Tracking functions
function trackProjectModalView(projectName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'project_modal_view', {
            'event_category': 'Project Interaction',
            'event_label': projectName,
            'page_location': window.location.href
        });
    }
    console.log('Project modal viewed:', projectName);
}

function trackProjectQuoteRequest(projectName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'project_quote_request', {
            'event_category': 'Lead Generation',
            'event_label': projectName,
            'page_location': window.location.href
        });
    }
    console.log('Project quote requested:', projectName);
}

function trackProjectCallAttempt() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'project_call_attempt', {
            'event_category': 'Contact Interaction',
            'event_label': 'Phone Call',
            'page_location': window.location.href
        });
    }
    console.log('Project call attempted');
}

// Export functions for external use
window.AquibonProjectGallery = {
    openProjectModal,
    sendProjectQuote,
    makeProjectCall,
    openLightbox,
    closeLightbox,
    previousImage,
    nextImage,
    cleanupModalEffects
};

// Additional safety mechanism - cleanup on page visibility change
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        // Small delay to ensure any animations complete
        setTimeout(() => {
            const lightbox = document.getElementById('imageLightbox');
            const projectModal = document.getElementById('projectModal');
            
            // If no visible modals, ensure cleanup
            if ((!lightbox || !lightbox.classList.contains('active')) && 
                (!projectModal || !projectModal.classList.contains('show'))) {
                cleanupModalEffects();
            }
        }, 500);
    }
});

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeProjectGallery);
} else {
    initializeProjectGallery();
}
