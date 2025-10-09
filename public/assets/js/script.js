// Hakikisha AI - JavaScript Functionality

// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();

    // Initialize mobile menu
    initMobileMenu();

    // Initialize smooth scrolling
    initSmoothScrolling();

    // Initialize scroll effects
    initScrollEffects();

    // Initialize button animations
    initButtonAnimations();
});

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    
    if (mobileMenuBtn && mobileMenu && menuIcon && closeIcon) {
        mobileMenuBtn.addEventListener('click', function() {
            const isOpen = mobileMenu.classList.contains('active');
            
            if (isOpen) {
                mobileMenu.classList.remove('active');
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            } else {
                mobileMenu.classList.add('active');
                menuIcon.style.display = 'none';
                closeIcon.style.display = 'block';
            }
        });
        
        // Close mobile menu when clicking on links
        const mobileLinks = document.querySelectorAll('.nav-mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            });
        });
    }
}

// Smooth Scrolling for Anchor Links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80; // Account for fixed header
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

// Scroll Effects
function initScrollEffects() {
    const nav = document.querySelector('.nav');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove backdrop blur based on scroll position
        if (scrollTop > 50) {
            nav.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            nav.style.background = 'rgba(255, 255, 255, 0.8)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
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
    
    // Observe service cards for fade-in effect
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}
// Animated Counters
function animateCounter(el, target, suffix = "", duration = 2000) {
    let start = 0;
    let increment = target / (duration / 16); // ~60fps
    let current = start;

    function update() {
      current += increment;
      if (current >= target) {
        el.textContent = target + suffix;
      } else {
        el.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(update);
      }
    }
    update();
  }

  document.addEventListener("DOMContentLoaded", () => {
    animateCounter(document.getElementById("accuracy"), 100, "%");
    animateCounter(document.getElementById("clients"), 5, "+");
    animateCounter(document.getElementById("support"), 24, "/7");
  });

// Button Animations
function initButtonAnimations() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (this.classList.contains('btn-emerald') || this.classList.contains('btn-hero')) {
                this.style.transform = 'translateY(-2px)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        button.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.position = 'absolute';
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });
}
// Accordion Functionality for FAQ Section
document.addEventListener('DOMContentLoaded', function() {
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(btn => {
        btn.addEventListener('click', function() {
            const expanded = this.getAttribute('aria-expanded') === 'true';
            // Optionally close others for single-open accordion
            questions.forEach(q => {
                q.setAttribute('aria-expanded', 'false');
                document.getElementById(q.getAttribute('aria-controls')).hidden = true;
            });
            if (!expanded) {
                this.setAttribute('aria-expanded', 'true');
                document.getElementById(this.getAttribute('aria-controls')).hidden = false;
            }
        });
    });
});
// Floating Animation for Hero Icons
function initFloatingAnimation() {
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach((icon, index) => {
        const delay = index * 2000; // 2 second delay between each icon
        
        setTimeout(() => {
            icon.style.animation = `float 6s ease-in-out infinite`;
        }, delay);
    });
}

// Initialize floating animation after DOM is loaded
document.addEventListener('DOMContentLoaded', initFloatingAnimation);

// Add ripple animation keyframe
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-icon');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Form Validation (if forms are added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Utility Functions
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

// Smooth page load animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Service Card Interactions
function initServiceCardInteractions() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize service card interactions
document.addEventListener('DOMContentLoaded', initServiceCardInteractions);

// Performance optimization: Throttle scroll events
const throttledScrollHandler = debounce(function() {
    // Scroll-based animations can be added here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');
        const closeIcon = document.getElementById('close-icon');
        
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        }
    }
});
// Get current year for footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Add focus styles for better accessibility
const style2 = document.createElement('style');
style2.textContent = `
    .btn:focus-visible {
        outline: 2px solid var(--emerald);
        outline-offset: 2px;
    }
    
    .nav-link:focus-visible,
    .nav-mobile-link:focus-visible,
    .footer-link:focus-visible {
        outline: 2px solid var(--emerald);
        outline-offset: 2px;
        border-radius: 4px;
    }
`;
document.head.appendChild(style2);

 // Mouse tracking for bot movement
const floatingBot = document.getElementById('floatingBot');
let mousePosition = { x: 0, y: 0 };

function handleMouseMove(e) {
    const rect = document.body.getBoundingClientRect();
    const x = (e.clientX - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.height / 2) / rect.height;
    
    mousePosition.x = x * 20;
    mousePosition.y = y * 20;
    
    // Apply mouse-based transform while preserving animations
    floatingBot.style.transform = `translate(${mousePosition.x}px, ${mousePosition.y}px)`;
}

// Add event listeners
window.addEventListener('mousemove', handleMouseMove);

// Optional: Add click interaction for extra fun
floatingBot.addEventListener('click', function() {
    this.style.transform += ' scale(1.2)';
    setTimeout(() => {
        this.style.transform = `translate(${mousePosition.x}px, ${mousePosition.y}px)`;
    }, 200);
});

// Add some random sparkle effects
function createRandomSparkle() {
    const sparkle = document.createElement('div');
    sparkle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: var(--accent);
        border-radius: 50%;
        pointer-events: none;
        animation: ping 1s ease-out forwards;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        z-index: 5;
    `;
    
    document.body.appendChild(sparkle);
    
    // Remove sparkle after animation
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Create random sparkles every few seconds
setInterval(createRandomSparkle, 3000);

// Add loading state management
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Remove loading states from any elements
    document.querySelectorAll('.loading').forEach(el => {
        el.classList.remove('loading');
    });
});

// Booking Modal Functions
function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('bookingDate').min = today;
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset form
    document.getElementById('bookingForm').reset();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBookingModal();
    }
}

// Handle booking form submission
async function handleBookingSubmission(e) {
    e.preventDefault();
    
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Booking...';
    submitButton.disabled = true;
    
    try {
        const formData = new FormData(e.target);
        const bookingData = {
            type: 'booking',
            firstName: formData.get('name').split(' ')[0] || formData.get('name'),
            lastName: formData.get('name').split(' ').slice(1).join(' ') || '',
            email: formData.get('email'),
            company: formData.get('company') || 'Not provided',
            phone: formData.get('phone') || 'Not provided',
            solution: formData.get('solution'),
            message: `Appointment Request:
            Date: ${formData.get('date')}
            Time: ${formData.get('time')}
            Solution Interest: ${formData.get('solution')}
            Phone: ${formData.get('phone') || 'Not provided'}
            Additional Info: ${formData.get('message') || 'None'}`
        };
        
        const response = await fetch('https://g4drwzaymg.execute-api.us-east-1.amazonaws.com/prod/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Origin': window.location.origin
            },
            body: JSON.stringify(bookingData)
        });
        
        const result = await response.json();
        
        if (response.ok && result.success) {
            // Success
            alert('Appointment booked successfully! We will contact you within 24 hours to confirm your appointment.');
            closeBookingModal();
        } else {
            throw new Error(result.message || 'Failed to book appointment');
        }
        
    } catch (error) {
        console.error('Booking error:', error);
        alert('Sorry, there was an error booking your appointment. Please try again or contact us directly at hello@hakikisha-ai.com');
    } finally {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Initialize booking form handler
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmission);
    }
});
// contact form expand/collapse
// document.getElementById('expandFormBtn').addEventListener('click', function() {
//     var expandable = document.getElementById('expandable-fields');
//     var expanded = expandable.style.display === 'block';
//     expandable.style.display = expanded ? 'none' : 'block';
//     this.textContent = expanded ? 'Show More +' : 'Show Fewer Fields -';
//     this.querySelector('i').setAttribute('data-lucide', expanded ? 'chevron-down' : 'chevron-up');
//     this.setAttribute('aria-expanded', !expanded);
// });

// Cookie Consent Management (Index page only)
document.addEventListener('DOMContentLoaded', () => {
    const cookieBanner = document.getElementById('cookie-banner');
    
    // Only run cookie banner logic if on index page
    if (cookieBanner) {
        const acceptBtn = document.getElementById('accept-cookies');
        const denyBtn = document.getElementById('deny-cookies');
        const manageBtn = document.getElementById('manage-cookies');
        
        // Check if user has already made a choice
        const cookieConsent = localStorage.getItem('cookieConsent');
        
        if (!cookieConsent) {
            // Show banner after a short delay
            setTimeout(() => {
                cookieBanner.classList.add('show');
            }, 1000);
        }
        
        // Accept cookies
        acceptBtn.addEventListener('click', () => {
            recordConsent('accepted', 'explicit');
            hideBanner();
            enableAnalytics();
        });
        
        // Deny cookies
        denyBtn.addEventListener('click', () => {
            recordConsent('denied', 'explicit');
            hideBanner();
            disableAnalytics();
        });
        
        // Manage preferences (redirect to privacy policy)
        manageBtn.addEventListener('click', () => {
            window.location.href = 'privacy.html#cookies';
        });
        
        function hideBanner() {
            cookieBanner.classList.remove('show');
            setTimeout(() => {
                cookieBanner.style.display = 'none';
            }, 300);
        }
        
        // Auto-hide banner if user scrolls significantly (implied consent)
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (!cookieConsent && window.scrollY > 1000) {
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    recordConsent('implied', 'scroll');
                    hideBanner();
                    enableAnalytics();
                }, 2000);
            }
        });
    }
    
    // Apply cookie preferences site-wide
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (cookieConsent === 'accepted' || cookieConsent === 'implied') {
        enableAnalytics();
    } else if (cookieConsent === 'denied') {
        disableAnalytics();
    }
    
    function recordConsent(choice, method) {
        const consentRecord = {
            choice: choice,
            method: method,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href,
            ip: null, // Will be filled by server
            sessionId: getOrCreateSessionId()
        };
        
        // Store locally for immediate use
        localStorage.setItem('cookieConsent', choice);
        localStorage.setItem('cookieConsentRecord', JSON.stringify(consentRecord));
        
        // Send to server for compliance logging
        sendConsentToServer(consentRecord);
    }
    
    function getOrCreateSessionId() {
        let sessionId = sessionStorage.getItem('sessionId');
        if (!sessionId) {
            sessionId = 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            sessionStorage.setItem('sessionId', sessionId);
        }
        return sessionId;
    }
    
    function sendConsentToServer(consentRecord) {
        // Production API endpoint
        const apiEndpoint = 'https://g4drwzaymg.execute-api.us-east-1.amazonaws.com/prod/cookie-consent';
            
        // Send consent record to server for compliance storage
        fetch(apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(consentRecord)
        }).then(response => {
            if (response.ok) {
                console.log('Consent recorded successfully');
            } else {
                throw new Error('Server response not ok');
            }
        }).catch(error => {
            console.log('Consent logging failed:', error);
            // Store in localStorage as backup for later sync
            const backupConsents = JSON.parse(localStorage.getItem('backupConsents') || '[]');
            backupConsents.push(consentRecord);
            localStorage.setItem('backupConsents', JSON.stringify(backupConsents));
        });
    }
    
    function enableAnalytics() {
        // Enable analytics tracking
        console.log('Analytics enabled');
        // Add your analytics code here (Google Analytics, etc.)
    }
    
    function disableAnalytics() {
        // Disable analytics tracking
        console.log('Analytics disabled');
        // Remove analytics cookies and disable tracking
    }
});

// Add loading state management
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Remove loading states from any elements
    document.querySelectorAll('.loading').forEach(el => {
        el.classList.remove('loading');
    });
});
// // Contact Form Functions
// function openContactModal() {
//     const modal = document.getElementById('contactModal');
//     modal.style.display = 'block';
//     document.body.style.overflow = 'hidden';
// }

// function closeContactModal() {
//     const modal = document.getElementById('contactModal');
//     modal.style.display = 'none';
//     document.body.style.overflow = 'auto';

//     // Reset form
//     document.getElementById('contactForm').reset();
// }

// // Close modal when clicking outside
// window.onclick = function(event) {
//     const modal = document.getElementById('contactModal');
//     if (event.target === modal) {
//         closeContactModal();
//     }
// }

// // Handle contact form submission
// async function handleContactSubmission(e) {
//     e.preventDefault();

//     const submitButton = e.target.querySelector('button[type="submit"]');
//     const originalText = submitButton.textContent;

//     // Show loading state
//     submitButton.textContent = 'Sending...';
//     submitButton.disabled = true;

//     try {
//         const formData = new FormData(e.target);
//         const contactData = {
//             type: 'contact',
//             name: formData.get('name'),
//             email: formData.get('email'),
//             message: formData.get('message')
//         };

//         const response = await fetch('https://g4drwzaymg.execute-api.us-east-1.amazonaws.com/prod/contact', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Origin': window.location.origin
//             },
//             body: JSON.stringify(contactData)
//         });

//         const result = await response.json();

//         if (response.ok && result.success) {
//             // Success
//             alert('Your message has been sent successfully! We will get back to you within 24 hours.');
//             closeContactModal();
//         } else {
//             throw new Error(result.message || 'Failed to send message');
//         }

//     } catch (error) {
//         console.error('Contact error:', error);
//         alert('Sorry, there was an error sending your message. Please try again or contact us directly at hello@hakikisha-ai.com');
//     } finally {
//         // Reset button
//         submitButton.textContent = originalText;
//         submitButton.disabled = false;
//     }
// }

// // Initialize contact form handler
// document.addEventListener('DOMContentLoaded', function() {
//     const contactForm = document.getElementById('contactForm');
//     if (contactForm) {
//         contactForm.addEventListener('submit', handleContactSubmission);
//     }
// });
