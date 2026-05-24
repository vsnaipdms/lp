document.addEventListener('DOMContentLoaded', function () {

  // Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        preloader.classList.add('hide');
      }, 800);
    });
    setTimeout(function () {
      preloader.classList.add('hide');
    }, 2500);
  }

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Back to top button
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Hero Carousel
  const slides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.hero-indicators button');
  if (slides.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;

    function goToSlide(index) {
      slides.forEach(s => s.classList.remove('active'));
      indicators.forEach(i => i.classList.remove('active'));
      slides[index].classList.add('active');
      indicators[index].classList.add('active');
      currentSlide = index;
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % totalSlides);
    }

    function startSlideshow() {
      slideInterval = setInterval(nextSlide, 5000);
    }

    indicators.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        goToSlide(idx);
        clearInterval(slideInterval);
        startSlideshow();
      });
    });

    startSlideshow();
  }

  // Portfolio Filter
  const filterBtns = document.querySelectorAll('.portfolio-filter button');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter');
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        portfolioItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = 'block';
            setTimeout(function () {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 100);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(function () {
              item.style.display = 'none';
            }, 400);
          }
        });
      });
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length > 0) {
    faqItems.forEach(function (item) {
      const question = item.querySelector('.faq-question');
      question.addEventListener('click', function () {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  }

  // Animated Counters (Desktop only)
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0 && window.innerWidth > 768) {
    let countersAnimated = false;
    function animateCounters() {
      if (countersAnimated) return;
      const triggerBottom = window.innerHeight * 0.85;
      const statsSection = document.querySelector('.stats-section');
      if (!statsSection) return;
      const sectionTop = statsSection.getBoundingClientRect().top;
      if (sectionTop < triggerBottom) {
        countersAnimated = true;
        statNumbers.forEach(function (el) {
          const target = parseInt(el.getAttribute('data-target'));
          if (!target) return;
          let current = 0;
          const increment = Math.ceil(target / 80);
          const timer = setInterval(function () {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current.toLocaleString();
          }, 30);
        });
      }
    }
    window.addEventListener('scroll', animateCounters);
    animateCounters();
  }

  // Skill bars animation
  const skillBars = document.querySelectorAll('.skill-progress');
  if (skillBars.length > 0) {
    let skillsAnimated = false;
    function animateSkills() {
      if (skillsAnimated) return;
      const triggerBottom = window.innerHeight * 0.85;
      const skillsSection = document.querySelector('.skills-section');
      if (!skillsSection) return;
      const sectionTop = skillsSection.getBoundingClientRect().top;
      if (sectionTop < triggerBottom) {
        skillsAnimated = true;
        skillBars.forEach(function (bar) {
          const width = bar.getAttribute('data-width');
          bar.style.width = width + '%';
        });
      }
    }
    window.addEventListener('scroll', animateSkills);
    animateSkills();
  }

  // Client Logo Carousel - manual horizontal scroll
  const clientTrack = document.querySelector('.client-carousel .row');
  if (clientTrack) {
    let scrollPos = 0;
    setInterval(function () {
      const container = clientTrack.parentElement;
      const maxScroll = clientTrack.scrollWidth - container.clientWidth;
      scrollPos += 1;
      if (scrollPos > maxScroll) scrollPos = 0;
      container.scrollLeft = scrollPos;
    }, 30);
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Navbar close on mobile after click
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // Testimonial slider using basic JS
  const testimonialWrapper = document.querySelector('.testimonial-slider .row');
  if (testimonialWrapper) {
    let isDown = false;
    let startX;
    let scrollLeft;

    testimonialWrapper.addEventListener('mousedown', function (e) {
      isDown = true;
      startX = e.pageX - testimonialWrapper.offsetLeft;
      scrollLeft = testimonialWrapper.scrollLeft;
    });

    testimonialWrapper.addEventListener('mouseleave', function () {
      isDown = false;
    });

    testimonialWrapper.addEventListener('mouseup', function () {
      isDown = false;
    });

    testimonialWrapper.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - testimonialWrapper.offsetLeft;
      const walk = (x - startX) * 2;
      testimonialWrapper.scrollLeft = scrollLeft - walk;
    });
  }

  // Active nav link based on current page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

});
