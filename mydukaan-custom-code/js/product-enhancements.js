/**
 * ============================================
 * FILE: product-enhancements.js
 * LOCATION: MyDukaan Dashboard → Settings → Custom JavaScript (ADD AFTER enhanced-navigation.js)
 * PURPOSE: Product page enhancements, image zoom, quick view, wishlist
 * ============================================
 *
 * INSTRUCTIONS:
 * 1. Add this AFTER enhanced-navigation.js
 * 2. Enhances product pages and product cards
 * 3. Includes image gallery, zoom, variants, and wishlist
 */

(function() {
  'use strict';

  // ========================================
  // PRODUCT IMAGE GALLERY & ZOOM
  // ========================================

  function initProductImageGallery() {
    const mainImage = document.querySelector('.product-image-main, .main-image-container');
    const thumbnails = document.querySelectorAll('.thumbnail');

    if (!mainImage) return;

    // Thumbnail click to change main image
    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('click', () => {
        const newImageSrc = thumbnail.querySelector('img')?.src;
        const mainImg = mainImage.querySelector('img');

        if (newImageSrc && mainImg) {
          // Fade out
          mainImg.style.opacity = '0';

          setTimeout(() => {
            mainImg.src = newImageSrc;
            mainImg.style.opacity = '1';
          }, 200);

          // Update active thumbnail
          thumbnails.forEach(t => t.classList.remove('active'));
          thumbnail.classList.add('active');
        }
      });
    });

    // Image zoom on click
    const mainImg = mainImage.querySelector('img');

    if (mainImg) {
      mainImg.addEventListener('click', () => {
        mainImage.classList.toggle('zoomed');
      });

      // Mouse move zoom effect
      mainImage.addEventListener('mousemove', (e) => {
        if (!mainImage.classList.contains('zoomed')) return;

        const rect = mainImage.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        mainImg.style.transformOrigin = `${x}% ${y}%`;
      });
    }
  }

  // ========================================
  // PRODUCT VARIANT SELECTION
  // ========================================

  function initVariantSelection() {
    // Size variants
    const sizeOptions = document.querySelectorAll('.size-option');

    sizeOptions.forEach(option => {
      option.addEventListener('click', () => {
        if (option.classList.contains('disabled')) return;

        sizeOptions.forEach(opt => opt.classList.remove('selected', 'active'));
        option.classList.add('selected', 'active');

        // Trigger price update if needed
        updateProductPrice();
      });
    });

    // Color variants
    const colorOptions = document.querySelectorAll('.color-option');

    colorOptions.forEach(option => {
      option.addEventListener('click', () => {
        if (option.classList.contains('disabled')) return;

        colorOptions.forEach(opt => opt.classList.remove('selected', 'active'));
        option.classList.add('selected', 'active');

        // Change product images based on color selection
        const colorImages = option.dataset.images;
        if (colorImages) {
          updateProductImages(colorImages);
        }

        updateProductPrice();
      });
    });
  }

  function updateProductPrice() {
    // This would integrate with mydukaan's pricing logic
    const selectedVariants = {
      size: document.querySelector('.size-option.selected')?.dataset.variant,
      color: document.querySelector('.color-option.selected')?.dataset.variant
    };

    console.log('Selected variants:', selectedVariants);
    // Update price display based on variant
  }

  function updateProductImages(imageUrls) {
    // Update product gallery images based on color selection
    console.log('Updating images for color variant:', imageUrls);
  }

  // ========================================
  // QUANTITY SELECTOR
  // ========================================

  function initQuantitySelectors() {
    const quantitySelectors = document.querySelectorAll('.quantity-selector, .cart-item-quantity');

    quantitySelectors.forEach(selector => {
      const decreaseBtn = selector.querySelector('.quantity-btn:first-child, .cart-quantity-btn:first-child');
      const increaseBtn = selector.querySelector('.quantity-btn:last-child, .cart-quantity-btn:last-child');
      const input = selector.querySelector('.quantity-input, .cart-quantity-input');

      if (!decreaseBtn || !increaseBtn || !input) return;

      decreaseBtn.addEventListener('click', () => {
        let value = parseInt(input.value) || 1;
        if (value > 1) {
          input.value = value - 1;
          updateQuantity(input);
        }
      });

      increaseBtn.addEventListener('click', () => {
        let value = parseInt(input.value) || 1;
        const max = parseInt(input.max) || 999;
        if (value < max) {
          input.value = value + 1;
          updateQuantity(input);
        }
      });

      input.addEventListener('change', () => {
        let value = parseInt(input.value) || 1;
        const min = parseInt(input.min) || 1;
        const max = parseInt(input.max) || 999;

        if (value < min) value = min;
        if (value > max) value = max;

        input.value = value;
        updateQuantity(input);
      });
    });
  }

  function updateQuantity(input) {
    // Trigger cart update if this is a cart item
    if (input.closest('.cart-item')) {
      updateCartItem(input);
    }

    console.log('Quantity updated to:', input.value);
  }

  function updateCartItem(input) {
    const cartItem = input.closest('.cart-item');
    const quantity = parseInt(input.value);
    const pricePerItem = parseFloat(cartItem.dataset.price);

    if (!isNaN(pricePerItem)) {
      const subtotal = (quantity * pricePerItem).toFixed(2);
      const subtotalElement = cartItem.querySelector('.cart-item-subtotal');

      if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal}`;
      }
    }

    // Update cart total
    updateCartTotal();
  }

  function updateCartTotal() {
    let total = 0;
    const cartItems = document.querySelectorAll('.cart-item');

    cartItems.forEach(item => {
      const subtotal = parseFloat(item.querySelector('.cart-item-subtotal')?.textContent.replace('$', ''));
      if (!isNaN(subtotal)) {
        total += subtotal;
      }
    });

    const totalElement = document.querySelector('.cart-total-value');
    if (totalElement) {
      totalElement.textContent = `$${total.toFixed(2)}`;
    }
  }

  // ========================================
  // WISHLIST FUNCTIONALITY
  // ========================================

  function initWishlist() {
    const wishlistBtns = document.querySelectorAll('.wishlist-btn, .add-to-wishlist');

    wishlistBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();

        const productId = btn.dataset.productId || btn.closest('.product-item, .product-page')?.dataset.productId;

        if (!productId) {
          console.error('Product ID not found');
          return;
        }

        btn.classList.toggle('active');

        if (btn.classList.contains('active')) {
          addToWishlist(productId);
          showNotification('Added to wishlist ❤️');
        } else {
          removeFromWishlist(productId);
          showNotification('Removed from wishlist');
        }
      });
    });

    // Load wishlist state from localStorage
    loadWishlistState();
  }

  function addToWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

    if (!wishlist.includes(productId)) {
      wishlist.push(productId);
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }

    console.log('Added to wishlist:', productId);
  }

  function removeFromWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    wishlist = wishlist.filter(id => id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    console.log('Removed from wishlist:', productId);
  }

  function loadWishlistState() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

    wishlist.forEach(productId => {
      const btn = document.querySelector(`[data-product-id="${productId}"] .wishlist-btn`);
      if (btn) {
        btn.classList.add('active');
      }
    });
  }

  // ========================================
  // QUICK VIEW MODAL
  // ========================================

  function initQuickView() {
    const quickViewBtns = document.querySelectorAll('.quick-view-btn');

    quickViewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();

        const productItem = btn.closest('.product-item');
        const productData = {
          image: productItem.querySelector('.product-image')?.src,
          title: productItem.querySelector('.product-title')?.textContent,
          price: productItem.querySelector('.price-current')?.textContent,
          link: productItem.querySelector('.product-title')?.href
        };

        showQuickViewModal(productData);
      });
    });
  }

  function showQuickViewModal(productData) {
    // Create modal if it doesn't exist
    let modal = document.querySelector('.quick-view-modal');

    if (!modal) {
      modal = createQuickViewModal();
      document.body.appendChild(modal);
    }

    // Populate modal with product data
    modal.querySelector('.modal-product-image').src = productData.image;
    modal.querySelector('.modal-product-title').textContent = productData.title;
    modal.querySelector('.modal-product-price').textContent = productData.price;
    modal.querySelector('.modal-product-link').href = productData.link;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function createQuickViewModal() {
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <button class="modal-close">&times;</button>
        <div class="modal-body">
          <div class="modal-image">
            <img class="modal-product-image" src="" alt="">
          </div>
          <div class="modal-info">
            <h2 class="modal-product-title"></h2>
            <div class="modal-product-price"></div>
            <a href="#" class="modal-product-link btn btn-primary">View Full Details</a>
          </div>
        </div>
      </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      .quick-view-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 9999;
        display: none;
      }

      .quick-view-modal.active {
        display: block;
      }

      .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
      }

      .modal-content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        max-width: 800px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        border-radius: 8px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      }

      .modal-close {
        position: absolute;
        top: 20px;
        right: 20px;
        background: white;
        border: none;
        font-size: 32px;
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        z-index: 10;
      }

      .modal-body {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 32px;
        padding: 40px;
      }

      .modal-image img {
        width: 100%;
        height: auto;
      }

      @media (max-width: 768px) {
        .modal-body {
          grid-template-columns: 1fr;
        }
      }
    `;
    document.head.appendChild(style);

    // Close modal handlers
    modal.querySelector('.modal-close').addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });

    modal.querySelector('.modal-overlay').addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });

    return modal;
  }

  // ========================================
  // PRODUCT TABS
  // ========================================

  function initProductTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const targetTab = button.dataset.tab;

        // Remove active from all
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active to clicked
        button.classList.add('active');
        const targetContent = document.querySelector(`[data-tab-content="${targetTab}"]`);
        if (targetContent) {
          targetContent.classList.add('active');
        }
      });
    });
  }

  // ========================================
  // CART ITEM REMOVE
  // ========================================

  function initCartItemRemove() {
    const removeBtns = document.querySelectorAll('.cart-item-remove');

    removeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cartItem = btn.closest('.cart-item');

        if (cartItem && confirm('Remove this item from cart?')) {
          cartItem.style.opacity = '0';
          cartItem.style.transform = 'translateX(20px)';

          setTimeout(() => {
            cartItem.remove();
            updateCartTotal();
            updateCartCount();
          }, 300);
        }
      });
    });
  }

  function updateCartCount() {
    const cartItems = document.querySelectorAll('.cart-item');
    const cartCount = document.querySelector('.cart-count, .cart-badge');

    if (cartCount) {
      cartCount.textContent = cartItems.length;

      if (cartItems.length === 0) {
        // Show empty cart message
        showEmptyCart();
      }
    }
  }

  function showEmptyCart() {
    const cartItems = document.querySelector('.cart-items');
    if (cartItems) {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <p class="cart-empty-text">Your cart is empty</p>
          <a href="/collections" class="btn btn-primary">Continue Shopping</a>
        </div>
      `;
    }
  }

  // ========================================
  // NOTIFICATION SYSTEM
  // ========================================

  function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      padding: 16px 24px;
      background: ${type === 'success' ? '#4caf50' : '#e74c3c'};
      color: white;
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 10000;
      animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // ========================================
  // INITIALIZE ALL PRODUCT FEATURES
  // ========================================

  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Initialize all product features
    initProductImageGallery();
    initVariantSelection();
    initQuantitySelectors();
    initWishlist();
    initQuickView();
    initProductTabs();
    initCartItemRemove();

    console.log('🛍️ Duke\'s & Duchess product enhancements initialized');
  }

  // Start initialization
  init();

})();

/**
 * ============================================
 * FEATURES INCLUDED:
 * ============================================
 *
 * ✓ Product image gallery with thumbnails
 * ✓ Image zoom on click
 * ✓ Variant selection (size, color)
 * ✓ Quantity selectors
 * ✓ Wishlist functionality with localStorage
 * ✓ Quick view modal
 * ✓ Product tabs
 * ✓ Cart item removal
 * ✓ Cart total calculation
 * ✓ Notification system
 *
 * ============================================
 */
