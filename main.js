// Wabi-Sabi Perfume Website - Main JavaScript
// Atmospheric effects and interactions

class WabiSabiExperience {
    constructor() {
        this.particles = [];
        this.smokeParticles = [];
        this.isInitialized = false;
        this.breathingAnimation = null;
        this.scrollTimeout = null;
        
        this.init();
    }
    
    init() {
        if (this.isInitialized) return;
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        this.setupAnimations();
        this.setupInteractions();
        this.setupScrollEffects();
        this.setupParticleSystem();
        this.setupNavigation();
        
        this.isInitialized = true;
        console.log('Wabi-Sabi experience initialized');
    }
    
    setupAnimations() {
        // Hero text animation
        const heroTitle = document.getElementById('heroTitle');
        const heroSubtitle = document.getElementById('heroSubtitle');
        const scrollIndicator = document.getElementById('scrollIndicator');
        
        if (heroTitle) {
            anime({
                targets: heroTitle,
                opacity: [0, 1],
                translateY: [50, 0],
                duration: 1500,
                delay: 500,
                easing: 'easeOutQuart'
            });
        }
        
        if (heroSubtitle) {
            anime({
                targets: heroSubtitle,
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 1200,
                delay: 1000,
                easing: 'easeOutQuart'
            });
        }
        
        if (scrollIndicator) {
            anime({
                targets: scrollIndicator,
                opacity: [0, 1],
                duration: 800,
                delay: 2000,
                easing: 'easeOutQuart'
            });
        }
        
        // Breathing animation for hero title
        this.startBreathingAnimation();
    }
    
    startBreathingAnimation() {
        const heroTitle = document.getElementById('heroTitle');
        if (!heroTitle) return;
        
        // Subtle breathing effect following 4-7-8 pattern
        this.breathingAnimation = anime({
            targets: heroTitle,
            scale: [1, 1.02, 1],
            duration: 8000,
            loop: true,
            easing: 'easeInOutSine',
            delay: 3000
        });
    }
    
    setupInteractions() {
        // Fragrance card interactions
        const cards = document.querySelectorAll('.card-hover');
        cards.forEach(card => {
            // Touch start
            card.addEventListener('touchstart', (e) => {
                this.handleCardTouch(card, 'start');
            }, { passive: true });
            
            // Touch end
            card.addEventListener('touchend', (e) => {
                this.handleCardTouch(card, 'end');
            }, { passive: true });
            
            // Mouse events for desktop
            card.addEventListener('mouseenter', () => {
                this.handleCardHover(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.handleCardHover(card, false);
            });
        });
        
        // Button interactions
        const buttons = document.querySelectorAll('[class*="btn-"]');
        buttons.forEach(button => {
            button.addEventListener('touchstart', () => {
                this.animateButtonPress(button);
            }, { passive: true });
        });
    }
    
    handleCardTouch(card, action) {
        if (action === 'start') {
            anime({
                targets: card,
                scale: 0.98,
                duration: 200,
                easing: 'easeOutQuart'
            });
        } else {
            anime({
                targets: card,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
            
            // Add gentle glow effect
            this.createGlowEffect(card);
        }
    }
    
    handleCardHover(card, isHovering) {
        const scale = isHovering ? 1.02 : 1;
        const shadow = isHovering ? '0 20px 40px rgba(0,0,0,0.1)' : '0 10px 20px rgba(0,0,0,0.1)';
        
        anime({
            targets: card,
            scale: scale,
            boxShadow: shadow,
            duration: 400,
            easing: 'easeOutQuart'
        });
    }
    
    animateButtonPress(button) {
        // Ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255,255,255,0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
        
        // Button fill animation
        anime({
            targets: button,
            scale: [1, 0.95, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }
    
    createGlowEffect(element) {
        const glow = document.createElement('div');
        glow.style.position = 'absolute';
        glow.style.top = '0';
        glow.style.left = '0';
        glow.style.right = '0';
        glow.style.bottom = '0';
        glow.style.borderRadius = '1rem';
        glow.style.background = 'radial-gradient(circle, rgba(196, 164, 132, 0.1) 0%, transparent 70%)';
        glow.style.pointerEvents = 'none';
        glow.style.zIndex = '1';
        
        element.style.position = 'relative';
        element.appendChild(glow);
        
        anime({
            targets: glow,
            opacity: [0, 1, 0],
            duration: 1000,
            easing: 'easeOutQuart',
            complete: () => glow.remove()
        });
    }
    
    setupScrollEffects() {
        // Fade in animations on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Stagger animation for multiple elements
                    const index = Array.from(entry.target.parentNode.children).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
        
        // Parallax effect for hero background
        window.addEventListener('scroll', () => {
            clearTimeout(this.scrollTimeout);
            this.scrollTimeout = setTimeout(() => {
                this.handleScroll();
            }, 10);
        }, { passive: true });
    }
    
    handleScroll() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-bg');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
        
        // Update smoke particles based on scroll
        this.updateSmokeOnScroll(scrolled);
    }
    
    updateSmokeOnScroll(scrollY) {
        const intensity = Math.min(scrollY / 100, 1);
        this.smokeParticles.forEach(particle => {
            if (particle && particle.element) {
                particle.element.style.opacity = Math.max(0, 1 - intensity);
                particle.element.style.transform += ` translateY(${-scrollY * 0.1}px)`;
            }
        });
    }
    
    setupParticleSystem() {
        const particleContainer = document.getElementById('particles');
        if (!particleContainer) return;
        
        // Create incense smoke particles
        this.createSmokeParticles(particleContainer);
        
        // Create floating particles
        this.createFloatingParticles(particleContainer);
    }
    
    createSmokeParticles(container) {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const particle = this.createSmokeParticle();
                container.appendChild(particle.element);
                this.smokeParticles.push(particle);
                this.animateSmokeParticle(particle);
            }, i * 200);
        }
    }
    
    createSmokeParticle() {
        const element = document.createElement('div');
        element.style.position = 'absolute';
        element.style.width = Math.random() * 20 + 10 + 'px';
        element.style.height = element.style.width;
        element.style.background = 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)';
        element.style.borderRadius = '50%';
        element.style.left = Math.random() * 100 + '%';
        element.style.bottom = '20%';
        element.style.pointerEvents = 'none';
        
        return {
            element: element,
            x: Math.random() * 100,
            y: 0,
            speed: Math.random() * 2 + 1,
            drift: (Math.random() - 0.5) * 0.5
        };
    }
    
    animateSmokeParticle(particle) {
        if (!particle || !particle.element) return;
        
        const duration = Math.random() * 8000 + 5000;
        
        anime({
            targets: particle.element,
            translateY: -200,
            translateX: particle.drift * 100,
            opacity: [0.3, 0],
            scale: [1, 2],
            duration: duration,
            easing: 'easeOutQuart',
            complete: () => {
                // Reset particle
                particle.element.style.transform = 'none';
                particle.element.style.opacity = '0.3';
                particle.element.style.bottom = '20%';
                
                // Animate again
                setTimeout(() => {
                    this.animateSmokeParticle(particle);
                }, Math.random() * 2000);
            }
        });
    }
    
    createFloatingParticles(container) {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const particle = this.createFloatingParticle();
                container.appendChild(particle.element);
                this.animateFloatingParticle(particle);
            }, i * 1000);
        }
    }
    
    createFloatingParticle() {
        const element = document.createElement('div');
        element.style.position = 'absolute';
        element.style.width = '4px';
        element.style.height = '4px';
        element.style.background = 'rgba(168, 165, 160, 0.3)';
        element.style.borderRadius = '50%';
        element.style.left = Math.random() * 100 + '%';
        element.style.top = Math.random() * 100 + '%';
        element.style.pointerEvents = 'none';
        
        return {
            element: element,
            x: Math.random() * 100,
            y: Math.random() * 100,
            speed: Math.random() * 0.5 + 0.2
        };
    }
    
    animateFloatingParticle(particle) {
        if (!particle || !particle.element) return;
        
        anime({
            targets: particle.element,
            translateY: -50,
            translateX: (Math.random() - 0.5) * 50,
            opacity: [0.3, 0.6, 0.3],
            duration: 10000,
            loop: true,
            easing: 'easeInOutSine'
        });
    }
    
    setupNavigation() {
        const navStone = document.getElementById('navStone');
        if (navStone) {
            navStone.addEventListener('click', () => {
                this.navigateToStory();
            });
        }
        
        // Swipe navigation
        let touchStartX = 0;
        let touchEndX = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, { passive: true });
        
        this.touchStartX = touchStartX;
        this.touchEndX = touchEndX;
    }
    
    handleSwipe() {
        const swipeThreshold = 100;
        const diff = this.touchStartX - this.touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - navigate to story
                this.navigateToStory();
            } else {
                // Swipe right - could navigate back or show menu
                this.showNavigationHint();
            }
        }
    }
    
    navigateToStory() {
        // Add page transition effect
        anime({
            targets: document.body,
            opacity: 0,
            duration: 300,
            easing: 'easeOutQuart',
            complete: () => {
                window.location.href = 'story.html';
            }
        });
    }
    
    showNavigationHint() {
        const hint = document.createElement('div');
        hint.textContent = 'Swipe left to explore our story';
        hint.style.position = 'fixed';
        hint.style.bottom = '20px';
        hint.style.left = '50%';
        hint.style.transform = 'translateX(-50%)';
        hint.style.background = 'rgba(0,0,0,0.8)';
        hint.style.color = 'white';
        hint.style.padding = '8px 16px';
        hint.style.borderRadius = '20px';
        hint.style.fontSize = '14px';
        hint.style.zIndex = '100';
        
        document.body.appendChild(hint);
        
        anime({
            targets: hint,
            opacity: [0, 1, 1, 0],
            duration: 3000,
            easing: 'easeOutQuart',
            complete: () => hint.remove()
        });
    }
    
    // Utility methods
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Public methods
    destroy() {
        if (this.breathingAnimation) {
            this.breathingAnimation.pause();
        }
        
        window.removeEventListener('scroll', this.handleScroll);
        this.isInitialized = false;
    }
}

// Global functions for navigation
function navigateToStory() {
    anime({
        targets: document.body,
        opacity: 0,
        duration: 300,
        easing: 'easeOutQuart',
        complete: () => {
            window.location.href = 'story.html';
        }
    });
}

function navigateToHome() {
    anime({
        targets: document.body,
        opacity: 0,
        duration: 300,
        easing: 'easeOutQuart',
        complete: () => {
            window.location.href = 'index.html';
        }
    });
}

// CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    @keyframes breathe {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;
document.head.appendChild(style);

// Initialize the experience
const wabiSabiExperience = new WabiSabiExperience();

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        wabiSabiExperience.destroy();
    } else {
        wabiSabiExperience.init();
    }
});

// Handle resize
window.addEventListener('resize', () => {
    wabiSabiExperience.debounce(() => {
        // Recalculate layouts if needed
        console.log('Window resized, recalculating layout');
    }, 250)();
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    });
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('Wabi-Sabi Experience Error:', e.error);
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WabiSabiExperience;
}