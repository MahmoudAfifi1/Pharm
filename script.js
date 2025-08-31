// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mobileMenu.contains(event.target) && !navMenu.contains(event.target)) {
                mobileMenu.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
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

    // Add fade-in animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.about-card, .service-item, .contact-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
        
        // Real-time validation
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    }
});

// Form Validation Functions
function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    const fieldGroup = field.closest('.form-group');
    const errorElement = document.getElementById(fieldName + 'Error');

    // Clear previous validation states
    fieldGroup.classList.remove('error', 'success');
    if (errorElement) {
        errorElement.textContent = '';
    }

    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
        case 'firstName':
            if (!fieldValue) {
                errorMessage = 'الاسم الأول مطلوب';
                isValid = false;
            } else if (fieldValue.length < 2) {
                errorMessage = 'الاسم الأول يجب أن يكون حرفين على الأقل';
                isValid = false;
            } else if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(fieldValue)) {
                errorMessage = 'الاسم الأول يجب أن يحتوي على أحرف فقط';
                isValid = false;
            }
            break;

        case 'lastName':
            if (!fieldValue) {
                errorMessage = 'اسم العائلة مطلوب';
                isValid = false;
            } else if (fieldValue.length < 2) {
                errorMessage = 'اسم العائلة يجب أن يكون حرفين على الأقل';
                isValid = false;
            } else if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(fieldValue)) {
                errorMessage = 'اسم العائلة يجب أن يحتوي على أحرف فقط';
                isValid = false;
            }
            break;

        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!fieldValue) {
                errorMessage = 'البريد الإلكتروني مطلوب';
                isValid = false;
            } else if (!emailRegex.test(fieldValue)) {
                errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
                isValid = false;
            }
            break;

        case 'phone':
            if (fieldValue && !/^[\+]?[\s\-\(\)]*([0-9][\s\-\(\)]*){10,14}$/.test(fieldValue)) {
                errorMessage = 'يرجى إدخال رقم هاتف صحيح';
                isValid = false;
            }
            break;

        case 'subject':
            if (!fieldValue) {
                errorMessage = 'الموضوع مطلوب';
                isValid = false;
            }
            break;

        case 'message':
            if (!fieldValue) {
                errorMessage = 'الرسالة مطلوبة';
                isValid = false;
            } else if (fieldValue.length < 10) {
                errorMessage = 'الرسالة يجب أن تكون 10 أحرف على الأقل';
                isValid = false;
            } else if (fieldValue.length > 1000) {
                errorMessage = 'الرسالة يجب أن تكون أقل من 1000 حرف';
                isValid = false;
            }
            break;

        case 'privacy':
            if (!field.checked) {
                errorMessage = 'يجب الموافقة على سياسة الخصوصية';
                isValid = false;
            }
            break;
    }

    // Update UI based on validation result
    if (errorElement) {
        errorElement.textContent = errorMessage;
    }

    if (isValid) {
        fieldGroup.classList.add('success');
    } else {
        fieldGroup.classList.add('error');
    }

    return isValid;
}

function clearFieldError(field) {
    const fieldGroup = field.closest('.form-group');
    const errorElement = document.getElementById(field.name + 'Error');
    
    fieldGroup.classList.remove('error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function validateForm() {
    const form = document.getElementById('contactForm');
    const requiredFields = form.querySelectorAll('[required]');
    let isFormValid = true;

    requiredFields.forEach(field => {
        const isFieldValid = validateField(field);
        if (!isFieldValid) {
            isFormValid = false;
        }
    });

    return isFormValid;
}

// Form Submission Handler
async function handleFormSubmission(event) {
    event.preventDefault();

    const submitBtn = event.target.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const successMessage = document.getElementById('successMessage');

    // Validate form before submission
    if (!validateForm()) {
        // Focus on first error field
        const firstError = document.querySelector('.form-group.error input, .form-group.error select, .form-group.error textarea');
        if (firstError) {
            firstError.focus();
        }
        return;
    }

    // Show loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';

    // Collect form data
    const formData = new FormData(event.target);
    const formObject = Object.fromEntries(formData.entries());

    try {
        // Simulate form submission (replace with actual API call)
        await simulateFormSubmission(formObject);

        // Show success message
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({ behavior: 'smooth' });

        // Reset form
        event.target.reset();
        
        // Clear all validation states
        const formGroups = event.target.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.classList.remove('error', 'success');
        });

        const errorMessages = event.target.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.textContent = '';
        });

        // Auto-hide success message after 10 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 10000);

    } catch (error) {
        console.error('Form submission error:', error);
        alert('حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
}

// Simulate form submission (replace with actual API integration)
function simulateFormSubmission(formData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate success (90% success rate)
            if (Math.random() > 0.1) {
                console.log('Form submitted successfully:', formData);
                resolve({ success: true });
            } else {
                reject(new Error('Submission failed'));
            }
        }, 2000); // Simulate 2-second delay
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="margin-right: 10px; background: none; border: none; color: inherit; cursor: pointer; font-size: 1.2rem;">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        max-width: 400px;
        animation: slideDown 0.3s ease;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    // Add to DOM
    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Debounce function for performance optimization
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

// Add scroll-to-top functionality
function addScrollToTop() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: #2c5aa0;
        color: white;
        border: none;
        font-size: 20px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
    `;

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.body.appendChild(scrollToTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', debounce(() => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    }, 100));
}

// Initialize scroll-to-top functionality
document.addEventListener('DOMContentLoaded', addScrollToTop);

// Add keyboard navigation support
document.addEventListener('keydown', function(event) {
    // Escape key closes mobile menu
    if (event.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        const navMenu = document.getElementById('nav-menu');
        
        if (mobileMenu && navMenu) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// Error handling for images and other resources
document.addEventListener('error', function(event) {
    if (event.target.tagName === 'IMG') {
        console.warn('Failed to load image:', event.target.src);
        // You could add a placeholder image here
        event.target.style.display = 'none';
    }
}, true);

// Add loading state management
function showPageLoading() {
    document.body.classList.add('loading');
}

function hidePageLoading() {
    document.body.classList.remove('loading');
}

// Initialize loading state
document.addEventListener('DOMContentLoaded', function() {
    hidePageLoading();
});

// Add page transition effects
if ('startViewTransition' in document) {
    // Modern browsers with View Transitions API
    document.addEventListener('click', function(event) {
        if (event.target.matches('a[href]') && 
            event.target.hostname === window.location.hostname &&
            !event.target.hash) {
            
            event.preventDefault();
            const url = event.target.href;
            
            document.startViewTransition(() => {
                window.location.href = url;
            });
        }
    });
}
