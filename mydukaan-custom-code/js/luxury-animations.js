/**
 * ============================================
 * FILE: luxury-animations.js
 * LOCATION: MyDukaan Dashboard → Settings → Custom JavaScript (ADD FIRST)
 * PURPOSE: Smooth scroll, fade-ins, luxury transitions, scroll animations
 * ============================================
 *
 * INSTRUCTIONS:
 * 1. Add this JavaScript file FIRST in Custom JavaScript section
 * 2. Provides smooth animations and luxury transitions
 * 3. Compatible with all modern browsers
 */

(function() {
  'use strict';

  // ========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ========================================

  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Skip if href is just "#" or empty
        if (href === '#' || href === '') return;

        const target = document.querySelector(href);

        if (target) {
          e.preventDefault();

          const headerOffset = 80; // Account for sticky header
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ========================================
  // FADE IN ON SCROLL ANIMATIONS
  // ========================================

  function initScrollAnimations() {
    // Add data-animate attribute to elements you want to animate
    // Example: <div data-animate="fade-up">Content</div>

    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');

          // Optional: unobserve after animation
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe elements with data-animate attribute
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(el => {
      el.classList.add('animate-on-scroll');
      observer.observe(el);
    });
  }

  // ========================================
  // PARALLAX EFFECT FOR HERO SECTIONS
  // ========================================

  function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;

      parallaxElements.forEach(element => {
        const speed = element.dataset.parallax || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    });
  }

  // ========================================
  // STICKY HEADER WITH SCROLL EFFECT
  // ========================================

  function initStickyHeader() {
    const header = document.querySelector('header, .header, .site-header');

    if (!header) return;

    let lastScroll = 0;
    const scrollThreshold = 100;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      // Add scrolled class for styling
      if (currentScroll > scrollThreshold) {
        header.classList.add('header-scrolled', 'scrolled');
      } else {
        header.classList.remove('header-scrolled', 'scrolled');
      }

      // Hide header on scroll down, show on scroll up
      if (currentScroll > lastScroll && currentScroll > scrollThreshold) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }

      lastScroll = currentScroll;
    });
  }

  // ========================================
  // BACK TO TOP BUTTON
  // ========================================

  function initBackToTop() {
    // Create back to top button if it doesn't exist
    let backToTopBtn = document.querySelector('.back-to-top');

    if (!backToTopBtn) {
      backToTopBtn = document.createElement('button');
      backToTopBtn.className = 'back-to-top';
      backToTopBtn.innerHTML = '↑';
      backToTopBtn.setAttribute('aria-label', 'Back to top');
      document.body.appendChild(backToTopBtn);
    }

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ========================================
  // LUXURY LOADING ANIMATION
  // ========================================

  function initLoadingAnimation() {
    // Add fade-in effect when page loads
    document.body.style.opacity = '0';

    window.addEventListener('load', () => {
      setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
      }, 100);
    });
  }

  // ========================================
  // STAGGERED ANIMATION FOR GRIDS
  // ========================================

  function initStaggeredAnimations() {
    const grids = document.querySelectorAll('[data-stagger]');

    grids.forEach(grid => {
      const items = grid.children;
      const delay = grid.dataset.stagger || 100; // milliseconds

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            Array.from(items).forEach((item, index) => {
              setTimeout(() => {
                item.classList.add('stagger-animated');
              }, index * delay);
            });

            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      observer.observe(grid);
    });
  }

  // ========================================
  // COUNTING NUMBERS ANIMATION
  // ========================================

  function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-counter]');

    counters.forEach(counter => {
      const target = parseInt(counter.dataset.counter);
      const duration = parseInt(counter.dataset.duration) || 2000;
      const increment = target / (duration / 16); // 60fps

      let current = 0;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const updateCounter = () => {
              current += increment;

              if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
              } else {
                counter.textContent = target;
              }
            };

            updateCounter();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      observer.observe(counter);
    });
  }

  // ========================================
  // IMAGE REVEAL EFFECT
  // ========================================

  function initImageReveal() {
    const images = document.querySelectorAll('[data-reveal]');

    images.forEach(img => {
      img.style.opacity = '0';
      img.style.transform = 'scale(1.1)';

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.transition = 'opacity 0.6s ease, transform 0.8s ease';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1)';

            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      observer.observe(img);
    });
  }

  // ========================================
  // HOVER TILT EFFECT (3D)
  // ========================================

  function initTiltEffect() {
    const tiltElements = document.querySelectorAll('[data-tilt]');

    tiltElements.forEach(element => {
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      element.addEventListener('mouseleave', () => {
        element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      });
    });
  }

  // ========================================
  // TEXT REVEAL ANIMATION (Letter by Letter)
  // ========================================

  function initTextReveal() {
    const textElements = document.querySelectorAll('[data-text-reveal]');

    textElements.forEach(element => {
      const text = element.textContent;
      element.textContent = '';
      element.style.opacity = '1';

      const letters = text.split('');

      letters.forEach((letter, index) => {
        const span = document.createElement('span');
        span.textContent = letter === ' ' ? '\u00A0' : letter;
        span.style.opacity = '0';
        span.style.display = 'inline-block';
        span.style.animation = `fadeInLetter 0.3s ease forwards ${index * 0.03}s`;
        element.appendChild(span);
      });
    });
  }

  // ========================================
  // ADD CSS FOR ANIMATIONS
  // ========================================

  function injectAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
      /* Scroll Animations */
      .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
      }

      .animate-on-scroll.animated {
        opacity: 1;
        transform: translateY(0);
      }

      [data-animate="fade-up"].animated {
        opacity: 1;
        transform: translateY(0);
      }

      [data-animate="fade-left"].animate-on-scroll {
        transform: translateX(30px);
      }

      [data-animate="fade-left"].animated {
        transform: translateX(0);
      }

      [data-animate="fade-right"].animate-on-scroll {
        transform: translateX(-30px);
      }

      [data-animate="fade-right"].animated {
        transform: translateX(0);
      }

      [data-animate="scale"].animate-on-scroll {
        transform: scale(0.9);
      }

      [data-animate="scale"].animated {
        transform: scale(1);
      }

      /* Staggered Animation */
      [data-stagger] > * {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.4s ease, transform 0.4s ease;
      }

      [data-stagger] > *.stagger-animated {
        opacity: 1;
        transform: translateY(0);
      }

      /* Text Reveal Animation */
      @keyframes fadeInLetter {
        to {
          opacity: 1;
        }
      }

      /* Tilt Effect */
      [data-tilt] {
        transition: transform 0.3s ease;
        transform-style: preserve-3d;
      }

      /* Smooth transitions */
      * {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
    `;

    document.head.appendChild(style);
  }

  // ========================================
  // INITIALIZE ALL ANIMATIONS
  // ========================================

  function init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Inject animation styles
    injectAnimationStyles();

    // Initialize all animation features
    initSmoothScroll();
    initScrollAnimations();
    initParallax();
    initStickyHeader();
    initBackToTop();
    initLoadingAnimation();
    initStaggeredAnimations();
    initCounterAnimation();
    initImageReveal();
    initTiltEffect();
    initTextReveal();

    console.log('✨ Duke\'s & Duchess luxury animations initialized');
  }

  // Start initialization
  init();

})();

/**
 * ============================================
 * USAGE EXAMPLES:
 * ============================================
 *
 * 1. Fade-up animation:
 *    <div data-animate="fade-up">Your content</div>
 *
 * 2. Fade from left:
 *    <div data-animate="fade-left">Your content</div>
 *
 * 3. Fade from right:
 *    <div data-animate="fade-right">Your content</div>
 *
 * 4. Scale animation:
 *    <div data-animate="scale">Your content</div>
 *
 * 5. Parallax effect:
 *    <div data-parallax="0.5">Slower scroll</div>
 *
 * 6. Staggered grid animation:
 *    <div data-stagger="100" class="product-grid">
 *      <div>Item 1</div>
 *      <div>Item 2</div>
 *      <div>Item 3</div>
 *    </div>
 *
 * 7. Counter animation:
 *    <span data-counter="500" data-duration="2000">0</span>
 *
 * 8. Image reveal:
 *    <img data-reveal src="image.jpg" alt="Product">
 *
 * 9. 3D tilt effect:
 *    <div data-tilt>Hover me</div>
 *
 * 10. Text reveal (letter by letter):
 *     <h1 data-text-reveal>Duke's & Duchess</h1>
 *
 * ============================================
 */
