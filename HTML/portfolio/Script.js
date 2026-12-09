(function () {

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


  // ===== 1. MOBILE MENU =====
  var tg = document.querySelector('.nav-toggle'), links = document.querySelector('.nav-links');

  if (tg) {
    tg.addEventListener('click', function () {
      var open = links.classList.toggle('open');   
      tg.setAttribute('aria-expanded', open);
    });
  }


  // ===== 2. MENU BAR VAR SHADOW =====
  var header = document.querySelector('header');

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  onScroll();
  window.addEventListener('scroll', onScroll);


  // ===== 3. SCROLL ANIMATION + SKILL BARS =====
  var items = document.querySelectorAll('.reveal, .bar');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {                  // screen var ala ka?
          e.target.classList.add('show');
          if (e.target.classList.contains('bar')) {
            countPercent(e.target);             
          }
          io.unobserve(e.target);                
        }
      });
    }, { threshold: 0.15 });                   

    items.forEach(function (el) { io.observe(el); });

    if (!reduce) {
      document.querySelectorAll('.bar').forEach(function (bar) {
        bar.previousElementSibling.lastElementChild.textContent = '0%';
      });
    }
  } else {
    items.forEach(function (el) { el.classList.add('show'); });
  }


  // NAVIN: Skill chi percentage 0 pasun ti paryant vadhavto (Skills page)
  function countPercent(bar) {
    if (reduce) return;                        

    var label = bar.previousElementSibling.lastElementChild; 
    var end = parseInt(bar.style.getPropertyValue('--w')); 
    var now = 0;

    var timer = setInterval(function () {
      now++;
      label.textContent = now + '%';
      if (now >= end) { clearInterval(timer); }
    }, 1400 / end);                              
  }


  // ===== 4. TYPING EFFECT (Home page) =====
  var ty = document.querySelector('.typing');

  if (ty) {
    var roles = ty.getAttribute('data-roles').split('|');  
    var i = 0;      
    var j = 0;     
    var del = false;  

    if (reduce) {
      ty.textContent = roles[0];                
    } else {
      (function tick() {
        var w = roles[i];
        ty.textContent = w.substring(0, j);      
        if (!del && j < w.length) {              
          j++;
          setTimeout(tick, 90);
        } else if (!del) {                     
          del = true;
          setTimeout(tick, 1400);
        } else if (j > 0) {                      
          j--;
          setTimeout(tick, 45);
        } else {                              
          del = false;
          i = (i + 1) % roles.length;
          setTimeout(tick, 300);
        }
      })();
    }
  }


  // ===== 5. NUMBER COUNTER (Home page) =====
  var counters = document.querySelectorAll('.count');

  function run(el) {
    var end = +el.getAttribute('data-count');

    if (reduce) {
      el.textContent = end + '+';
      return;
    }

    var start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1200, 1);   // p = 0 pasun 1 (1.2 second)
      el.textContent = Math.floor(p * end) + (p === 1 ? '+' : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          run(e.target);
          co.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(run);
  }


  // ===== 6. SCROLL PROGRESS LINE (NAVIN) =====
  var progress = document.querySelector('.progress');

  function updateProgress() {
    var total = document.documentElement.scrollHeight - window.innerHeight;  // kiti scroll karta yeil
    var percent = total > 0 ? (window.scrollY / total) * 100 : 0;
    progress.style.width = percent + '%';
  }
  updateProgress();
  window.addEventListener('scroll', updateProgress);


  // ===== 7. BACK TO TOP BUTTON (NAVIN) =====
  var toTop = document.querySelector('.to-top');

  function showToTop() {
    toTop.classList.toggle('visible', window.scrollY > 400);
  }
  showToTop();
  window.addEventListener('scroll', showToTop);

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0 });                 // smooth scroll CSS (html) madhun yeto
  });

})();