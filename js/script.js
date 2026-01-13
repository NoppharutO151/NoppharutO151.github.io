/**
 * Portfolio Website JavaScript
 * Personal Portfolio for Job Application
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initScrollEffects();
    initSkillBars();
    initSmoothScroll();
    initAnimations();
});

/**
 * Navigation functionality
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navbar.contains(event.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(function(section) {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector('.nav-link[href*="' + sectionId + '"]');
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(function(link) {
                        link.classList.remove('active');
                    });
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);
}

/**
 * Scroll effects and animations
 */
function initScrollEffects() {
    // Back to top button functionality if needed
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        heroSection.style.minHeight = 'calc(100vh - 70px)';
    }
}

/**
 * Skill bars animation
 */
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-progress');
    
    // Check if IntersectionObserver is available
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const width = entry.target.style.width;
                    entry.target.style.width = '0%';
                    
                    setTimeout(function() {
                        entry.target.style.width = width;
                    }, 100);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        skillItems.forEach(function(item) {
            observer.observe(item);
        });
    }
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const navbarHeight = document.getElementById('navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/**
 * Scroll animations using Intersection Observer
 */
function initAnimations() {
    const animatedElements = document.querySelectorAll(
        '.skill-category, .timeline-item, .education-card, .contact-item, .about-content'
    );
    
    animatedElements.forEach(function(element) {
        element.classList.add('animate-on-scroll');
    });
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(function(element) {
            observer.observe(element);
        });
    }
}

/**
 * Contact form functionality (if added in the future)
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            let isValid = true;
            const requiredFields = ['name', 'email', 'message'];
            
            requiredFields.forEach(function(field) {
                const input = contactForm.querySelector('[name="' + field + '"]');
                if (!data[field] || data[field].trim() === '') {
                    isValid = false;
                    highlightError(input);
                } else {
                    removeError(input);
                }
            });
            
            // Email validation
            const emailInput = contactForm.querySelector('[name="email"]');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (data.email && !emailRegex.test(data.email)) {
                isValid = false;
                highlightError(emailInput);
            }
            
            if (isValid) {
                // Show success message (in a real implementation, send to server)
                showNotification('ข้อความถูกส่งเรียบร้อยแล้ว! ขอบคุณที่ติดต่อ', 'success');
                contactForm.reset();
            }
        });
    }
}

/**
 * Highlight form field with error
 */
function highlightError(element) {
    if (element) {
        element.style.borderColor = '#e94560';
        element.style.boxShadow = '0 0 0 3px rgba(233, 69, 96, 0.1)';
    }
}

/**
 * Remove error highlight from form field
 */
function removeError(element) {
    if (element) {
        element.style.borderColor = '';
        element.style.boxShadow = '';
    }
}

/**
 * Show notification to user
 */
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = 
        'position: fixed;' +
        'bottom: 20px;' +
        'right: 20px;' +
        'padding: 1rem 2rem;' +
        'border-radius: 8px;' +
        'color: white;' +
        'font-weight: 500;' +
        'z-index: 9999;' +
        'animation: fadeInUp 0.3s ease;' +
        'background-color: ' + (type === 'success' ? '#2ecc71' : '#e74c3c') + ';';
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(function() {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        notification.style.transition = 'all 0.3s ease';
        
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 3000);
}

/**
 * Download CV functionality
 * Note: Replace with actual PDF file path
 */
function initDownloadCV() {
    const downloadBtn = document.getElementById('download-cv');
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // In a real implementation, this would download the actual CV PDF
            // For now, show a notification
            showNotification('กรุณาเพิ่มไฟล์ CV ของคุณในโฟลเดอร์และอัปเดตลิงก์ในโค้ด', 'info');
            
            // Example of actual download implementation:
            // window.open('path/to/your-cv.pdf', '_blank');
            // or
            // const link = document.createElement('a');
            // link.href = 'path/to/your-cv.pdf';
            // link.download = 'Noppharut_Onlamoon_CV.pdf';
            // link.click();
        });
    }
}

// Initialize download CV functionality
initDownloadCV();

// Re-initialize contact form (if form is added)
initContactForm();

/**
 * Typing effect for hero section (optional enhancement)
 */
function initTypewriter() {
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.visibility = 'visible';
        
        let i = 0;
        
        function type() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(type, 100);
            }
        }
        
        // Start typing after a short delay
        setTimeout(type, 1000);
    }
}

// Uncomment the line below to enable typewriter effect
// initTypewriter();

/**
 * Lazy loading for images (if added in the future)
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(function(img) {
            imageObserver.observe(img);
        });
    }
}

// Call lazy loading initialization
initLazyLoading();

/**
 * Console welcome message for developers
 */
console.log('%c Welcome to Noppharut Portfolio! ', 'background: #1a1a2e; color: #e94560; font-size: 16px; padding: 10px;');
console.log('%c Feel free to explore the code. Built with HTML, CSS, and Vanilla JavaScript. ', 'background: #16213e; color: #b2bec3; font-size: 12px; padding: 5px;');
