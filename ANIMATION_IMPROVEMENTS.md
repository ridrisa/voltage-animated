# VOLTAGE 2.0 - Animation Enhancement Plan

## Executive Summary
This document provides a comprehensive analysis of the current animation implementation and specific code improvements needed to achieve a dramatic, fluid, "voltage/electric" themed experience.

---

## 1. MOUSE FOLLOWER - Major Improvements Needed

### Current Issues:
- Trail particles exist but animation is NOT smooth
- Missing electric/spark effects
- No color shifting based on hover states
- Blend mode is simplistic

### Required Enhancements:

#### A. Electric Spark Effect on Movement
```javascript
// Add to MouseFollower class after line 96
createSparkEffect() {
    // Create random sparks when moving fast
    const spark = document.createElement('div');
    spark.className = 'mouse-spark';
    spark.style.left = mouseX + 'px';
    spark.style.top = mouseY + 'px';
    spark.style.setProperty('--angle', Math.random() * 360 + 'deg');
    this.trailContainer.appendChild(spark);

    setTimeout(() => spark.remove(), 600);
}

// Update onMouseMove method (around line 126)
onMouseMove(e) {
    const prevX = mouseX;
    const prevY = mouseY;
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Calculate velocity
    const dx = mouseX - prevX;
    const dy = mouseY - prevY;
    const velocity = Math.sqrt(dx * dx + dy * dy);

    // Create sparks on fast movement
    if (velocity > 15 && Math.random() > 0.7) {
        this.createSparkEffect();
    }
}
```

#### B. Enhanced Trail with Glow
```javascript
// Replace trail animation section (around line 157-181)
animate() {
    // Animate main follower with elastic easing
    gsap.to(this.dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.15,
        ease: 'power3.out'
    });

    gsap.to(this.ring, {
        x: mouseX,
        y: mouseY,
        duration: 0.3,
        ease: 'elastic.out(1, 0.4)'
    });

    // Enhanced trail with velocity-based opacity
    let prevX = mouseX;
    let prevY = mouseY;

    this.trail.forEach((particle, index) => {
        const targetX = prevX;
        const targetY = prevY;
        const delay = index * 0.015;

        // Calculate distance for velocity effect
        const dx = targetX - particle.x;
        const dy = targetY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        gsap.to(particle, {
            x: targetX,
            y: targetY,
            duration: 0.4 + delay,
            ease: 'power2.out'
        });

        const opacityBase = 1 - (index / this.trailLength);
        const velocityBoost = Math.min(distance / 100, 0.3);

        gsap.to(particle.element, {
            left: particle.x + 'px',
            top: particle.y + 'px',
            opacity: opacityBase + velocityBoost,
            scale: 1 - (index / this.trailLength) * 0.6,
            duration: 0.1
        });

        prevX = particle.x;
        prevY = particle.y;
    });

    requestAnimationFrame(() => this.animate());
}
```

#### C. CSS Enhancements for Mouse Effects
```css
/* Add to main.css around line 137 */
.trail-particle {
    position: absolute;
    width: 6px;
    height: 6px;
    background: radial-gradient(circle, var(--neon-cyan), transparent);
    border-radius: 50%;
    opacity: 0;
    pointer-events: none;
    box-shadow: 0 0 8px var(--neon-cyan), 0 0 15px var(--neon-cyan);
    filter: blur(1px);
}

.mouse-spark {
    position: absolute;
    width: 2px;
    height: 20px;
    background: linear-gradient(var(--angle), var(--neon-cyan), transparent);
    transform: translate(-50%, -50%) rotate(var(--angle));
    opacity: 1;
    pointer-events: none;
    animation: sparkFade 0.6s ease-out forwards;
    box-shadow: 0 0 10px var(--neon-cyan);
}

@keyframes sparkFade {
    0% {
        opacity: 1;
        height: 20px;
    }
    100% {
        opacity: 0;
        height: 40px;
        filter: blur(3px);
    }
}

.follower-dot {
    position: absolute;
    width: 10px;
    height: 10px;
    background: var(--neon-cyan);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow:
        0 0 10px var(--neon-cyan),
        0 0 20px var(--neon-cyan),
        0 0 30px rgba(0, 255, 255, 0.5);
    animation: dotPulse 2s ease-in-out infinite;
}

@keyframes dotPulse {
    0%, 100% {
        transform: translate(-50%, -50%) scale(1);
        box-shadow:
            0 0 10px var(--neon-cyan),
            0 0 20px var(--neon-cyan),
            0 0 30px rgba(0, 255, 255, 0.5);
    }
    50% {
        transform: translate(-50%, -50%) scale(1.15);
        box-shadow:
            0 0 15px var(--neon-cyan),
            0 0 30px var(--neon-cyan),
            0 0 45px rgba(0, 255, 255, 0.7);
    }
}

.follower-ring {
    position: absolute;
    width: 40px;
    height: 40px;
    border: 2px solid var(--neon-magenta);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    opacity: 0.6;
    box-shadow: 0 0 15px rgba(255, 0, 255, 0.4);
}

.mouse-follower.hovering .follower-ring {
    width: 70px;
    height: 70px;
    border-color: var(--neon-cyan);
    opacity: 1;
    box-shadow:
        0 0 20px var(--neon-cyan),
        inset 0 0 20px rgba(0, 255, 255, 0.2);
    animation: ringPulse 1s ease-in-out infinite;
}

@keyframes ringPulse {
    0%, 100% {
        transform: translate(-50%, -50%) scale(1);
    }
    50% {
        transform: translate(-50%, -50%) scale(1.08);
    }
}
```

---

## 2. SVG LINE DRAWING - Missing Implementation

### Current Issues:
- Navbar logo SVG drawing works on page load
- NO other SVG animations throughout the site
- Hero section icons are static
- Service icons could use draw-in effects

### Required Enhancements:

#### A. Add SVG Icon Animations for Service Cards
```javascript
// Add new class to main.js after CardTilt class (around line 1118)
class SVGDrawAnimations {
    constructor() {
        this.svgElements = document.querySelectorAll('.animated-svg path, .animated-svg circle, .animated-svg line');
    }

    init() {
        this.svgElements.forEach(element => {
            const length = element.getTotalLength();

            // Set up the starting positions
            element.style.strokeDasharray = length;
            element.style.strokeDashoffset = length;

            // Create ScrollTrigger for each SVG
            ScrollTrigger.create({
                trigger: element.closest('section'),
                start: 'top 75%',
                onEnter: () => {
                    gsap.to(element, {
                        strokeDashoffset: 0,
                        duration: 1.5,
                        ease: 'power2.inOut'
                    });
                },
                once: true
            });
        });
    }
}

// Add to initialization (around line 1222)
const svgDrawAnimations = new SVGDrawAnimations();
svgDrawAnimations.init();
```

#### B. Decorative Circuit Lines for Sections
```html
<!-- Add to each major section -->
<svg class="section-circuit animated-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M 10 50 L 30 50 L 40 30 L 60 70 L 70 50 L 90 50"
          fill="none"
          stroke="url(#circuit-gradient)"
          stroke-width="2"/>
    <defs>
        <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:var(--neon-cyan);stop-opacity:1" />
            <stop offset="50%" style="stop-color:var(--neon-magenta);stop-opacity:1" />
            <stop offset="100%" style="stop-color:var(--neon-gold);stop-opacity:1" />
        </linearGradient>
    </defs>
</svg>
```

```css
/* Add decorative circuit lines */
.section-circuit {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 80px;
    opacity: 0.3;
    pointer-events: none;
    z-index: 1;
}

.section-circuit path {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    filter: drop-shadow(0 0 5px currentColor);
}
```

---

## 3. ENHANCED SCROLL ANIMATIONS - Needs More Drama

### Current Issues:
- Basic fade-up animations are present but BORING
- Missing blur effects during scroll
- No overshoot/bounce effects
- Parallax is basic

### Required Enhancements:

#### A. Add Blur + Scale on Scroll Exit
```javascript
// Update ScrollAnimations class initGeneralAnimations (around line 253)
initGeneralAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');

    animatedElements.forEach(el => {
        const delay = parseInt(el.dataset.aosDelay) || 0;
        const animation = el.dataset.aos;

        ScrollTrigger.create({
            trigger: el,
            start: 'top 85%',
            end: 'bottom 20%',
            onEnter: () => {
                setTimeout(() => {
                    el.classList.add('aos-animate');
                }, delay);
            },
            onLeave: () => {
                // Add blur + scale down when scrolling past
                gsap.to(el, {
                    filter: 'blur(4px)',
                    scale: 0.95,
                    opacity: 0.7,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            },
            onEnterBack: () => {
                // Remove blur when scrolling back
                gsap.to(el, {
                    filter: 'blur(0px)',
                    scale: 1,
                    opacity: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
        });
    });

    // Animate cards with overshoot effect
    const cards = document.querySelectorAll('.service-card, .stat-card, .value-card, .capability-card, .client-logo');
    cards.forEach((card, index) => {
        ScrollTrigger.create({
            trigger: card,
            start: 'top 85%',
            onEnter: () => {
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    delay: index * 0.08,
                    ease: 'elastic.out(1, 0.6)', // Overshoot effect
                    onStart: () => {
                        card.classList.add('visible');
                    }
                });
            }
        });
    });
}
```

#### B. Parallax Enhancement for Hero Orbs
```javascript
// Update ParallaxOrbs onScroll method (around line 225)
onScroll() {
    const scrolled = window.pageYOffset;
    const heroHeight = document.querySelector('.hero').offsetHeight;
    const scrollProgress = Math.min(scrolled / heroHeight, 1);

    this.orbs.forEach((orb, index) => {
        const speed = 0.15 + (index * 0.08);
        const rotation = scrollProgress * 180 * (index % 2 === 0 ? 1 : -1);

        gsap.to(orb, {
            y: scrolled * speed,
            rotation: rotation,
            scale: 1 - (scrollProgress * 0.2),
            opacity: 1 - (scrollProgress * 0.5),
            duration: 0.3,
            ease: 'power1.out'
        });
    });
}
```

---

## 4. HERO SECTION - Glitch Effect Weak

### Current Issues:
- Glitch text effect exists in CSS but is TOO SUBTLE
- No interactive triggering
- Missing color separation effect
- No scan line animation

### Required Enhancements:

#### A. Aggressive Glitch on Hover
```css
/* Replace existing glitch animations (around line 844-876) */
.glitch-word {
    position: relative;
    display: inline-block;
    animation: glitchSkew 3s infinite linear alternate-reverse;
}

.glitch-word::before,
.glitch-word::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.8;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
}

.glitch-word::before {
    color: var(--neon-cyan);
    animation: glitchTop 0.5s infinite linear alternate-reverse;
    text-shadow: 2px 0 var(--neon-cyan);
}

.glitch-word::after {
    color: var(--neon-magenta);
    animation: glitchBottom 0.7s infinite linear alternate-reverse;
    text-shadow: -2px 0 var(--neon-magenta);
}

.glitch-word:hover::before,
.glitch-word:hover::after {
    opacity: 1;
}

.glitch-word:hover {
    animation: glitchSkew 0.3s infinite;
}

@keyframes glitchSkew {
    0% {
        transform: skew(0deg);
    }
    10% {
        transform: skew(-2deg);
    }
    20% {
        transform: skew(2deg);
    }
    30% {
        transform: skew(0deg);
    }
    40% {
        transform: skew(1deg);
    }
    50% {
        transform: skew(-1deg);
    }
    60% {
        transform: skew(0deg);
    }
    70% {
        transform: skew(-0.5deg);
    }
    80% {
        transform: skew(0.5deg);
    }
    90% {
        transform: skew(0deg);
    }
    100% {
        transform: skew(0deg);
    }
}

@keyframes glitchTop {
    0% {
        clip-path: polygon(0 0, 100% 0, 100% 15%, 0 15%);
        transform: translate(-3px, -2px);
    }
    10% {
        clip-path: polygon(0 15%, 100% 15%, 100% 30%, 0 30%);
        transform: translate(3px, 1px);
    }
    20% {
        clip-path: polygon(0 30%, 100% 30%, 100% 45%, 0 45%);
        transform: translate(-2px, 2px);
    }
    30% {
        clip-path: polygon(0 45%, 100% 45%, 100% 60%, 0 60%);
        transform: translate(2px, -1px);
    }
    40% {
        clip-path: polygon(0 60%, 100% 60%, 100% 75%, 0 75%);
        transform: translate(-1px, 1px);
    }
    50% {
        clip-path: polygon(0 75%, 100% 75%, 100% 90%, 0 90%);
        transform: translate(1px, -2px);
    }
    60% {
        clip-path: polygon(0 90%, 100% 90%, 100% 100%, 0 100%);
        transform: translate(-2px, 2px);
    }
    70% {
        clip-path: polygon(0 0, 100% 0, 100% 20%, 0 20%);
        transform: translate(2px, -1px);
    }
    80% {
        clip-path: polygon(0 20%, 100% 20%, 100% 40%, 0 40%);
        transform: translate(-3px, 1px);
    }
    90% {
        clip-path: polygon(0 40%, 100% 40%, 100% 60%, 0 60%);
        transform: translate(1px, -2px);
    }
    100% {
        clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%);
        transform: translate(-1px, 2px);
    }
}

@keyframes glitchBottom {
    0% {
        clip-path: polygon(0 80%, 100% 80%, 100% 100%, 0 100%);
        transform: translate(2px, -2px);
    }
    20% {
        clip-path: polygon(0 60%, 100% 60%, 100% 80%, 0 80%);
        transform: translate(-2px, 2px);
    }
    40% {
        clip-path: polygon(0 40%, 100% 40%, 100% 60%, 0 60%);
        transform: translate(3px, -1px);
    }
    60% {
        clip-path: polygon(0 20%, 100% 20%, 100% 40%, 0 40%);
        transform: translate(-1px, 2px);
    }
    80% {
        clip-path: polygon(0 0%, 100% 0%, 100% 20%, 0 20%);
        transform: translate(2px, -3px);
    }
    100% {
        clip-path: polygon(0 70%, 100% 70%, 100% 90%, 0 90%);
        transform: translate(-2px, 1px);
    }
}

/* Add scan line effect */
.hero-title::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent);
    animation: scanLine 4s linear infinite;
    opacity: 0.5;
    filter: blur(2px);
}

@keyframes scanLine {
    0% {
        transform: translateY(-100px);
    }
    100% {
        transform: translateY(200px);
    }
}
```

#### B. Interactive Parallax Orbs - More Dramatic
```javascript
// Update onMouseMove in ParallaxOrbs class (around line 205)
onMouseMove(e) {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const moveX = (e.clientX - centerX) / centerX;
    const moveY = (e.clientY - centerY) / centerY;

    this.orbs.forEach((orb, index) => {
        const speed = parseFloat(orb.dataset.speed) || 0.1;
        const depth = (index + 1) * 1.5; // Increased depth multiplier

        const x = moveX * 80 * speed * depth; // Increased from 50 to 80
        const y = moveY * 80 * speed * depth;

        // Add rotation based on movement
        const rotation = moveX * 15;

        gsap.to(orb, {
            x: -x,
            y: -y,
            rotation: rotation,
            scale: 1 + (Math.abs(moveX) * 0.1),
            duration: 0.8,
            ease: 'power2.out'
        });
    });
}
```

---

## 5. STATS SECTION - Enhance Counting + Glow

### Current Issues:
- Number counting works
- Glow effect exists but is WEAK
- Icon pulse is basic
- No electric charge effect during counting

### Required Enhancements:

#### A. Electric Charge Effect During Count
```javascript
// Update initStatsAnimation in ScrollAnimations class (around line 284)
initStatsAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.target);
        const suffix = stat.dataset.suffix || '';
        const card = stat.closest('.stat-card');

        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: () => {
                stat.classList.add('counting');

                // Add electric particles during counting
                const particlesInterval = setInterval(() => {
                    if (stat.classList.contains('counting')) {
                        this.createStatParticle(card);
                    }
                }, 80);

                gsap.to(stat, {
                    textContent: target,
                    duration: 2.5,
                    snap: { textContent: 1 },
                    ease: 'power2.out',
                    onUpdate: function() {
                        stat.textContent = Math.floor(this.targets()[0].textContent) + suffix;
                    },
                    onComplete: () => {
                        stat.classList.remove('counting');
                        stat.classList.add('complete');
                        stat.textContent = target + suffix;
                        clearInterval(particlesInterval);

                        // Final burst effect
                        for(let i = 0; i < 8; i++) {
                            setTimeout(() => this.createStatParticle(card), i * 50);
                        }
                    }
                });
            },
            once: true
        });
    });
}

createStatParticle(card) {
    const particle = document.createElement('div');
    particle.className = 'stat-particle';

    const rect = card.getBoundingClientRect();
    const x = Math.random() * rect.width;
    const y = Math.random() * rect.height;

    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.setProperty('--tx', (Math.random() - 0.5) * 100 + 'px');
    particle.style.setProperty('--ty', (Math.random() - 0.5) * 100 + 'px');

    card.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
}
```

```css
/* Add stat particles */
.stat-card {
    position: relative;
    overflow: visible !important; /* Override */
}

.stat-particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: var(--neon-cyan);
    border-radius: 50%;
    pointer-events: none;
    animation: statParticleFloat 1s ease-out forwards;
    box-shadow: 0 0 8px var(--neon-cyan);
}

@keyframes statParticleFloat {
    0% {
        transform: translate(0, 0) scale(1);
        opacity: 1;
    }
    100% {
        transform: translate(var(--tx), var(--ty)) scale(0);
        opacity: 0;
    }
}

/* Enhanced glow during counting */
.stat-number.counting {
    text-shadow:
        0 0 20px var(--neon-cyan),
        0 0 40px var(--neon-cyan),
        0 0 60px rgba(0, 255, 255, 0.5);
    animation: numberIntensify 0.5s ease-in-out infinite alternate;
}

@keyframes numberIntensify {
    0% {
        filter: brightness(1) saturate(1);
    }
    100% {
        filter: brightness(1.5) saturate(1.5);
    }
}

.stat-card:hover .stat-glow {
    opacity: 1;
    animation: glowPulse 2s ease-in-out infinite;
}

@keyframes glowPulse {
    0%, 100% {
        bottom: -50%;
        filter: blur(40px);
    }
    50% {
        bottom: -30%;
        filter: blur(60px);
    }
}
```

---

## 6. PROCESS TIMELINE - Self-Drawing Line Enhancement

### Current Issues:
- Timeline progress line works
- Connector animations are basic
- Missing electric flow effect
- No pulse traveling along the line

### Required Enhancements:

#### A. Electric Pulse Along Timeline
```javascript
// Update initTimelineAnimation in ScrollAnimations class (around line 317)
initTimelineAnimation() {
    const timeline = document.querySelector('.timeline-progress');
    const timelineLine = document.querySelector('.timeline-line');
    const steps = document.querySelectorAll('.process-step');

    if (!timeline || !steps.length) return;

    // Create pulse element
    const pulse = document.createElement('div');
    pulse.className = 'timeline-pulse';
    timelineLine.appendChild(pulse);

    // Animate timeline progress with pulse
    ScrollTrigger.create({
        trigger: '.process-timeline',
        start: 'top 60%',
        end: 'bottom 40%',
        scrub: 1,
        onUpdate: (self) => {
            const progress = self.progress * 100;

            gsap.to(timeline, {
                height: `${progress}%`,
                duration: 0.1
            });

            // Move pulse with progress
            gsap.to(pulse, {
                top: `${progress}%`,
                duration: 0.1
            });
        }
    });

    // Animate each step with electric connector
    steps.forEach((step, index) => {
        const connector = step.querySelector('.step-connector');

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

                // Electric connector animation
                if(connector) {
                    const sparkLine = document.createElement('div');
                    sparkLine.className = 'connector-spark';
                    connector.appendChild(sparkLine);

                    gsap.fromTo(sparkLine,
                        {
                            scaleX: 0,
                            transformOrigin: document.dir === 'rtl' ? 'right' : 'left'
                        },
                        {
                            scaleX: 1,
                            duration: 0.4,
                            delay: 0.3,
                            ease: 'power2.out'
                        }
                    );
                }
            }
        });
    });
}
```

```css
/* Timeline electric effects */
.timeline-pulse {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 12px;
    height: 12px;
    background: var(--neon-cyan);
    border-radius: 50%;
    box-shadow:
        0 0 10px var(--neon-cyan),
        0 0 20px var(--neon-cyan),
        0 0 30px var(--neon-cyan);
    z-index: 10;
    animation: pulseBeat 1.5s ease-in-out infinite;
}

@keyframes pulseBeat {
    0%, 100% {
        transform: translateX(-50%) scale(1);
        opacity: 1;
    }
    50% {
        transform: translateX(-50%) scale(1.3);
        opacity: 0.8;
    }
}

.timeline-progress {
    width: 100%;
    height: 0;
    background: linear-gradient(
        to bottom,
        var(--neon-cyan),
        var(--neon-magenta),
        var(--neon-gold)
    );
    border-radius: 2px;
    transition: height 0.5s ease;
    box-shadow:
        0 0 10px var(--neon-cyan),
        0 0 20px rgba(0, 255, 255, 0.5);
    position: relative;
    overflow: visible;
}

.timeline-progress::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 100%;
    background: linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.8),
        transparent 30%,
        transparent 70%,
        rgba(255, 255, 255, 0.8)
    );
    animation: flowDown 2s linear infinite;
}

@keyframes flowDown {
    0% {
        transform: translateY(-100%);
    }
    100% {
        transform: translateY(100%);
    }
}

.connector-spark {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
        90deg,
        var(--neon-cyan),
        var(--neon-magenta)
    );
    box-shadow: 0 0 8px var(--neon-cyan);
    transform: scaleX(0);
}

.step-connector {
    position: absolute;
    top: 50%;
    right: 65px;
    width: 35px;
    height: 2px;
    overflow: visible;
}

[dir="ltr"] .step-connector {
    right: auto;
    left: 65px;
}
```

---

## 7. PORTFOLIO FILTER - Fluid Transitions

### Current Issues:
- Basic scale + opacity transitions
- Missing stagger reorganization
- No shuffle effect
- Grid doesn't rearrange smoothly

### Required Enhancements:

#### A. Advanced Filter with Grid Reorganization
```javascript
// Replace handleFilter in PortfolioFilter class (around line 385)
handleFilter(btn) {
    // Update active button
    this.filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const visibleCards = [];
    const hiddenCards = [];

    // Categorize cards
    this.cards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
            visibleCards.push(card);
        } else {
            hiddenCards.push(card);
        }
    });

    // Animate out hidden cards with stagger
    hiddenCards.forEach((card, index) => {
        gsap.to(card, {
            opacity: 0,
            scale: 0.7,
            rotationY: 90,
            duration: 0.3,
            delay: index * 0.03,
            ease: 'power2.in',
            onStart: () => {
                card.classList.remove('filtering-in');
                card.classList.add('filtering-out');
            },
            onComplete: () => {
                card.style.display = 'none';
            }
        });
    });

    // Animate in visible cards with stagger + overshoot
    visibleCards.forEach((card, index) => {
        gsap.fromTo(card,
            {
                opacity: 0,
                scale: 0.7,
                rotationY: -90,
                display: 'none'
            },
            {
                opacity: 1,
                scale: 1,
                rotationY: 0,
                display: 'block',
                duration: 0.5,
                delay: 0.3 + (index * 0.08),
                ease: 'elastic.out(1, 0.6)',
                onStart: () => {
                    card.style.display = 'block';
                    card.classList.remove('filtering-out');
                    card.classList.add('filtering-in');
                }
            }
        );
    });
}
```

#### B. Card Hover with Circuit Border Animation
```css
/* Enhanced portfolio card animations */
.portfolio-card {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    aspect-ratio: 4/3;
    cursor: pointer;
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    transform-style: preserve-3d;
    perspective: 1000px;
}

.portfolio-card::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: conic-gradient(
        from 0deg at 50% 50%,
        var(--neon-cyan),
        var(--neon-magenta),
        var(--neon-gold),
        var(--neon-cyan)
    );
    border-radius: 22px;
    opacity: 0;
    z-index: -1;
    transition: opacity 0.4s ease;
    animation: rotateBorder 4s linear infinite;
}

.portfolio-card:hover::before {
    opacity: 1;
}

@keyframes rotateBorder {
    0% {
        filter: hue-rotate(0deg);
    }
    100% {
        filter: hue-rotate(360deg);
    }
}

.portfolio-card:hover {
    transform: translateY(-10px) rotateX(2deg);
    box-shadow:
        0 20px 60px rgba(0, 255, 255, 0.3),
        0 0 40px rgba(255, 0, 255, 0.2);
}

.portfolio-card.filtering-out {
    opacity: 0;
    transform: scale(0.7) rotateY(90deg);
}

.portfolio-card.filtering-in {
    opacity: 1;
    transform: scale(1) rotateY(0deg);
}
```

---

## 8. SERVICE/CARDS - Circuit Border + 3D Tilt

### Current Issues:
- 3D tilt effect exists but is SUBTLE
- Circuit border animation is weak
- No glow trail on hover
- Card surface looks flat

### Required Enhancements:

#### A. Dramatic 3D Tilt with Light Reflection
```javascript
// Update CardTilt class (around line 1080)
class CardTilt {
    constructor() {
        this.cards = document.querySelectorAll('.product-card, .service-card, .capability-card');
    }

    init() {
        this.cards.forEach(card => {
            // Add light reflection layer
            if (!card.querySelector('.card-reflection')) {
                const reflection = document.createElement('div');
                reflection.className = 'card-reflection';
                card.appendChild(reflection);
            }

            card.addEventListener('mousemove', (e) => this.onMouseMove(e, card));
            card.addEventListener('mouseleave', (e) => this.onMouseLeave(e, card));
        });
    }

    onMouseMove(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -15; // Increased from 20 to 15
        const rotateY = ((x - centerX) / centerX) * 15;

        // Calculate light position
        const lightX = (x / rect.width) * 100;
        const lightY = (y / rect.height) * 100;

        const reflection = card.querySelector('.card-reflection');

        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            transformPerspective: 1000,
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });

        if (reflection) {
            gsap.to(reflection, {
                background: `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
                opacity: 1,
                duration: 0.2
            });
        }
    }

    onMouseLeave(e, card) {
        const reflection = card.querySelector('.card-reflection');

        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)'
        });

        if (reflection) {
            gsap.to(reflection, {
                opacity: 0,
                duration: 0.3
            });
        }
    }
}
```

```css
/* Add card reflection layer */
.service-card,
.product-card,
.capability-card,
.value-card {
    position: relative;
    transform-style: preserve-3d;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.card-reflection {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    mix-blend-mode: overlay;
    z-index: 100;
}

/* Enhanced circuit border with animated path */
.service-circuit::before,
.service-circuit::after {
    content: '';
    position: absolute;
    background: var(--neon-cyan);
    box-shadow:
        0 0 10px var(--neon-cyan),
        0 0 20px var(--neon-cyan);
}

.service-circuit::before {
    top: 0;
    left: 0;
    height: 2px;
    width: 0;
    animation: circuitTop 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.service-circuit::after {
    top: 0;
    right: 0;
    width: 2px;
    height: 0;
    animation: circuitRight 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
}

/* Add bottom and left borders */
.service-card::before,
.service-card::after {
    content: '';
    position: absolute;
    opacity: 0;
    transition: opacity 0.4s ease;
}

.service-card:hover::before,
.service-card:hover::after {
    opacity: 1;
}

.service-card::before {
    bottom: 0;
    right: 0;
    width: 0;
    height: 2px;
    background: var(--neon-magenta);
    box-shadow: 0 0 10px var(--neon-magenta);
    animation: circuitBottom 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards;
}

.service-card::after {
    bottom: 0;
    left: 0;
    width: 2px;
    height: 0;
    background: var(--neon-gold);
    box-shadow: 0 0 10px var(--neon-gold);
    animation: circuitLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.9s forwards;
}

@keyframes circuitTop {
    to { width: 100%; }
}

@keyframes circuitRight {
    to { height: 100%; }
}

@keyframes circuitBottom {
    to { width: 100%; }
}

@keyframes circuitLeft {
    to { height: 100%; }
}

.service-card:hover::before {
    opacity: 1;
}

.service-card:hover::after {
    opacity: 1;
}
```

---

## 9. CONTACT FORM - Input Focus Glow + Power Button

### Current Issues:
- Input focus glow exists but is WEAK
- Submit button charging effect is basic
- No particle burst on submit
- Missing electric arc on input activation

### Required Enhancements:

#### A. Electric Arc on Input Focus
```javascript
// Add to ContactForm class after onInputFocus (around line 452)
onInputFocus(input) {
    const group = input.closest('.form-group');
    if (group) {
        gsap.to(group.querySelector('.input-focus-glow'), {
            scaleX: 1,
            duration: 0.4,
            ease: 'power2.out'
        });

        // Create electric arc particles
        this.createInputArcs(group);
    }
}

createInputArcs(group) {
    const arcsContainer = group.querySelector('.input-arcs') ||
                         this.createArcsContainer(group);

    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const arc = document.createElement('div');
            arc.className = 'input-arc';
            arc.style.left = Math.random() * 100 + '%';
            arcsContainer.appendChild(arc);

            setTimeout(() => arc.remove(), 800);
        }, i * 100);
    }
}

createArcsContainer(group) {
    const container = document.createElement('div');
    container.className = 'input-arcs';
    group.appendChild(container);
    return container;
}
```

```css
/* Electric input effects */
.form-group {
    position: relative;
}

.input-arcs {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    pointer-events: none;
    overflow: visible;
}

.input-arc {
    position: absolute;
    bottom: 0;
    width: 2px;
    height: 15px;
    background: linear-gradient(to top, var(--neon-cyan), transparent);
    box-shadow: 0 0 5px var(--neon-cyan);
    animation: arcRise 0.8s ease-out forwards;
}

@keyframes arcRise {
    0% {
        transform: translateY(0) scaleY(1);
        opacity: 1;
    }
    50% {
        transform: translateY(-10px) scaleY(1.5);
        opacity: 0.8;
    }
    100% {
        transform: translateY(-20px) scaleY(0.5);
        opacity: 0;
    }
}

.input-focus-glow {
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 100%;
    height: 3px;
    background: var(--gradient-cyber);
    transform: scaleX(0);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow:
        0 0 10px var(--neon-cyan),
        0 0 20px rgba(0, 255, 255, 0.5);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: var(--neon-cyan);
    box-shadow:
        0 0 20px rgba(0, 255, 255, 0.3),
        inset 0 0 10px rgba(0, 255, 255, 0.1);
    background: rgba(0, 255, 255, 0.05);
}
```

#### B. Power-Charge Submit Button with Particle Burst
```javascript
// Update handleSubmit in ContactForm class (around line 472)
handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());
    const isEnglish = document.body.classList.contains('ltr');

    if (!data.name || !data.phone) {
        this.showError(isEnglish ? 'Please fill in the required fields' : 'الرجاء ملء الحقول المطلوبة');
        return;
    }

    // Show loading state with charging animation
    this.submitBtn.classList.add('loading');
    this.chargeButton();

    setTimeout(() => {
        // Create message for WhatsApp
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

        // Show success state with particle burst
        this.submitBtn.classList.remove('loading');
        this.submitBtn.classList.add('success');
        this.createSuccessParticles();

        // Open WhatsApp
        window.open(whatsappUrl, '_blank');

        // Reset form after delay
        setTimeout(() => {
            this.form.reset();
            this.submitBtn.classList.remove('success');
        }, 2000);
    }, 1500);
}

chargeButton() {
    const btn = this.submitBtn;
    const chargeBar = btn.querySelector('.btn-charge-bar') ||
                     this.createChargeBar(btn);

    gsap.to(chargeBar, {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut'
    });
}

createChargeBar(btn) {
    const bar = document.createElement('div');
    bar.className = 'btn-charge-bar';
    btn.appendChild(bar);
    return bar;
}

createSuccessParticles() {
    const btn = this.submitBtn;
    const rect = btn.getBoundingClientRect();

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'success-particle';

        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');

        btn.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}
```

```css
/* Power button charging effect */
.form-submit {
    position: relative;
    overflow: hidden;
}

.btn-charge-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 4px;
    background: linear-gradient(
        90deg,
        var(--neon-cyan),
        var(--neon-magenta),
        var(--neon-gold)
    );
    box-shadow: 0 0 15px var(--neon-cyan);
    z-index: 1;
}

.form-submit.loading {
    animation: buttonPulse 1.5s ease-in-out infinite;
}

@keyframes buttonPulse {
    0%, 100% {
        box-shadow: 0 10px 30px rgba(0, 255, 255, 0.3);
    }
    50% {
        box-shadow: 0 10px 50px rgba(0, 255, 255, 0.6);
    }
}

.success-particle {
    position: absolute;
    width: 6px;
    height: 6px;
    background: var(--neon-green);
    border-radius: 50%;
    pointer-events: none;
    animation: particleBurst 1s ease-out forwards;
    box-shadow: 0 0 10px var(--neon-green);
}

@keyframes particleBurst {
    0% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
    }
    100% {
        transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0);
        opacity: 0;
    }
}

.form-submit.success {
    background: var(--neon-green);
    animation: successFlash 0.5s ease;
}

@keyframes successFlash {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
        box-shadow: 0 0 40px var(--neon-green);
    }
}
```

---

## 10. NAVIGATION - Electric Spark Hover

### Current Issues:
- Spark animation exists but is BARELY VISIBLE
- Needs more dramatic effect
- Missing glow trail
- Underline animation is flat

### Required Enhancements:

```css
/* Replace nav-link animations (around line 420-462) */
.nav-link {
    position: relative;
    color: var(--text-primary);
    text-decoration: none;
    font-weight: 500;
    padding: 0.5rem 0;
    overflow: hidden;
}

.nav-link-text {
    position: relative;
    z-index: 1;
    display: block;
    transition: all 0.3s ease;
}

.nav-link:hover .nav-link-text {
    color: var(--neon-cyan);
    text-shadow: 0 0 10px var(--neon-cyan);
}

.nav-link-spark {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: var(--gradient-cyber);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 0 10px var(--neon-cyan);
}

.nav-link::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: -100%;
    width: 30px;
    height: 3px;
    background: var(--neon-cyan);
    box-shadow:
        0 0 15px var(--neon-cyan),
        0 0 30px var(--neon-cyan),
        0 0 45px rgba(0, 255, 255, 0.5);
    opacity: 0;
    filter: blur(2px);
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: -100%;
    width: 10px;
    height: 10px;
    background: var(--neon-cyan);
    border-radius: 50%;
    box-shadow: 0 0 20px var(--neon-cyan);
    opacity: 0;
}

.nav-link:hover .nav-link-spark {
    transform: scaleX(1);
    transform-origin: left;
}

.nav-link:hover::before {
    animation: sparkTrail 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-link:hover::after {
    animation: sparkBall 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes sparkTrail {
    0% {
        left: -30px;
        opacity: 0;
    }
    20% {
        opacity: 1;
    }
    80% {
        opacity: 0.8;
    }
    100% {
        left: calc(100% + 30px);
        opacity: 0;
    }
}

@keyframes sparkBall {
    0% {
        left: -10px;
        opacity: 0;
        transform: scale(0);
    }
    15% {
        opacity: 1;
        transform: scale(1);
    }
    85% {
        opacity: 0.8;
        transform: scale(1.2);
    }
    100% {
        left: calc(100% + 10px);
        opacity: 0;
        transform: scale(0);
    }
}
```

---

## Summary of Priority Improvements

### HIGH PRIORITY (Implement First):
1. **Mouse Follower** - Electric spark effect + enhanced trail
2. **Hero Glitch Effect** - More aggressive, dramatic glitch
3. **Stats Section** - Electric particle burst during counting
4. **Portfolio Filter** - Smooth 3D rotation transitions
5. **Contact Form** - Power-charge button with particle burst

### MEDIUM PRIORITY:
6. **Process Timeline** - Electric pulse traveling along line
7. **Service Cards** - Circuit border with 3D tilt + reflection
8. **Scroll Animations** - Blur + overshoot effects
9. **Navigation** - Enhanced electric spark trail

### LOW PRIORITY (Polish):
10. **SVG Line Drawing** - Decorative circuit animations
11. **Parallax Orbs** - More dramatic depth movement

---

## Performance Considerations

### Optimization Rules:
1. Use `will-change` sparingly (only on actively animating elements)
2. Prefer `transform` and `opacity` for animations
3. Use `requestAnimationFrame` for particle systems
4. Debounce scroll events when possible
5. Limit particle count on mobile devices

### Example Optimization:
```javascript
// Add to initialization
const isMobile = window.innerWidth < 768;
const particleCount = isMobile ? 30 : 80;
const enableComplexEffects = !isMobile;

if (enableComplexEffects) {
    mouseFollower.init();
    particleSystem.init();
}
```

---

## Testing Checklist

- [ ] Mouse follower smooth at 60fps
- [ ] Glitch effect visible but not nauseating
- [ ] Stats counting triggers on scroll into view
- [ ] Timeline pulse follows scroll precisely
- [ ] Portfolio filter feels fluid
- [ ] Contact form charging effect is dramatic
- [ ] All animations respect `prefers-reduced-motion`
- [ ] Performance acceptable on mid-range devices
- [ ] No layout shift during animations
- [ ] Hover effects respond within 100ms

---

## Implementation Order

1. Start with CSS enhancements (fastest wins)
2. Update existing JavaScript classes
3. Add new particle/effect functions
4. Test on real devices
5. Optimize based on performance metrics
6. Add reduced-motion fallbacks

---

**VOLTAGE 2.0 should feel like ELECTRIC ENERGY flowing through the page.**
