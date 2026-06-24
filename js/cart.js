/* ============================================================
   Creatix Cafe — Cart & Checkout System
   LocalStorage-backed, premium feel
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'creatix_cart';

  /* ============================================================
     MENU DATA (mirrors script.js)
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

  /* ============================================================
     STATE
     ============================================================ */
  var cart = [];
  var modalQty = 1;
  var currentItem = null;

  /* ============================================================
     DOM REFERENCES
     ============================================================ */
  var itemModal = document.getElementById('itemModal');
  var modalClose = document.getElementById('modalClose');
  var modalEmoji = document.getElementById('modalEmoji');
  var modalName = document.getElementById('modalName');
  var modalDesc = document.getElementById('modalDesc');
  var modalPrice = document.getElementById('modalPrice');
  var qtyMinus = document.getElementById('qtyMinus');
  var qtyPlus = document.getElementById('qtyPlus');
  var qtyValue = document.getElementById('qtyValue');
  var modalAddBtn = document.getElementById('modalAddBtn');

  var floatingCart = document.getElementById('floatingCart');
  var cartBadge = document.getElementById('cartBadge');
  var cartOverlay = document.getElementById('cartOverlay');
  var cartClose = document.getElementById('cartClose');
  var cartView = document.getElementById('cartView');
  var cartItems = document.getElementById('cartItems');
  var cartEmpty = document.getElementById('cartEmpty');
  var cartSummary = document.getElementById('cartSummary');
  var summaryCount = document.getElementById('summaryCount');
  var summaryTotal = document.getElementById('summaryTotal');
  var checkoutBtn = document.getElementById('checkoutBtn');
  var clearCartBtn = document.getElementById('clearCartBtn');
  var emptyMenuBtn = document.getElementById('emptyMenuBtn');

  var checkoutView = document.getElementById('checkoutView');
  var backToCart = document.getElementById('backToCart');
  var checkoutItems = document.getElementById('checkoutItems');
  var checkoutTotal = document.getElementById('checkoutTotal');
  var checkoutForm = document.getElementById('checkoutForm');

  var successView = document.getElementById('successView');
  var successMenuBtn = document.getElementById('successMenuBtn');
  var successNewBtn = document.getElementById('successNewBtn');

  /* ============================================================
     LOCALSTORAGE
     ============================================================ */
  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) { /* storage full or disabled */ }
  }

  function loadCart() {
    try {
      var data = localStorage.getItem(STORAGE_KEY);
      if (data) cart = JSON.parse(data);
    } catch (e) {
      cart = [];
    }
  }

  /* ============================================================
     CART OPERATIONS
     ============================================================ */
  function addToCart(item, qty) {
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].name === item.name) {
        existing = cart[i];
        break;
      }
    }
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        icon: item.icon,
        name: item.name,
        price: item.price,
        qty: qty
      });
    }
    saveCart();
    updateBadge();
    renderCartItems();
    renderCheckoutItems();
  }

  function updateQty(index, delta) {
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    updateBadge();
    renderCartItems();
    renderCheckoutItems();
  }

  function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateBadge();
    renderCartItems();
    renderCheckoutItems();
  }

  function clearCart() {
    cart = [];
    saveCart();
    updateBadge();
    renderCartItems();
    renderCheckoutItems();
  }

  function getCartTotal() {
    var total = 0;
    cart.forEach(function (item) {
      total += item.price * item.qty;
    });
    return total;
  }

  function getCartCount() {
    var count = 0;
    cart.forEach(function (item) {
      count += item.qty;
    });
    return count;
  }

  /* ============================================================
     BADGE
     ============================================================ */
  function updateBadge() {
    var count = getCartCount();
    cartBadge.textContent = count;
    if (count > 0) {
      cartBadge.classList.add('visible');
      cartBadge.classList.remove('pop');
      void cartBadge.offsetWidth; /* reflow to restart animation */
      cartBadge.classList.add('pop');
    } else {
      cartBadge.classList.remove('visible');
    }
  }

  /* ============================================================
     ITEM MODAL
     ============================================================ */
  function openModal(item) {
    currentItem = item;
    modalQty = 1;
    modalEmoji.innerHTML = '<i class="' + item.icon + '"></i>';
    modalName.textContent = item.name;
    modalDesc.textContent = item.desc;
    modalPrice.textContent = '$' + item.price.toFixed(2);
    qtyValue.textContent = modalQty;
    itemModal.classList.add('open');
    itemModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    itemModal.classList.remove('open');
    itemModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentItem = null;
  }

  qtyMinus.addEventListener('click', function () {
    if (modalQty > 1) {
      modalQty--;
      qtyValue.textContent = modalQty;
    }
  });

  qtyPlus.addEventListener('click', function () {
    if (modalQty < 20) {
      modalQty++;
      qtyValue.textContent = modalQty;
    }
  });

  modalAddBtn.addEventListener('click', function () {
    if (currentItem) {
      addToCart(currentItem, modalQty);
      closeModal();
    }
  });

  modalClose.addEventListener('click', closeModal);

  itemModal.addEventListener('click', function (e) {
    if (e.target === itemModal) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (itemModal.classList.contains('open')) closeModal();
      else if (cartOverlay.classList.contains('open')) closeCart();
    }
  });

  /* ============================================================
     MENU CARD CLICK HANDLERS
     ============================================================ */
  function attachCardListeners() {
    var grid = document.getElementById('menuGrid');
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.menu-card');
      if (!card) return;
      var nameEl = card.querySelector('.card-name');
      if (!nameEl) return;
      var name = nameEl.textContent;
      var allItems = [].concat(
        MENU.coffee, MENU.pastries, MENU.boba, MENU.brunch
      );
      var found = null;
      for (var i = 0; i < allItems.length; i++) {
        if (allItems[i].name === name) {
          found = allItems[i];
          break;
        }
      }
      if (found) openModal(found);
    });
  }

  /* ============================================================
     CART PAGE — RENDER ITEMS
     ============================================================ */
  function renderCartItems() {
    cartItems.innerHTML = '';
    if (cart.length === 0) {
      cartEmpty.classList.remove('hidden');
      cartSummary.classList.add('hidden');
      return;
    }
    cartEmpty.classList.add('hidden');
    cartSummary.classList.remove('hidden');

    cart.forEach(function (item, i) {
      var row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML =
        '<span class="cart-item-icon"><i class="' + item.icon + '"></i></span>' +
        '<div class="cart-item-info">' +
          '<div class="cart-item-name">' + item.name + '</div>' +
          '<div class="cart-item-price">$' + item.price.toFixed(2) + '</div>' +
        '</div>' +
        '<div class="cart-item-qty">' +
          '<button class="cart-qty-btn" data-action="minus" data-index="' + i + '" aria-label="Decrease">&minus;</button>' +
          '<span class="cart-qty-val">' + item.qty + '</span>' +
          '<button class="cart-qty-btn" data-action="plus" data-index="' + i + '" aria-label="Increase">&plus;</button>' +
        '</div>' +
        '<span class="cart-item-subtotal">$' + (item.price * item.qty).toFixed(2) + '</span>' +
        '<button class="cart-item-remove" data-index="' + i + '" aria-label="Remove">&times;</button>';
      cartItems.appendChild(row);
    });

    summaryCount.textContent = getCartCount();
    summaryTotal.textContent = '$' + getCartTotal().toFixed(2);
  }

  /* ============================================================
     CART PAGE — EVENT DELEGATION
     ============================================================ */
  cartItems.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (btn) {
      var idx = parseInt(btn.dataset.index, 10);
      var action = btn.dataset.action;
      if (action === 'minus') updateQty(idx, -1);
      else if (action === 'plus') updateQty(idx, 1);
      return;
    }
    var removeBtn = e.target.closest('.cart-item-remove');
    if (removeBtn) {
      var ri = parseInt(removeBtn.dataset.index, 10);
      var row = removeBtn.closest('.cart-item');
      if (row) {
        row.style.transition = 'all 0.3s var(--ease)';
        row.style.opacity = '0';
        row.style.transform = 'translateX(40px)';
        setTimeout(function () { removeItem(ri); }, 300);
      } else {
        removeItem(ri);
      }
    }
  });

  /* ============================================================
     CHECKOUT VIEW — RENDER ITEMS
     ============================================================ */
  function renderCheckoutItems() {
    checkoutItems.innerHTML = '';
    cart.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'checkout-item';
      row.innerHTML =
        '<div class="checkout-item-left">' +
          '<span class="checkout-item-icon"><i class="' + item.icon + '"></i></span>' +
          '<span class="checkout-item-name">' + item.name + '</span>' +
          '<span class="checkout-item-qty">x' + item.qty + '</span>' +
        '</div>' +
        '<span class="checkout-item-price">$' + (item.price * item.qty).toFixed(2) + '</span>';
      checkoutItems.appendChild(row);
    });
    checkoutTotal.textContent = '$' + getCartTotal().toFixed(2);
  }

  /* ============================================================
     CART PAGE — OPEN / CLOSE
     ============================================================ */
  function openCart() {
    renderCartItems();
    renderCheckoutItems();
    showView('cart');
    cartOverlay.classList.add('open');
    cartOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartOverlay.classList.remove('open');
    cartOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function showView(view) {
    cartView.classList.add('hidden');
    checkoutView.classList.add('hidden');
    successView.classList.add('hidden');
    if (view === 'cart') cartView.classList.remove('hidden');
    else if (view === 'checkout') checkoutView.classList.remove('hidden');
    else if (view === 'success') successView.classList.remove('hidden');
  }

  floatingCart.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', function (e) {
    if (e.target === cartOverlay) closeCart();
  });

  emptyMenuBtn.addEventListener('click', function () {
    closeCart();
    var menuSection = document.getElementById('menu');
    if (menuSection) {
      var offset = document.getElementById('navbar').offsetHeight + 10;
      var top = menuSection.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });

  clearCartBtn.addEventListener('click', function () {
    if (cart.length === 0) return;
    clearCart();
  });

  /* ============================================================
     CHECKOUT FLOW
     ============================================================ */
  checkoutBtn.addEventListener('click', function () {
    renderCheckoutItems();
    showView('checkout');
  });

  backToCart.addEventListener('click', function () {
    showView('cart');
  });

  checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('checkoutName');
    var phone = document.getElementById('checkoutPhone');
    var email = document.getElementById('checkoutEmail');
    var address = document.getElementById('checkoutAddress');
    var notes = document.getElementById('checkoutNotes');

    /* Clear previous errors */
    [name, phone, email, address].forEach(function (f) {
      f.classList.remove('error');
      var errEl = f.parentElement.querySelector('.field-error');
      if (errEl) errEl.classList.remove('visible');
    });

    var valid = true;

    if (!name.value.trim()) {
      name.classList.add('error');
      showError(name, 'Please enter your name');
      valid = false;
    }
    if (!phone.value.trim()) {
      phone.classList.add('error');
      showError(phone, 'Please enter your phone');
      valid = false;
    }
    if (!email.value.trim() || !email.value.includes('@')) {
      email.classList.add('error');
      showError(email, 'Please enter a valid email');
      valid = false;
    }
    if (!address.value.trim()) {
      address.classList.add('error');
      showError(address, 'Please enter your address');
      valid = false;
    }

    if (!valid) return;

    /* Success! */
    showView('success');
    clearCart();
    checkoutForm.reset();
  });

  function showError(input, msg) {
    var field = input.parentElement;
    var errEl = field.querySelector('.field-error');
    if (!errEl) {
      errEl = document.createElement('p');
      errEl.className = 'field-error';
      field.appendChild(errEl);
    }
    errEl.textContent = msg;
    errEl.classList.add('visible');
  }

  /* ============================================================
     SUCCESS BUTTONS
     ============================================================ */
  successMenuBtn.addEventListener('click', function () {
    closeCart();
    var menuSection = document.getElementById('menu');
    if (menuSection) {
      var offset = document.getElementById('navbar').offsetHeight + 10;
      var top = menuSection.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });

  successNewBtn.addEventListener('click', function () {
    closeCart();
  });

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    loadCart();
    updateBadge();
    renderCartItems();
    renderCheckoutItems();
    attachCardListeners();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
