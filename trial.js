/**
 * 30-Day Free Trial System
 * Tracks first use and enforces 30-day trial period
 */

const TrialManager = {
    TRIAL_DAYS: 30,
    STORAGE_KEY: 'financialToolTrialStart',
    
    /**
     * Initialize trial on first use
     */
    initializeTrial() {
        const trialStart = localStorage.getItem(this.STORAGE_KEY);
        
        if (!trialStart) {
            // First time user - set trial start date
            const now = new Date().getTime();
            localStorage.setItem(this.STORAGE_KEY, now.toString());
            return {
                isActive: true,
                daysRemaining: this.TRIAL_DAYS,
                isFirstUse: true
            };
        }
        
        return this.checkTrialStatus();
    },
    
    /**
     * Check current trial status
     */
    checkTrialStatus() {
        const trialStart = localStorage.getItem(this.STORAGE_KEY);
        
        if (!trialStart) {
            return this.initializeTrial();
        }
        
        const startDate = parseInt(trialStart);
        const now = new Date().getTime();
        const daysPassed = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));
        const daysRemaining = this.TRIAL_DAYS - daysPassed;
        
        return {
            isActive: daysRemaining > 0,
            daysRemaining: Math.max(0, daysRemaining),
            daysPassed: daysPassed,
            isFirstUse: false
        };
    },
    
    /**
     * Get trial expiration date
     */
    getExpirationDate() {
        const trialStart = localStorage.getItem(this.STORAGE_KEY);
        if (!trialStart) return null;
        
        const startDate = new Date(parseInt(trialStart));
        const expirationDate = new Date(startDate);
        expirationDate.setDate(expirationDate.getDate() + this.TRIAL_DAYS);
        
        return expirationDate;
    },
    
    /**
     * Format date for display
     */
    formatDate(date) {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },
    
    /**
     * Show trial status banner
     */
    showTrialBanner(status) {
        const banner = document.createElement('div');
        banner.id = 'trialBanner';
        banner.className = 'trial-banner';
        
        if (status.isFirstUse) {
            banner.innerHTML = `
                <div class="trial-content">
                    <span class="trial-icon">🎉</span>
                    <span class="trial-text">
                        <strong>Welcome!</strong> Your 30-day free trial has started. 
                        Expires: ${this.formatDate(this.getExpirationDate())}
                    </span>
                </div>
            `;
            banner.classList.add('trial-active');
        } else if (status.isActive) {
            const urgency = status.daysRemaining <= 7 ? 'trial-warning' : 'trial-active';
            banner.innerHTML = `
                <div class="trial-content">
                    <span class="trial-icon">${status.daysRemaining <= 7 ? '⚠️' : '✅'}</span>
                    <span class="trial-text">
                        <strong>Free Trial:</strong> ${status.daysRemaining} day${status.daysRemaining !== 1 ? 's' : ''} remaining
                        (Expires: ${this.formatDate(this.getExpirationDate())})
                    </span>
                </div>
            `;
            banner.classList.add(urgency);
        } else {
            banner.innerHTML = `
                <div class="trial-content">
                    <span class="trial-icon">🔒</span>
                    <span class="trial-text">
                        <strong>Trial Expired</strong> - Your 30-day free trial ended on ${this.formatDate(this.getExpirationDate())}
                    </span>
                </div>
            `;
            banner.classList.add('trial-expired');
        }
        
        // Insert banner at top of container
        const container = document.querySelector('.container');
        if (container) {
            container.insertBefore(banner, container.firstChild);
        }
    },
    
    /**
     * Show trial expired modal
     */
    showExpiredModal() {
        const modal = document.createElement('div');
        modal.className = 'trial-modal';
        modal.innerHTML = `
            <div class="trial-modal-content">
                <div class="trial-modal-header">
                    <span class="trial-modal-icon">🔒</span>
                    <h2>Free Trial Expired</h2>
                </div>
                <div class="trial-modal-body">
                    <p>Your 30-day free trial has ended.</p>
                    <p><strong>Trial Period:</strong> ${this.formatDate(new Date(parseInt(localStorage.getItem(this.STORAGE_KEY))))} - ${this.formatDate(this.getExpirationDate())}</p>
                    <p>To continue using this tool, please contact the developer for a license.</p>
                    <div class="trial-contact-info">
                        <h3>Contact Information:</h3>
                        <p>📧 Email: your-email@example.com</p>
                        <p>🌐 Website: www.yourwebsite.com</p>
                        <p>💬 Support: support@example.com</p>
                    </div>
                </div>
                <div class="trial-modal-footer">
                    <p class="trial-modal-note">Thank you for trying our Financial Projection Tool!</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    },
    
    /**
     * Disable functionality when trial expires
     */
    disableFunctionality() {
        // Disable calculate buttons
        const calculateBtn = document.getElementById('calculateBtn');
        const historicalBtn = document.getElementById('historicalBtn');
        
        if (calculateBtn) {
            calculateBtn.disabled = true;
            calculateBtn.textContent = '🔒 Trial Expired';
            calculateBtn.style.opacity = '0.5';
            calculateBtn.style.cursor = 'not-allowed';
        }
        
        if (historicalBtn) {
            historicalBtn.disabled = true;
            historicalBtn.textContent = '🔒 Trial Expired';
            historicalBtn.style.opacity = '0.5';
            historicalBtn.style.cursor = 'not-allowed';
        }
        
        // Disable form inputs
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.disabled = true;
            input.style.opacity = '0.6';
        });
    },
    
    /**
     * Reset trial (for testing only - remove in production)
     */
    resetTrial() {
        localStorage.removeItem(this.STORAGE_KEY);
        console.log('Trial reset - reload page to start new trial');
    }
};

// Initialize trial when page loads
document.addEventListener('DOMContentLoaded', function() {
    const trialStatus = TrialManager.initializeTrial();
    
    // Show trial banner
    TrialManager.showTrialBanner(trialStatus);
    
    // If trial expired, disable functionality
    if (!trialStatus.isActive) {
        TrialManager.showExpiredModal();
        TrialManager.disableFunctionality();
    }
    
    // Log trial status (for debugging - remove in production)
    console.log('Trial Status:', trialStatus);
});

// Made with Bob
