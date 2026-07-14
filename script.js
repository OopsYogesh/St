(function(){
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============ HEADER SCROLL STATE ============ */
  var header = document.getElementById('header');
  function onScroll(){
    if(window.scrollY > 12){
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ============ MOBILE NAV TOGGLE ============ */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  navToggle.addEventListener('click', function(){
    var isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  nav.querySelectorAll('.nav-link').forEach(function(link){
    link.addEventListener('click', function(){
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ============ SCROLL REVEAL ============ */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !prefersReducedMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.15, rootMargin:'0px 0px -60px 0px'});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

  /* ============ ANIMATED COUNTERS ============ */
  var counters = document.querySelectorAll('[data-counter]');
  function animateCounter(el){
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1600;
    var start = null;

    if(prefersReducedMotion){
      el.textContent = target + suffix;
      return;
    }

    function step(ts){
      if(start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if(progress < 1){
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  if('IntersectionObserver' in window){
    var counterIO = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          animateCounter(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    }, {threshold:0.6});
    counters.forEach(function(el){ counterIO.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ============ FAQ ACCORDION ============ */
  var accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(function(item){
    var trigger = item.querySelector('.accordion-trigger');
    var panel = item.querySelector('.accordion-panel');

    trigger.addEventListener('click', function(){
      var isOpen = item.classList.contains('is-open');

      accordionItems.forEach(function(other){
        other.classList.remove('is-open');
        other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.accordion-panel').style.maxHeight = null;
      });

      if(!isOpen){
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ============ PROVINCE ROTATOR (licence card) ============ */
  var provinceRotator = document.getElementById('provinceRotator');
  if(provinceRotator){
    var provinces = ['Ontario', 'Manitoba', 'Alberta', 'British Columbia'];
    var idx = 0;
    setInterval(function(){
      idx = (idx + 1) % provinces.length;
      provinceRotator.style.opacity = '0';
      setTimeout(function(){
        provinceRotator.textContent = provinces[idx];
        provinceRotator.style.opacity = '1';
      }, 220);
    }, 2600);
    provinceRotator.style.transition = 'opacity .22s ease';
  }

  /* ============ LICENCE CARD TILT ============ */
  var cardWrap = document.querySelector('.hero-card-wrap');
  var card = document.getElementById('licenceCard');
  if(cardWrap && card && !prefersReducedMotion && window.matchMedia('(min-width: 981px)').matches){
    cardWrap.addEventListener('mousemove', function(e){
      var rect = cardWrap.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'rotateY(' + (x * -14 - 6) + 'deg) rotateX(' + (y * 10 + 3) + 'deg)';
    });
    cardWrap.addEventListener('mouseleave', function(){
      card.style.transform = '';
    });
  }

  /* ============ SMOOTH ANCHOR OFFSET (sticky header) ============ */
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      var id = link.getAttribute('href');
      if(id.length < 2) return;
      var target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      var headerHeight = header.offsetHeight + 40;
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({top: top, behavior: prefersReducedMotion ? 'auto' : 'smooth'});
    });
  });

})();