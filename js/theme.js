// ===================================
// THEME TOGGLE (DARK/LIGHT MODE)
// ===================================

class ThemeManager {
    constructor() {
        this.STORAGE_KEY = 'portfolio-theme';
        this.DARK_MODE_CLASS = 'dark-mode';
        this.themeToggle = document.getElementById('themeToggle');
        
        this.init();
    }

    init() {
        // Load saved theme from localStorage
        const savedTheme = localStorage.getItem(this.STORAGE_KEY);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        // Determine initial theme
        const isDarkMode = savedTheme ? savedTheme === 'dark' : prefersDark;
        
        // Apply theme
        if (isDarkMode) {
            this.enableDarkMode();
        } else {
            this.disableDarkMode();
        }

        // Add event listener
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggle());
        }

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem(this.STORAGE_KEY)) {
                e.matches ? this.enableDarkMode() : this.disableDarkMode();
            }
        });
    }

    enableDarkMode() {
        document.body.classList.add(this.DARK_MODE_CLASS);
        localStorage.setItem(this.STORAGE_KEY, 'dark');
        this.updateThemeIcon(true);
        this.setMetaThemeColor('#0F172A');
    }

    disableDarkMode() {
        document.body.classList.remove(this.DARK_MODE_CLASS);
        localStorage.setItem(this.STORAGE_KEY, 'light');
        this.updateThemeIcon(false);
        this.setMetaThemeColor('#F8FAFC');
    }

    toggle() {
        const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
        isDarkMode ? this.disableDarkMode() : this.enableDarkMode();
        
        // Add animation
        if (this.themeToggle) {
            this.themeToggle.style.transform = 'rotate(20deg)';
            setTimeout(() => {
                this.themeToggle.style.transform = 'rotate(0)';
            }, 300);
        }
    }

    updateThemeIcon(isDarkMode) {
        if (!this.themeToggle) return;
        
        const icon = this.themeToggle.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-moon', isDarkMode);
            icon.classList.toggle('fa-sun', !isDarkMode);
        }
    }

    setMetaThemeColor(color) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        metaThemeColor.content = color;
    }

    // Get current theme
    getCurrentTheme() {
        return document.body.classList.contains(this.DARK_MODE_CLASS) ? 'dark' : 'light';
    }

    // Set specific theme
    setTheme(theme) {
        theme === 'dark' ? this.enableDarkMode() : this.disableDarkMode();
    }
}

// Initialize theme manager on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});

// ===================================
// COLOR SCHEME PREFERENCES
// ===================================

class ColorScheme {
    constructor(theme = 'light') {
        this.theme = theme;
        this.colors = this.getColors(theme);
    }

    getColors(theme) {
        const schemes = {
            light: {
                primary: '#2563EB',
                secondary: '#0F172A',
                accent: '#14B8A6',
                background: '#F8FAFC',
                text: '#1E293B',
                textLight: '#64748B',
                border: '#E2E8F0'
            },
            dark: {
                primary: '#2563EB',
                secondary: '#1E293B',
                accent: '#14B8A6',
                background: '#0F172A',
                text: '#F1F5F9',
                textLight: '#CBD5E1',
                border: '#334155'
            }
        };

        return schemes[theme] || schemes.light;
    }

    getColor(colorName) {
        return this.colors[colorName] || null;
    }

    updateTheme(theme) {
        this.theme = theme;
        this.colors = this.getColors(theme);
    }
}

// ===================================
// CUSTOM COLOR PICKER
// ===================================

function initCustomColorPicker() {
    const colorPickers = document.querySelectorAll('[data-color-picker]');
    
    colorPickers.forEach(picker => {
        picker.addEventListener('change', (e) => {
            const colorVar = picker.getAttribute('data-color-picker');
            const newColor = e.target.value;
            
            document.documentElement.style.setProperty(`--${colorVar}`, newColor);
            
            // Save to localStorage
            const savedColors = JSON.parse(localStorage.getItem('customColors') || '{}');
            savedColors[colorVar] = newColor;
            localStorage.setItem('customColors', JSON.stringify(savedColors));
        });
    });

    // Load custom colors from localStorage
    const savedColors = JSON.parse(localStorage.getItem('customColors') || '{}');
    Object.entries(savedColors).forEach(([colorVar, colorValue]) => {
        document.documentElement.style.setProperty(`--${colorVar}`, colorValue);
    });
}

// ===================================
// ACCESSIBILITY MODE
// ===================================

class AccessibilityMode {
    constructor() {
        this.HIGH_CONTRAST_CLASS = 'high-contrast';
        this.LARGE_TEXT_CLASS = 'large-text';
        this.REDUCE_MOTION_CLASS = 'reduce-motion';
        
        this.init();
    }

    init() {
        // Check system preferences for reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            this.enableReducedMotion();
        }

        // Load accessibility settings from localStorage
        const accessibilitySettings = JSON.parse(
            localStorage.getItem('accessibilitySettings') || '{}'
        );

        if (accessibilitySettings.highContrast) {
            this.enableHighContrast();
        }
        if (accessibilitySettings.largeText) {
            this.enableLargeText();
        }
    }

    enableHighContrast() {
        document.body.classList.add(this.HIGH_CONTRAST_CLASS);
        this.saveAccessibilitySetting('highContrast', true);
    }

    disableHighContrast() {
        document.body.classList.remove(this.HIGH_CONTRAST_CLASS);
        this.saveAccessibilitySetting('highContrast', false);
    }

    enableLargeText() {
        document.body.classList.add(this.LARGE_TEXT_CLASS);
        this.saveAccessibilitySetting('largeText', true);
    }

    disableLargeText() {
        document.body.classList.remove(this.LARGE_TEXT_CLASS);
        this.saveAccessibilitySetting('largeText', false);
    }

    enableReducedMotion() {
        document.body.classList.add(this.REDUCE_MOTION_CLASS);
    }

    disableReducedMotion() {
        document.body.classList.remove(this.REDUCE_MOTION_CLASS);
    }

    saveAccessibilitySetting(key, value) {
        const settings = JSON.parse(
            localStorage.getItem('accessibilitySettings') || '{}'
        );
        settings[key] = value;
        localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
    }

    reset() {
        this.disableHighContrast();
        this.disableLargeText();
        localStorage.removeItem('accessibilitySettings');
    }
}

// Initialize accessibility mode
document.addEventListener('DOMContentLoaded', () => {
    window.accessibilityMode = new AccessibilityMode();
});

// ===================================
// CUSTOM SCROLLBAR STYLING
// ===================================

function initCustomScrollbar() {
    const scrollbarStyle = document.createElement('style');
    scrollbarStyle.textContent = `
        ::-webkit-scrollbar {
            width: 10px;
        }

        ::-webkit-scrollbar-track {
            background: var(--background);
        }

        ::-webkit-scrollbar-thumb {
            background: var(--primary);
            border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: var(--accent);
        }
    `;
    document.head.appendChild(scrollbarStyle);
}

document.addEventListener('DOMContentLoaded', initCustomScrollbar);

// ===================================
// THEME TRANSITIONS
// ===================================

function enableThemeTransition() {
    document.documentElement.style.colorScheme = 'light dark';
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
}

document.addEventListener('DOMContentLoaded', enableThemeTransition);

// ===================================
// SAVE & RESTORE PREFERENCES
// ===================================

class PreferencesManager {
    constructor() {
        this.STORAGE_PREFIX = 'portfolio_pref_';
        this.init();
    }

    init() {
        // Save preferences on page unload
        window.addEventListener('beforeunload', () => {
            this.savePreferences();
        });
    }

    savePreference(key, value) {
        localStorage.setItem(this.STORAGE_PREFIX + key, JSON.stringify(value));
    }

    getPreference(key, defaultValue = null) {
        const stored = localStorage.getItem(this.STORAGE_PREFIX + key);
        return stored ? JSON.parse(stored) : defaultValue;
    }

    savePreferences() {
        const preferences = {
            theme: document.body.classList.contains('dark-mode') ? 'dark' : 'light',
            scrollPosition: window.scrollY,
            timestamp: new Date().toISOString()
        };

        Object.entries(preferences).forEach(([key, value]) => {
            this.savePreference(key, value);
        });
    }

    clearAllPreferences() {
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith(this.STORAGE_PREFIX)) {
                localStorage.removeItem(key);
            }
        });
    }
}

// Initialize preferences manager
document.addEventListener('DOMContentLoaded', () => {
    window.preferencesManager = new PreferencesManager();
});

// ===================================
// VISUAL FEEDBACK FOR INTERACTIONS
// ===================================

function addInteractionFeedback() {
    document.addEventListener('click', (e) => {
        const target = e.target.closest('button, a, input, label');
        
        if (target) {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.pointerEvents = 'none';
            
            const rect = target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            target.style.position = 'relative';
            target.style.overflow = 'hidden';
            target.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        }
    });
}

document.addEventListener('DOMContentLoaded', addInteractionFeedback);

// ===================================
// EXPORT FOR EXTERNAL USE
// ===================================

window.ThemeManager = ThemeManager;
window.ColorScheme = ColorScheme;
window.AccessibilityMode = AccessibilityMode;
window.PreferencesManager = PreferencesManager;
