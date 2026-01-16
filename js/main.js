// Landing page functionality - wrapped in DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  // ============================================================================
  // Initialization
  // ============================================================================
  
  // Set current year in footer
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.innerText = new Date().getFullYear();
  }

  // ============================================================================
  // Scroll Navigation Functions
  // ============================================================================
  
  function scrollToPricing() {
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ============================================================================
  // Signup Handler
  // ============================================================================
  
  function fakeSignup() {
    const btns = document.querySelectorAll('.btn--primary');
    const originalTexts = [];
    
    // Store original text and change to "Processing..."
    btns.forEach(function(b) {
      originalTexts.push(b.innerText);
      b.innerText = 'Processing...';
      b.classList.add('btn--processing');
    });
    
    // Simulate processing and reset
    setTimeout(function() {
      btns.forEach(function(b, index) {
        b.innerText = originalTexts[index];
        b.classList.remove('btn--processing');
      });
      alert('Signup flow not implemented. This is a demo landing page.');
    }, 800);
  }

  // ============================================================================
  // Dashboard Functions
  // ============================================================================
  
  function randomizeStats() {
    // Generate random numbers for dashboard stats
    const visitors = 10000 + Math.floor(Math.random() * 9000);
    const signups = 800 + Math.floor(Math.random() * 900);
    const conversion = (Math.random() * 8 + 4).toFixed(1);
    const revenue = (Math.random() * 15000).toFixed(0);
    const time = new Date().toLocaleTimeString();
    
    // Update dashboard elements
    const visitorsEl = document.getElementById('visitors');
    const signupsEl = document.getElementById('signups');
    const convEl = document.getElementById('conv');
    const revEl = document.getElementById('rev');
    const timeEl = document.getElementById('timeNow');
    
    if (visitorsEl) visitorsEl.innerText = visitors;
    if (signupsEl) signupsEl.innerText = signups;
    if (convEl) convEl.innerText = conversion + '%';
    if (revEl) revEl.innerText = '$' + revenue;
    if (timeEl) timeEl.innerText = time;
  }

    // Toggle dark/light mode using CSS class
    const body = document.body;
    body.classList.toggle('light-mode');
  }

  // ============================================================================
  // Event Listeners - Button Clicks
  // ============================================================================
  
  // Navigation: Get Started button
  const navGetStartedBtn = document.querySelector('[data-action="scroll-pricing"]');
  if (navGetStartedBtn) {
    navGetStartedBtn.addEventListener('click', function(e) {
      e.preventDefault();
      scrollToPricing();
    });
  }

  // Hero: Start Free Trial button
  const heroSignupBtn = document.querySelector('[data-action="signup"]');
  if (heroSignupBtn) {
    heroSignupBtn.addEventListener('click', fakeSignup);
  }

  // Dashboard: Refresh Stats button
  const refreshStatsBtn = document.querySelector('[data-action="refresh-stats"]');
  if (refreshStatsBtn) {
    refreshStatsBtn.addEventListener('click', randomizeStats);
  }

  // Dashboard: Toggle Dark Mode button
  const toggleModeBtn = document.querySelector('[data-action="toggle-mode"]');
  if (toggleModeBtn) {
    toggleModeBtn.addEventListener('click', toggleMode);
  }

  // Pricing: All Choose buttons (Starter, Pro, Enterprise)
  const pricingChooseBtns = document.querySelectorAll('[data-action="choose-plan"]');
  pricingChooseBtns.forEach(function(btn) {
    btn.addEventListener('click', fakeSignup);
  });

  // CTA: Back to top button
  const ctaTopBtn = document.querySelector('[data-action="back-to-top"]');
  if (ctaTopBtn) {
    ctaTopBtn.addEventListener('click', function(e) {
      e.preventDefault();
      scrollToTop();
    });
  }

  // CTA: Start now button
  const ctaStartBtn = document.querySelector('[data-action="start-now"]');
  if (ctaStartBtn) {
    ctaStartBtn.addEventListener('click', fakeSignup);
  }

  // Login button - show alert (placeholder)
  const loginBtn = document.querySelector('[data-action="login"]');
  if (loginBtn) {
    loginBtn.addEventListener('click', function() {
      alert('login not implemented');
    });
  }

  // Contact Sales button - show alert (placeholder)
  const contactSalesBtn = document.querySelector('[data-action="contact-sales"]');
  if (contactSalesBtn) {
    contactSalesBtn.addEventListener('click', function() {
      alert('sales is sleeping');
    });
  }

  // ============================================================================
  // Auto-Update Stats
  // ============================================================================
  
  // Randomly update stats every 3.5 seconds
  setInterval(function() {
    if (Math.random() > 0.55) {
      randomizeStats();
    }
  }, 3500);

  // ============================================================================
  // Scroll Effects
  // ============================================================================
  
  // Apply hue-rotate effect to growth line based on scroll position
  window.addEventListener('scroll', function() {
    const y = window.scrollY || 0;
    const line = document.getElementById('line');
    if (line) {
      line.style.filter = 'hue-rotate(' + (y % 360) + 'deg)';
    }
  });

}); // End DOMContentLoaded

