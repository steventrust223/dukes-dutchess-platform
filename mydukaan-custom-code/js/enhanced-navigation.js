/**
 * ============================================
 * FILE: enhanced-navigation.js
 * LOCATION: MyDukaan Dashboard → Settings → Custom JavaScript (ADD AFTER luxury-animations.js)
 * PURPOSE: Mobile menu, search enhancements, dropdown menus
 * ============================================
 *
 * INSTRUCTIONS:
 * 1. Add this AFTER luxury-animations.js
 * 2. Enhances navigation and mobile menu functionality
 * 3. Handles search bar, dropdowns, and mobile overlay
 */

(function() {
  'use strict';

  // ========================================
  // MOBILE MENU TOGGLE
  // ========================================

  function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle, .hamburger, .menu-toggle');
    const nav = document.querySelector('.main-nav, .navigation, .primary-nav');
    const body = document.body;

    if (!menuToggle || !nav) return;

    // Create mobile menu overlay if it doesn't exist
    let overlay = document.querySelector('.mobile-menu-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'mobile-menu-overlay';
      document.body.appendChild(overlay);
    }

    // Toggle mobile menu
    menuToggle.addEventListener('click', () => {
      const isActive = menuToggle.classList.contains('active');

      if (isActive) {
        // Close menu
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
        overlay.classList.remove('active');
        body.classList.remove('mobile-menu-open');
        body.style.overflow = '';
      } else {
        // Open menu
        menuToggle.classList.add('active');
        nav.classList.add('active');
        overlay.classList.add('active');
        body.classList.add('mobile-menu-open');
        body.style.overflow = 'hidden';
      }
    });

    // Close menu when clicking overlay
    overlay.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      nav.classList.remove('active');
      overlay.classList.remove('active');
      body.classList.remove('mobile-menu-open');
      body.style.overflow = '';
    });

    // Close menu on window resize if open
    window.addEventListener('resize', () => {
      if (window.innerWidth > 991 && menuToggle.classList.contains('active')) {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
        overlay.classList.remove('active');
        body.classList.remove('mobile-menu-open');
        body.style.overflow = '';
      }
    });
  }

  // ========================================
  // MOBILE DROPDOWN TOGGLE
  // ========================================

  function initMobileDropdowns() {
    const dropdownParents = document.querySelectorAll('.nav-item-has-children, .dropdown');

    dropdownParents.forEach(parent => {
      const link = parent.querySelector('a');
      const submenu = parent.querySelector('.dropdown-menu, .sub-menu');

      if (!link || !submenu) return;

      // Clone the link to remove existing event listeners
      const newLink = link.cloneNode(true);
      link.parentNode.replaceChild(newLink, link);

      // Add click handler for mobile
      newLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 991) {
          e.preventDefault();
          parent.classList.toggle('active');
        }
      });
    });
  }

  // ========================================
  // SEARCH BAR ENHANCEMENT
  // ========================================

  function initSearchEnhancements() {
    const searchInput = document.querySelector('.search-input, .header-search input');
    const searchButton = document.querySelector('.search-button, .search-submit');

    if (!searchInput) return;

    // Auto-focus search on "/" key
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        const activeElement = document.activeElement;
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
          e.preventDefault();
          searchInput.focus();
        }
      }
    });

    // Clear search button
    if (searchInput.value) {
      addClearButton(searchInput);
    }

    searchInput.addEventListener('input', () => {
      if (searchInput.value) {
        addClearButton(searchInput);
      } else {
        removeClearButton(searchInput);
      }
    });

    // Search suggestions (if mydukaan provides endpoint)
    let searchTimeout;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimeout);

      if (searchInput.value.length >= 2) {
        searchTimeout = setTimeout(() => {
          // Here you could add AJAX call to mydukaan search API
          console.log('Searching for:', searchInput.value);
        }, 300);
      }
    });
  }

  function addClearButton(input) {
    if (input.nextElementSibling?.classList.contains('search-clear')) return;

    const clearBtn = document.createElement('button');
    clearBtn.className = 'search-clear';
    clearBtn.innerHTML = '×';
    clearBtn.type = 'button';
    clearBtn.setAttribute('aria-label', 'Clear search');

    clearBtn.style.cssText = `
      position: absolute;
      right: 50px;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      font-size: 24px;
      color: #999;
      cursor: pointer;
      padding: 5px;
      line-height: 1;
    `;

    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.focus();
      clearBtn.remove();
    });

    input.parentElement.style.position = 'relative';
    input.parentElement.appendChild(clearBtn);
  }

  function removeClearButton(input) {
    const clearBtn = input.nextElementSibling;
    if (clearBtn?.classList.contains('search-clear')) {
      clearBtn.remove();
    }
  }

  // ========================================
  // MEGA MENU POSITIONING
  // ========================================

  function initMegaMenu() {
    const megaMenus = document.querySelectorAll('.mega-menu, .dropdown-menu');

    megaMenus.forEach(menu => {
      const parent = menu.parentElement;

      parent.addEventListener('mouseenter', () => {
        const rect = menu.getBoundingClientRect();
        const viewportWidth = window.innerWidth;

        // Adjust if menu goes off-screen to the right
        if (rect.right > viewportWidth) {
          menu.style.left = 'auto';
          menu.style.right = '0';
        }

        // Adjust if menu goes off-screen to the left
        if (rect.left < 0) {
          menu.style.left = '0';
          menu.style.right = 'auto';
        }
      });
    });
  }

  // ========================================
  // CART DROPDOWN TOGGLE
  // ========================================

  function initCartDropdown() {
    const cartIcon = document.querySelector('.cart-icon, .header-cart');

    if (!cartIcon) return;

    // Create cart dropdown if it doesn't exist
    let cartDropdown = document.querySelector('.cart-dropdown');

    if (!cartDropdown) {
      // Cart dropdown would be created by mydukaan
      // This is just for toggling if it exists
      return;
    }

    cartIcon.addEventListener('click', (e) => {
      e.preventDefault();
      cartDropdown.classList.toggle('active');
    });

    // Close cart dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!cartIcon.contains(e.target) && !cartDropdown.contains(e.target)) {
        cartDropdown.classList.remove('active');
      }
    });
  }

  // ========================================
  // ACCOUNT DROPDOWN TOGGLE
  // ========================================

  function initAccountDropdown() {
    const accountDropdown = document.querySelector('.account-dropdown');

    if (!accountDropdown) return;

    const accountMenu = accountDropdown.querySelector('.account-menu');

    if (!accountMenu) return;

    accountDropdown.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    // Close account menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!accountDropdown.contains(e.target)) {
        accountMenu.style.opacity = '0';
        accountMenu.style.visibility = 'hidden';
      }
    });
  }

  // ========================================
  // STICKY NAVIGATION ACTIVE STATE
  // ========================================

  function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.main-nav a, .navigation a, .nav-link');
    const currentPath = window.location.pathname;

    navLinks.forEach(link => {
      const linkPath = new URL(link.href).pathname;

      if (linkPath === currentPath) {
        link.classList.add('active');

        // Add active class to parent if in dropdown
        const parent = link.closest('.nav-item-has-children, .dropdown');
        if (parent) {
          parent.querySelector('a').classList.add('active');
        }
      }
    });
  }

  // ========================================
  // HEADER SEARCH TOGGLE (Mobile)
  // ========================================

  function initMobileSearchToggle() {
    const searchIcon = document.querySelector('.header-action.search-toggle, .search-icon');
    const searchBar = document.querySelector('.header-search, .search-bar');

    if (!searchIcon || !searchBar) return;

    searchIcon.addEventListener('click', () => {
      searchBar.classList.toggle('active');
      searchBar.classList.toggle('mobile-visible');

      const searchInput = searchBar.querySelector('input');
      if (searchInput && searchBar.classList.contains('active')) {
        setTimeout(() => searchInput.focus(), 100);
      }
    });
  }

  // ========================================
  // ANNOUNCEMENT BAR CLOSE
  // ========================================

  function initAnnouncementBar() {
    const announcementBar = document.querySelector('.announcement-bar, .top-bar');

    if (!announcementBar) return;

    // Create close button if it doesn't exist
    let closeBtn = announcementBar.querySelector('.announcement-close');

    if (!closeBtn) {
      closeBtn = document.createElement('button');
      closeBtn.className = 'announcement-close';
      closeBtn.innerHTML = '×';
      closeBtn.setAttribute('aria-label', 'Close announcement');
      closeBtn.style.cssText = `
        position: absolute;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
        background: transparent;
        border: none;
        color: inherit;
        font-size: 24px;
        cursor: pointer;
        padding: 5px;
        line-height: 1;
      `;

      announcementBar.style.position = 'relative';
      announcementBar.appendChild(closeBtn);
    }

    closeBtn.addEventListener('click', () => {
      announcementBar.style.transition = 'all 0.3s ease';
      announcementBar.style.height = announcementBar.offsetHeight + 'px';

      setTimeout(() => {
        announcementBar.style.height = '0';
        announcementBar.style.padding = '0';
        announcementBar.style.overflow = 'hidden';
      }, 10);

      setTimeout(() => {
        announcementBar.remove();
      }, 300);

      // Save to localStorage
      localStorage.setItem('announcementClosed', 'true');
    });

    // Check if announcement was previously closed
    if (localStorage.getItem('announcementClosed') === 'true') {
      announcementBar.remove();
    }
  }

  // ========================================
  // CURRENCY/LANGUAGE SELECTOR
  // ========================================

  function initSelectors() {
    const selectors = document.querySelectorAll('.header-selector, .footer-selector');

    selectors.forEach(selector => {
      selector.addEventListener('click', () => {
        // This would integrate with mydukaan's currency/language switcher
        console.log('Selector clicked');
      });
    });
  }

  // ========================================
  // KEYBOARD NAVIGATION
  // ========================================

  function initKeyboardNavigation() {
    const navLinks = document.querySelectorAll('.main-nav a, .navigation a');

    navLinks.forEach((link, index) => {
      link.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && navLinks[index + 1]) {
          navLinks[index + 1].focus();
        }

        if (e.key === 'ArrowLeft' && navLinks[index - 1]) {
          navLinks[index - 1].focus();
        }
      });
    });

    // ESC to close mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const nav = document.querySelector('.main-nav');
        const overlay = document.querySelector('.mobile-menu-overlay');

        if (menuToggle?.classList.contains('active')) {
          menuToggle.classList.remove('active');
          nav?.classList.remove('active');
          overlay?.classList.remove('active');
          document.body.classList.remove('mobile-menu-open');
          document.body.style.overflow = '';
        }
      }
    });
  }

  // ========================================
  // INITIALIZE ALL NAVIGATION FEATURES
  // ========================================

  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Initialize all navigation features
    initMobileMenu();
    initMobileDropdowns();
    initSearchEnhancements();
    initMegaMenu();
    initCartDropdown();
    initAccountDropdown();
    initActiveNavigation();
    initMobileSearchToggle();
    initAnnouncementBar();
    initSelectors();
    initKeyboardNavigation();

    console.log('🧭 Duke\'s & Duchess enhanced navigation initialized');
  }

  // Start initialization
  init();

})();

/**
 * ============================================
 * FEATURES INCLUDED:
 * ============================================
 *
 * ✓ Mobile menu toggle with overlay
 * ✓ Mobile dropdown accordions
 * ✓ Enhanced search with keyboard shortcut (/)
 * ✓ Search clear button
 * ✓ Mega menu positioning
 * ✓ Cart dropdown toggle
 * ✓ Account dropdown
 * ✓ Active navigation highlighting
 * ✓ Mobile search toggle
 * ✓ Announcement bar with close button
 * ✓ Keyboard navigation (Arrow keys, ESC)
 * ✓ Responsive behavior
 *
 * ============================================
 */
