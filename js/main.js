// ===== Page Loader =====
(function() {
  const loader = document.getElementById('pageLoader');
  const barFill = document.getElementById('loaderBarFill');
  if (!loader || !barFill) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 25 + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      barFill.style.width = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initCountUp();
      }, 400);
    }
    barFill.style.width = progress + '%';
  }, 150);

  document.body.style.overflow = 'hidden';
})();

// ===== Custom Cursor =====
(function() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add('active');
    follower.classList.add('active');
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    follower.classList.remove('active');
  });

  const hoverTargets = 'a, button, .service-card, .project-card, .dot, input, textarea, select';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) cursor.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) cursor.classList.remove('hover');
  });

  function animate() {
    cursorX += (mouseX - cursorX) * 0.3;
    cursorY += (mouseY - cursorY) * 0.3;
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;

    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';

    requestAnimationFrame(animate);
  }
  animate();
})();

// ===== Navigation Scroll =====
(function() {
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });
})();

// ===== Mobile Menu =====
(function() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('.mobile-menu-link').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
})();

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 64;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ===== Scroll Reveal =====
(function() {
  const reveals = document.querySelectorAll('[data-reveal]');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
})();

// ===== Counter Animation =====
function initCountUp() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          el.textContent = current;
          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = target;
          }
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ===== Testimonials Slider =====
(function() {
  const slider = document.getElementById('testimonialsSlider');
  const track = slider ? slider.querySelector('.testimonials-track') : null;
  const dotsContainer = document.getElementById('testimonialsDots');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const totalCards = cards.length;
  let currentIndex = 0;
  let cardsPerView = 1;
  let autoplayInterval;

  function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function updateSlider() {
    cardsPerView = getCardsPerView();
    const maxIndex = Math.max(0, totalCards - cardsPerView);
    if (currentIndex > maxIndex) currentIndex = maxIndex;

    const cardWidth = cards[0].offsetWidth + 20; // gap
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    if (dotsContainer) {
      dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === Math.min(currentIndex, dotsContainer.children.length - 1));
      });
    }
  }

  function nextSlide() {
    const maxIndex = Math.max(0, totalCards - cardsPerView);
    currentIndex = (currentIndex + 1) > maxIndex ? 0 : currentIndex + 1;
    updateSlider();
  }

  if (dotsContainer) {
    dotsContainer.addEventListener('click', (e) => {
      if (e.target.classList.contains('dot')) {
        currentIndex = parseInt(e.target.getAttribute('data-index'), 10);
        updateSlider();
        resetAutoplay();
      }
    });
  }

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  window.addEventListener('resize', () => {
    currentIndex = 0;
    updateSlider();
  });

  updateSlider();
  startAutoplay();

  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  slider.addEventListener('mouseleave', startAutoplay);
})();

// ===== Parallax on Scroll =====
(function() {
  const heroGradient1 = document.querySelector('.hero-gradient-1');
  const heroGradient2 = document.querySelector('.hero-gradient-2');
  const showcaseImages = document.querySelectorAll('.showcase-image');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    if (scrollY < vh * 2) {
      if (heroGradient1) {
        heroGradient1.style.transform = `translate(${scrollY * 0.05}px, ${scrollY * 0.08}px)`;
      }
      if (heroGradient2) {
        heroGradient2.style.transform = `translate(${-scrollY * 0.03}px, ${scrollY * 0.06}px)`;
      }
    }
    showcaseImages.forEach((img, i) => {
      const rect = img.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        const offset = (rect.top - vh / 2) * 0.02 * (i % 2 === 0 ? 1 : -1);
        img.style.transform = `scale(1) translateY(${offset}px)`;
      }
    });
  }, { passive: true });
})();

// ===== Tilt Effect on Cards =====
(function() {
  const cards = document.querySelectorAll('.service-card, .project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `translateY(-4px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ===== Contact Form =====
(function() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span>发送成功 ✓</span>';
    btn.style.background = 'linear-gradient(135deg, #34c759, #248a3d)';

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
})();

// ===== Magnetic Buttons =====
(function() {
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();
// ===== Hero Background Image =====
(function() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const bgImg = document.createElement('img');
  bgImg.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80';
  bgImg.alt = '';
  bgImg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.15;z-index:0;filter:grayscale(30%)';
  hero.appendChild(bgImg);
  // Keep gradients on top
  const bg = hero.querySelector('.hero-bg');
  if (bg) bg.style.zIndex = '1';
  const content = hero.querySelector('.hero-content');
  if (content) content.style.zIndex = '2';
})();

// ===== Showcace Images =====
(function() {
  const beforeImg = document.querySelector('.showcase-item .showcase-image:nth-child(1)');
  const afterImg = document.querySelector('.showcase-item .showcase-image:nth-child(2)');
  if (!beforeImg) return;
  const img1 = document.createElement('img');
  img1.src = 'https://images.unsplash.com/photo-1503174971363-b679d3415f06?w=900&q=75';
  img1.alt = 'Before renovation';
  img1.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
  beforeImg.insertBefore(img1, beforeImg.firstChild);
  if (afterImg) {
    const img2 = document.createElement('img');
    img2.src = 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=900&q=75';
    img2.alt = 'After renovation';
    img2.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
    afterImg.insertBefore(img2, afterImg.firstChild);
  }
})();

// ===== Project Images =====
(function() {
  const projectImages = document.querySelectorAll('.project-image');
  const images = [
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=75',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=75',
    'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=75',
    'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=75',
    'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=75',
  ];
  projectImages.forEach((el, i) => {
    if (i >= images.length) return;
    const img = document.createElement('img');
    img.src = images[i];
    img.alt = '';
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.7;transition:opacity 0.6s ease,transform 0.6s ease';
    el.insertBefore(img, el.firstChild);
    // Hover: show image fully, dim pattern
    el.addEventListener('mouseenter', () => {
      img.style.opacity = '1';
      img.style.transform = 'scale(1.05)';
    });
    el.addEventListener('mouseleave', () => {
      img.style.opacity = '0.7';
      img.style.transform = 'scale(1)';
    });
  });
})();

// ===== About Image =====
(function() {
  const aboutImg = document.querySelector('.about-image-main');
  if (!aboutImg) return;
  const img = document.createElement('img');
  img.src = 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=75';
  img.alt = '';
  img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.5';
  aboutImg.insertBefore(img, aboutImg.firstChild);
})();
