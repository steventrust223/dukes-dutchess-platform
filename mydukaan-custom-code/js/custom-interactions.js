/**
 * ============================================
 * FILE: custom-interactions.js
 * LOCATION: MyDukaan Dashboard → Settings → Custom JavaScript (ADD LAST)
 * PURPOSE: Custom button effects, notifications, form validations, misc interactions
 * ============================================
 *
 * INSTRUCTIONS:
 * 1. Add this LAST in Custom JavaScript section
 * 2. Provides custom interactions and enhancements
 * 3. Includes form validation, newsletter, tooltips, etc.
 */

(function() {
  'use strict';

  // ========================================
  // NEWSLETTER FORM HANDLING
  // ========================================

  function initNewsletterForms() {
    const forms = document.querySelectorAll('.newsletter-form, .footer-newsletter-form');

    forms.forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = form.querySelector('input[type="email"]').value;
        const button = form.querySelector('button');
        const originalText = button.textContent;

        if (!validateEmail(email)) {
          showNotification('Please enter a valid email address', 'error');
          return;
        }

        // Show loading state
        button.textContent = 'Subscribing...';
        button.disabled = true;

        try {
          // Here you would integrate with mydukaan's newsletter API
          // For now, simulate API call
          await simulateAPICall(1500);

          // Success
          showNotification('Thank you for subscribing! ✨', 'success');
          form.querySelector('input[type="email"]').value = '';
          button.textContent = 'Subscribed!';

          setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
          }, 3000);

        } catch (error) {
          showNotification('Something went wrong. Please try again.', 'error');
          button.textContent = originalText;
          button.disabled = false;
        }
      });
    });
  }

  // ========================================
  // COUPON CODE APPLICATION
  // ========================================

  function initCouponCode() {
    const applyBtn = document.querySelector('.cart-coupon-apply');
    const couponInput = document.querySelector('.cart-coupon-input');

    if (!applyBtn || !couponInput) return;

    applyBtn.addEventListener('click', async () => {
      const code = couponInput.value.trim().toUpperCase();

      if (!code) {
        showNotification('Please enter a coupon code', 'error');
        return;
      }

      // Show loading
      applyBtn.textContent = 'Applying...';
      applyBtn.disabled = true;

      try {
        // Here you would integrate with mydukaan's coupon API
        await simulateAPICall(1000);

        // Simulate coupon validation (replace with actual API)
        const validCoupons = ['SAVE10', 'LUXURY20', 'WELCOME15'];

        if (validCoupons.includes(code)) {
          showCouponApplied(code);
          showNotification(`Coupon "${code}" applied successfully! 🎉`, 'success');
        } else {
          showNotification('Invalid coupon code', 'error');
        }

      } catch (error) {
        showNotification('Error applying coupon', 'error');
      } finally {
        applyBtn.textContent = 'Apply';
        applyBtn.disabled = false;
      }
    });
  }

  function showCouponApplied(code) {
    const couponSection = document.querySelector('.cart-coupon');

    if (!couponSection) return;

    // Create applied coupon display
    const appliedDiv = document.createElement('div');
    appliedDiv.className = 'cart-coupon-applied';
    appliedDiv.innerHTML = `
      <span class="cart-coupon-code">${code}</span>
      <button class="cart-coupon-remove" type="button">Remove</button>
    `;

    couponSection.appendChild(appliedDiv);

    // Hide input
    couponSection.querySelector('.cart-coupon-input-group').style.display = 'none';

    // Remove coupon handler
    appliedDiv.querySelector('.cart-coupon-remove').addEventListener('click', () => {
      appliedDiv.remove();
      couponSection.querySelector('.cart-coupon-input-group').style.display = 'flex';
      couponSection.querySelector('.cart-coupon-input').value = '';
      showNotification('Coupon removed', 'info');
    });
  }

  // ========================================
  // FORM VALIDATION
  // ========================================

  function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
      const inputs = form.querySelectorAll('input[required], textarea[required]');

      inputs.forEach(input => {
        input.addEventListener('blur', () => {
          validateInput(input);
        });

        input.addEventListener('input', () => {
          if (input.classList.contains('error')) {
            validateInput(input);
          }
        });
      });

      form.addEventListener('submit', (e) => {
        let isValid = true;

        inputs.forEach(input => {
          if (!validateInput(input)) {
            isValid = false;
          }
        });

        if (!isValid) {
          e.preventDefault();
          showNotification('Please fill in all required fields correctly', 'error');
        }
      });
    });
  }

  function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    let isValid = true;
    let errorMessage = '';

    // Remove existing error
    removeError(input);

    // Check if empty
    if (input.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'This field is required';
    }

    // Email validation
    else if (type === 'email' && value && !validateEmail(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address';
    }

    // Phone validation
    else if (type === 'tel' && value && !validatePhone(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid phone number';
    }

    // Minimum length
    else if (input.hasAttribute('minlength')) {
      const minLength = parseInt(input.getAttribute('minlength'));
      if (value.length < minLength) {
        isValid = false;
        errorMessage = `Minimum ${minLength} characters required`;
      }
    }

    if (!isValid) {
      showError(input, errorMessage);
    }

    return isValid;
  }

  function showError(input, message) {
    input.classList.add('error');

    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;

    input.parentElement.appendChild(errorDiv);
  }

  function removeError(input) {
    input.classList.remove('error');

    const errorDiv = input.parentElement.querySelector('.error-message');
    if (errorDiv) {
      errorDiv.remove();
    }
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
  }

  // ========================================
  // TOOLTIPS
  // ========================================

  function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');

    tooltipElements.forEach(element => {
      const tooltipText = element.getAttribute('data-tooltip');

      element.addEventListener('mouseenter', (e) => {
        showTooltip(e.target, tooltipText);
      });

      element.addEventListener('mouseleave', () => {
        hideTooltip();
      });
    });
  }

  function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
      position: absolute;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 14px;
      white-space: nowrap;
      z-index: 10000;
      pointer-events: none;
    `;

    document.body.appendChild(tooltip);

    const rect = element.getBoundingClientRect();
    tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`;
    tooltip.style.left = `${rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2)}px`;
  }

  function hideTooltip() {
    const tooltip = document.querySelector('.custom-tooltip');
    if (tooltip) {
      tooltip.remove();
    }
  }

  // ========================================
  // COPY TO CLIPBOARD
  // ========================================

  function initCopyToClipboard() {
    const copyButtons = document.querySelectorAll('[data-copy]');

    copyButtons.forEach(button => {
      button.addEventListener('click', async () => {
        const textToCopy = button.getAttribute('data-copy');

        try {
          await navigator.clipboard.writeText(textToCopy);
          showNotification('Copied to clipboard! 📋', 'success');

          // Change button text temporarily
          const originalText = button.textContent;
          button.textContent = 'Copied!';

          setTimeout(() => {
            button.textContent = originalText;
          }, 2000);

        } catch (error) {
          // Fallback for older browsers
          fallbackCopyToClipboard(textToCopy);
        }
      });
    });
  }

  function fallbackCopyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand('copy');
      showNotification('Copied to clipboard! 📋', 'success');
    } catch (error) {
      showNotification('Failed to copy', 'error');
    }

    document.body.removeChild(textarea);
  }

  // ========================================
  // LAZY LOADING IMAGES
  // ========================================

  function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src], img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;

            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }

            imageObserver.unobserve(img);
          }
        });
      });

      lazyImages.forEach(img => imageObserver.observe(img));
    } else {
      // Fallback: load all images immediately
      lazyImages.forEach(img => {
        if (img.dataset.src) {
          img.src = img.dataset.src;
        }
      });
    }
  }

  // ========================================
  // ACCORDION FUNCTIONALITY
  // ========================================

  function initAccordions() {
    const accordionHeaders = document.querySelectorAll('[data-accordion-header]');

    accordionHeaders.forEach(header => {
      header.addEventListener('click', () => {
        const accordion = header.parentElement;
        const content = accordion.querySelector('[data-accordion-content]');

        if (!content) return;

        const isActive = accordion.classList.contains('active');

        // Close all accordions in the same group
        const group = accordion.closest('[data-accordion-group]');
        if (group) {
          group.querySelectorAll('[data-accordion-header]').forEach(h => {
            h.parentElement.classList.remove('active');
            const c = h.parentElement.querySelector('[data-accordion-content]');
            if (c) c.style.maxHeight = '0';
          });
        }

        // Toggle current accordion
        if (!isActive) {
          accordion.classList.add('active');
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }

  // ========================================
  // FOOTER ACCORDION (Mobile)
  // ========================================

  function initFooterAccordion() {
    if (window.innerWidth > 991) return;

    const footerColumns = document.querySelectorAll('.footer-column');

    footerColumns.forEach(column => {
      const title = column.querySelector('.footer-column-title');

      if (!title) return;

      // Skip brand column
      if (column.classList.contains('footer-brand')) return;

      title.addEventListener('click', () => {
        column.classList.toggle('active');
      });
    });
  }

  // ========================================
  // PAYMENT METHOD SELECTION
  // ========================================

  function initPaymentMethodSelection() {
    const paymentMethods = document.querySelectorAll('.payment-method');

    paymentMethods.forEach(method => {
      method.addEventListener('click', () => {
        paymentMethods.forEach(m => m.classList.remove('selected'));
        method.classList.add('selected');

        const radio = method.querySelector('input[type="radio"]');
        if (radio) {
          radio.checked = true;
        }
      });
    });
  }

  // ========================================
  // SHIPPING METHOD SELECTION
  // ========================================

  function initShippingMethodSelection() {
    const shippingMethods = document.querySelectorAll('.shipping-method');

    shippingMethods.forEach(method => {
      method.addEventListener('click', () => {
        shippingMethods.forEach(m => m.classList.remove('selected'));
        method.classList.add('selected');

        const radio = method.querySelector('input[type="radio"]');
        if (radio) {
          radio.checked = true;
        }

        // Update shipping price in cart total
        const shippingPrice = parseFloat(method.dataset.price) || 0;
        updateShippingTotal(shippingPrice);
      });
    });
  }

  function updateShippingTotal(shippingPrice) {
    const shippingElement = document.querySelector('.cart-summary-line.shipping .cart-summary-value');

    if (shippingElement) {
      shippingElement.textContent = shippingPrice === 0 ? 'Free' : `$${shippingPrice.toFixed(2)}`;
    }

    // Recalculate total
    recalculateCartTotal();
  }

  function recalculateCartTotal() {
    const subtotal = parseFloat(document.querySelector('.cart-summary-line.subtotal .cart-summary-value')?.textContent.replace('$', '')) || 0;
    const shipping = parseFloat(document.querySelector('.cart-summary-line.shipping .cart-summary-value')?.textContent.replace('$', '')) || 0;
    const discount = parseFloat(document.querySelector('.cart-summary-line.discount .cart-summary-value')?.textContent.replace('$', '')) || 0;

    const total = subtotal + shipping - discount;

    const totalElement = document.querySelector('.cart-total-value');
    if (totalElement) {
      totalElement.textContent = `$${total.toFixed(2)}`;
    }
  }

  // ========================================
  // NOTIFICATION SYSTEM
  // ========================================

  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    const colors = {
      success: '#4caf50',
      error: '#e74c3c',
      info: '#2196f3',
      warning: '#ff9800'
    };

    notification.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      padding: 16px 24px;
      background: ${colors[type] || colors.info};
      color: white;
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 10000;
      font-size: 14px;
      font-weight: 500;
      max-width: 400px;
      animation: slideInRight 0.3s ease;
    `;

    // Add animation styles
    if (!document.querySelector('#notification-animations')) {
      const style = document.createElement('style');
      style.id = 'notification-animations';
      style.textContent = `
        @keyframes slideInRight {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(400px);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // ========================================
  // HELPER: SIMULATE API CALL
  // ========================================

  function simulateAPICall(delay = 1000) {
    return new Promise(resolve => setTimeout(resolve, delay));
  }

  // ========================================
  // INITIALIZE ALL INTERACTIONS
  // ========================================

  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Initialize all custom interactions
    initNewsletterForms();
    initCouponCode();
    initFormValidation();
    initTooltips();
    initCopyToClipboard();
    initLazyLoading();
    initAccordions();
    initFooterAccordion();
    initPaymentMethodSelection();
    initShippingMethodSelection();

    console.log('✨ Duke\'s & Duchess custom interactions initialized');
  }

  // Start initialization
  init();

  // Re-initialize footer accordion on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth <= 991) {
      initFooterAccordion();
    }
  });

})();

/**
 * ============================================
 * FEATURES INCLUDED:
 * ============================================
 *
 * ✓ Newsletter form handling with validation
 * ✓ Coupon code application
 * ✓ Form validation (email, phone, required fields)
 * ✓ Tooltips on hover
 * ✓ Copy to clipboard functionality
 * ✓ Lazy loading images
 * ✓ Accordion functionality
 * ✓ Footer accordion for mobile
 * ✓ Payment method selection
 * ✓ Shipping method selection
 * ✓ Notification system
 * ✓ Cart total recalculation
 *
 * ============================================
 *
 * USAGE EXAMPLES:
 * ============================================
 *
 * 1. Tooltip:
 *    <button data-tooltip="Click to add to cart">Add to Cart</button>
 *
 * 2. Copy to clipboard:
 *    <button data-copy="COUPON123">Copy Code</button>
 *
 * 3. Lazy load image:
 *    <img data-src="image.jpg" loading="lazy" alt="Product">
 *
 * 4. Accordion:
 *    <div data-accordion-group>
 *      <div>
 *        <div data-accordion-header>Title</div>
 *        <div data-accordion-content>Content</div>
 *      </div>
 *    </div>
 *
 * ============================================
 */
