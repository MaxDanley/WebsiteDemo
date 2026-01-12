/**
 * Done. Project Solutions - Website JavaScript
 * Handles navigation, interactions, and animations
 */

(function() {
    'use strict';

    // ============================================
    // DOM Elements
    // ============================================
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');

    // ============================================
    // Mobile Navigation
    // ============================================

    // Create overlay element for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    function openMenu() {
        if (navMenu) {
            navMenu.classList.add('show');
            overlay.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeMenu() {
        if (navMenu) {
            navMenu.classList.remove('show');
            overlay.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    // Event listeners for mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', openMenu);
    }

    if (navClose) {
        navClose.addEventListener('click', closeMenu);
    }

    overlay.addEventListener('click', closeMenu);

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenu();
        }
    });

    // ============================================
    // Header Scroll Effect
    // ============================================

    let lastScroll = 0;

    function handleScroll() {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class based on scroll position
        if (currentScroll > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // FAQ Accordion
    // ============================================

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    if (otherQuestion) {
                        otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                });

                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });

    // ============================================
    // Form Handling
    // ============================================

    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Get form data
            const name = document.getElementById('name')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const company = document.getElementById('company')?.value || '';
            const service = document.getElementById('service')?.value || '';
            const budget = document.getElementById('budget')?.value || '';
            const message = document.getElementById('message')?.value || '';

            // Build email body
            const emailBody = `
Name: ${name}
Email: ${email}
Company: ${company}
Service Interest: ${service}
Budget Range: ${budget}

Message:
${message}
            `.trim();

            // Build mailto URL
            const subject = encodeURIComponent(`Website Inquiry from ${name}`);
            const body = encodeURIComponent(emailBody);
            const mailtoUrl = `mailto:contactus@doneprojectsolutions.com?subject=${subject}&body=${body}`;

            // Prevent default form submission
            e.preventDefault();

            // Open email client
            window.location.href = mailtoUrl;
        });
    }

    // ============================================
    // Intersection Observer for Animations
    // ============================================

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animatedElements = document.querySelectorAll('.stat-card, .service-card, .testimonial-card, .value-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fadeInUp');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        animatedElements.forEach(el => {
            el.classList.add('animate-fadeInUp');
        });
    }

    // ============================================
    // Active Navigation Link Highlighting
    // ============================================

    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // ============================================
    // Scroll to Hash on Page Load
    // ============================================

    function scrollToHashOnLoad() {
        if (window.location.hash) {
            const targetElement = document.querySelector(window.location.hash);

            if (targetElement) {
                setTimeout(() => {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        }
    }

    // ============================================
    // Statistics Counter Animation
    // ============================================

    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                clearInterval(timer);
                current = target;
            }
            element.textContent = Math.floor(current) + '%';
        }, 16);
    }

    // Observe stat numbers for animation
    const statNumbers = document.querySelectorAll('.stat-card__number');

    if ('IntersectionObserver' in window && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = entry.target.textContent;
                    const numMatch = text.match(/\d+/);

                    if (numMatch) {
                        const target = parseInt(numMatch[0], 10);
                        const suffix = text.replace(/\d+/, '');

                        let current = 0;
                        const increment = target / 50;

                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                clearInterval(timer);
                                current = target;
                            }
                            entry.target.textContent = Math.floor(current) + suffix;
                        }, 30);
                    }

                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(el => statsObserver.observe(el));
    }

    // ============================================
    // Initialize
    // ============================================

    document.addEventListener('DOMContentLoaded', () => {
        handleScroll();
        setActiveNavLink();
        scrollToHashOnLoad();
    });

    // Run on page load if DOM is already loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            handleScroll();
            setActiveNavLink();
            scrollToHashOnLoad();
        });
    } else {
        handleScroll();
        setActiveNavLink();
        scrollToHashOnLoad();
    }

})();
