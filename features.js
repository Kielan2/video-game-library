// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Page Load Animations
window.addEventListener('load', () => {
    // Animate navigation
    gsap.fromTo('.navbar',
        {
            y: -100,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );

    // Animate hero title
    gsap.fromTo('.features-hero-title',
        {
            y: 50,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );

    // Animate hero subtitle
    gsap.fromTo('.features-hero-subtitle',
        {
            y: 30,
            opacity: 0
        },
        {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: 0.5,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );
});

// Feature Showcase Animations
gsap.utils.toArray('.feature-showcase').forEach((showcase, index) => {
    const isReverse = showcase.classList.contains('reverse');
    const image = showcase.querySelector('.showcase-image');
    const content = showcase.querySelector('.showcase-content');

    // Animate image
    gsap.fromTo(image,
        {
            x: isReverse ? 100 : -100,
            opacity: 0
        },
        {
            scrollTrigger: {
                trigger: showcase,
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );

    // Animate content
    gsap.fromTo(content,
        {
            x: isReverse ? -100 : 100,
            opacity: 0
        },
        {
            scrollTrigger: {
                trigger: showcase,
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            x: 0,
            opacity: 1,
            duration: 1,
            delay: 0.2,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );

    // Animate feature list items
    const listItems = content.querySelectorAll('.feature-list li');
    listItems.forEach((item, i) => {
        gsap.fromTo(item,
            {
                x: -30,
                opacity: 0
            },
            {
                scrollTrigger: {
                    trigger: content,
                    start: 'top 70%',
                    toggleActions: 'play none none reverse'
                },
                x: 0,
                opacity: 1,
                duration: 0.6,
                delay: 0.4 + (i * 0.1),
                ease: 'power2.out',
                clearProps: 'all'
            }
        );
    });
});

// Section Titles
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.fromTo(title,
        {
            scale: 0.8,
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

// Feature Detail Cards
gsap.utils.toArray('.feature-detail-card').forEach((card, index) => {
    gsap.fromTo(card,
        {
            y: 80,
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
            duration: 0.8,
            delay: (index % 3) * 0.15,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );
});

// Tech Cards
gsap.utils.toArray('.tech-card').forEach((card, index) => {
    gsap.fromTo(card,
        {
            y: 60,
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
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
            clearProps: 'all'
        }
    );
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
        y: 40,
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
        y: 40,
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

// Hover animations for feature cards
document.querySelectorAll('.feature-detail-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        gsap.to(this.querySelector('.card-icon'), {
            scale: 1.2,
            rotation: 5,
            duration: 0.4,
            ease: 'back.out(1.7)'
        });
    });

    card.addEventListener('mouseleave', function() {
        gsap.to(this.querySelector('.card-icon'), {
            scale: 1,
            rotation: 0,
            duration: 0.4,
            ease: 'back.out(1.7)'
        });
    });
});

// Button hover effects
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

// Parallax effect for placeholder boxes
gsap.utils.toArray('.placeholder-box').forEach(box => {
    gsap.to(box, {
        scrollTrigger: {
            trigger: box,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        },
        y: -50,
        ease: 'none'
    });
});

console.log('✨ Features Page Loaded!');
