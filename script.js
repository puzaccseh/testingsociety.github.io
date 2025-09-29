// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// FAQ Toggle Functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Simple validation
        if (!formObject.name || !formObject.email || !formObject.subject || !formObject.message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formObject.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        this.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        max-width: 400px;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Set colors based on type
    const colors = {
        success: { bg: '#10b981', text: 'white' },
        error: { bg: '#ef4444', text: 'white' },
        info: { bg: '#2563eb', text: 'white' }
    };
    
    notification.style.backgroundColor = colors[type].bg;
    notification.style.color = colors[type].text;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 15, 35, 0.98)';
        navbar.style.boxShadow = '0 2px 30px rgba(0, 255, 136, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 255, 136, 0.2)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .category-card, .event-card, .testimonial-card, .team-member, .achievement-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Load additional sections dynamically
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('sections.html');
        const sectionsHTML = await response.text();
        
        // Parse the HTML
        const parser = new DOMParser();
        const doc = parser.parseFromString(sectionsHTML, 'text/html');
        
        // Insert sections into their respective containers
        const aboutSection = doc.querySelector('#about');
        const learningSection = doc.querySelector('#learning');
        const eventsSection = doc.querySelector('#events');
        const testimonialsSection = doc.querySelector('#testimonials');
        const contactSection = doc.querySelector('#contact');
        
        if (aboutSection) {
            document.getElementById('about-section').innerHTML = aboutSection.outerHTML;
        }
        if (learningSection) {
            document.getElementById('learning-section').innerHTML = learningSection.outerHTML;
        }
        if (eventsSection) {
            document.getElementById('events-section').innerHTML = eventsSection.outerHTML;
        }
        if (testimonialsSection) {
            document.getElementById('testimonials-section').innerHTML = testimonialsSection.outerHTML;
        }
        if (contactSection) {
            document.getElementById('contact-section').innerHTML = contactSection.outerHTML;
        }
        
        // Re-initialize FAQ functionality after loading sections
        initializeFAQ();
        initializeContactForm();
        
    } catch (error) {
        console.log('Sections file not found, using inline content');
    }
});

// Initialize FAQ functionality
function initializeFAQ() {
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// Initialize contact form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Simple validation
            if (!formObject.name || !formObject.email || !formObject.subject || !formObject.message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formObject.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            this.reset();
        });
    }
}

// Counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Initialize counter animation when elements come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe achievement items for counter animation
document.addEventListener('DOMContentLoaded', () => {
    const achievementSection = document.querySelector('.achievements');
    if (achievementSection) {
        counterObserver.observe(achievementSection);
    }
});

// Blog post loading simulation
function loadBlogPosts() {
    const blogPosts = [
        {
            title: "The Future of Web Development",
            excerpt: "Exploring emerging technologies and trends shaping the web development landscape...",
            icon: "fas fa-laptop-code",
            readTime: "5 min read"
        },
        {
            title: "Cybersecurity Best Practices",
            excerpt: "Essential security measures every developer should implement in their projects...",
            icon: "fas fa-lock",
            readTime: "7 min read"
        },
        {
            title: "Building Successful Tech Teams",
            excerpt: "Insights on collaboration, communication, and team dynamics in tech organizations...",
            icon: "fas fa-users",
            readTime: "6 min read"
        }
    ];
    
    return blogPosts;
}

// Partnership logos animation
function initializePartnerLogos() {
    const partnerLogos = document.querySelectorAll('.partner-card');
    
    partnerLogos.forEach((logo, index) => {
        logo.style.animationDelay = `${index * 0.2}s`;
        logo.classList.add('fade-in-up');
    });
}

// Event Registration Links - No modal needed since using direct links

// Initialize all animations and interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Initialize partner logos animation
    setTimeout(initializePartnerLogos, 1000);
    
    // Event registration now uses direct links
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Handle select dropdown labels
document.addEventListener('DOMContentLoaded', () => {
    const selectElements = document.querySelectorAll('select');
    
    selectElements.forEach(select => {
        // Handle change event
        select.addEventListener('change', function() {
            const label = this.nextElementSibling;
            if (this.value && label) {
                label.style.top = '-0.5rem';
                label.style.left = '0.75rem';
                label.style.fontSize = '0.8rem';
                label.style.color = '#6366f1';
                label.style.background = '#0f0f23';
                label.style.padding = '0 0.25rem';
            }
        });
        
        // Check initial value
        if (select.value) {
            const label = select.nextElementSibling;
            if (label) {
                label.style.top = '-0.5rem';
                label.style.left = '0.75rem';
                label.style.fontSize = '0.8rem';
                label.style.color = '#6366f1';
                label.style.background = '#0f0f23';
                label.style.padding = '0 0.25rem';
            }
        }
    });
});

// Achievement List See More Functionality
document.addEventListener('DOMContentLoaded', () => {
    const achievementLists = document.querySelectorAll('.achievements-list');
    
    achievementLists.forEach(list => {
        const badges = list.querySelectorAll('.achievement-badge');
        
        // Only add "See More" if there are more than 3 badges
        if (badges.length > 3) {
            // Add collapsed class initially
            list.classList.add('collapsed');
            
            // Create "See More" button
            const seeMoreBtn = document.createElement('button');
            seeMoreBtn.className = 'see-more-btn';
            seeMoreBtn.textContent = `See More (${badges.length - 3})`;
            seeMoreBtn.setAttribute('aria-expanded', 'false');
            
            // Insert button after the achievements list
            list.parentNode.insertBefore(seeMoreBtn, list.nextSibling);
            
            // Add click event listener
            seeMoreBtn.addEventListener('click', () => {
                const isCollapsed = list.classList.contains('collapsed');
                
                if (isCollapsed) {
                    // Expand - show all badges
                    list.classList.remove('collapsed');
                    seeMoreBtn.textContent = 'See Less';
                    seeMoreBtn.setAttribute('aria-expanded', 'true');
                } else {
                    // Collapse - show only first 3 badges
                    list.classList.add('collapsed');
                    seeMoreBtn.textContent = `See More (${badges.length - 3})`;
                    seeMoreBtn.setAttribute('aria-expanded', 'false');
                }
            });
        }
    });
});

// Gallery Filter Functionality
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryGrid = document.querySelector('.gallery-grid');
    let gallerySeeMoreBtn = null;
    
    // Initialize gallery see more functionality
    function initializeGallerySeeMore() {
        const visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
        
        if (visibleItems.length > 9) {
            // Add collapsed class initially
            galleryGrid.classList.add('collapsed');
            
            // Create "See More" button if it doesn't exist
            if (!gallerySeeMoreBtn) {
                const seeMoreContainer = document.createElement('div');
                seeMoreContainer.className = 'gallery-see-more-container';
                
                gallerySeeMoreBtn = document.createElement('button');
                gallerySeeMoreBtn.className = 'gallery-see-more-btn';
                gallerySeeMoreBtn.textContent = `See More (${visibleItems.length - 9})`;
                gallerySeeMoreBtn.setAttribute('aria-expanded', 'false');
                
                seeMoreContainer.appendChild(gallerySeeMoreBtn);
                galleryGrid.parentNode.insertBefore(seeMoreContainer, galleryGrid.nextSibling);
                
                // Add click event listener
                gallerySeeMoreBtn.addEventListener('click', () => {
                    const isCollapsed = galleryGrid.classList.contains('collapsed');
                    
                    if (isCollapsed) {
                        // Expand - show all items
                        galleryGrid.classList.remove('collapsed');
                        gallerySeeMoreBtn.textContent = 'See Less';
                        gallerySeeMoreBtn.setAttribute('aria-expanded', 'true');
                    } else {
                        // Collapse - show only first 9 items
                        galleryGrid.classList.add('collapsed');
                        gallerySeeMoreBtn.textContent = `See More (${visibleItems.length - 9})`;
                        gallerySeeMoreBtn.setAttribute('aria-expanded', 'false');
                    }
                });
            }
            gallerySeeMoreBtn.classList.remove('hidden');
        } else {
            // Hide see more button if 9 or fewer items
            if (gallerySeeMoreBtn) {
                gallerySeeMoreBtn.classList.add('hidden');
            }
            galleryGrid.classList.remove('collapsed');
        }
    }
    
    // Add click event listeners to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    // Add fade-in animation
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.transition = 'all 0.4s ease';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.transition = 'all 0.3s ease';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(-20px)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300);
                }
            });
            
            // Re-initialize see more functionality after filtering
            setTimeout(() => {
                initializeGallerySeeMore();
            }, 400);
        });
    });
    
    // Initialize gallery items with animation
    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Initialize see more functionality
    setTimeout(() => {
        initializeGallerySeeMore();
    }, galleryItems.length * 100 + 200);
});
