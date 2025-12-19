# VOLTAGE 2.0 - The Animated Experience

A high-performance, animation-rich website for VOLTAGE, Saudi Arabia's premier exhibition and neon specialists.

## Features

### Core Animations
- **Interactive Mouse Follower**: Glowing orb with particle trail that follows cursor movement
- **SVG Line Drawing**: Logo animations that draw themselves on page load
- **Enhanced Scroll Animations**: Elements animate with smooth transitions on scroll

### Section-Specific Animations
- **Hero Section**: Glitch text effect, interactive parallax orbs, power-charge buttons
- **Stats Section**: Animated counters with glow effects and pulse animations
- **Process Timeline**: Self-drawing timeline that animates as you scroll
- **Portfolio**: Fluid filter transitions with scale and fade effects
- **Services/Cards**: 3D tilt effects, circuit border animations
- **Contact Form**: Input focus glows, charging submit button

### Technical Features
- Built with Vite for fast development and optimized builds
- GSAP (GreenSock) for professional-grade animations
- ScrollTrigger for scroll-based animations
- Fully responsive design
- Dark/Light mode support
- RTL/LTR language support (Arabic/English)
- Performance optimized with will-change properties

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
voltage-animated/
├── index.html           # Main HTML file
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── public/
│   └── images/          # Static images
│       ├── site/        # Site assets (logo, hero)
│       ├── portfolio/   # Portfolio images
│       └── clients/     # Client logos
└── src/
    ├── css/
    │   └── main.css     # Complete styles with animations
    └── js/
        └── main.js      # GSAP animations and interactions
```

## Animation Classes

### CSS Animation Classes
- `.animate-fade-up` - Fade and slide up animation
- `[data-aos]` - Scroll-triggered animations with various effects
- `.glitch-word` - Glitch text effect on hover
- `.gradient-text` - Animated gradient text

### JavaScript Modules
- `Loader` - Page loading animation
- `MouseFollower` - Cursor following effects
- `ParallaxOrbs` - Background parallax effects
- `ScrollAnimations` - Scroll-triggered animations
- `PortfolioFilter` - Filter animations
- `ContactForm` - Form interactions
- `ParticleSystem` - Background particles
- `MagneticButtons` - Magnetic hover effects
- `CardTilt` - 3D card tilt effects

## Performance

The site includes several performance optimizations:
- `will-change` hints for animated elements
- Reduced motion support for accessibility
- Lazy loading for images
- Optimized GSAP animations
- CSS containment where applicable

## Browser Support

- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+

## License

Copyright 2025 VOLTAGE. All rights reserved.
