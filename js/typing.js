// ===================================
// TYPING ANIMATION
// ===================================

class TypingEffect {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = texts;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        
        // Options
        this.typingSpeed = options.typingSpeed || 100;
        this.deletingSpeed = options.deletingSpeed || 50;
        this.delayBetweenTexts = options.delayBetweenTexts || 2000;
        this.loop = options.loop !== false;
        
        this.init();
    }

    init() {
        if (this.element) {
            this.element.textContent = '';
            this.type();
        }
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            // Deleting text
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;

            if (this.charIndex === 0) {
                this.isDeleting = false;
                this.textIndex++;

                // Loop back to first text
                if (this.textIndex >= this.texts.length) {
                    if (this.loop) {
                        this.textIndex = 0;
                    } else {
                        return; // Stop typing
                    }
                }

                setTimeout(() => this.type(), this.delayBetweenTexts);
                return;
            }

            setTimeout(() => this.type(), this.deletingSpeed);
        } else {
            // Typing text
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;

            if (this.charIndex === currentText.length) {
                this.isDeleting = true;
                setTimeout(() => this.type(), this.delayBetweenTexts);
                return;
            }

            setTimeout(() => this.type(), this.typingSpeed);
        }
    }
}

// Initialize typing effect on page load
document.addEventListener('DOMContentLoaded', () => {
    const typingElement = document.querySelector('.typing-text');
    
    if (typingElement) {
        const texts = [
            'Building scalable solutions with modern technologies',
            'Expert in Network Administration & IT Support',
            'Passionate about problem solving and innovation',
            'Always learning and adapting to new technologies'
        ];

        new TypingEffect(typingElement, texts, {
            typingSpeed: 50,
            deletingSpeed: 30,
            delayBetweenTexts: 2000,
            loop: true
        });
    }
});

// Alternative typing effect with cursor
function initAdvancedTypingEffect() {
    const typingContainer = document.querySelector('.typing-container');
    
    if (!typingContainer) return;

    const texts = [
        'Building scalable solutions with modern technologies',
        'Expert in Network Administration & IT Support',
        'Passionate about problem solving and innovation',
        'Always learning and adapting to new technologies'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        const displayText = currentText.substring(0, charIndex);
        
        typingContainer.innerHTML = `<p class="typing-text">${displayText}</p>`;

        if (!isDeleting) {
            // Typing
            if (charIndex < currentText.length) {
                charIndex++;
                setTimeout(type, 50);
            } else {
                // Finished typing, start deleting
                isDeleting = true;
                setTimeout(type, 2000);
            }
        } else {
            // Deleting
            if (charIndex > 0) {
                charIndex--;
                setTimeout(type, 30);
            } else {
                // Finished deleting, move to next text
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 500);
            }
        }
    }

    type();
}

// Animated counter for statistics
class AnimatedCounter {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = target;
        this.duration = duration;
        this.current = 0;
        this.increment = target / (duration / 16);
        this.isStarted = false;
    }

    start() {
        if (this.isStarted) return;
        this.isStarted = true;
        this.animate();
    }

    animate() {
        if (this.current < this.target) {
            this.current += this.increment;
            this.element.textContent = Math.floor(this.current);
            requestAnimationFrame(() => this.animate());
        } else {
            this.element.textContent = this.target;
        }
    }
}

// Initialize counters on scroll
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const counter = new AnimatedCounter(entry.target, target);
                counter.start();
                entry.target.classList.add('counted');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(counter => observer.observe(counter));
}

// Text gradient animation
function initTextGradientAnimation() {
    const gradientTexts = document.querySelectorAll('.text-gradient');
    
    gradientTexts.forEach(text => {
        const words = text.textContent.split(' ');
        text.innerHTML = words.map((word, index) => 
            `<span style="animation-delay: ${index * 0.1}s;">${word}</span>`
        ).join(' ');
    });
}

// Reveal text on scroll
function initRevealText() {
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    revealElements.forEach(el => observer.observe(el));
}

// Split text animation
class SplitText {
    constructor(element) {
        this.element = element;
        this.text = element.textContent;
        this.chars = this.text.split('');
        this.render();
    }

    render() {
        this.element.innerHTML = this.chars
            .map((char, index) => 
                `<span style="animation-delay: ${index * 0.05}s;">${char}</span>`
            )
            .join('');
    }
}

// Initialize split text animations
function initSplitText() {
    const splitElements = document.querySelectorAll('.split-text');
    splitElements.forEach(el => new SplitText(el));
}

// Word by word animation
function initWordAnimation() {
    const wordElements = document.querySelectorAll('.word-animate');
    
    wordElements.forEach(element => {
        const words = element.textContent.split(' ');
        element.innerHTML = words
            .map((word, index) => 
                `<span class="word" style="animation-delay: ${index * 0.1}s;">${word}</span>`
            )
            .join(' ');
    });
}

// Bounce text animation
function initBounceText() {
    const bounceElements = document.querySelectorAll('.bounce-text');
    
    bounceElements.forEach(element => {
        const text = element.textContent;
        element.innerHTML = text
            .split('')
            .map((char, index) => 
                `<span style="animation-delay: ${index * 0.05}s; display: inline-block;">${char}</span>`
            )
            .join('');
    });
}

// Typewriter with sound effect (if audio available)
class TypewriterWithSound extends TypingEffect {
    constructor(element, texts, options = {}) {
        super(element, texts, options);
        this.soundEnabled = options.soundEnabled || false;
        this.typeSound = options.typeSound || null;
    }

    playSound() {
        if (this.soundEnabled && this.typeSound) {
            this.typeSound.currentTime = 0;
            this.typeSound.play().catch(() => {
                // Audio play failed silently
            });
        }
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;

            if (this.charIndex === 0) {
                this.isDeleting = false;
                this.textIndex++;

                if (this.textIndex >= this.texts.length) {
                    if (this.loop) {
                        this.textIndex = 0;
                    } else {
                        return;
                    }
                }

                setTimeout(() => this.type(), this.delayBetweenTexts);
                return;
            }

            setTimeout(() => this.type(), this.deletingSpeed);
        } else {
            this.playSound();
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;

            if (this.charIndex === currentText.length) {
                this.isDeleting = true;
                setTimeout(() => this.type(), this.delayBetweenTexts);
                return;
            }

            setTimeout(() => this.type(), this.typingSpeed);
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initAnimatedCounters();
    initTextGradientAnimation();
    initRevealText();
    initSplitText();
    initWordAnimation();
    initBounceText();
});

// Export for use in other scripts
window.TypingEffect = TypingEffect;
window.AnimatedCounter = AnimatedCounter;
window.SplitText = SplitText;
window.TypewriterWithSound = TypewriterWithSound;
