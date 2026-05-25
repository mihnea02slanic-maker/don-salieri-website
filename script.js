// Image Modal Functionality
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');

// Add click event to all gallery images AND tractor images
document.addEventListener('DOMContentLoaded', () => {
    const galleryImages = document.querySelectorAll('.gallery-image img');
    const tractorImages = document.querySelectorAll('.tractor-image img');
    
    // Gallery images
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            if (this.src && !this.src.includes('placeholder')) {
                modal.style.display = 'block';
                modalImg.src = this.src;
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
        });
    });
    
    // Tractor images
    tractorImages.forEach(img => {
        img.addEventListener('click', function() {
            if (this.src && !this.src.includes('placeholder')) {
                modal.style.display = 'block';
                modalImg.src = this.src;
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
        });
    });
});

// Close modal when clicking X
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scroll
});

// Close modal when clicking outside image
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        const loadingScreen = document.querySelector('.loading-screen');
        loadingScreen.classList.add('fade-out');
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 2000);
});

// Navigation Active State
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Smooth Scroll for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Real-time Clock
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = `${hours}:${minutes}:${seconds}`;
    }
}

setInterval(updateClock, 1000);
updateClock();

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Operation Cards Animation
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

// Observe operation cards and intelligence cards
document.addEventListener('DOMContentLoaded', () => {
    const operationCards = document.querySelectorAll('.operation-card');
    const intelCards = document.querySelectorAll('.intel-card');
    
    operationCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    intelCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Control Buttons Functionality
const controlButtons = document.querySelectorAll('.control-btn');
const operationCards = document.querySelectorAll('.operation-card');

controlButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        controlButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filter = button.textContent.toLowerCase();
        
        operationCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else if (filter === 'critical' && card.classList.contains('high-priority')) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else if (filter === 'completed' && card.classList.contains('completed')) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Progress Bar Animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Trigger progress bar animation when operations section is visible
const operationsSection = document.getElementById('operations');
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateProgressBars();
            progressObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

if (operationsSection) {
    progressObserver.observe(operationsSection);
}

// Stats Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('$')) {
            element.textContent = `$${(current / 1000000).toFixed(1)}M`;
        } else if (element.textContent.includes('%')) {
            element.textContent = `${Math.floor(current)}%`;
        } else {
            element.textContent = Math.floor(current).toString();
        }
    }, 16);
}

// Trigger counter animation when hero section is visible
const heroSection = document.querySelector('.hero');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statValues = document.querySelectorAll('.stat-value');
            
            statValues.forEach(stat => {
                const text = stat.textContent;
                let target = 0;
                
                if (text.includes('$')) {
                    target = 2.4;
                } else if (text.includes('%')) {
                    target = 98;
                } else {
                    target = parseInt(text.replace(/[^0-9]/g, ''));
                }
                
                animateCounter(stat, target);
            });
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (heroSection) {
    statsObserver.observe(heroSection);
}

// Network Connection Points Animation
function animateConnectionPoints() {
    const connectionPoints = document.querySelectorAll('.connection-point');
    
    connectionPoints.forEach((point, index) => {
        if (point.classList.contains('active')) {
            point.style.animation = `pulse 2s infinite ${index * 0.2}s`;
        }
    });
}

// Trigger connection points animation when intelligence section is visible
const intelligenceSection = document.getElementById('intelligence');
const intelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateConnectionPoints();
            intelObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

if (intelligenceSection) {
    intelObserver.observe(intelligenceSection);
}

// Add subtle parallax effect to hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect to stat items
document.addEventListener('DOMContentLoaded', () => {
    const statItems = document.querySelectorAll('.stat-item');
    
    statItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or return to dashboard
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Number keys for navigation (1-4)
    if (e.key >= '1' && e.key <= '4') {
        const index = parseInt(e.key) - 1;
        const navLink = navLinks[index];
        if (navLink) {
            navLink.click();
        }
    }
});

// Add dynamic status updates simulation
function simulateStatusUpdates() {
    const statusIndicators = document.querySelectorAll('.status-indicator.online');
    
    setInterval(() => {
        statusIndicators.forEach(indicator => {
            // Randomly flicker to simulate real-time monitoring
            if (Math.random() > 0.95) {
                indicator.style.background = 'var(--warning)';
                setTimeout(() => {
                    indicator.style.background = 'var(--success)';
                }, 1000);
            }
        });
    }, 5000);
}

// Initialize status updates
simulateStatusUpdates();

// Add print styles for dashboard export
window.addEventListener('beforeprint', () => {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

// Performance optimization: Throttle scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }
    
    scrollTimeout = window.requestAnimationFrame(() => {
        updateActiveNav();
        
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
});

// Add error handling for missing elements
function safeQuerySelector(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element not found: ${selector}`);
    }
    return element;
}

// Initialize all features safely
document.addEventListener('DOMContentLoaded', () => {
    // Safe initialization of all features
    const clockElement = safeQuerySelector('#current-time');
    if (clockElement) {
        updateClock();
        setInterval(updateClock, 1000);
    }
    
    const navLinksExist = document.querySelectorAll('.nav-link').length > 0;
    if (navLinksExist) {
        updateActiveNav();
    }
    
    console.log('Cartel Headquarters Dashboard initialized successfully');
});
