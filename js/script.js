/* ============================================================
   Creatix Cafe — Interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ============================================================
     MENU DATA
     ============================================================ */
  var MENU = {
    coffee: [
      { icon: 'ph-fill ph-coffee', name: 'Classic Latte', desc: 'Velvety espresso, steamed milk, a little leaf on top.', price: 4.50, tag: 'hot' },
      { icon: 'ph-fill ph-flame', name: 'Caramel Macchiato', desc: 'Vanilla, espresso, caramel drizzle. Sweet heaven.', price: 5.25, tag: 'hot' },
      { icon: 'ph ph-coffee', name: 'Espresso Doppio', desc: 'Two shots of pure magic. For the brave.', price: 3.50 },
      { icon: 'ph-fill ph-drop', name: 'Mocha Dream', desc: 'Chocolate, espresso, whipped cloud.', price: 5.00, tag: 'hot' },
      { icon: 'ph ph-snowflake', name: 'Iced Vanilla Cold Brew', desc: 'Slow-steeped 18 hours, vanilla cream foam.', price: 5.50, tag: 'new' },
      { icon: 'ph-fill ph-sun', name: 'Golden Flat White', desc: 'Honey + cinnamon flat white. Cozy in a cup.', price: 5.25 },
      { icon: 'ph ph-drop', name: 'Honey Oat Latte', desc: 'Oat milk, local honey, toasted cinnamon.', price: 5.00 },
      { icon: 'ph-fill ph-cookie', name: 'Hazelnut Mocha', desc: 'Nutty chocolate, espresso, cocoa dust.', price: 5.50, tag: 'new' }
    ],
    pastries: [
      { icon: 'ph-fill ph-moon', name: 'Butter Croissant', desc: 'Flaky, golden, 32 layers of buttery joy.', price: 3.75 },
      { icon: 'ph-fill ph-cake', name: 'Caramel Cupcake', desc: 'Salted caramel frosting, sprinkle of magic.', price: 4.25, tag: 'hot' },
      { icon: 'ph-fill ph-flower-tulip', name: 'Strawberry Danish', desc: 'Fresh berries, vanilla cream, sugar dust.', price: 4.50 },
      { icon: 'ph-fill ph-circle', name: 'Glazed Donut', desc: 'Pillow-soft, classic glaze, melts in mouth.', price: 3.25 },
      { icon: 'ph-fill ph-cookie', name: 'Choco Chip Cookie', desc: 'Warm, gooey center, crunchy edges.', price: 2.75 },
      { icon: 'ph ph-cake', name: 'Mini Apple Pie', desc: 'Cinnamon apples, lattice crust, hug inside.', price: 4.75, tag: 'new' },
      { icon: 'ph-fill ph-plant', name: 'Peach Frangipane', desc: 'Almond cream, ripe peaches, flaky base.', price: 4.50 },
      { icon: 'ph ph-cookie', name: 'Honey Walnut Scone', desc: 'Crunchy walnuts, honey glaze, buttery.', price: 3.50, tag: 'new' }
    ],
    boba: [
      { icon: 'ph-fill ph-drop', name: 'Brown Sugar Boba', desc: 'Tiger stripes, chewy pearls, milky sweet.', price: 6.00, tag: 'hot' },
      { icon: 'ph-fill ph-flower-tulip', name: 'Strawberry Milk Tea', desc: 'Real fruit, creamy milk, pop of boba.', price: 6.25 },
      { icon: 'ph-fill ph-sun', name: 'Mango Slush Boba', desc: 'Frozen mango, popping yolk, sunshine sip.', price: 6.50, tag: 'new' },
      { icon: 'ph-fill ph-leaf', name: 'Matcha Latte Boba', desc: 'Ceremonial matcha, oat milk, tapioca pearls.', price: 6.50, tag: 'veg' },
      { icon: 'ph-fill ph-moon', name: 'Coconut Taro Boba', desc: 'Taro cream, coconut jelly, dreamy purple.', price: 6.75 },
      { icon: 'ph-fill ph-waves', name: 'Ube Taro Wave', desc: 'Purple yam, taro pearls, sweet condensed.', price: 6.75, tag: 'veg' },
      { icon: 'ph ph-leaf', name: 'Yuzu Green Tea', desc: 'Citrus yuzu, jade tea, crystal boba.', price: 6.25, tag: 'new' },
      { icon: 'ph-fill ph-drop', name: 'Chocolate Boba', desc: 'Dark cocoa, milk, chewy pearls, whipped top.', price: 6.50 }
    ],
    brunch: [
      { icon: 'ph-fill ph-leaf', name: 'Avocado Toast', desc: 'Smashed avo, chili, lime, sourdough. Classic.', price: 8.50, tag: 'veg' },
      { icon: 'ph ph-cake', name: 'Fluffy Pancakes', desc: 'Stack of three, maple, berry butter.', price: 9.25, tag: 'hot' },
      { icon: 'ph-fill ph-bowl-food', name: 'Breakfast Bowl', desc: 'Eggs, beans, avocado, salsa, tortilla.', price: 10.50 },
      { icon: 'ph-fill ph-circle', name: 'Bacon Egg Bagel', desc: 'Crispy bacon, fried egg, melty cheddar.', price: 8.75 },
      { icon: 'ph ph-plant', name: 'Banana Walnut Loaf', desc: 'Toasted, buttered, with honey drizzle.', price: 5.50, tag: 'veg' },
      { icon: 'ph-fill ph-flame', name: 'Shakshuka', desc: 'Spiced tomatoes, baked eggs, crusty bread.', price: 11.00, tag: 'new' },
      { icon: 'ph-fill ph-fork-knife', name: 'Full English', desc: 'Eggs, beans, sausage, bacon, toast, tomato.', price: 12.50, tag: 'hot' },
      { icon: 'ph-fill ph-egg', name: 'Eggs Benedict', desc: 'Poached eggs, hollandaise, spinach, muffin.', price: 11.50, tag: 'new' }
    ]
  };

  var TAG_TEXT = { hot: 'Hot Pick', new: 'New', veg: 'Veggie' };

  /* ============================================================
     RENDER MENU
     ============================================================ */
  var grid = document.getElementById('menuGrid');
  var tabs = document.querySelectorAll('.tab');

  function renderMenu(cat) {
    var items = MENU[cat] || [];
    grid.innerHTML = '';
    items.forEach(function (item, i) {
      var card = document.createElement('div');
      card.className = 'menu-card';
      var tagHtml = item.tag ? '<span class="card-tag ' + item.tag + '">' + (TAG_TEXT[item.tag] || '') + '</span>' : '';
      card.innerHTML =
        '<div class="card-icon"><i class="' + item.icon + '"></i></div>' +
        '<div class="card-name">' + item.name + '</div>' +
        '<div class="card-desc">' + item.desc + '</div>' +
        '<div class="card-foot">' +
          '<span class="card-price">$' + item.price.toFixed(2) + '</span>' +
          tagHtml +
        '</div>';
      grid.appendChild(card);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      renderMenu(tab.dataset.cat);
    });
  });
  renderMenu('coffee');

  /* ============================================================
     NAVBAR — scroll state + mobile toggle + smooth offset
     ============================================================ */
  var navbar = document.getElementById('navbar');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // smooth scroll with sticky-nav offset
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = navbar.offsetHeight + 10;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ============================================================
     REVEAL ON SCROLL (IntersectionObserver)
     ============================================================ */
  var revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ============================================================
     ANIMATED COUNTERS
     ============================================================ */
  function animateCount(el) {
    var target = parseInt(el.dataset.count, 10);
    var duration = 1800;
    var start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      // easeOutCubic
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.floor(eased * target);
      el.textContent = val.toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(tick);
  }

  var counters = document.querySelectorAll('.stat-num');
  if ('IntersectionObserver' in window) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { countIO.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = parseInt(c.dataset.count, 10).toLocaleString(); });
  }

  /* ============================================================
     PARALLAX SCROLLING
     ============================================================ */
  var parallaxEls = document.querySelectorAll('[data-parallax]');
  var ticking = false;
  function onScrollParallax() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var sy = window.scrollY;
      parallaxEls.forEach(function (el) {
        var speed = parseFloat(el.dataset.parallax) || 0;
        el.style.transform = 'translate3d(0,' + (sy * speed) + 'px,0)';
      });
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScrollParallax, { passive: true });

  /* ============================================================
     BACK TO TOP BUTTON
     ============================================================ */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });
  }

  /* ============================================================
     CONTACT FORM (fake submit)
     ============================================================ */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.querySelector('#name').value.trim();
    var email = form.querySelector('#email').value.trim();
    if (!name || !email) {
      note.hidden = false;
      note.textContent = 'Please fill in your name & email';
      note.style.color = '#B33A1A';
      return;
    }
    note.hidden = false;
    note.textContent = 'Thanks, ' + name + '! We\'ll reply with love soon.';
    note.style.color = '';
    form.reset();
  });

})();
