/**
 * CleanAir4Life — Main JavaScript
 * Modern interactive homepage with sliders, animations, and smooth UX
 */

(function () {
  'use strict';

  // ============================================================
  // PRODUCT DATA
  // Easily replaceable product content array
  // ============================================================
  const PRODUCTS = [
    {
      id: 1,
      title: 'Biozone Scientific PR30',
      category: 'Biozone',
      coverage: 'Up to 3,000 sq ft',
      rating: 5,
      reviews: 24,
      price: 559.95,
      comparePrice: null,
      badge: 'Best Seller',
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/410/902/BioZone_PR__77605.1596846426.jpg?c=2',
      url: '#'
    },
    {
      id: 2,
      title: 'Biozone Scientific PR20',
      category: 'Biozone',
      coverage: 'Up to 2,000 sq ft',
      rating: 5,
      reviews: 18,
      price: 529.95,
      comparePrice: null,
      badge: null,
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/62/792/BioZone_PR__66230.1428472479.jpg?c=2',
      url: '#'
    },
    {
      id: 3,
      title: 'Biozone Scientific PR10',
      category: 'Biozone',
      coverage: 'Up to 1,000 sq ft',
      rating: 5,
      reviews: 31,
      price: 489.95,
      comparePrice: null,
      badge: null,
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/61/791/BioZone_PR__29025.1428472175.jpg?c=2',
      url: '#'
    },
    {
      id: 4,
      title: 'Airfree Elite II Air Purifier',
      category: 'Airfree',
      coverage: 'Up to 650 sq ft',
      rating: 4,
      reviews: 12,
      price: 399.00,
      comparePrice: null,
      badge: 'New',
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/419/959/elite2-blk2__90725.1721785018.jpg?c=2',
      url: '#'
    },
    {
      id: 5,
      title: 'Airfree Elite Air Purifier',
      category: 'Airfree',
      coverage: 'Up to 550 sq ft',
      rating: 4,
      reviews: 9,
      price: 359.00,
      comparePrice: null,
      badge: null,
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/418/946/elite__79359.1721783707.jpg?c=2',
      url: '#'
    },
    {
      id: 6,
      title: 'Airfree Lotus Air Purifier',
      category: 'Airfree',
      coverage: 'Up to 650 sq ft',
      rating: 4,
      reviews: 7,
      price: 349.00,
      comparePrice: null,
      badge: null,
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/403/820/Lotus_white_background_no_plug_orange002__41644.1458773769.jpg?c=2',
      url: '#'
    },
    {
      id: 7,
      title: 'Airfree Iris3000 Filterless',
      category: 'Airfree',
      coverage: 'Up to 650 sq ft',
      rating: 4,
      reviews: 15,
      price: 296.95,
      comparePrice: 329.00,
      badge: 'Sale',
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/402/826/Iris_Black__80287.1459401462.png?c=2',
      url: '#'
    },
    {
      id: 8,
      title: 'Airfree P3000 Air Purifier',
      category: 'Airfree',
      coverage: 'Up to 650 sq ft',
      rating: 5,
      reviews: 22,
      price: 299.00,
      comparePrice: null,
      badge: null,
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/71/83/airfree_onix__24815.1294269117.jpg?c=2',
      url: '#'
    },
    {
      id: 9,
      title: 'Airfree Tulip Air Purifier',
      category: 'Airfree',
      coverage: 'Up to 450 sq ft',
      rating: 4,
      reviews: 11,
      price: 199.95,
      comparePrice: null,
      badge: null,
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/414/917/Airfree_Tulip1__39112.1606541898.jpg?c=2',
      url: '#'
    },
    {
      id: 10,
      title: 'Biozone MobiZone MZ1',
      category: 'Biozone',
      coverage: 'Up to 300 sq ft',
      rating: 4,
      reviews: 8,
      price: 239.95,
      comparePrice: null,
      badge: 'Portable',
      image: 'https://cdn11.bigcommerce.com/s-79c43/images/stencil/500x659/products/413/912/Mobizone1__78234.1598903848.png?c=2',
      url: '#'
    }
  ];


  // ============================================================
  // DOM READY
  // ============================================================
  document.addEventListener('DOMContentLoaded', function () {
    initStickyHeader();
    initMobileMenu();
    initProductSlider();
    initTestimonialSlider();
    initScrollAnimations();
    initBackToTop();
    initNewsletterForm();
  });


  // ============================================================
  // STICKY HEADER
  // ============================================================
  function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', function () {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    }, { passive: true });
  }


  // ============================================================
  // MOBILE MENU
  // ============================================================
  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-overlay');

    if (!toggle || !menu || !overlay) return;

    function openMenu() {
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      overlay.classList.add('active');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', function () {
      const isOpen = menu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    overlay.addEventListener('click', closeMenu);

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close mobile menu on link click
    const mobileLinks = menu.querySelectorAll('.mobile-menu__nav-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }


  // ============================================================
  // PRODUCT SLIDER
  // ============================================================
  function initProductSlider() {
    const slider = document.getElementById('product-slider');
    const prevBtn = document.getElementById('product-prev');
    const nextBtn = document.getElementById('product-next');

    if (!slider) return;

    // Render product cards
    slider.innerHTML = PRODUCTS.map(createProductCard).join('');

    // Scroll navigation
    const scrollAmount = 320;

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      });
    }
  }

  function createProductCard(product) {
    const stars = generateStars(product.rating);
    const badge = product.badge
      ? `<span class="product-card__badge">${product.badge}</span>`
      : '';
    const comparePrice = product.comparePrice
      ? `<span class="product-card__price-compare">$${product.comparePrice.toFixed(2)}</span>`
      : '';

    return `
      <article class="product-card" role="listitem" aria-label="${product.title}">
        ${badge}
        <button class="product-card__wishlist" aria-label="Add ${product.title} to wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <a href="${product.url}" class="product-card__image" aria-label="View ${product.title}">
          <img src="${product.image}" alt="${product.title}" loading="lazy" width="250" height="330">
          <span class="product-card__quick-view">Quick View</span>
        </a>
        <div class="product-card__body">
          <p class="product-card__category">${product.category}</p>
          <h3 class="product-card__title">
            <a href="${product.url}">${product.title}</a>
          </h3>
          <p class="product-card__coverage">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            ${product.coverage}
          </p>
          <div class="product-card__rating" aria-label="${product.rating} out of 5 stars">
            <div class="product-card__stars">${stars}</div>
            <span class="product-card__rating-count">(${product.reviews})</span>
          </div>
          <div class="product-card__footer">
            <div class="product-card__price">
              <span class="product-card__price-current">$${product.price.toFixed(2)}</span>
              ${comparePrice}
            </div>
            <button class="product-card__add-cart" aria-label="Add ${product.title} to cart">
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars += '<svg class="filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
      } else {
        stars += '<svg class="empty" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
      }
    }
    return stars;
  }


  // ============================================================
  // TESTIMONIAL SLIDER
  // ============================================================
  function initTestimonialSlider() {
    const track = document.getElementById('testimonial-track');
    const dotsContainer = document.getElementById('testimonial-dots');

    if (!track || !dotsContainer) return;

    const slides = track.querySelectorAll('.testimonial-card');
    const totalSlides = slides.length;
    let currentSlide = 0;
    let autoplayInterval;

    // Generate dots
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', function () {
        goToSlide(i);
      });
      dotsContainer.appendChild(dot);
    }

    function goToSlide(index) {
      currentSlide = index;
      track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

      // Update dots
      const dots = dotsContainer.querySelectorAll('.testimonials__dot');
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentSlide);
        dot.setAttribute('aria-selected', i === currentSlide ? 'true' : 'false');
      });
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % totalSlides);
    }

    // Autoplay
    function startAutoplay() {
      autoplayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoplay() {
      clearInterval(autoplayInterval);
    }

    startAutoplay();

    // Pause on hover
    track.parentElement.addEventListener('mouseenter', stopAutoplay);
    track.parentElement.addEventListener('mouseleave', startAutoplay);

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoplay();
    }, { passive: true });

    function handleSwipe() {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;

      if (diff > swipeThreshold) {
        // Swipe left → next
        goToSlide((currentSlide + 1) % totalSlides);
      } else if (diff < -swipeThreshold) {
        // Swipe right → prev
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
      }
    }
  }


  // ============================================================
  // SCROLL ANIMATIONS (Intersection Observer)
  // ============================================================
  function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');

    if (!elements.length) return;

    // Check for Intersection Observer support
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }


  // ============================================================
  // BACK TO TOP BUTTON
  // ============================================================
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ============================================================
  // NEWSLETTER FORM
  // ============================================================
  function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const email = document.getElementById('newsletter-email');
      const btn = document.getElementById('newsletter-submit');

      if (!email || !email.value) return;

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value)) {
        email.style.borderColor = '#EF4444';
        return;
      }

      // Success state
      const originalText = btn.textContent;
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#10B981';
      email.value = '';
      email.style.borderColor = '';

      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.background = '';
      }, 3000);
    });
  }

})();
