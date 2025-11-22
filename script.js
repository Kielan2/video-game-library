// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Page Load Animation
window.addEventListener('load', () => {
    // Animate navigation
    gsap.from('.navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    // Animate hero title
    gsap.from('.title-line', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power4.out',
        delay: 0.3
    });

    // Animate hero subtitle
    gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.9
    });

    // Animate hero buttons
    gsap.from('.hero-buttons .btn-large', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 1.2
    });

    // Animate scroll indicator
    gsap.from('.scroll-indicator', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 1.5
    });
});

// Feature Cards Animation
gsap.utils.toArray('.feature-card').forEach((card, index) => {
    gsap.fromTo(card,
        {
            y: 100,
            opacity: 0
        },
        {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 0,
            opacity: 1,
            duration: 1,
            delay: index * 0.2,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );
});

// Gameplay Section Animation
gsap.fromTo('.gameplay-text',
    {
        x: -100,
        opacity: 0
    },
    {
        scrollTrigger: {
            trigger: '.gameplay',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'all'
    }
);

gsap.fromTo('.gameplay-image',
    {
        x: 100,
        opacity: 0
    },
    {
        scrollTrigger: {
            trigger: '.gameplay',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'all'
    }
);

// Gameplay list items animation
gsap.utils.toArray('.gameplay-list li').forEach((item, index) => {
    gsap.fromTo(item,
        {
            x: -50,
            opacity: 0
        },
        {
            scrollTrigger: {
                trigger: '.gameplay-list',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            x: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power2.out',
            clearProps: 'all'
        }
    );
});

// Stats Counter Animation
const animateCounter = (element, target) => {
    gsap.to(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        innerHTML: target,
        duration: 2,
        ease: 'power1.out',
        snap: { innerHTML: 1 },
        onUpdate: function() {
            const value = Math.floor(this.targets()[0].innerHTML);
            if (target >= 1000000) {
                this.targets()[0].innerHTML = (value / 1000000).toFixed(1) + 'M+';
            } else if (target >= 1000) {
                this.targets()[0].innerHTML = (value / 1000).toFixed(0) + 'K+';
            } else {
                this.targets()[0].innerHTML = value + '+';
            }
        }
    });
};

// Initialize stat counters
document.querySelectorAll('.stat-number').forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    animateCounter(stat, target);
});

// CTA Section Animation
gsap.fromTo('.cta h2',
    {
        y: 50,
        opacity: 0
    },
    {
        scrollTrigger: {
            trigger: '.cta',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        clearProps: 'all'
    }
);

gsap.fromTo('.cta p',
    {
        y: 50,
        opacity: 0
    },
    {
        scrollTrigger: {
            trigger: '.cta',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'all'
    }
);

gsap.fromTo('.cta .btn-large',
    {
        y: 50,
        opacity: 0
    },
    {
        scrollTrigger: {
            trigger: '.cta',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.4,
        ease: 'power3.out',
        clearProps: 'all'
    }
);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: 'power3.inOut'
            });
        }
    });
});

// Parallax effect for hero background
gsap.to('.hero-background', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: 300,
    ease: 'none'
});

// Hover animations for feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        gsap.to(this.querySelector('.feature-icon'), {
            scale: 1.2,
            rotation: 360,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    });

    card.addEventListener('mouseleave', function() {
        gsap.to(this.querySelector('.feature-icon'), {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    });
});

// Button hover effects with GSAP
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    button.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Add floating animation to gameplay placeholder
gsap.to('.image-placeholder', {
    y: -20,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut'
});

// Cursor trail effect (optional enhancement)
const createParticle = (x, y) => {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '5px';
    particle.style.height = '5px';
    particle.style.borderRadius = '50%';
    particle.style.background = 'rgba(0, 212, 255, 0.5)';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    document.body.appendChild(particle);

    gsap.to(particle, {
        opacity: 0,
        scale: 0,
        duration: 1,
        ease: 'power2.out',
        onComplete: () => particle.remove()
    });
};

let lastTime = 0;
document.addEventListener('mousemove', (e) => {
    const currentTime = Date.now();
    if (currentTime - lastTime > 50) {
        createParticle(e.clientX, e.clientY);
        lastTime = currentTime;
    }
});

// Section title animations
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.fromTo(title,
        {
            scale: 0.5,
            opacity: 0
        },
        {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'back.out(1.7)',
            clearProps: 'all'
        }
    );
});

console.log('🎮 Epic Quest Landing Page Loaded!');
