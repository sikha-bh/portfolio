document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Setup & Elements
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const iconMenu = document.querySelector('.icon-menu');
    const iconClose = document.querySelector('.icon-close');

    // 2. Scroll State (Header styling toggle)
    const handleScroll = () => {
        if (window.scrollY > 50) {
            document.body.classList.add('scrolled');
        } else {
            document.body.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once initially

    // 3. Mobile Menu Drawer Toggle
    const toggleMenu = () => {
        const isOpen = navMenu.classList.contains('open');
        if (isOpen) {
            navMenu.classList.remove('open');
            iconMenu.style.display = 'block';
            iconClose.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        } else {
            navMenu.classList.add('open');
            iconMenu.style.display = 'none';
            iconClose.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Lock scrolling
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking links on mobile
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // 4. Scroll Spy: Highlighting Active Nav Links dynamically
    const sections = document.querySelectorAll('section');
    const spyOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the main viewport area
        threshold: 0
    };

    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, spyOptions);

    sections.forEach(section => spyObserver.observe(section));

    // 5. Scroll Reveal: Dynamic fade up animations on scroll
    // Inject the reveal class dynamically into target components to keep HTML markup clean
    const elementsToReveal = document.querySelectorAll('.bento-item, .section-header, .about-text-card, .info-detail-item');
    
    elementsToReveal.forEach(el => {
        el.classList.add('reveal');
    });

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger slightly before element enters viewport
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop tracking after it animates in
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Contact Form validation & simulation
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop actual form submission

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            // Basic Frontend Validation
            if (!name || !email || !message) {
                showStatus('Please fill in all required fields.', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showStatus('Please enter a valid email address.', 'error');
                return;
            }

            // Simulating API Call
            submitBtn.disabled = true;
            const originalBtnHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = `
                Sending... 
                <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="animation: spin 1s linear infinite;">
                    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.2)"></circle>
                    <path d="M4 12a8 8 0 0 1 8-8"></path>
                </svg>
            `;

            // Inline spinner keyframes styles injected to document head
            if (!document.getElementById('spinner-styles')) {
                const style = document.createElement('style');
                style.id = 'spinner-styles';
                style.innerHTML = `
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);
            }

            setTimeout(() => {
                // Reset form fields
                contactForm.reset();
                showStatus(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;

                // Fade out the status after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }

    const showStatus = (msg, type) => {
        formStatus.textContent = msg;
        formStatus.className = 'form-status'; // Reset classes
        formStatus.classList.add(type);
        formStatus.style.display = 'block';
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };
});
