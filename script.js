

document.addEventListener('DOMContentLoaded', function() {

  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question?.addEventListener('click', function() {
      
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      
      
      item.classList.toggle('active');
    });
  });

  
  const navLinks = document.querySelectorAll('.navbar-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.navbar-links a');
  
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '-50px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

 
  const navbarTop = document.querySelector('.navbar-top');
  let lastScrollTop = 0;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbarTop?.classList.add('scrolled');
    } else {
      navbarTop?.classList.remove('scrolled');
    }
    lastScrollTop = window.scrollY;
  });

  
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      
      const existingRipple = this.querySelector('.ripple');
      if (existingRipple) {
        existingRipple.remove();
      }

      this.appendChild(ripple);
    });
  });

  
  const featureCards = document.querySelectorAll('.feature-card');
  const cardObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  featureCards.forEach(card => {
    cardObserver.observe(card);
  });

  
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.navbar-links');
  
  if (navToggle) {
    navToggle.addEventListener('click', function() {
      navMenu?.classList.toggle('active');
    });
  }

 
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navMenu?.classList.remove('active');
    });
  });

 
  const stats = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const finalValue = target.textContent;
        const numericValue = parseInt(finalValue.replace(/\D/g, ''));
        const suffix = finalValue.replace(/\d/g, '').trim();
        
        animateCounter(target, numericValue, suffix);
        statObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => {
    statObserver.observe(stat);
  });

  function animateCounter(element, finalValue, suffix) {
    let currentValue = 0;
    const duration = 1000; // 1 second
    const increment = finalValue / (duration / 16); // ~60fps

    const counter = setInterval(() => {
      currentValue += increment;
      if (currentValue >= finalValue) {
        element.textContent = finalValue.toLocaleString() + suffix;
        clearInterval(counter);
      } else {
        element.textContent = Math.floor(currentValue).toLocaleString() + suffix;
      }
    }, 16);
  }

  
  const style = document.createElement('style');
  style.innerHTML = `
    .btn .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s ease-out;
      pointer-events: none;
    }

    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);

  
  if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  
  const body = document.body;
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = 'unset';
      }
    });
  }

  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
      navMenu.classList.remove('active');
      body.style.overflow = 'unset';
    }
  });

  console.log('Landing page scripts loaded successfully!');
});
