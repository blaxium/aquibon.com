/*
=====================================
AQUIBON WEBSITE - SEO & PERFORMANCE OPTIMIZATION
=====================================
Project: Aquibon Water & Solar Solutions
Developer: Blaxium Hub
Author: Brian Guvava
Version: 1.0.0
=====================================
*/

// SEO and Performance optimization functions
(function() {
  'use strict';

  // Initialize optimization features when DOM is loaded
  document.addEventListener('DOMContentLoaded', function() {
    initializeLazyLoading();
    initializeImageOptimization();
    initializePreloadOptimization();
    initializeCriticalResourceHints();
    initializeStructuredData();
    initializeAccessibilityEnhancements();
    initializePerformanceMonitoring();
  });

  // Lazy loading for images
  function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('lazy');
              img.classList.add('loaded');
              observer.unobserve(img);
            }
          }
        });
      }, {
        rootMargin: '50px 0px',
        threshold: 0.01
      });

      // Observe all lazy images
      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    } else {
      // Fallback for older browsers
      document.querySelectorAll('img[data-src]').forEach(img => {
        img.src = img.dataset.src;
      });
    }
  }

  // Image optimization
  function initializeImageOptimization() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
      // Add loading attribute for native lazy loading
      if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }
      
      // Add error handling
      img.addEventListener('error', function() {
        // Replace with placeholder if image fails to load
        this.src = 'assets/images/placeholder.jpg';
        this.alt = 'Image not available';
      });
      
      // Add load event for performance tracking
      img.addEventListener('load', function() {
        this.classList.add('loaded');
      });
    });
  }

  // Preload optimization
  function initializePreloadOptimization() {
    // Preload critical fonts
    const fontLinks = [
      'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap'
    ];
    
    fontLinks.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = href;
      link.onload = function() {
        this.onload = null;
        this.rel = 'stylesheet';
      };
      document.head.appendChild(link);
    });

    // Preload critical images on homepage
    if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
      const criticalImages = [
        'assets/images/hero.png',
        'assets/images/AquibonLogo.png'
      ];
      
      criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });
    }
  }

  // Critical resource hints
  function initializeCriticalResourceHints() {
    // DNS prefetch for external resources
    const externalDomains = [
      'cdn.jsdelivr.net',
      'cdnjs.cloudflare.com',
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'unpkg.com',
      'maps.googleapis.com'
    ];
    
    externalDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = `//${domain}`;
      document.head.appendChild(link);
    });

    // Preconnect to critical third-party origins
    const preconnectDomains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com'
    ];
    
    preconnectDomains.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = href;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });
  }

  // Enhanced structured data
  function initializeStructuredData() {
    // Add Organization structured data if not present
    if (!document.querySelector('script[type="application/ld+json"]')) {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Aquibon Pvt Ltd",
        "url": "https://aquibon.com",
        "logo": "https://aquibon.com/assets/images/AquibonLogo.png",
        "description": "Zimbabwe's premier provider of borehole drilling, solar installations, and irrigation systems. Professional water and energy solutions across Southern Africa.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "9 Peterborough Road",
          "addressLocality": "Belmont, Bulawayo",
          "addressRegion": "Matabeleland South",
          "addressCountry": "ZW"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+263-292-461-739",
          "contactType": "customer service",
          "areaServed": "ZW",
          "availableLanguage": "English"
        },
        "sameAs": [
          "https://www.facebook.com/Aquibon-105903831779965",
          "https://twitter.com/Aquibon_ZW",
          "https://wa.me/263773764844"
        ],
        "foundingDate": "2010",
        "numberOfEmployees": {
          "@type": "QuantitativeValue",
          "value": "10-50"
        },
        "serviceArea": {
          "@type": "Place",
          "name": "Zimbabwe and Southern Africa"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Water and Solar Solutions",
          "itemListElement": [
            {
              "@type": "OfferCatalog",
              "name": "Water Solutions",
              "description": "Borehole drilling, water pumping systems, and water storage solutions"
            },
            {
              "@type": "OfferCatalog",
              "name": "Solar Solutions", 
              "description": "Residential and commercial solar installations, solar maintenance"
            },
            {
              "@type": "OfferCatalog",
              "name": "Irrigation Systems",
              "description": "Agricultural irrigation design and installation"
            }
          ]
        }
      };

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    // Add breadcrumb structured data
    addBreadcrumbStructuredData();
  }

  // Breadcrumb structured data
  function addBreadcrumbStructuredData() {
    const pathArray = window.location.pathname.split('/').filter(x => x);
    const breadcrumbList = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": []
    };

    // Always include home
    breadcrumbList.itemListElement.push({
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://aquibon.com/"
    });

    // Add current page if not home
    if (pathArray.length > 0) {
      let currentPath = '';
      pathArray.forEach((segment, index) => {
        currentPath += '/' + segment;
        const pageName = getPageNameFromPath(segment);
        breadcrumbList.itemListElement.push({
          "@type": "ListItem",
          "position": index + 2,
          "name": pageName,
          "item": `https://aquibon.com${currentPath}`
        });
      });
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(breadcrumbList);
    document.head.appendChild(script);
  }

  // Get page name from path
  function getPageNameFromPath(path) {
    const pageNames = {
      'about.html': 'About Us',
      'about': 'About Us',
      'projects.html': 'Projects',
      'projects': 'Projects',
      'contact.html': 'Contact',
      'contact': 'Contact',
      'services': 'Services'
    };
    return pageNames[path] || path.charAt(0).toUpperCase() + path.slice(1);
  }

  // Accessibility enhancements
  function initializeAccessibilityEnhancements() {
    // Add focus indicators for keyboard navigation
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });

    document.addEventListener('mousedown', function() {
      document.body.classList.remove('keyboard-navigation');
    });

    // Ensure all images have alt text
    document.querySelectorAll('img').forEach(img => {
      if (!img.hasAttribute('alt')) {
        img.setAttribute('alt', '');
      }
    });

    // Add ARIA labels to interactive elements without text
    document.querySelectorAll('button, a').forEach(element => {
      if (!element.textContent.trim() && !element.getAttribute('aria-label')) {
        const icon = element.querySelector('i[class*="fa-"]');
        if (icon) {
          const iconClass = Array.from(icon.classList).find(cls => cls.startsWith('fa-'));
          if (iconClass) {
            const actionName = iconClass.replace('fa-', '').replace('-', ' ');
            element.setAttribute('aria-label', actionName);
          }
        }
      }
    });

    // Improve form accessibility
    document.querySelectorAll('input, select, textarea').forEach(input => {
      const label = document.querySelector(`label[for="${input.id}"]`);
      if (!label && input.id) {
        input.setAttribute('aria-label', input.placeholder || input.name || 'Input field');
      }
    });
  }

  // Performance monitoring
  function initializePerformanceMonitoring() {
    // Core Web Vitals monitoring
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint (LCP)
      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          console.log('LCP:', entry.startTime);
          
          // Send to analytics (replace with actual implementation)
          if (typeof gtag === 'function') {
            gtag('event', 'web_vitals', {
              name: 'LCP',
              value: Math.round(entry.startTime),
              event_category: 'Performance'
            });
          }
        }
      }).observe({entryTypes: ['largest-contentful-paint']});

      // First Input Delay (FID)
      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          console.log('FID:', entry.processingStart - entry.startTime);
          
          if (typeof gtag === 'function') {
            gtag('event', 'web_vitals', {
              name: 'FID',
              value: Math.round(entry.processingStart - entry.startTime),
              event_category: 'Performance'
            });
          }
        }
      }).observe({entryTypes: ['first-input']});

      // Cumulative Layout Shift (CLS)
      let clsValue = 0;
      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        }
        
        console.log('CLS:', clsValue);
        
        if (typeof gtag === 'function') {
          gtag('event', 'web_vitals', {
            name: 'CLS',
            value: Math.round(clsValue * 1000),
            event_category: 'Performance'
          });
        }
      }).observe({entryTypes: ['layout-shift']});
    }

    // Page load performance
    window.addEventListener('load', function() {
      const perfData = performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      const domContentLoadedTime = perfData.domContentLoadedEventEnd - perfData.navigationStart;
      
      console.log('Page Load Time:', pageLoadTime + 'ms');
      console.log('DOM Content Loaded:', domContentLoadedTime + 'ms');
      
      // Send to analytics
      if (typeof gtag === 'function') {
        gtag('event', 'page_load_time', {
          value: pageLoadTime,
          event_category: 'Performance'
        });
      }
    });
  }

  // SEO meta tag validation
  function validateSEOMetaTags() {
    const requiredMetaTags = [
      'description',
      'keywords',
      'author'
    ];

    const missingTags = [];
    requiredMetaTags.forEach(tag => {
      if (!document.querySelector(`meta[name="${tag}"]`)) {
        missingTags.push(tag);
      }
    });

    if (missingTags.length > 0) {
      console.warn('Missing SEO meta tags:', missingTags);
    }

    // Check title length
    const title = document.title;
    if (title.length < 30 || title.length > 60) {
      console.warn('Title length should be between 30-60 characters. Current:', title.length);
    }

    // Check meta description length
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      const descLength = description.getAttribute('content').length;
      if (descLength < 120 || descLength > 160) {
        console.warn('Meta description should be between 120-160 characters. Current:', descLength);
      }
    }
  }

  // Image compression and format optimization
  function optimizeImages() {
    // Check for WebP support and provide fallbacks
    function supportsWebP() {
      return new Promise((resolve) => {
        const webP = new Image();
        webP.onload = webP.onerror = function () {
          resolve(webP.height === 2);
        };
        webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
      });
    }

    supportsWebP().then(isSupported => {
      if (isSupported) {
        // Replace JPEG/PNG sources with WebP when supported
        document.querySelectorAll('img[src$=".jpg"], img[src$=".jpeg"], img[src$=".png"]').forEach(img => {
          const webpSrc = img.src.replace(/\.(jpg|jpeg|png)$/, '.webp');
          
          // Check if WebP version exists
          fetch(webpSrc, { method: 'HEAD' })
            .then(response => {
              if (response.ok) {
                img.src = webpSrc;
              }
            })
            .catch(() => {
              // Keep original format if WebP doesn't exist
            });
        });
      }
    });
  }

  // Initialize all optimizations
  function initializeAllOptimizations() {
    validateSEOMetaTags();
    optimizeImages();
    
    // Add performance timing to console for debugging
    if (process.env.NODE_ENV === 'development') {
      window.addEventListener('load', function() {
        console.table({
          'DNS Lookup': performance.timing.domainLookupEnd - performance.timing.domainLookupStart,
          'TCP Connection': performance.timing.connectEnd - performance.timing.connectStart,
          'Request Time': performance.timing.responseEnd - performance.timing.requestStart,
          'DOM Processing': performance.timing.domContentLoadedEventEnd - performance.timing.domLoading,
          'Resource Loading': performance.timing.loadEventEnd - performance.timing.domContentLoadedEventEnd,
          'Total Load Time': performance.timing.loadEventEnd - performance.timing.navigationStart
        });
      });
    }
  }

  // Run optimizations
  initializeAllOptimizations();

  // Export for debugging
  window.AquibonSEO = {
    validateSEOMetaTags,
    optimizeImages,
    initializeLazyLoading,
    initializeStructuredData
  };

})();
