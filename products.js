// Products & Services page (products.html).
// ============================================================
//  EDIT HERE: sales tax rate and the product list.
//  TAX_RATE is a decimal: 0.09 means 9%. Set it to your real rate.
//  Prices are BEFORE tax, in whole dollars. Tax is added only in the
//  order total at the bottom, and only on items with taxable: true.
//  image: photo file name, in the same folder as this file.
//  Until it exists, a placeholder box is shown.
// ============================================================
var TAX_RATE = 0.076;           // 7.6% Pahrump, NV 89041 (Nevada 4.6% + Nye County 3%)
var KEYCHAIN_THRESHOLD = 10000; // orders this size or larger get a numbered keychain

// taxable: true = product (sales tax added at checkout), false = service (no tax)
var CATEGORIES = [
  {
    id: 'collectibles',
    title: 'Star Trek Collectibles',
    blurb: 'Factory-sealed Magic: The Gathering | Star Trek products.',
    items: [
      { id: 'collector-booster-box', name: 'Collector Booster Box',
        detail: 'Sealed box of 12 Collector Boosters.',
        price: 2000, taxable: true, image: 'product-collector-booster-box.jpg' },
      { id: 'collector-commander-set', name: 'Collector Commander Decks, Set of 4',
        detail: "All four Commander Deck Collector's Editions: We Are the Borg, Klingon Fury, Landing Party, and Federation Fleet.",
        price: 2000, taxable: true, image: 'product-collector-commander.jpg' },
      { id: 'collector-commander-single', name: 'Collector Commander Deck, Single',
        detail: "Pick ONE Collector's Edition deck only; you do not get all 4. Write your choice (We Are the Borg, Klingon Fury, Landing Party, or Federation Fleet) in the Cash App note.",
        price: 1200, taxable: true, image: 'product-collector-commander.jpg' },
      { id: 'play-booster-box', name: 'Play Booster Box',
        detail: 'Sealed box of 30 Play Boosters.',
        price: 1200, taxable: true, image: 'product-play-booster-box.jpg' },
      { id: 'commander-set', name: 'Commander Decks, Set of 4',
        detail: 'All four regular Commander Decks: We Are the Borg, Klingon Fury, Landing Party, and Federation Fleet.',
        price: 1500, taxable: true, image: 'product-commander.jpg' },
      { id: 'commander-single', name: 'Commander Deck, Single',
        detail: 'Pick ONE regular deck only; you do not get all 4. Write your choice (We Are the Borg, Klingon Fury, Landing Party, or Federation Fleet) in the Cash App note.',
        price: 1100, taxable: true, image: 'product-commander.jpg' }
    ]
  },
  {
    id: 'hardware',
    title: 'Computer Hardware',
    blurb: 'Professional workstations from my inventory.',
    items: [
      { id: 'dell-5810', name: 'Dell Precision Tower 5810',
        detail: 'Dell Precision Tower 5810 workstation.',
        price: 5000, taxable: true, image: 'product-dell-5810.jpg' },
      { id: 'dell-7810', name: 'Dell Precision Tower 7810',
        detail: 'Dell Precision Tower 7810 dual-processor workstation.',
        price: 7000, taxable: true, image: 'product-dell-7810.jpg' }
    ]
  },
  {
    id: 'services',
    title: 'Computer Services',
    blurb: 'Direct help from me, by phone or video.',
    items: [
      { id: 'tech-advice-hour', name: 'Computer Technical Advice, 1 Hour',
        detail: 'One hour of computer technical advice or service. Minimum donation $1,000 per hour.',
        price: 1000, taxable: false, image: 'product-tech-support.jpg' }
    ]
  }
];

// ============================================================
//  Nothing below needs editing.
// ============================================================
(function () {
  var qty = {};

  function money(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var taxPct = (TAX_RATE * 100).toLocaleString('en-US', { maximumFractionDigits: 3 }) + '%';
  document.querySelectorAll('.tax-rate').forEach(function (s) { s.textContent = taxPct; });

  var root = document.getElementById('catalog');
  var tabs = document.getElementById('cat-tabs');

  CATEGORIES.forEach(function (cat) {
    var link = el('a', 'tab', cat.title);
    link.href = '#' + cat.id;
    tabs.appendChild(link);

    var sec = el('section', 'cat');
    sec.id = cat.id;
    sec.appendChild(el('h2', null, cat.title));
    sec.appendChild(el('p', 'cat-blurb', cat.blurb));
    var grid = el('div', 'grid');

    cat.items.forEach(function (item) {
      var card = el('article', 'product');

      var img = el('img', 'product-img');
      img.alt = item.name;
      img.loading = 'lazy';
      img.src = item.image;
      img.addEventListener('error', function () {
        var ph = el('div', 'product-img placeholder', 'Photo coming soon');
        img.replaceWith(ph);
      });
      card.appendChild(img);

      card.appendChild(el('h3', null, item.name));
      card.appendChild(el('p', 'detail', item.detail));

      var prices = el('div', 'prices');
      prices.appendChild(el('span', 'price-tax', money(item.price)));
      if (!item.taxable) prices.appendChild(el('span', 'price-pre', 'per hour'));
      card.appendChild(prices);

      {
        var label = el('label', 'qty');
        label.appendChild(document.createTextNode(item.taxable ? 'Quantity ' : 'Hours '));
        var input = el('input');
        input.type = 'number';
        input.min = '0';
        input.max = '99';
        input.step = '1';
        input.value = '0';
        input.inputMode = 'numeric';
        input.setAttribute('aria-label', 'Quantity of ' + item.name);
        input.addEventListener('input', function () {
          var v = Math.max(0, Math.min(99, parseInt(input.value, 10) || 0));
          qty[item.id] = { item: item, n: v };
          update();
        });
        label.appendChild(input);
        card.appendChild(label);
      }
      grid.appendChild(card);
    });

    sec.appendChild(grid);
    root.appendChild(sec);
  });

  var out = {
    sub: document.getElementById('t-sub'),
    tax: document.getElementById('t-tax'),
    svc: document.getElementById('t-svc'),
    total: document.getElementById('t-total'),
    note: document.getElementById('order-note'),
    gift: document.getElementById('keychain-msg'),
    copy: document.getElementById('copy-note'),
    email: document.getElementById('email'),
    email2: document.getElementById('email2'),
    emailErr: document.getElementById('email-error'),
    copied: document.getElementById('copied')
  };

  function update() {
    var goods = 0, services = 0;
    var lines = [];
    Object.keys(qty).forEach(function (k) {
      var q = qty[k];
      if (q.n > 0) {
        if (q.item.taxable) goods += q.item.price * q.n;
        else services += q.item.price * q.n;
        lines.push(q.n + ' x ' + q.item.name);
      }
    });
    var tax = Math.round(goods * TAX_RATE * 100) / 100;
    var total = goods + tax + services;
    out.sub.textContent = money(goods);
    out.tax.textContent = money(tax);
    out.svc.textContent = money(services);
    out.total.textContent = money(total);
    out.gift.hidden = (goods + services) < KEYCHAIN_THRESHOLD;
    var email = out.email.value.trim();
    out.note.value = lines.length
      ? 'Order: ' + lines.join('; ') + '. Total ' + money(total) + '.' +
        (email ? ' Email: ' + email + '.' : '') + ' Ship to: '
      : '';
  }

  // Email: simple format check (something@something.something), max 254
  // characters, and both boxes must match. Nothing is sent anywhere; the
  // address only goes into the Cash App note the buyer copies.
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function emailProblem() {
    var a = out.email.value.trim(), b = out.email2.value.trim();
    if (!a) return 'Please enter your email address.';
    if (a.length > 254 || !EMAIL_RE.test(a)) return 'Please enter a valid email address, like name@example.com.';
    if (a.toLowerCase() !== b.toLowerCase()) return 'The two email addresses do not match.';
    return '';
  }
  function showEmailProblem(msg) {
    out.emailErr.textContent = msg;
    out.emailErr.hidden = !msg;
  }
  [out.email, out.email2].forEach(function (box) {
    box.addEventListener('input', function () {
      if (!out.emailErr.hidden) showEmailProblem(emailProblem());
      update();
    });
  });

  out.copy.addEventListener('click', function () {
    if (!out.note.value) {
      showEmailProblem('Please choose at least one item first.');
      return;
    }
    var problem = emailProblem();
    showEmailProblem(problem);
    if (problem) return;
    out.note.select();
    var done = function () { out.copied.hidden = false; setTimeout(function () { out.copied.hidden = true; }, 2500); };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(out.note.value).then(done, function () { document.execCommand('copy'); done(); });
    } else {
      document.execCommand('copy');
      done();
    }
  });

  update();
})();
