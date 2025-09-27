// SS Edit Studio - Professional Video Editing Website
// JavaScript for enhanced user experience and interactivity

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initPortfolioFilter();
    initContactForm();
    initScrollAnimations();
    initMobileMenu();
    initSmoothScrolling();
    initHeaderScroll();
});

// Navigation and Header Functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav__link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
                
                // Update active navigation
                updateActiveNav(targetId);
            }
        });
    });
}

function updateActiveNav(targetId) {
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
            header.style.borderBottomColor = 'rgba(255, 140, 0, 0.2)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.borderBottomColor = 'rgba(255, 140, 0, 0.1)';
        }
        
        // Auto-update active navigation based on scroll position
        updateActiveNavOnScroll();
        
        lastScrollY = currentScrollY;
    });
}

function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav__link');
    const headerHeight = document.querySelector('.header').offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - headerHeight - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scrollPosition = window.scrollY;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            navLinks.forEach(link => link.classList.remove('active'));
            const correspondingLink = document.querySelector(`.nav__link[href="#${section.id}"]`);
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

// Mobile Menu Functionality
function initMobileMenu() {
    const menuToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('.nav__menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('nav__menu--active');
            this.classList.toggle('nav__toggle--active');
            
            // Toggle menu icon
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

function closeMobileMenu() {
    const navMenu = document.querySelector('.nav__menu');
    const menuToggle = document.querySelector('.nav__toggle');
    const icon = menuToggle ? menuToggle.querySelector('i') : null;
    
    if (navMenu && navMenu.classList.contains('nav__menu--active')) {
        navMenu.classList.remove('nav__menu--active');
        menuToggle.classList.remove('nav__toggle--active');
        
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
}

// Portfolio Filter Functionality
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.portfolio__filter');
    const portfolioItems = document.querySelectorAll('.portfolio__item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Update active filter button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Contact Form Functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (validateForm()) {
                // Show loading state
                showFormLoading();
                
                // Simulate form submission (replace with actual form handling)
                setTimeout(() => {
                    showFormSuccess();
                    resetForm();
                }, 2000);
            }
        });
        
        // Add real-time validation
        const formInputs = contactForm.querySelectorAll('.form-control');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
}

function validateForm() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('.form-control[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous errors
    clearFieldError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        errorMessage = `${getFieldLabel(fieldName)} is required`;
        isValid = false;
    }
    
    // Email validation
    if (fieldType === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMessage = 'Please enter a valid email address';
            isValid = false;
        }
    }
    
    // Name validation
    if (fieldName === 'name' && value && value.length < 2) {
        errorMessage = 'Name must be at least 2 characters long';
        isValid = false;
    }
    
    // Message validation
    if (fieldName === 'message' && value && value.length < 10) {
        errorMessage = 'Message must be at least 10 characters long';
        isValid = false;
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    const existingError = formGroup.querySelector('.field-error');
    
    if (existingError) {
        existingError.textContent = message;
    } else {
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.color = '#ff6b6b';
        errorElement.style.fontSize = '12px';
        errorElement.style.marginTop = '5px';
        formGroup.appendChild(errorElement);
    }
    
    field.style.borderColor = '#ff6b6b';
}

function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.field-error');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    field.style.borderColor = 'rgba(255, 140, 0, 0.3)';
}

function getFieldLabel(fieldName) {
    const labels = {
        'name': 'Name',
        'email': 'Email',
        'project-type': 'Project Type',
        'message': 'Message'
    };
    return labels[fieldName] || fieldName;
}

function showFormLoading() {
    const submitButton = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Message...';
    submitButton.style.opacity = '0.7';
    
    // Store original text for later restoration
    submitButton.dataset.originalText = originalText;
}

function showFormSuccess() {
    const submitButton = document.querySelector('#contactForm button[type="submit"]');
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully! We\'ll get back to you within 24 hours.';
    successMessage.style.cssText = `
        background: rgba(76, 175, 80, 0.1);
        border: 1px solid rgba(76, 175, 80, 0.3);
        color: #4CAF50;
        padding: 15px;
        border-radius: 10px;
        margin-bottom: 20px;
        text-align: center;
        font-weight: 500;
    `;
    
    const form = document.getElementById('contactForm');
    form.insertBefore(successMessage, form.firstChild);
    
    // Reset button
    submitButton.disabled = false;
    submitButton.textContent = submitButton.dataset.originalText || 'Send Message';
    submitButton.style.opacity = '1';
    
    // Remove success message after 5 seconds
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.remove();
        }
    }, 5000);
}

function resetForm() {
    const form = document.getElementById('contactForm');
    form.reset();
    
    // Clear any remaining errors
    const errorElements = form.querySelectorAll('.field-error');
    errorElements.forEach(error => error.remove());
    
    // Reset field styles
    const fields = form.querySelectorAll('.form-control');
    fields.forEach(field => {
        field.style.borderColor = 'rgba(255, 140, 0, 0.3)';
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .service__card,
        .portfolio__item,
        .review__card,
        .contact__item,
        .section__header
    `);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Smooth Scrolling Enhancement
function initSmoothScrolling() {
    // Enhanced smooth scrolling for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Demo Reel Functionality
document.addEventListener('DOMContentLoaded', function() {
    const demoReelButton = document.querySelector('.video-placeholder .btn');
    
    if (demoReelButton) {
        demoReelButton.addEventListener('click', function() {
            // Simulate demo reel playing
            const placeholder = document.querySelector('.video-placeholder');
            placeholder.innerHTML = `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%;">
                    <i class="fas fa-play-circle" style="font-size: 60px; color: var(--ss-premium-orange); margin-bottom: 20px;"></i>
                    <h3 style="color: var(--ss-white); margin-bottom: 15px;">Demo Reel Playing...</h3>
                    <p style="color: var(--ss-gray); margin-bottom: 20px;">This would contain your actual demo reel video</p>
                    <button class="btn btn--secondary" onclick="location.reload()">Reset</button>
                </div>
            `;
        });
    }
});

// Portfolio Item Click Functionality
document.addEventListener('DOMContentLoaded', function() {
    const portfolioButtons = document.querySelectorAll('.portfolio__overlay .btn');
    
    portfolioButtons.forEach(button => {
        button.addEventListener('click', function() {
            const portfolioItem = this.closest('.portfolio__item');
            const projectTitle = portfolioItem.querySelector('h4').textContent;
            
            // Create modal or redirect to project page
            showProjectModal(projectTitle);
        });
    });
});

function showProjectModal(projectTitle) {
    // Create a simple modal for project details
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        backdrop-filter: blur(10px);
    `;
    
    modal.innerHTML = `
        <div style="background: rgba(10, 10, 10, 0.95); border: 1px solid rgba(255, 140, 0, 0.3); border-radius: 20px; padding: 40px; max-width: 500px; text-align: center; position: relative;">
            <button onclick="this.closest('.project-modal').remove()" style="position: absolute; top: 15px; right: 20px; background: none; border: none; color: var(--ss-premium-orange); font-size: 24px; cursor: pointer;">&times;</button>
            <h3 style="color: var(--ss-premium-orange); margin-bottom: 20px; font-family: var(--font-heading);">${projectTitle}</h3>
            <p style="color: var(--ss-gray); margin-bottom: 30px;">This project showcases our professional video editing capabilities. Contact us to see the full portfolio and discuss your project requirements.</p>
            <div style="display: flex; gap: 20px; justify-content: center;">
                <button class="btn btn--primary" onclick="document.querySelector('a[href=\\\"#contact\\\"]').click(); this.closest('.project-modal').remove();">Get in Touch</button>
                <button class="btn btn--secondary" onclick="this.closest('.project-modal').remove()">Close</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal on click outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.querySelector('.project-modal')) {
            document.querySelector('.project-modal').remove();
        }
    });
}

// Security and Professional Touch
document.addEventListener('DOMContentLoaded', function() {
    // Add security indicators
    const securityBadges = document.querySelectorAll('.security-badge, .security-notice');
    
    securityBadges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Prevent right-click on demo content (professional touch)
    document.addEventListener('contextmenu', function(e) {
        if (e.target.closest('.portfolio__item, .demo-reel__player')) {
            e.preventDefault();
            showSecurityMessage();
        }
    });
});

function showSecurityMessage() {
    const message = document.createElement('div');
    message.textContent = 'Content is protected - Contact us for full portfolio access';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--ss-premium-orange);
        color: var(--ss-white);
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 500;
        z-index: 3000;
        font-size: 14px;
        box-shadow: 0 10px 30px rgba(255, 140, 0, 0.3);
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 3000);
}

// Performance optimization
document.addEventListener('DOMContentLoaded', function() {
    // Lazy load background images for better performance
    const sections = document.querySelectorAll('.hero, .services, .demo-reel, .contact');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('bg-loaded');
                imageObserver.unobserve(entry.target);
            }
        });
    });
    
    sections.forEach(section => {
        imageObserver.observe(section);
    });
});

// Add CSS for mobile menu animation
const mobileMenuStyles = `
    <style>
        @media (max-width: 768px) {
            .nav__menu {
                position: fixed;
                top: 70px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 70px);
                background: rgba(10, 10, 10, 0.98);
                backdrop-filter: blur(20px);
                flex-direction: column;
                align-items: center;
                justify-content: flex-start;
                padding-top: 50px;
                transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                border-right: 1px solid rgba(255, 140, 0, 0.2);
            }
            
            .nav__menu--active {
                left: 0;
            }
            
            .nav__item {
                margin: 20px 0;
            }
            
            .nav__link {
                font-size: 20px;
                padding: 10px 20px;
                display: block;
            }
            
            .nav__toggle--active .fa-bars {
                display: none;
            }
            
            .nav__toggle--active .fa-times {
                display: block;
            }
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', mobileMenuStyles);