
document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Switcher Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.className = savedTheme;
        updateThemeIcon(savedTheme);
    }

    if(themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('light-mode')) {
                body.className = 'rgb-mode';
                localStorage.setItem('theme', 'rgb-mode');
                updateThemeIcon('rgb-mode');
            } else if (body.classList.contains('rgb-mode')) {
                body.className = ''; // Default dark
                localStorage.setItem('theme', '');
                updateThemeIcon('');
            } else {
                body.className = 'light-mode';
                localStorage.setItem('theme', 'light-mode');
                updateThemeIcon('light-mode');
            }
        });
    }

    function updateThemeIcon(theme) {
        if(!themeToggle) return;
        if (theme === 'light-mode') {
            themeToggle.textContent = '☀️';
        } else if (theme === 'rgb-mode') {
            themeToggle.textContent = '🌈';
        } else {
            themeToggle.textContent = '🌙';
        }
    }

    // 2. Mobile Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-list li a');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navList.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(hamburger) hamburger.classList.remove('active');
            if(navList) navList.classList.remove('active');
        });
    });

    // 3. Active Link Highlight (Current URL)
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active-link');
        } else if (currentPath === '' && linkPath === 'index.html') {
             link.classList.add('active-link');
        } else {
            link.classList.remove('active-link');
        }
    });

    // 4. Mouse Follow Effect (for RGB mode mainly)
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        document.documentElement.style.setProperty('--mouse-x', x + 'px');
        document.documentElement.style.setProperty('--mouse-y', y + 'px');
    });

    // 5. Sound Effects
    const clickSound1 = new Audio('computer-mouse-click-02-383961.mp3');
    const clickSound2 = new Audio('mouse-click-405462.mp3');

    document.addEventListener('click', () => {
        // Play a random click sound
        const sound = Math.random() > 0.5 ? clickSound1 : clickSound2;
        sound.currentTime = 0;
        sound.play().catch(e => console.log('Audio play failed (interaction needed first):', e));
    });

    // 5.5. Smooth Scrolling (Lenis)
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis();

        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }

    // 6. GSAP Animations
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Header Animation
        gsap.from(".header", {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // Hero Animations (only if hero exists)
        if (document.querySelector('.hero')) {
            const tl = gsap.timeline();
            tl.from(".profile-wrapper", {
                scale: 0,
                opacity: 0,
                duration: 1,
                ease: "back.out(1.7)"
            })
            .from(".hero-title", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.5")
            .from(".hero-tagline", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.6")
            .from(".hero-buttons", {
                y: 20,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.6");
        }

        // Page Section Animations (for other pages)
        // Select direct children of specific containers to animate them in sequence
        const animatedContainers = document.querySelectorAll('.page-section .container');
        animatedContainers.forEach(container => {
             gsap.from(container.children, {
                scrollTrigger: {
                    trigger: container,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out"
            });
        });

        // Card Hover 3D Tilt Effect using GSAP
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
                const rotateY = ((x - centerX) / centerX) * 10;

                gsap.to(card, {
                    perspective: 1000,
                    rotationX: rotateX,
                    rotationY: rotateY,
                    scale: 1.05,
                    duration: 0.1,
                    ease: "power1.out"
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    scale: 1,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.5)"
                });
            });
        });
    }
// 6. GSAP Animations ended above


    // 7. Contact Form Handling (Indian Flag Animation)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Create Overlay
            const overlay = document.createElement('div');
            overlay.className = 'indian-flag-overlay active';
            
            // Create Chakra
            const chakraContainer = document.createElement('div');
            chakraContainer.className = 'chakra-container';
            const chakra = document.createElement('div');
            chakra.className = 'ashoka-chakra';
            
            // Add 24 spokes (12 lines crossing)
            for(let i=0; i<12; i++) {
                const spoke = document.createElement('div');
                spoke.className = 'spoke';
                spoke.style.transform = `rotate(${i * 15}deg)`;
                chakra.appendChild(spoke);
            }
            
            chakraContainer.appendChild(chakra);
            overlay.appendChild(chakraContainer);

            // Success Message
            const msg = document.createElement('div');
            msg.className = 'success-message';
            msg.innerText = 'Message Sent! Jai Hind! 🇮🇳';
            overlay.appendChild(msg);

            document.body.appendChild(overlay);

            // Play Anthem or Sound if available (Optional, requested 'Animation')
            
            // Remove after 4 seconds
            setTimeout(() => {
                overlay.classList.remove('active');
                setTimeout(() => {
                    overlay.remove();
                    contactForm.reset();
                }, 500);
            }, 4000);
        });
    }

});
