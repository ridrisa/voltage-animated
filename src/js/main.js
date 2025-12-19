/* ========================================
   VOLTAGE 2.0 - The Animated Experience
   Complete JavaScript with GSAP Animations
======================================== */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { translations } from './translations.js';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ========================================
// GLOBAL VARIABLES
// ========================================
let mouseX = 0;
let mouseY = 0;
let particles = [];
let animationId;

// ========================================
// LOADER ANIMATION
// ========================================
class Loader {
    constructor() {
        this.loader = document.getElementById('loader');
        this.percent = document.querySelector('.loader-percent');
        this.progress = document.querySelector('.loader-progress');
        this.progress = 0;
    }

    init() {
        this.animateProgress();
    }

    animateProgress() {
        const interval = setInterval(() => {
            this.progress += Math.random() * 15;
            if (this.progress >= 100) {
                this.progress = 100;
                clearInterval(interval);
                setTimeout(() => this.hide(), 300);
            }
            if (this.percent) {
                this.percent.textContent = Math.floor(this.progress) + '%';
            }
        }, 100);
    }

    hide() {
        // Animate navbar logo SVG drawing
        document.getElementById('navbar').classList.add('logo-animated');

        // Hide loader
        gsap.to(this.loader, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                this.loader.classList.add('hidden');
                this.initHeroAnimations();
            }
        });
    }

    initHeroAnimations() {
        // Add visible class to hero
        document.querySelector('.hero').classList.add('visible');

        // Animate hero title words
        const words = document.querySelectorAll('.hero-title .word');
        gsap.fromTo(words,
            { y: 100, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out'
            }
        );
    }
}

// ========================================
// MOUSE FOLLOWER - ELECTRIC EDITION
// ========================================
class MouseFollower {
    constructor() {
        this.follower = document.getElementById('mouseFollower');
        this.dot = this.follower?.querySelector('.follower-dot');
        this.ring = this.follower?.querySelector('.follower-ring');
        this.trailContainer = document.getElementById('mouseTrail');
        this.trail = [];
        this.trailLength = 15;
        this.isHovering = false;
        this.lastX = 0;
        this.lastY = 0;
        this.velocity = 0;
        this.sparkThreshold = 15;
        this.lastSparkTime = 0;
    }

    init() {
        if (!this.follower) return;

        // Create trail particles
        for (let i = 0; i < this.trailLength; i++) {
            const particle = document.createElement('div');
            particle.className = 'trail-particle';
            this.trailContainer.appendChild(particle);
            this.trail.push({
                element: particle,
                x: 0,
                y: 0
            });
        }

        // Track mouse movement
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));

        // Add hover effect to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .portfolio-card, .service-card, .stat-card, .product-card, .value-card, .capability-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.onHoverEnter());
            el.addEventListener('mouseleave', () => this.onHoverLeave());
        });

        this.animate();
    }

    onMouseMove(e) {
        // Calculate velocity
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.velocity = Math.sqrt(dx * dx + dy * dy);

        // Create sparks on fast movement
        const now = Date.now();
        if (this.velocity > this.sparkThreshold && now - this.lastSparkTime > 50) {
            this.createSparks(e.clientX, e.clientY, this.velocity);
            this.lastSparkTime = now;
        }

        this.lastX = e.clientX;
        this.lastY = e.clientY;
        mouseX = e.clientX;
        mouseY = e.clientY;
    }

    createSparks(x, y, velocity) {
        const sparkCount = Math.min(Math.floor(velocity / 10), 5);

        for (let i = 0; i < sparkCount; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark-particle';

            // Random direction
            const angle = Math.random() * Math.PI * 2;
            const distance = 20 + Math.random() * 40;
            const targetX = x + Math.cos(angle) * distance;
            const targetY = y + Math.sin(angle) * distance;

            spark.style.left = x + 'px';
            spark.style.top = y + 'px';

            document.body.appendChild(spark);

            // Animate spark
            gsap.to(spark, {
                left: targetX,
                top: targetY,
                duration: 0.4 + Math.random() * 0.3,
                ease: 'power2.out',
                onComplete: () => spark.remove()
            });
        }
    }

    onHoverEnter() {
        this.isHovering = true;
        this.follower.classList.add('hovering');
        // Create burst of sparks on hover
        this.createSparks(mouseX, mouseY, 50);
    }

    onHoverLeave() {
        this.isHovering = false;
        this.follower.classList.remove('hovering');
    }

    animate() {
        // Animate main follower with elastic effect
        gsap.to(this.dot, {
            x: mouseX,
            y: mouseY,
            duration: 0.08,
            ease: 'power2.out'
        });

        gsap.to(this.ring, {
            x: mouseX,
            y: mouseY,
            duration: 0.2,
            ease: 'power2.out'
        });

        // Animate trail with velocity-based opacity
        let prevX = mouseX;
        let prevY = mouseY;

        this.trail.forEach((particle, index) => {
            const delay = index * 0.015;
            const velocityOpacity = Math.min(this.velocity / 30, 1);

            gsap.to(particle, {
                x: prevX,
                y: prevY,
                duration: 0.25 + delay,
                ease: 'power2.out'
            });

            gsap.to(particle.element, {
                left: particle.x + 'px',
                top: particle.y + 'px',
                opacity: (1 - (index / this.trailLength) * 0.9) * velocityOpacity,
                scale: 1 - (index / this.trailLength) * 0.6,
                duration: 0.08
            });

            prevX = particle.x;
            prevY = particle.y;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// PARALLAX ORBS
// ========================================
class ParallaxOrbs {
    constructor() {
        this.orbs = document.querySelectorAll('.hero-orb');
    }

    init() {
        if (!this.orbs.length) return;

        // Mouse parallax
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));

        // Scroll parallax
        window.addEventListener('scroll', () => this.onScroll());
    }

    onMouseMove(e) {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const moveX = (e.clientX - centerX) / centerX;
        const moveY = (e.clientY - centerY) / centerY;

        this.orbs.forEach((orb, index) => {
            const speed = parseFloat(orb.dataset.speed) || 0.1;
            const x = moveX * 50 * speed * (index + 1);
            const y = moveY * 50 * speed * (index + 1);

            gsap.to(orb, {
                x: -x,
                y: -y,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    }

    onScroll() {
        const scrolled = window.pageYOffset;

        this.orbs.forEach((orb, index) => {
            const speed = 0.1 + (index * 0.05);
            gsap.to(orb, {
                y: scrolled * speed,
                duration: 0.3
            });
        });
    }
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
class ScrollAnimations {
    constructor() {
        this.sections = document.querySelectorAll('section');
    }

    init() {
        this.initGeneralAnimations();
        this.initStatsAnimation();
        this.initTimelineAnimation();
        this.initNavbarScroll();
    }

    initGeneralAnimations() {
        // Animate elements with data-aos attribute
        const animatedElements = document.querySelectorAll('[data-aos]');

        animatedElements.forEach(el => {
            const delay = parseInt(el.dataset.aosDelay) || 0;

            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                onEnter: () => {
                    setTimeout(() => {
                        el.classList.add('aos-animate');
                    }, delay);
                }
            });
        });

        // Animate cards
        const cards = document.querySelectorAll('.service-card, .stat-card, .value-card, .capability-card, .client-logo');
        cards.forEach(card => {
            ScrollTrigger.create({
                trigger: card,
                start: 'top 85%',
                onEnter: () => {
                    card.classList.add('visible');
                }
            });
        });
    }

    initStatsAnimation() {
        const statNumbers = document.querySelectorAll('.stat-number');

        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            const suffix = stat.dataset.suffix || '';
            const statCard = stat.closest('.stat-card');

            ScrollTrigger.create({
                trigger: stat,
                start: 'top 80%',
                onEnter: () => {
                    stat.classList.add('counting');
                    if (statCard) statCard.classList.add('counting');

                    const scrollAnimations = this;
                    gsap.to(stat, {
                        textContent: target,
                        duration: 2,
                        snap: { textContent: 1 },
                        ease: 'power2.out',
                        onUpdate: function() {
                            stat.textContent = Math.floor(this.targets()[0].textContent) + suffix;
                        },
                        onComplete: () => {
                            stat.classList.remove('counting');
                            stat.classList.add('complete');
                            if (statCard) statCard.classList.remove('counting');
                            stat.textContent = target + suffix;
                            // Create particle burst explosion
                            scrollAnimations.createStatParticleBurst(stat);
                        }
                    });
                },
                once: true
            });
        });
    }

    createStatParticleBurst(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const colors = ['cyan', 'magenta', 'gold'];
        const particleCount = 20;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = `stat-particle ${colors[Math.floor(Math.random() * colors.length)]}`;

            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
            const distance = 80 + Math.random() * 80;
            const targetX = centerX + Math.cos(angle) * distance;
            const targetY = centerY + Math.sin(angle) * distance;

            particle.style.position = 'fixed';
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.width = (4 + Math.random() * 6) + 'px';
            particle.style.height = particle.style.width;

            document.body.appendChild(particle);

            gsap.to(particle, {
                left: targetX,
                top: targetY,
                opacity: 0,
                scale: 0,
                duration: 0.8 + Math.random() * 0.4,
                ease: 'power2.out',
                onComplete: () => particle.remove()
            });
        }

        // Create shockwave effect
        const shockwave = document.createElement('div');
        shockwave.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 20px;
            height: 20px;
            border: 3px solid var(--neon-cyan);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(shockwave);

        gsap.to(shockwave, {
            width: 200,
            height: 200,
            opacity: 0,
            borderWidth: 1,
            duration: 0.6,
            ease: 'power2.out',
            onComplete: () => shockwave.remove()
        });
    }

    initTimelineAnimation() {
        const timeline = document.querySelector('.timeline-progress');
        const steps = document.querySelectorAll('.process-step');

        if (!timeline || !steps.length) return;

        // Animate timeline progress
        ScrollTrigger.create({
            trigger: '.process-timeline',
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
            onUpdate: (self) => {
                gsap.to(timeline, {
                    height: `${self.progress * 100}%`,
                    duration: 0.1
                });
            }
        });

        // Animate each step
        steps.forEach((step, index) => {
            ScrollTrigger.create({
                trigger: step,
                start: 'top 75%',
                onEnter: () => {
                    gsap.to(step, {
                        opacity: 1,
                        x: 0,
                        duration: 0.6,
                        delay: index * 0.1,
                        ease: 'power3.out'
                    });
                    step.classList.add('visible');
                }
            });
        });
    }

    initNavbarScroll() {
        const navbar = document.getElementById('navbar');

        ScrollTrigger.create({
            trigger: 'body',
            start: 'top -100px',
            onEnter: () => navbar.classList.add('scrolled'),
            onLeaveBack: () => navbar.classList.remove('scrolled')
        });
    }
}

// ========================================
// PORTFOLIO FILTER
// ========================================
class PortfolioFilter {
    constructor() {
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.cards = document.querySelectorAll('.portfolio-card');
    }

    init() {
        if (!this.filterBtns.length) return;

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.handleFilter(btn));
        });
    }

    handleFilter(btn) {
        // Update active button with ripple effect
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.createButtonRipple(btn);

        const filter = btn.dataset.filter;
        let showIndex = 0;

        // Animate cards with 3D effects
        this.cards.forEach((card, index) => {
            const category = card.dataset.category;
            const shouldShow = filter === 'all' || category === filter;

            if (shouldShow) {
                const delay = showIndex * 0.08;
                showIndex++;

                gsap.to(card, {
                    opacity: 1,
                    scale: 1,
                    rotateY: 0,
                    rotateX: 0,
                    z: 0,
                    filter: 'blur(0px)',
                    duration: 0.6,
                    delay: delay,
                    ease: 'back.out(1.2)',
                    onStart: () => {
                        card.style.display = 'block';
                        card.classList.remove('filtering-out');
                        card.classList.add('filtering-in');
                    }
                });
            } else {
                const randomRotateY = (Math.random() - 0.5) * 180;
                const randomRotateX = (Math.random() - 0.5) * 30;

                gsap.to(card, {
                    opacity: 0,
                    scale: 0.5,
                    rotateY: randomRotateY,
                    rotateX: randomRotateX,
                    z: -200,
                    filter: 'blur(10px)',
                    duration: 0.4,
                    ease: 'power2.in',
                    onStart: () => {
                        card.classList.remove('filtering-in');
                        card.classList.add('filtering-out');
                    },
                    onComplete: () => {
                        card.style.display = 'none';
                    }
                });
            }
        });
    }

    createButtonRipple(btn) {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            left: 50%;
            top: 50%;
            width: 5px;
            height: 5px;
            background: rgba(0, 255, 255, 0.6);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
        `;
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);

        gsap.to(ripple, {
            width: rect.width * 3,
            height: rect.width * 3,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            onComplete: () => ripple.remove()
        });
    }
}

// ========================================
// CONTACT FORM
// ========================================
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = document.getElementById('submitBtn');
    }

    init() {
        if (!this.form) return;

        // Add focus effects to inputs
        const inputs = this.form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => this.onInputFocus(input));
            input.addEventListener('blur', () => this.onInputBlur(input));
        });

        // Handle form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    onInputFocus(input) {
        const group = input.closest('.form-group');
        if (group) {
            gsap.to(group.querySelector('.input-focus-glow'), {
                scaleX: 1,
                duration: 0.3
            });
        }
    }

    onInputBlur(input) {
        const group = input.closest('.form-group');
        if (group) {
            gsap.to(group.querySelector('.input-focus-glow'), {
                scaleX: 0,
                duration: 0.3
            });
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // Get current language
        const isEnglish = document.body.classList.contains('ltr');

        // Validate
        if (!data.name || !data.phone) {
            this.showError(isEnglish ? 'Please fill in the required fields' : 'الرجاء ملء الحقول المطلوبة');
            return;
        }

        // Show loading state
        this.submitBtn.classList.add('loading');

        // Simulate processing
        setTimeout(() => {
            // Create WhatsApp message based on language
            let message;
            if (isEnglish) {
                message = `
*New Request from VOLTAGE Website*
━━━━━━━━━━━━━━━
*Name:* ${data.name}
*Phone:* ${data.phone}
*Company:* ${data.company || 'Not specified'}
*Service Type:* ${data.service || 'Not specified'}
*Details:* ${data.message || 'None'}
━━━━━━━━━━━━━━━
                `.trim();
            } else {
                message = `
*طلب جديد من موقع فولتج*
━━━━━━━━━━━━━━━
*الاسم:* ${data.name}
*الجوال:* ${data.phone}
*الشركة:* ${data.company || 'غير محدد'}
*نوع الخدمة:* ${data.service || 'غير محدد'}
*التفاصيل:* ${data.message || 'لا يوجد'}
━━━━━━━━━━━━━━━
                `.trim();
            }

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/966559459443?text=${encodedMessage}`;

            // Show success state
            this.submitBtn.classList.remove('loading');
            this.submitBtn.classList.add('success');

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');

            // Reset form after delay
            setTimeout(() => {
                this.form.reset();
                this.submitBtn.classList.remove('success');
            }, 2000);
        }, 1000);
    }

    showError(message) {
        // Add shake animation
        gsap.to(this.form, {
            x: [-10, 10, -10, 10, 0],
            duration: 0.4
        });
        alert(message);
    }
}

// ========================================
// PARTICLE SYSTEM - ENHANCED
// ========================================
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles-canvas');
        this.ctx = this.canvas?.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };
        this.time = 0;
    }

    init() {
        if (!this.canvas) return;

        this.resize();
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        this.createParticles();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.createParticles();
    }

    createParticles() {
        this.particles = [];
        const count = Math.min(120, Math.floor(this.canvas.width * this.canvas.height / 10000));
        const colors = ['#00FFFF', '#FF00FF', '#FFD700', '#00FF88'];

        for (let i = 0; i < count; i++) {
            const size = Math.random() * 3 + 1;
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                baseX: Math.random() * this.canvas.width,
                baseY: Math.random() * this.canvas.height,
                size: size,
                baseSize: size,
                speedX: (Math.random() - 0.5) * 0.8,
                speedY: (Math.random() - 0.5) * 0.8,
                opacity: Math.random() * 0.6 + 0.3,
                color: colors[Math.floor(Math.random() * colors.length)],
                pulsePhase: Math.random() * Math.PI * 2,
                pulseSpeed: 0.02 + Math.random() * 0.03
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.time += 0.01;

        this.particles.forEach(particle => {
            // Mouse interaction - particles are repelled
            if (this.mouse.x !== null) {
                const dx = particle.x - this.mouse.x;
                const dy = particle.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    particle.x += Math.cos(angle) * force * 5;
                    particle.y += Math.sin(angle) * force * 5;
                }
            }

            // Update position with floating motion
            particle.x += particle.speedX + Math.sin(this.time + particle.pulsePhase) * 0.3;
            particle.y += particle.speedY + Math.cos(this.time + particle.pulsePhase) * 0.3;

            // Bounce off edges with soft transition
            if (particle.x < 0) { particle.x = 0; particle.speedX *= -0.8; }
            if (particle.x > this.canvas.width) { particle.x = this.canvas.width; particle.speedX *= -0.8; }
            if (particle.y < 0) { particle.y = 0; particle.speedY *= -0.8; }
            if (particle.y > this.canvas.height) { particle.y = this.canvas.height; particle.speedY *= -0.8; }

            // Pulsing size
            particle.size = particle.baseSize + Math.sin(this.time * 2 + particle.pulsePhase) * 0.5;

            // Draw glow effect
            const gradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 4
            );
            gradient.addColorStop(0, particle.color);
            gradient.addColorStop(0.3, particle.color + '80');
            gradient.addColorStop(1, 'transparent');

            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2);
            this.ctx.fillStyle = gradient;
            this.ctx.globalAlpha = particle.opacity * 0.3;
            this.ctx.fill();

            // Draw core
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fill();
            this.ctx.globalAlpha = 1;

            // Draw connections to nearby particles
            this.particles.forEach(other => {
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120 && distance > 0) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(other.x, other.y);
                    this.ctx.strokeStyle = particle.color;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.globalAlpha = (120 - distance) / 400;
                    this.ctx.stroke();
                    this.ctx.globalAlpha = 1;
                }
            });
        });

        animationId = requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// THEME TOGGLE
// ========================================
class ThemeToggle {
    constructor() {
        this.toggles = document.querySelectorAll('.theme-toggle');
        this.body = document.body;
    }

    init() {
        // Load saved theme
        const savedTheme = localStorage.getItem('voltage-theme');
        if (savedTheme === 'light') {
            this.body.classList.add('light-mode');
        }

        // Add click handlers
        this.toggles.forEach(toggle => {
            toggle.addEventListener('click', () => this.toggle());
        });
    }

    toggle() {
        this.body.classList.toggle('light-mode');
        const isLight = this.body.classList.contains('light-mode');
        localStorage.setItem('voltage-theme', isLight ? 'light' : 'dark');
    }
}

// ========================================
// LANGUAGE TOGGLE
// ========================================
class LanguageToggle {
    constructor() {
        this.toggles = document.querySelectorAll('.lang-toggle');
        this.body = document.body;
        this.html = document.documentElement;
        this.currentLang = 'ar';
    }

    init() {
        // Load saved language
        const savedLang = localStorage.getItem('voltage-lang');
        if (savedLang === 'en') {
            this.setLanguage('en');
        } else {
            this.setLanguage('ar');
        }

        // Add click handlers
        this.toggles.forEach(toggle => {
            toggle.addEventListener('click', () => this.toggle());
        });
    }

    toggle() {
        if (this.currentLang === 'ar') {
            this.setLanguage('en');
        } else {
            this.setLanguage('ar');
        }
    }

    setLanguage(lang) {
        this.currentLang = lang;
        const t = translations[lang];

        if (lang === 'en') {
            this.body.classList.add('ltr');
            this.html.setAttribute('dir', 'ltr');
            this.html.setAttribute('lang', 'en');
            this.toggles.forEach(btn => btn.textContent = 'AR');
        } else {
            this.body.classList.remove('ltr');
            this.html.setAttribute('dir', 'rtl');
            this.html.setAttribute('lang', 'ar');
            this.toggles.forEach(btn => btn.textContent = 'EN');
        }

        localStorage.setItem('voltage-lang', lang);

        // Apply translations
        this.applyTranslations(t);
    }

    applyTranslations(t) {
        // Navigation
        const navLinks = document.querySelectorAll('.nav-links .nav-link-text');
        const navLabels = [t.nav.about, t.nav.services, t.nav.portfolio, t.nav.process, t.nav.contact];
        navLinks.forEach((link, i) => {
            if (navLabels[i]) link.textContent = navLabels[i];
        });

        // Nav CTA
        const navCta = document.querySelector('.nav-cta .cta-text');
        if (navCta) navCta.textContent = t.nav.cta;

        // Mobile menu links
        const mobileLinks = document.querySelectorAll('.mobile-menu > a');
        mobileLinks.forEach((link, i) => {
            if (navLabels[i]) link.textContent = navLabels[i];
        });

        // Hero Section
        const heroBadge = document.querySelector('.badge-text');
        if (heroBadge) heroBadge.textContent = t.hero.badge;

        const heroTitleLine1 = document.querySelectorAll('.title-line-1 .word');
        heroTitleLine1.forEach((word, i) => {
            if (t.hero.title1[i]) {
                word.textContent = t.hero.title1[i];
                word.setAttribute('data-text', t.hero.title1[i]);
            }
        });

        const heroTitleLine2 = document.querySelectorAll('.title-line-2 .word');
        heroTitleLine2.forEach((word, i) => {
            if (t.hero.title2[i]) {
                word.textContent = t.hero.title2[i];
                word.setAttribute('data-text', t.hero.title2[i]);
            }
        });

        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) heroSubtitle.textContent = t.hero.subtitle;

        const heroCTAPrimary = document.querySelector('.hero-ctas .btn-primary .btn-text');
        if (heroCTAPrimary) heroCTAPrimary.textContent = t.hero.ctaPrimary;

        const heroCTASecondary = document.querySelector('.hero-ctas .btn-secondary .btn-text');
        if (heroCTASecondary) heroCTASecondary.textContent = t.hero.ctaSecondary;

        const scrollText = document.querySelector('.scroll-text');
        if (scrollText) scrollText.textContent = t.hero.scroll;

        // Stats
        const statLabels = document.querySelectorAll('.stat-label');
        const statsText = [t.stats.projects, t.stats.years, t.stats.neon, t.stats.satisfaction];
        statLabels.forEach((label, i) => {
            if (statsText[i]) label.textContent = statsText[i];
        });

        // Products Section
        this.updateSectionHeader('#products', t.products.tag, t.products.title, t.products.titleHighlight, t.products.subtitle);

        const eventsCard = document.querySelector('.product-events .product-content');
        if (eventsCard) {
            eventsCard.querySelector('h3').textContent = t.products.events.title;
            eventsCard.querySelector('p').textContent = t.products.events.desc;
            const features = eventsCard.querySelectorAll('.product-features li');
            features.forEach((li, i) => {
                if (t.products.events.features[i]) li.textContent = t.products.events.features[i];
            });
            eventsCard.querySelector('.product-cta span').textContent = t.products.events.cta;
        }

        const neonCard = document.querySelector('.product-neon .product-content');
        if (neonCard) {
            neonCard.querySelector('h3').textContent = t.products.neon.title;
            neonCard.querySelector('p').textContent = t.products.neon.desc;
            const features = neonCard.querySelectorAll('.product-features li');
            features.forEach((li, i) => {
                if (t.products.neon.features[i]) li.textContent = t.products.neon.features[i];
            });
            neonCard.querySelector('.product-cta span').textContent = t.products.neon.cta;
        }

        // About Section
        this.updateSectionHeader('#about', t.about.tag, t.about.title, t.about.titleHighlight);

        const aboutText = document.querySelector('.about-text');
        if (aboutText) {
            aboutText.querySelector('h3').textContent = t.about.companyName;
            const paras = aboutText.querySelectorAll('p');
            if (paras[0]) paras[0].textContent = t.about.para1;
            if (paras[1]) paras[1].textContent = t.about.para2;
            const visionTitle = aboutText.querySelector('.about-subtitle');
            if (visionTitle) visionTitle.textContent = t.about.visionTitle;
            if (paras[2]) paras[2].textContent = t.about.visionText;

            const features = aboutText.querySelectorAll('.about-feature span:last-child');
            features.forEach((span, i) => {
                if (t.about.features[i]) span.textContent = t.about.features[i];
            });
        }

        // Clients Section
        this.updateSectionHeader('#clients', t.clients.tag, t.clients.title, t.clients.titleHighlight);
        const clientsIntro = document.querySelector('.clients-intro');
        if (clientsIntro) clientsIntro.textContent = t.clients.intro;

        // Services Section
        this.updateSectionHeader('#services', t.services.tag, t.services.title, t.services.titleHighlight, t.services.subtitle);

        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach((card, i) => {
            if (t.services.items[i]) {
                card.querySelector('h3').textContent = t.services.items[i].title;
                card.querySelector('p').textContent = t.services.items[i].desc;
            }
        });

        // Portfolio Section
        this.updateSectionHeader('#portfolio', t.portfolio.tag, t.portfolio.title, t.portfolio.titleHighlight, t.portfolio.subtitle);

        const filterBtns = document.querySelectorAll('.filter-btn .filter-text');
        const filterLabels = [t.portfolio.filters.all, t.portfolio.filters.exhibition, t.portfolio.filters.event, t.portfolio.filters.neon];
        filterBtns.forEach((btn, i) => {
            if (filterLabels[i]) btn.textContent = filterLabels[i];
        });

        const portfolioCards = document.querySelectorAll('.portfolio-card');
        portfolioCards.forEach((card, i) => {
            if (t.portfolio.items[i]) {
                card.querySelector('.portfolio-tag').textContent = t.portfolio.items[i].tag;
                card.querySelector('.portfolio-title').textContent = t.portfolio.items[i].title;
                card.querySelector('.portfolio-meta').textContent = t.portfolio.items[i].meta;
            }
        });

        // Process Section
        this.updateSectionHeader('#process', t.process.tag, t.process.title, t.process.titleHighlight, t.process.subtitle);

        const processSteps = document.querySelectorAll('.process-step');
        processSteps.forEach((step, i) => {
            if (t.process.steps[i]) {
                step.querySelector('.process-content h3').textContent = t.process.steps[i].title;
                step.querySelector('.process-content p').textContent = t.process.steps[i].desc;
            }
        });

        // Capabilities Section
        this.updateSectionHeader('#capabilities', t.capabilities.tag, t.capabilities.title, t.capabilities.titleHighlight);

        const capCards = document.querySelectorAll('.capability-card');
        capCards.forEach((card, i) => {
            if (t.capabilities.items[i]) {
                card.querySelector('h4').textContent = t.capabilities.items[i].title;
                const lis = card.querySelectorAll('li');
                lis.forEach((li, j) => {
                    if (t.capabilities.items[i].features[j]) li.textContent = t.capabilities.items[i].features[j];
                });
            }
        });

        // Values Section
        const valuesSection = document.querySelector('.values');
        if (valuesSection) {
            const valuesTag = valuesSection.querySelector('.section-tag');
            const valuesTitle = valuesSection.querySelector('.section-title');
            if (valuesTag) valuesTag.textContent = t.values.tag;
            if (valuesTitle) valuesTitle.innerHTML = `${t.values.title} <span class="gradient-text">${t.values.titleHighlight}</span>`;

            const valueCards = valuesSection.querySelectorAll('.value-card');
            valueCards.forEach((card, i) => {
                if (t.values.items[i]) {
                    card.querySelector('h4').textContent = t.values.items[i].title;
                    card.querySelector('p').textContent = t.values.items[i].desc;
                }
            });
        }

        // Vision Section
        const visionSection = document.querySelector('.vision');
        if (visionSection) {
            visionSection.querySelector('h2').textContent = t.vision.title;
            visionSection.querySelector('p').textContent = t.vision.text;
        }

        // Contact Section
        const contactInfo = document.querySelector('.contact-info');
        if (contactInfo) {
            const h2 = contactInfo.querySelector('h2');
            if (h2) h2.innerHTML = `${t.contact.title}<br><span class="gradient-text">${t.contact.titleHighlight}</span>`;

            const subtitle = contactInfo.querySelector('.subtitle');
            if (subtitle) subtitle.textContent = t.contact.subtitle;

            const introPara = contactInfo.querySelector('p:not(.subtitle)');
            if (introPara) introPara.textContent = t.contact.intro;

            const methods = contactInfo.querySelectorAll('.contact-method');
            const methodLabels = [t.contact.phone, t.contact.phone, t.contact.whatsapp, t.contact.email, t.contact.location];
            methods.forEach((method, i) => {
                const strong = method.querySelector('strong');
                if (strong && methodLabels[i]) strong.textContent = methodLabels[i];
                if (i === 4) {
                    const span = method.querySelector('span:last-child');
                    if (span) span.textContent = t.contact.locationValue;
                }
            });
        }

        // Contact Form
        const form = document.getElementById('contactForm');
        if (form) {
            form.querySelector('label[for="name"]').textContent = t.contact.form.name;
            form.querySelector('#name').placeholder = t.contact.form.namePlaceholder;
            form.querySelector('label[for="phone"]').textContent = t.contact.form.phone;
            form.querySelector('label[for="company"]').textContent = t.contact.form.company;
            form.querySelector('#company').placeholder = t.contact.form.companyPlaceholder;
            form.querySelector('label[for="service"]').textContent = t.contact.form.service;
            form.querySelector('label[for="message"]').textContent = t.contact.form.message;
            form.querySelector('#message').placeholder = t.contact.form.messagePlaceholder;

            const select = form.querySelector('#service');
            const options = select.querySelectorAll('option');
            options[0].textContent = t.contact.form.serviceDefault;
            t.contact.form.serviceOptions.forEach((opt, i) => {
                if (options[i + 1]) options[i + 1].textContent = opt;
            });

            const submitBtn = form.querySelector('.btn-text');
            if (submitBtn) submitBtn.textContent = t.contact.form.submit;
        }

        // Footer
        const footerTagline = document.querySelector('.footer-tagline');
        if (footerTagline) footerTagline.textContent = t.footer.tagline;

        const footerLinks = document.querySelectorAll('.footer-links a');
        footerLinks.forEach((link, i) => {
            if (navLabels[i]) link.textContent = navLabels[i];
        });

        const footerCopy = document.querySelector('.footer-copy p');
        if (footerCopy) footerCopy.textContent = t.footer.copyright;
    }

    updateSectionHeader(sectionId, tag, title, titleHighlight, subtitle = null) {
        const section = document.querySelector(sectionId);
        if (!section) return;

        const sectionTag = section.querySelector('.section-tag');
        const sectionTitle = section.querySelector('.section-title');
        const sectionSubtitle = section.querySelector('.section-subtitle');

        if (sectionTag) sectionTag.textContent = tag;
        if (sectionTitle) sectionTitle.innerHTML = `${title} <span class="gradient-text">${titleHighlight}</span>`;
        if (sectionSubtitle && subtitle) sectionSubtitle.textContent = subtitle;
    }
}

// ========================================
// MOBILE MENU
// ========================================
class MobileMenu {
    constructor() {
        this.btn = document.getElementById('mobileMenuBtn');
        this.menu = document.getElementById('mobileMenu');
        this.closeBtn = document.getElementById('mobileMenuClose');
        this.links = this.menu?.querySelectorAll('a');
    }

    init() {
        if (!this.btn || !this.menu) return;

        this.btn.addEventListener('click', () => this.toggle());
        this.closeBtn?.addEventListener('click', () => this.close());
        this.links?.forEach(link => {
            link.addEventListener('click', () => this.close());
        });

        // Close on ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    toggle() {
        this.menu.classList.toggle('active');
        this.btn.classList.toggle('active');
        document.body.style.overflow = this.menu.classList.contains('active') ? 'hidden' : '';
    }

    close() {
        this.menu.classList.remove('active');
        this.btn.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========================================
// SMOOTH SCROLL
// ========================================
class SmoothScroll {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href');
                const target = document.querySelector(targetId);

                if (target) {
                    const navbar = document.getElementById('navbar');
                    const navHeight = navbar?.offsetHeight || 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                    gsap.to(window, {
                        scrollTo: { y: targetPosition, autoKill: false },
                        duration: 1,
                        ease: 'power3.inOut'
                    });
                }
            });
        });
    }
}

// ========================================
// MAGNETIC BUTTONS
// ========================================
class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta');
    }

    init() {
        this.buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => this.onMouseMove(e, btn));
            btn.addEventListener('mouseleave', (e) => this.onMouseLeave(e, btn));
        });
    }

    onMouseMove(e, btn) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    onMouseLeave(e, btn) {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)'
        });
    }
}

// ========================================
// CARD TILT EFFECT - ENHANCED WITH GLOW
// ========================================
class CardTilt {
    constructor() {
        this.cards = document.querySelectorAll('.product-card, .service-card, .stat-card, .value-card, .capability-card');
    }

    init() {
        this.cards.forEach(card => {
            // Add glow element to each card
            this.createGlowElement(card);

            card.addEventListener('mouseenter', (e) => this.onMouseEnter(e, card));
            card.addEventListener('mousemove', (e) => this.onMouseMove(e, card));
            card.addEventListener('mouseleave', (e) => this.onMouseLeave(e, card));
        });
    }

    createGlowElement(card) {
        const glow = document.createElement('div');
        glow.className = 'card-dynamic-glow';
        glow.style.cssText = `
            position: absolute;
            width: 200px;
            height: 200px;
            background: radial-gradient(circle, rgba(0, 255, 255, 0.4), transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0;
            transform: translate(-50%, -50%);
            mix-blend-mode: screen;
            z-index: 10;
            filter: blur(20px);
        `;
        card.style.overflow = 'hidden';
        card.appendChild(glow);
    }

    onMouseEnter(e, card) {
        const glow = card.querySelector('.card-dynamic-glow');
        if (glow) {
            gsap.to(glow, {
                opacity: 1,
                duration: 0.3
            });
        }

        // Add highlight border
        gsap.to(card, {
            boxShadow: '0 25px 60px rgba(0, 255, 255, 0.3), inset 0 0 60px rgba(0, 255, 255, 0.05)',
            duration: 0.3
        });
    }

    onMouseMove(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;

        // Dramatic 3D tilt
        gsap.to(card, {
            rotateX: -rotateX,
            rotateY: rotateY,
            transformPerspective: 1000,
            duration: 0.4,
            ease: 'power2.out'
        });

        // Move glow with cursor
        const glow = card.querySelector('.card-dynamic-glow');
        if (glow) {
            gsap.to(glow, {
                left: x,
                top: y,
                duration: 0.2
            });
        }

        // Update glow color based on position
        const hue = (x / rect.width) * 60 + 160; // Cyan to magenta range
        if (glow) {
            glow.style.background = `radial-gradient(circle, hsla(${hue}, 100%, 50%, 0.5), transparent 70%)`;
        }
    }

    onMouseLeave(e, card) {
        const glow = card.querySelector('.card-dynamic-glow');
        if (glow) {
            gsap.to(glow, {
                opacity: 0,
                duration: 0.3
            });
        }

        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            boxShadow: '0 0 0 rgba(0, 255, 255, 0)',
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)'
        });
    }
}

// ========================================
// TEXT SCRAMBLE EFFECT
// ========================================
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }

    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise(resolve => this.resolve = resolve);
        this.queue = [];

        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }

        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }

    update() {
        let output = '';
        let complete = 0;

        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];

            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="scramble-char">${char}</span>`;
            } else {
                output += from;
            }
        }

        this.el.innerHTML = output;

        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }

    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// ========================================
// INITIALIZE ALL MODULES
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    const loader = new Loader();
    const mouseFollower = new MouseFollower();
    const parallaxOrbs = new ParallaxOrbs();
    const scrollAnimations = new ScrollAnimations();
    const portfolioFilter = new PortfolioFilter();
    const contactForm = new ContactForm();
    const particleSystem = new ParticleSystem();
    const themeToggle = new ThemeToggle();
    const languageToggle = new LanguageToggle();
    const mobileMenu = new MobileMenu();
    const smoothScroll = new SmoothScroll();
    const magneticButtons = new MagneticButtons();
    const cardTilt = new CardTilt();

    // Start loader animation
    loader.init();

    // Initialize other modules after a short delay
    setTimeout(() => {
        mouseFollower.init();
        parallaxOrbs.init();
        scrollAnimations.init();
        portfolioFilter.init();
        contactForm.init();
        particleSystem.init();
        themeToggle.init();
        languageToggle.init();
        mobileMenu.init();
        smoothScroll.init();
        magneticButtons.init();
        cardTilt.init();
    }, 100);

    console.log('VOLTAGE 2.0 - The Animated Experience Initialized');
});

// ========================================
// PRELOAD IMAGES
// ========================================
window.addEventListener('load', () => {
    const images = document.querySelectorAll('img[src]');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const preload = new Image();
            preload.src = src;
        }
    });
});
