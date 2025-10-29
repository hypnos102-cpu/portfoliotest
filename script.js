// ==================== //
// Smooth Scrolling
// ==================== //

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// ==================== //
// Navigation
// ==================== //

const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== //
// Animated Counter
// ==================== //

const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };

    updateCounter();
};

// ==================== //
// Portfolio Filter
// ==================== //

const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ==================== //
// Skill Bar Animation
// ==================== //

const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-progress');

    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        bar.style.width = progress + '%';
    });
};

// ==================== //
// Scroll Reveal Animation
// ==================== //

const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

// Add reveal class to elements
const addRevealClass = () => {
    const sectionsToReveal = document.querySelectorAll('.about-content > *, .portfolio-item, .skill-category, .contact-item, .contact-form-wrapper');
    sectionsToReveal.forEach(el => {
        el.classList.add('reveal');
    });
};

// ==================== //
// Parallax Effect
// ==================== //

const parallaxEffect = () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.animated-bg');

    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
};

// ==================== //
// Form Submission
// ==================== //

const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const formData = new FormData(contactForm);

    // Simulate form submission
    const submitButton = contactForm.querySelector('.btn');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.style.opacity = '0.7';

    setTimeout(() => {
        submitButton.textContent = 'Message Sent!';
        submitButton.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
            submitButton.style.opacity = '1';
            contactForm.reset();
        }, 2000);
    }, 1500);
});

// ==================== //
// Intersection Observer for Animations
// ==================== //

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate counters
            if (entry.target.classList.contains('stat-number')) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }

            // Animate skill bars
            if (entry.target.classList.contains('skills-content')) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }

            // Reveal animations
            if (entry.target.classList.contains('reveal')) {
                entry.target.classList.add('active');
            }
        }
    });
}, observerOptions);

// ==================== //
// Mouse Follow Effect
// ==================== //

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Create custom cursor (optional enhancement)
const createCursor = () => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: rgba(99, 102, 241, 0.5);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease;
        display: none;
    `;
    document.body.appendChild(cursor);

    const animateCursor = () => {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';

        requestAnimationFrame(animateCursor);
    };

    // Only show on desktop
    if (window.innerWidth > 768) {
        cursor.style.display = 'block';
        animateCursor();
    }

    // Scale cursor on hover
    document.querySelectorAll('a, button, .portfolio-item').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
};

// ==================== //
// Typing Effect for Hero Title
// ==================== //

const typeEffect = () => {
    const lines = document.querySelectorAll('.hero-title .line');

    lines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        line.style.display = 'block';

        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                line.textContent += text.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typeInterval);
            }
        }, 100 + (index * 50));
    });
};

// ==================== //
// Active Navigation Link
// ==================== //

const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
};

// ==================== //
// Add Portfolio Item Click Effect
// ==================== //

portfolioItems.forEach(item => {
    item.addEventListener('click', function() {
        // Create modal or expand animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// ==================== //
// Scroll Progress Indicator
// ==================== //

const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

// ==================== //
// Initialize Everything
// ==================== //

const init = () => {
    // Add reveal class to elements
    addRevealClass();

    // Observe elements
    document.querySelectorAll('.stat-number').forEach(el => observer.observe(el));
    document.querySelectorAll('.skills-content').forEach(el => observer.observe(el));
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Create enhancements
    createScrollProgress();
    createCursor();

    // Optional: Enable typing effect (comment out if you prefer fade-in)
    // typeEffect();
};

// ==================== //
// Event Listeners
// ==================== //

window.addEventListener('scroll', () => {
    revealOnScroll();
    parallaxEffect();
    updateActiveNavLink();
});

window.addEventListener('resize', () => {
    // Handle responsive adjustments
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ==================== //
// Page Load
// ==================== //

window.addEventListener('load', () => {
    init();

    // Add animation delay to portfolio items
    portfolioItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });
});

// Prevent scroll during page load animations
document.body.style.overflow = 'hidden';
setTimeout(() => {
    document.body.style.overflow = '';
}, 1000);
