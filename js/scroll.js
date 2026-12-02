// ===================================
// SCROLL ANIMATIONS & EFFECTS
// ===================================

// Initialize scroll animations on page load
document.addEventListener('DOMContentLoaded', () => {
    initScrollObserver();
    initParallaxEffect();
    initScrollProgress();
    initStickyNavigation();
    initScrollTriggers();
});

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

function initScrollObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation classes
                entry.target.classList.add('animated');
                entry.target.style.opacity = '1';
                
                // Specific animations for different elements
                if (entry.target.classList.contains('fade-in')) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                }
                
                if (entry.target.classList.contains('slide-left')) {
                    entry.target.style.animation = 'slideInFromLeft 0.6s ease forwards';
                }
                
                if (entry.target.classList.contains('slide-right')) {
                    entry.target.style.animation = 'slideInFromRight 0.6s ease forwards';
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.fade-in, .slide-left, .slide-right, [data-scroll-animate]'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ===================================
// PARALLAX EFFECT
// ===================================

function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.getAttribute('data-parallax')) || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ===================================
// SCROLL PROGRESS BAR
// ===================================

function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    });
}

// ===================================
// STICKY NAVIGATION
// ===================================

function initStickyNavigation() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;

    let lastScrollTop = 0;
    let isNavbarVisible = true;

    window.addEventListener('scroll', debounce(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Show navbar on scroll up
        if (scrollTop < lastScrollTop && !isNavbarVisible) {
            navbar.style.transform = 'translateY(0)';
            isNavbarVisible = true;
        }
        // Hide navbar on scroll down (only if scrolled more than navbar height)
        else if (scrollTop > lastScrollTop && scrollTop > 80 && isNavbarVisible) {
            navbar.style.transform = 'translateY(-100%)';
            isNavbarVisible = false;
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, 10));
}

// ===================================
// SCROLL TRIGGERS
// ===================================

function initScrollTriggers() {
    const triggers = document.querySelectorAll('[data-scroll-trigger]');
    
    if (triggers.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const action = entry.target.getAttribute('data-scroll-trigger');
                
                switch(action) {
                    case 'animate-progress':
                        animateProgressBars(entry.target);
                        break;
                    case 'animate-counter':
                        animateCounters(entry.target);
                        break;
                    case 'play-animation':
                        entry.target.classList.add('animated');
                        break;
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    triggers.forEach(trigger => observer.observe(trigger));
}

// ===================================
// PROGRESS BAR ANIMATION
// ===================================

function animateProgressBars(container) {
    const progressBars = container.querySelectorAll('.progress');
    
    progressBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.transition = 'width 1s ease';
            bar.style.width = targetWidth;
        }, 100);
    });
}

// ===================================
// COUNTER ANIMATION
// ===================================

function animateCounters(container) {
    const counters = container.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// ===================================
// SMOOTH SCROLL TO ELEMENT
// ===================================

function smoothScrollToElement(selector, offset = 80) {
    const element = document.querySelector(selector);
    
    if (!element) return;

    const targetPosition = element.offsetTop - offset;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Add smooth scroll to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===================================
// SCROLL REVEAL EFFECT
// ===================================

class ScrollReveal {
    constructor(options = {}) {
        this.options = {
            distance: options.distance || 30,
            duration: options.duration || 600,
            delay: options.delay || 0,
            origin: options.origin || 'bottom',
            ...options
        };
        
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.1 }
        );

        document.querySelectorAll('[data-scroll-reveal]').forEach(el => {
            observer.observe(el);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                this.reveal(entry.target);
            }
        });
    }

    reveal(element) {
        const delay = parseFloat(element.getAttribute('data-scroll-delay')) || this.options.delay;
        const duration = parseFloat(element.getAttribute('data-scroll-duration')) || this.options.duration;
        const distance = parseFloat(element.getAttribute('data-scroll-distance')) || this.options.distance;

        element.style.animation = `slideInUp ${duration}ms ease ${delay}ms forwards`;
    }
}

// Initialize scroll reveal
if (document.querySelectorAll('[data-scroll-reveal]').length > 0) {
    new ScrollReveal();
}

// ===================================
// LAZY LOADING IMAGES
// ===================================

function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.classList.remove('lazy');
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img.lazy').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading on page load
document.addEventListener('DOMContentLoaded', initLazyLoading);

// ===================================
// SCROLL POSITION RESTORATION
// ===================================

function saveScrollPosition() {
    sessionStorage.setItem('scrollPosition', window.scrollY);
}

function restoreScrollPosition() {
    const scrollPosition = sessionStorage.getItem('scrollPosition');
    if (scrollPosition) {
        window.scrollTo(0, parseInt(scrollPosition));
    }
}

window.addEventListener('beforeunload', saveScrollPosition);
window.addEventListener('load', restoreScrollPosition);

// ===================================
// UTILITY FUNCTIONS
// ===================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Get scroll position
function getScrollPosition() {
    return {
        x: window.pageXOffset || document.documentElement.scrollLeft,
        y: window.pageYOffset || document.documentElement.scrollTop
    };
}

// Check if element is in viewport
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Export functions
window.ScrollReveal = ScrollReveal;
window.smoothScrollToElement = smoothScrollToElement;
window.getScrollPosition = getScrollPosition;
window.isElementInViewport = isElementInViewport;
