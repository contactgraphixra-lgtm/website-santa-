document.addEventListener('DOMContentLoaded', () => {

    // --- Hero Animations ---
    const heroBottle = document.getElementById('hero-bottle');
    const heroTextElements = document.querySelectorAll('.hero-text-animate');

    // Initial Fade In Sequence
    setTimeout(() => {
        heroTextElements.forEach((el, index) => {
            // Apply class with delay handled in CSS or override here if needed
            el.classList.add('is-visible');
        });
    }, 300);

    // Floating Animation (Sine Wave)
    let startTime = null;
    function animateFloat(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;

        // Gentle float: +/- 15px over 3 seconds
        const floatY = Math.sin(elapsed / 1500) * 12;

        // Combine with Tilt and Parallax
        // We use CSS Custom Properties or direct transform if simple
        // To mix multiple transforms, it's easier to store values in variables
        // But for high perfromance, let's update a target state and render loop.

        // NOTE: For simplicity and performance, we'll use CSS variable in a loop
        // OR direct transform since we have multiple inputs (Mouse, Scroll, Time)

        updateHeroTransform(floatY);

        requestAnimationFrame(animateFloat);
    }

    // Mouse Tilt Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotateX = 0;
    let targetRotateY = 0;
    let currentRotateX = 0;
    let currentRotateY = 0;

    // Center point of window
    let windowCX = window.innerWidth / 2;
    let windowCY = window.innerHeight / 2;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Calculate tilt
        // X position affects RotateY (left/right tilt)
        // Y position affects RotateX (up/down tilt)

        targetRotateY = ((mouseX - windowCX) / windowCX) * 4; // Max 4 deg
        targetRotateX = ((mouseY - windowCY) / windowCY) * -4; // Max 4 deg, inverted for natural feel
    });

    // Scroll Parallax
    let scrollY = 0;
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;

        // Navbar shadow on scroll
        const navbar = document.querySelector('.navbar');
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Render Loop for Hero
    function updateHeroTransform(floatY) {
        if (!heroBottle) return;

        // Smooth interpolation for tilt (LERP)
        currentRotateX += (targetRotateX - currentRotateX) * 0.1;
        currentRotateY += (targetRotateY - currentRotateY) * 0.1;

        // Parallax offset
        const parallaxY = scrollY * 0.15; // Moves slower than scroll

        const totalY = floatY + parallaxY;

        heroBottle.style.transform = `translate3d(0, ${totalY}px, 0) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg)`;
    }

    requestAnimationFrame(animateFloat);

    // --- Scroll Reveal ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // --- Color Harmony Logic ---
    // Pre-defined "Extracted" Tones (HSL)
    // Blueberry: Cool Periwinkle
    // Strawberry: Soft Rose
    // Lemon: Creamy Gold

    const colorMap = {
        'hero': 'hsla(225, 40%, 85%, 0.4)', // Very soft ambient blue for hero
        'strawberry': {
            tint: 'hsla(350, 70%, 95%, 0.5)',
            glow: 'hsla(350, 80%, 70%, 0.3)'
        },
        'lemon': {
            tint: 'hsla(45, 80%, 93%, 0.5)',
            glow: 'hsla(45, 90%, 60%, 0.3)'
        },
        'blueberry': {
            tint: 'hsla(225, 40%, 93%, 0.5)',
            glow: 'hsla(225, 50%, 65%, 0.3)'
        }
    };

    // Apply Hero Ambient
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.setProperty('--hero-ambient-color', colorMap.hero);
    }

    // --- Flavor Cards Hover Interaction ---
    const flavorCards = document.querySelectorAll('.flavor-card');

    flavorCards.forEach((card, index) => {
        // Determine flavor based on index or content (Simple mapping here)
        // 0: Strawberry, 1: Lemon, 2: Blueberry
        let flavorKey = 'blueberry'; // default
        if (index === 0) flavorKey = 'strawberry';
        if (index === 1) flavorKey = 'lemon';

        const palette = colorMap[flavorKey];

        // set tint permanently
        card.style.setProperty('--card-bg-tint', palette.tint);

        card.addEventListener('mouseenter', () => {
            // Lift and Scale
            card.style.transform = 'translateY(-10px) scale(1.03)';
            // Dynamic Glow using the "glow" extraction
            card.style.boxShadow = `0 25px 50px ${palette.glow}`;

            const img = card.querySelector('img');
            if (img) img.style.transform = 'scale(1.08)';
        });

        card.addEventListener('mouseleave', () => {
            if (card.matches(':nth-child(2)') && window.innerWidth > 968) {
                card.style.transform = 'translateY(40px) scale(1)';
            } else {
                card.style.transform = 'translateY(0) scale(1)';
            }

            card.style.boxShadow = 'none'; // Clear shadow

            const img = card.querySelector('img');
            if (img) img.style.transform = 'scale(1)';
        });
    });

    // Resize handler to reset window center calculations
    window.addEventListener('resize', () => {
        windowCX = window.innerWidth / 2;
        windowCY = window.innerHeight / 2;
    });

    // Helper
    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);

        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
});
