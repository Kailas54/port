// ===================================
// IMPROPS PORTFOLIO - GSAP ANIMATIONS
// Layered Scroll-Reveal System
// ===================================

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ===================================
// ANIMATION CONFIGURATION
// ===================================

const animationConfig = {
    // Easing functions
    easing: {
        smooth: 'power2.out',
        bounce: 'back.out(1.7)',
        elastic: 'elastic.out(1, 0.5)',
    },

    // Duration settings
    duration: {
        fast: 0.6,
        medium: 1,
        slow: 1.5,
    },

    // Stagger delays
    stagger: {
        quick: 0.1,
        medium: 0.15,
        slow: 0.2,
    }
};

// ===================================
// DIRECTION-BASED INITIAL STATES
// ===================================

function getInitialState(direction) {
    const states = {
        'left': { x: -200, opacity: 0 },
        'right': { x: 200, opacity: 0 },
        'top': { y: -200, opacity: 0 },
        'bottom': { y: 200, opacity: 0 },
        'scale': { scale: 0, opacity: 0 },
        'fade': { opacity: 0 },
    };

    return states[direction] || { opacity: 0 };
}

// ===================================
// SCENE ANIMATION FUNCTION
// ===================================

// ===================================
// SCENE ANIMATION FUNCTION
// ===================================

function animateScene(sceneSelector) {
    const scene = document.querySelector(sceneSelector);
    if (!scene) return;

    // Create a timeline for the scene
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: scene,
            start: "top top", // Start when scene hits top of viewport
            end: "+=2000",   // Scroll distance to complete animation (2000px)
            scrub: 1,        // Smooth scrubbing (1s delay)
            pin: true,       // Pin the scene during animation
            anticipatePin: 1
        }
    });

    const elements = scene.querySelectorAll('.scene-element');

    // Sort elements by layer for sequential reveal
    const sortedElements = Array.from(elements).sort((a, b) => {
        return (a.dataset.layer || 0) - (b.dataset.layer || 0);
    });

    sortedElements.forEach((element) => {
        const layer = parseInt(element.dataset.layer || 0);
        const direction = element.dataset.direction || 'bottom';
        const initialState = getInitialState(direction);

        // Ensure initial state is set
        gsap.set(element, { ...initialState, zIndex: layer });

        // Add to timeline
        // The overlap (position parameter) ensures fluid, overlapping movement
        tl.to(element, {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power2.out"
        }, layer * 0.15); // Stagger by layer index
    });

    // Animate scene content last
    const content = scene.querySelector('.scene-content');
    if (content) {
        gsap.set(content, { opacity: 0, y: 50, scale: 0.9, zIndex: 100 });

        tl.to(content, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "back.out(1.7)"
        }, ">-0.5"); // Start slightly before previous animation ends
    }

    // Parallax effect after the reveal (optional - separate trigger)
    // We can add a second ScrollTrigger for parallax if needed, 
    // but the scrubbed timeline already gives a "building" effect.
}

// ===================================
// HEADER SCROLL EFFECT
// ===================================

function initHeaderScroll() {
    const header = document.querySelector('.header');

    ScrollTrigger.create({
        start: 'top -100',
        end: 99999,
        toggleClass: {
            targets: header,
            className: 'scrolled'
        },
        onUpdate: (self) => {
            if (self.progress > 0.1) {
                header.style.padding = '1rem 2rem';
                header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.padding = '1.5rem 2rem';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        }
    });
}

// ===================================
// STATS COUNTER ANIMATION
// ===================================

function animateStats() {
    const stats = document.querySelectorAll('.stat-item h3');

    stats.forEach(stat => {
        const target = stat.textContent;
        const number = parseInt(target.replace(/\D/g, ''));

        gsap.set(stat, { textContent: '0+' });

        gsap.to(stat, {
            textContent: number,
            duration: 2,
            ease: 'power1.out',
            snap: { textContent: 1 },
            scrollTrigger: {
                trigger: stat,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            },
            onUpdate: function () {
                stat.textContent = Math.ceil(stat.textContent) + '+';
            }
        });
    });
}

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: targetSection,
                        offsetY: 80
                    },
                    ease: 'power2.inOut'
                });
            }
        });
    });
}

// ===================================
// CLOUD FLOATING ANIMATION
// ===================================

function animateClouds() {
    const clouds = document.querySelectorAll('.cloud');

    clouds.forEach((cloud, index) => {
        // Gentle floating animation
        gsap.to(cloud, {
            y: '+=20',
            duration: 3 + (index * 0.5),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });

        // Subtle horizontal drift
        gsap.to(cloud, {
            x: '+=30',
            duration: 8 + (index * 1),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    });
}

// ===================================
// SUN GLOW ANIMATION
// ===================================

function animateSun() {
    const sun = document.querySelector('.sun');

    if (sun) {
        gsap.to(sun, {
            boxShadow: '0 0 100px rgba(255, 140, 66, 0.8)',
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    }
}

// ===================================
// LAKE SHIMMER EFFECT
// ===================================

function animateLake() {
    const lake = document.querySelector('.lake');

    if (lake) {
        gsap.to(lake, {
            opacity: 0.7,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    }
}

// ===================================
// HOVER EFFECTS FOR INTERACTIVE ELEMENTS
// ===================================

function initHoverEffects() {
    // Stat items
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                scale: 1.05,
                duration: 0.3,
                ease: 'back.out(1.7)'
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // CTA Button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', () => {
            gsap.to(ctaButton, {
                scale: 1.1,
                duration: 0.3,
                ease: 'back.out(2)'
            });
        });

        ctaButton.addEventListener('mouseleave', () => {
            gsap.to(ctaButton, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    }
}

// ===================================
// WILDLIFE ANIMATION
// ===================================

function animateWildlife() {
    const wildlife = document.querySelector('.wildlife');

    if (wildlife) {
        // Gentle bobbing animation
        gsap.to(wildlife, {
            y: '+=15',
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });

        // Slight rotation for liveliness
        gsap.to(wildlife, {
            rotation: 3,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });
    }
}

// ===================================
// INITIALIZE ALL ANIMATIONS
// ===================================

function init() {
    console.log('🎨 Initializing Improps Portfolio Animations...');

    // Scene animations
    animateScene('.scene-forest');
    animateScene('.scene-mountain');

    // Header effects
    initHeaderScroll();

    // Stats counter
    animateStats();

    // Smooth scroll
    initSmoothScroll();

    // Continuous animations
    animateClouds();
    animateSun();
    animateLake();
    animateWildlife();

    // Interactive effects
    initHoverEffects();

    console.log('✨ Animations initialized successfully!');
}

// ===================================
// START ON DOM READY
// ===================================

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});
