// Cookie Consent Management System
class CookieConsent {
    constructor() {
        this.cookieName = 'megger_cookie_consent';
        this.cookieExpiry = 365; // days
        this.init();
    }

    init() {
        // Check if user has already made a choice
        const consent = this.getConsent();

        if (!consent) {
            // Show banner after a short delay for better UX
            setTimeout(() => {
                this.showBanner();
            }, 1000);
        } else {
            // Apply saved preferences
            this.applyConsent(consent);
        }

        // Setup event listeners
        this.setupEventListeners();
    }

    showBanner() {
        const banner = document.getElementById('cookieConsentBanner');
        if (banner) {
            banner.classList.add('show');
        }
    }

    hideBanner() {
        const banner = document.getElementById('cookieConsentBanner');
        if (banner) {
            banner.classList.remove('show');
        }
    }

    showSettings() {
        const modal = document.getElementById('cookieSettingsModal');
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }

    hideSettings() {
        const modal = document.getElementById('cookieSettingsModal');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    setupEventListeners() {
        // Accept all button
        const acceptBtn = document.getElementById('acceptAllCookies');
        if (acceptBtn) {
            acceptBtn.addEventListener('click', () => this.acceptAll());
        }

        // Decline all button
        const declineBtn = document.getElementById('declineAllCookies');
        if (declineBtn) {
            declineBtn.addEventListener('click', () => this.declineAll());
        }

        // Settings button
        const settingsBtn = document.getElementById('cookieSettings');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => this.showSettings());
        }

        // Close settings modal
        const closeBtn = document.getElementById('closeSettings');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.hideSettings());
        }

        // Save preferences button
        const saveBtn = document.getElementById('savePreferences');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.savePreferences());
        }

        // Close modal when clicking outside
        const modal = document.getElementById('cookieSettingsModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideSettings();
                }
            });
        }
    }

    acceptAll() {
        const consent = {
            necessary: true,
            analytics: true,
            marketing: true,
            preferences: true,
            timestamp: new Date().toISOString()
        };

        this.saveConsent(consent);
        this.applyConsent(consent);
        this.hideBanner();
        this.hideSettings();
    }

    declineAll() {
        const consent = {
            necessary: true, // Always required
            analytics: false,
            marketing: false,
            preferences: false,
            timestamp: new Date().toISOString()
        };

        this.saveConsent(consent);
        this.applyConsent(consent);
        this.hideBanner();
        this.hideSettings();
    }

    savePreferences() {
        const consent = {
            necessary: true, // Always true
            analytics: document.getElementById('analyticsCookies')?.checked || false,
            marketing: document.getElementById('marketingCookies')?.checked || false,
            preferences: document.getElementById('preferencesCookies')?.checked || false,
            timestamp: new Date().toISOString()
        };

        this.saveConsent(consent);
        this.applyConsent(consent);
        this.hideBanner();
        this.hideSettings();
    }

    saveConsent(consent) {
        const consentString = JSON.stringify(consent);
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + this.cookieExpiry);

        const cookieValue = encodeURIComponent(consentString);
        document.cookie = `${this.cookieName}=${cookieValue}; expires=${expiryDate.toUTCString()}; path=/; SameSite=Strict`;
        console.log('Cookie saved:', this.cookieName, consent);
    }

    getConsent() {
        const name = this.cookieName + "=";
        const decodedCookie = document.cookie;
        const cookieArray = decodedCookie.split(';');

        for (let cookie of cookieArray) {
            cookie = cookie.trim();
            if (cookie.indexOf(name) === 0) {
                try {
                    const value = decodeURIComponent(cookie.substring(name.length));
                    return JSON.parse(value);
                } catch (e) {
                    console.error('Error parsing cookie:', e);
                    return null;
                }
            }
        }
        return null;
    }

    applyConsent(consent) {
        // Apply analytics cookies (e.g., Google Analytics)
        if (consent.analytics) {
            this.enableAnalytics();
        }

        // Apply marketing cookies (e.g., Facebook Pixel, Google Ads)
        if (consent.marketing) {
            this.enableMarketing();
        }

        // Apply preference cookies
        if (consent.preferences) {
            this.enablePreferences();
        }

        console.log('Cookie consent applied:', consent);
    }

    enableAnalytics() {
        // Example: Initialize Google Analytics
        // window.dataLayer = window.dataLayer || [];
        // function gtag(){dataLayer.push(arguments);}
        // gtag('js', new Date());
        // gtag('config', 'GA_MEASUREMENT_ID');
        console.log('Analytics cookies enabled');
    }

    enableMarketing() {
        // Example: Initialize marketing pixels
        console.log('Marketing cookies enabled');
    }

    enablePreferences() {
        // Example: Enable preference cookies
        console.log('Preference cookies enabled');
    }

    // Method to revoke consent (can be called from privacy settings page)
    revokeConsent() {
        document.cookie = `${this.cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        location.reload();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.cookieConsent = new CookieConsent();
});

// Expose method to manage cookies from privacy page
window.manageCookiePreferences = function () {
    if (window.cookieConsent) {
        window.cookieConsent.showSettings();
    }
};

window.revokeCookieConsent = function () {
    if (window.cookieConsent) {
        if (confirm('คุณแน่ใจหรือไม่ว่าต้องการเพิกถอนความยินยอมคุกกี้? หน้าเว็บจะถูกโหลดใหม่')) {
            window.cookieConsent.revokeConsent();
        }
    }
};
