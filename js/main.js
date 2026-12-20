/* Govind Solar: site behaviour. No libraries. */
(function () {
  'use strict';

  var WA_NUMBER = '918504985111';
  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var touchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  var supportsIO = 'IntersectionObserver' in window;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function clamp(n, min, max) { return Math.min(max, Math.max(min, n)); }
  function el(tag, className, text) {
    var node = doc.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function icon(id, extraClass) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = doc.createElementNS(ns, 'svg');
    var use = doc.createElementNS(ns, 'use');
    svg.setAttribute('class', 'icon' + (extraClass ? ' ' + extraClass : ''));
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }
  function scrollBehaviour() { return reduceMotion.matches ? 'auto' : 'smooth'; }

  /* ---------- WhatsApp ---------- */
  function waUrl(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function openWhatsApp(message) {
    var url = waUrl(message);
    if (touchDevice) {
      window.location.href = url;
      return;
    }
    var win = window.open(url, '_blank');
    if (win) {
      try { win.opener = null; } catch (err) { /* cross-origin: nothing to clear */ }
    } else {
      window.location.href = url;
    }
  }

  // On phones, open WhatsApp and Google Maps in the same tab so they hand straight over to the app.
  if (touchDevice) {
    $$('a[href^="https://wa.me/"], a[href^="https://maps.app.goo.gl/"]').forEach(function (a) { a.removeAttribute('target'); });
  }

  /* ---------- Toast ---------- */
  var toastEl = doc.getElementById('toast');
  var toastTimer = 0;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 4500);
  }

  /* ---------- Header ---------- */
  var header = doc.getElementById('siteHeader');
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  /* ---------- Floating contact: mobile bar and WhatsApp button ---------- */
  var mobileBar = doc.getElementById('mobileBar');
  var waFloat = $('.wa-float');
  var floatState = { heroActionsGone: false, quoteVisible: true, contactVisible: false, footerEndVisible: false, fieldFocused: false };

  function updateFloating() {
    var drawerOpen = drawer && !drawer.hidden;
    var showBar = floatState.heroActionsGone && !floatState.quoteVisible && !floatState.contactVisible &&
      !floatState.fieldFocused && !drawerOpen;
    if (mobileBar) mobileBar.classList.toggle('is-visible', showBar);
    if (waFloat) {
      waFloat.classList.toggle('is-hidden',
        floatState.quoteVisible || floatState.contactVisible || floatState.footerEndVisible || drawerOpen);
    }
  }

  /* ---------- Drawer menu ---------- */
  var drawer = doc.getElementById('drawer');
  var menuToggle = doc.getElementById('menuToggle');
  var drawerClose = doc.getElementById('drawerClose');
  var drawerTimer = 0;
  var drawerReturnFocus = null;
  var inertTargets = [doc.getElementById('main'), header, $('.site-footer'), mobileBar, waFloat];

  function setPageInert(on) {
    if (!('inert' in HTMLElement.prototype)) return;
    inertTargets.forEach(function (node) { if (node) node.inert = on; });
  }

  function focusableIn(container) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter(function (node) { return node.offsetWidth > 0 || node.offsetHeight > 0; });
  }

  function drawerKeys(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDrawer(true);
      return;
    }
    if (event.key !== 'Tab') return;
    var items = focusableIn(drawer);
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && doc.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && doc.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openDrawer() {
    clearTimeout(drawerTimer);
    drawerReturnFocus = doc.activeElement;
    drawer.hidden = false;
    void drawer.offsetWidth; // start the slide-in from the closed position
    drawer.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    root.classList.add('no-scroll');
    setPageInert(true);
    doc.addEventListener('keydown', drawerKeys);
    drawerClose.focus();
    updateFloating();
  }

  function closeDrawer(returnFocus) {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    root.classList.remove('no-scroll');
    setPageInert(false);
    doc.removeEventListener('keydown', drawerKeys);
    drawerTimer = setTimeout(function () {
      drawer.hidden = true;
      updateFloating();
    }, reduceMotion.matches ? 0 : 460);
    if (returnFocus && drawerReturnFocus && drawerReturnFocus.focus) drawerReturnFocus.focus();
  }

  if (drawer && menuToggle && drawerClose) {
    menuToggle.addEventListener('click', function () {
      if (drawer.hidden) openDrawer(); else closeDrawer(true);
    });
    drawerClose.addEventListener('click', function () { closeDrawer(true); });
    drawer.addEventListener('click', function (event) {
      if (event.target === drawer) {
        closeDrawer(true);
        return;
      }
      if (event.target.closest('a')) closeDrawer(false);
    });
    var wideScreen = window.matchMedia('(min-width: 1024px)');
    var onWide = function () { if (wideScreen.matches) closeDrawer(false); };
    if (wideScreen.addEventListener) wideScreen.addEventListener('change', onWide); else wideScreen.addListener(onWide);
  }

  /* ---------- Lead forms ---------- */
  var MESSAGES = {
    name: 'Please enter your name.',
    phone: 'Please enter a valid 10-digit mobile number.',
    city: 'Please enter your city.',
    requirement: 'Please choose your solar requirement.',
    message: 'Please tell us a little about your requirement.'
  };

  function validPhone(raw) {
    var value = raw.replace(/[\s\-().]/g, '');
    if (/^\+(?!91)/.test(value)) return /^\+\d{8,15}$/.test(value); // an international number
    value = value.replace(/^\+?91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
    return /^\d{10}$/.test(value);
  }

  function problemWith(field) {
    var value = field.value.trim();
    switch (field.name) {
      case 'name': return value.length >= 2 ? '' : MESSAGES.name;
      case 'phone': return validPhone(value) ? '' : MESSAGES.phone;
      case 'city': return value.length >= 2 ? '' : MESSAGES.city;
      case 'requirement': return value ? '' : MESSAGES.requirement;
      case 'message': return value.length >= 5 ? '' : MESSAGES.message;
      default: return '';
    }
  }

  function errorNode(field) { return doc.getElementById(field.id + '-error'); }

  function showError(field, message) {
    var node = errorNode(field);
    field.setAttribute('aria-invalid', 'true');
    if (node) {
      node.textContent = message;
      node.hidden = false;
      field.setAttribute('aria-describedby', node.id);
    }
  }

  function clearError(field) {
    var node = errorNode(field);
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    if (node) {
      node.textContent = '';
      node.hidden = true;
    }
  }

  function check(field) {
    var message = problemWith(field);
    if (message) showError(field, message); else clearError(field);
    return !message;
  }

  $$('.lead-form').forEach(function (form) {
    form.setAttribute('novalidate', '');
    var fields = $$('input, select, textarea', form);

    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.value.trim() || field.getAttribute('aria-invalid')) check(field);
      });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid')) check(field);
      });
      field.addEventListener('change', function () {
        if (field.tagName === 'SELECT') check(field);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstBad = null;
      fields.forEach(function (field) {
        if (!check(field) && !firstBad) firstBad = field;
      });
      if (firstBad) {
        firstBad.focus();
        return;
      }
      var value = function (name) {
        var field = form.elements[name];
        return field ? field.value.trim() : '';
      };
      var lines = ['Hello Govind Solar,', '', 'Name: ' + value('name'), 'Phone: ' + value('phone')];
      if (value('city')) lines.push('City: ' + value('city'));
      if (value('requirement')) lines.push('Requirement: ' + value('requirement'));
      if (value('message')) lines.push('Message: ' + value('message'));
      openWhatsApp(lines.join('\n'));
      toast('Opening WhatsApp with your details. Press Send to share them.');
    });
  });

  /* ---------- Jump to a form ---------- */
  var quote = doc.getElementById('quote');
  var leadType = doc.getElementById('leadType');
  var heroFormTitle = $('#quote .form-card__title');
  var contactPanel = doc.getElementById('contactForm');
  var contactTitle = $('#contactForm .contact__panel-title');
  if (heroFormTitle) heroFormTitle.setAttribute('tabindex', '-1');
  if (contactTitle) contactTitle.setAttribute('tabindex', '-1');

  function bringIntoView(target, form, title) {
    target.scrollIntoView({ behavior: scrollBehaviour(), block: 'start' });
    var firstEmpty = $$('input, select, textarea', form).filter(function (f) { return !f.value.trim(); })[0];
    // On phones, focusing a field would pop the keyboard over the form, so move focus to the heading.
    var focusTarget = touchDevice || !firstEmpty ? title : firstEmpty;
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }

  doc.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-requirement], [data-focus-form]');
    if (!trigger || !quote) return;
    event.preventDefault();
    var requirement = trigger.getAttribute('data-requirement');
    if (requirement && leadType) {
      leadType.value = requirement;
      clearError(leadType);
    }
    bringIntoView(quote, doc.getElementById('heroForm'), heroFormTitle);
  });

  /* ---------- Estimator ---------- */
  var est = {
    billNum: doc.getElementById('estBillNum'),
    bill: doc.getElementById('estBill'),
    tariff: doc.getElementById('estTariff'),
    area: doc.getElementById('estArea'),
    size: doc.getElementById('outSize'),
    sizeRange: doc.getElementById('outSizeRange'),
    save: doc.getElementById('outSave'),
    saveNote: doc.getElementById('outSaveNote'),
    gen: doc.getElementById('outGen'),
    roof: doc.getElementById('outRoof'),
    units: doc.getElementById('outUnits'),
    cap: doc.getElementById('estCap'),
    announce: doc.getElementById('estAnnounce'),
    whatsapp: doc.getElementById('estWhatsApp'),
    book: doc.getElementById('estBook'),
    chips: $$('[data-bill]')
  };

  var ASSUMED_YIELD = 4.0; // units per kW per day used for the size
  var YIELD_LOW = 3.5;
  var YIELD_HIGH = 4.5;
  var SQFT_PER_KW = 100;
  var DAYS = 30;
  var BILL_MIN = 500;
  var BILL_MAX = 100000;
  var inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
  var lastResult = null;
  var announceTimer = 0;
  var sizeAnimation = 0;

  function roundHalf(x) { return Math.round(x * 2) / 2; }
  function floorHalf(x) { return Math.floor(x * 2) / 2; }
  function round10(x) { return Math.round(x / 10) * 10; }
  function kw(x) { return x % 1 === 0 ? String(x) : x.toFixed(1); }
  function rupees(x) { return '₹' + inr.format(x); }
  function numberFrom(input) {
    var n = parseFloat(String(input.value).replace(/,/g, ''));
    return isFinite(n) ? n : NaN;
  }

  function readInputs() {
    var bill = numberFrom(est.billNum);
    if (!(bill > 0)) bill = numberFrom(est.bill);
    bill = clamp(bill, BILL_MIN, BILL_MAX);
    var tariff = numberFrom(est.tariff);
    if (!(tariff >= 2 && tariff <= 20)) tariff = 7;
    var area = numberFrom(est.area);
    if (!(area > 0)) area = 0;
    return { bill: bill, tariff: tariff, area: area };
  }

  function calculate(input) {
    var units = input.bill / input.tariff;
    var size = Math.max(1, roundHalf(units / (ASSUMED_YIELD * DAYS)));
    var low = Math.max(1, roundHalf(units / (YIELD_HIGH * DAYS)));
    var high = Math.max(1, roundHalf(units / (YIELD_LOW * DAYS)));
    var roofCap = null;
    var tooSmall = false;
    var capped = false;
    if (input.area) {
      roofCap = floorHalf(input.area / SQFT_PER_KW);
      if (roofCap < 1) {
        tooSmall = true;
      } else {
        if (size > roofCap) { size = roofCap; capped = true; }
        low = Math.min(low, roofCap);
        high = Math.min(high, roofCap);
      }
    }
    var genLow = size * YIELD_LOW * DAYS;
    var genHigh = size * YIELD_HIGH * DAYS;
    return {
      bill: input.bill,
      tariff: input.tariff,
      area: input.area,
      units: units,
      size: size,
      low: low,
      high: high,
      genLow: round10(genLow),
      genHigh: round10(genHigh),
      saveLow: round10(Math.min(genLow, units) * input.tariff),
      saveHigh: round10(Math.min(genHigh, units) * input.tariff),
      roof: size * SQFT_PER_KW,
      roofCap: roofCap,
      capped: capped,
      tooSmall: tooSmall
    };
  }

  function animateSize(from, to) {
    cancelAnimationFrame(sizeAnimation);
    if (reduceMotion.matches || from === to || !isFinite(from)) {
      est.size.textContent = kw(to);
      return;
    }
    var start = performance.now();
    var duration = 450;
    function frame(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      var value = from + (to - from) * eased;
      est.size.textContent = t < 1 ? value.toFixed(1).replace(/\.0$/, '') : kw(to);
      if (t < 1) sizeAnimation = requestAnimationFrame(frame);
    }
    sizeAnimation = requestAnimationFrame(frame);
  }

  function estimateMessage(r) {
    var lines = [
      'Hello Govind Solar,',
      '',
      'I used the solar estimator on your website:',
      'Monthly bill: ' + rupees(r.bill),
      'Rate per unit: ₹' + r.tariff
    ];
    if (r.area) lines.push('Shadow-free roof area: ' + inr.format(r.area) + ' sq ft');
    lines.push('Suggested system size: about ' + kw(r.size) + ' kW' +
      (r.low === r.high ? '' : ' (likely ' + kw(r.low) + ' to ' + kw(r.high) + ' kW)'));
    lines.push('Possible monthly savings: ' +
      (r.saveLow === r.saveHigh ? 'about ' + rupees(r.saveLow) : rupees(r.saveLow) + ' to ' + rupees(r.saveHigh)));
    lines.push('');
    lines.push('I understand this is only an estimate. I would like a site assessment.');
    return lines.join('\n');
  }

  function render(r) {
    var previous = lastResult ? lastResult.size : NaN;
    animateSize(previous, r.size);
    est.sizeRange.textContent = r.low === r.high ? 'Likely about ' + kw(r.low) + ' kW' : 'Likely range ' + kw(r.low) + ' to ' + kw(r.high) + ' kW';
    est.save.textContent = r.saveLow === r.saveHigh ? rupees(r.saveLow) : rupees(r.saveLow) + ' – ' + rupees(r.saveHigh);
    est.saveNote.textContent = 'Counted only up to the units you use now';
    est.gen.textContent = inr.format(r.genLow) + ' – ' + inr.format(r.genHigh) + ' units';
    est.roof.textContent = 'About ' + inr.format(r.roof) + ' sq ft';
    est.units.textContent = 'About ' + inr.format(round10(r.units)) + ' units';

    if (r.tooSmall) {
      est.cap.textContent = 'A 1 kW system needs about 100 sq ft of shadow-free roof, so the area you entered may be too small. A site assessment can confirm what fits.';
      est.cap.hidden = false;
    } else if (r.capped) {
      est.cap.textContent = 'Your roof area fits about ' + kw(r.roofCap) + ' kW, so the estimate is limited to that. Savings are lower than a full-size system would give.';
      est.cap.hidden = false;
    } else {
      est.cap.textContent = '';
      est.cap.hidden = true;
    }

    if (est.whatsapp) est.whatsapp.href = waUrl(estimateMessage(r));

    clearTimeout(announceTimer);
    announceTimer = setTimeout(function () {
      est.announce.textContent = 'Suggested system size about ' + kw(r.size) + ' kilowatts. Possible monthly savings ' +
        (r.saveLow === r.saveHigh ? 'about ' + rupees(r.saveLow) : rupees(r.saveLow) + ' to ' + rupees(r.saveHigh)) + '.' +
        (est.cap.hidden ? '' : ' ' + est.cap.textContent);
    }, 900);

    lastResult = r;
  }

  function syncSlider(bill) {
    var min = Number(est.bill.min);
    var max = Number(est.bill.max);
    var sliderValue = clamp(bill, min, max);
    est.bill.value = String(sliderValue);
    est.bill.style.setProperty('--fill', ((sliderValue - min) / (max - min) * 100).toFixed(2) + '%');
    est.bill.setAttribute('aria-valuetext', rupees(bill));
    est.chips.forEach(function (chip) {
      chip.classList.toggle('is-active', Number(chip.getAttribute('data-bill')) === bill);
    });
  }

  function update() {
    var input = readInputs();
    syncSlider(input.bill);
    render(calculate(input));
  }

  if (est.billNum && est.bill && est.size) {
    est.bill.addEventListener('input', function () {
      est.billNum.value = est.bill.value;
      update();
    });
    est.billNum.addEventListener('input', function () {
      if (numberFrom(est.billNum) >= BILL_MIN) update();
    });
    est.billNum.addEventListener('change', function () {
      var bill = numberFrom(est.billNum);
      est.billNum.value = String(isFinite(bill) ? clamp(Math.round(bill), BILL_MIN, BILL_MAX) : est.bill.value);
      update();
    });
    est.tariff.addEventListener('input', update);
    est.tariff.addEventListener('change', function () {
      var tariff = numberFrom(est.tariff);
      if (!(tariff >= 2 && tariff <= 20)) est.tariff.value = isFinite(tariff) ? String(clamp(tariff, 2, 20)) : '7';
      update();
    });
    est.area.addEventListener('input', update);
    // The ₹ sign and the unit sit inside the box, so a tap on them should still reach the field
    doc.querySelectorAll('.money-input').forEach(function (box) {
      var field = box.querySelector('input');
      box.addEventListener('click', function (event) {
        if (field && event.target !== field) field.focus();
      });
    });
    est.chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        est.billNum.value = chip.getAttribute('data-bill');
        update();
      });
    });

    if (est.book) {
      est.book.addEventListener('click', function (event) {
        var message = doc.getElementById('contactMessage');
        var form = doc.getElementById('contactLeadForm');
        if (!message || !form || !contactPanel || !lastResult) return;
        event.preventDefault();
        var r = lastResult;
        if (!message.value.trim() || message.getAttribute('data-autofill') === message.value) {
          message.value = 'I would like to book a free site assessment. The estimator suggested about ' + kw(r.size) +
            ' kW for a monthly bill of ' + rupees(r.bill) + ' at ₹' + r.tariff + ' per unit.';
          message.setAttribute('data-autofill', message.value);
          clearError(message);
        }
        bringIntoView(contactPanel, form, contactTitle);
      });
    }

    update();
  }

  /* ---------- Gallery: owner projects, filters, lightbox ---------- */
  var content = window.GOVIND_CONTENT || {};
  var grid = doc.getElementById('galleryGrid');
  var filterBar = $('.filters');
  var galleryStatus = doc.getElementById('galleryStatus');

  function list(value) { return Array.isArray(value) ? value.filter(Boolean) : []; }

  function renderProjects(projects) {
    if (!grid || !projects.length) return;
    $$('.gallery__cell', grid).forEach(function (cell) {
      cell.classList.remove('gallery__cell--feature', 'gallery__cell--tall', 'gallery__cell--wide');
    });
    var fragment = doc.createDocumentFragment();
    projects.forEach(function (project, index) {
      if (!project.src) return;
      var cell = el('li', 'gallery__cell' + (index === 0 ? ' gallery__cell--feature' : ''));
      cell.setAttribute('data-cat', 'ours');
      var link = el('a', 'gallery__item');
      link.href = project.full || project.src;
      var img = el('img');
      img.src = project.src;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      if (project.width && project.height) {
        img.width = project.width;
        img.height = project.height;
      }
      var caption = el('span', 'gallery__cap');
      caption.appendChild(el('span', 'sr-only', 'Open larger photo: '));
      caption.appendChild(doc.createTextNode(project.caption || 'Govind Solar project'));
      link.appendChild(img);
      link.appendChild(el('span', 'gallery__badge', 'Govind Solar project'));
      link.appendChild(caption);
      cell.appendChild(link);
      fragment.appendChild(cell);
    });
    grid.insertBefore(fragment, grid.firstChild);

    if (filterBar) {
      var chip = el('button', 'chip', 'Govind Solar projects');
      chip.type = 'button';
      chip.setAttribute('data-filter', 'ours');
      chip.setAttribute('aria-pressed', 'false');
      filterBar.insertBefore(chip, filterBar.children[1] || null);
    }
    var note = $('.gallery__note');
    if (note) {
      note.lastChild.textContent = 'Photos marked "Govind Solar project" are our own installations. The others are representative photos of rooftop solar work.';
    }
  }

  renderProjects(list(content.projects));

  function applyFilter(category) {
    var cells = $$('.gallery__cell', grid);
    var shown = 0;
    var lead = null;
    cells.forEach(function (cell) {
      var show = category === 'all' || cell.getAttribute('data-cat') === category;
      cell.hidden = !show;
      cell.classList.remove('is-lead', 'is-entering');
      if (show) {
        shown += 1;
        if (!lead) lead = cell;
      }
    });
    grid.classList.toggle('is-filtered', category !== 'all');
    if (lead && category !== 'all') lead.classList.add('is-lead');
    if (!reduceMotion.matches) {
      void grid.offsetWidth; // restart the entry animation
      cells.forEach(function (cell) { if (!cell.hidden) cell.classList.add('is-entering'); });
    }
    $$('[data-filter]', filterBar).forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-filter') === category));
    });
    if (galleryStatus) galleryStatus.textContent = shown + (shown === 1 ? ' photo shown' : ' photos shown');
  }

  if (grid && filterBar) {
    filterBar.addEventListener('click', function (event) {
      var button = event.target.closest('[data-filter]');
      if (button) applyFilter(button.getAttribute('data-filter'));
    });
  }

  var lightbox = doc.getElementById('lightbox');
  var lb = {
    img: doc.getElementById('lightboxImg'),
    caption: doc.getElementById('lightboxCaption'),
    count: doc.getElementById('lightboxCount'),
    prev: doc.getElementById('lightboxPrev'),
    next: doc.getElementById('lightboxNext'),
    close: doc.getElementById('lightboxClose'),
    items: [],
    index: 0,
    opener: null,
    touchX: 0,
    touchY: 0
  };

  function captionOf(link) {
    var caption = $('.gallery__cap', link);
    if (!caption) return '';
    var copy = caption.cloneNode(true);
    $$('.sr-only', copy).forEach(function (node) { node.parentNode.removeChild(node); });
    var badge = $('.gallery__badge', link);
    return (badge ? badge.textContent + ': ' : '') + copy.textContent.trim();
  }

  function showPhoto(index) {
    var total = lb.items.length;
    if (!total) return;
    lb.index = (index + total) % total;
    var link = lb.items[lb.index];
    var thumb = $('img', link);
    var full = link.getAttribute('href');
    lb.img.classList.add('is-loading');
    lb.img.src = thumb ? (thumb.currentSrc || thumb.src) : full;
    lb.caption.textContent = captionOf(link);
    lb.count.textContent = (lb.index + 1) + ' of ' + total;
    var loader = new Image();
    loader.onload = function () {
      if (lb.items[lb.index] !== link) return;
      lb.img.src = full;
      lb.img.classList.remove('is-loading');
    };
    loader.onerror = function () { lb.img.classList.remove('is-loading'); };
    loader.src = full;
    var single = total < 2;
    lb.prev.hidden = single;
    lb.next.hidden = single;
  }

  if (grid && lightbox && typeof lightbox.showModal === 'function') {
    grid.addEventListener('click', function (event) {
      var link = event.target.closest('.gallery__item');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lb.items = $$('.gallery__cell:not([hidden]) .gallery__item', grid);
      lb.opener = link;
      showPhoto(lb.items.indexOf(link));
      lightbox.showModal();
      root.classList.add('no-scroll');
      lb.close.focus();
    });

    lb.close.addEventListener('click', function () { lightbox.close(); });
    lb.prev.addEventListener('click', function () { showPhoto(lb.index - 1); });
    lb.next.addEventListener('click', function () { showPhoto(lb.index + 1); });

    lightbox.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(lb.index - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(lb.index + 1); }
    });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox || event.target.classList.contains('lightbox__frame')) lightbox.close();
    });

    lightbox.addEventListener('touchstart', function (event) {
      lb.touchX = event.touches[0].clientX;
      lb.touchY = event.touches[0].clientY;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (event) {
      var dx = event.changedTouches[0].clientX - lb.touchX;
      var dy = event.changedTouches[0].clientY - lb.touchY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) showPhoto(lb.index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    lightbox.addEventListener('close', function () {
      root.classList.remove('no-scroll');
      if (lb.opener) lb.opener.focus();
    });
  }

  /* ---------- Brand marquee pause ---------- */
  var pauseButton = doc.getElementById('brandsPause');
  var brandStage = $('.brands__stage');
  if (pauseButton && brandStage) {
    pauseButton.addEventListener('click', function () {
      var paused = brandStage.classList.toggle('is-paused');
      $('span', pauseButton).textContent = paused ? 'Play logos' : 'Pause logos';
      $('use', pauseButton).setAttribute('href', paused ? '#i-play' : '#i-pause');
    });
  }

  /* ---------- Genuine trust content (js/site-content.js) ---------- */
  function renderTrust() {
    var stats = list(content.stats).filter(function (s) { return s.value && s.label; });
    if (stats.length) {
      var statList = doc.getElementById('trustStatsList');
      stats.forEach(function (s) {
        var item = el('li');
        item.appendChild(el('strong', '', String(s.value)));
        item.appendChild(el('span', '', s.label));
        statList.appendChild(item);
      });
      doc.getElementById('trustStats').hidden = false;
    }

    var credentials = list(content.credentials).filter(function (c) { return c.name; });
    if (credentials.length) {
      var credentialList = doc.getElementById('trustCredentialsList');
      credentials.forEach(function (c) {
        var item = el('li');
        item.appendChild(icon('i-shield'));
        item.appendChild(doc.createTextNode(c.name));
        if (c.detail) item.appendChild(el('small', '', c.detail));
        credentialList.appendChild(item);
      });
      doc.getElementById('trustCredentials').hidden = false;
    }

    var quotes = list(content.testimonials).filter(function (t) { return t.quote && t.name; });
    if (quotes.length) {
      var quoteList = doc.getElementById('trustTestimonialsList');
      quotes.forEach(function (t) {
        var item = el('li');
        var figure = el('figure', 'quote');
        var block = el('blockquote');
        block.appendChild(el('p', '', t.quote));
        var by = el('figcaption');
        by.appendChild(el('strong', '', t.name));
        var detail = [t.place, t.project].filter(Boolean).join(' · ');
        if (detail) by.appendChild(doc.createTextNode(detail));
        figure.appendChild(block);
        figure.appendChild(by);
        item.appendChild(figure);
        quoteList.appendChild(item);
      });
      doc.getElementById('trustTestimonials').hidden = false;
    }
  }

  renderTrust();

  /* ---------- Process timeline ---------- */
  var timeline = doc.getElementById('timeline');
  var steps = timeline ? $$('.step', timeline) : [];
  var horizontal = window.matchMedia('(min-width: 960px)');
  var track = { start: 0, length: 0, centres: [] };

  // offset* values ignore the reveal transform, so the track lines up even mid-animation.
  function dotCentre(index, axis) {
    var step = steps[index];
    var dot = $('.step__dot', step);
    var list = step.offsetParent === timeline ? null : step.offsetParent;
    return axis === 'x'
      ? (list ? list.offsetLeft : 0) + step.offsetLeft + dot.offsetLeft + dot.offsetWidth / 2
      : (list ? list.offsetTop : 0) + step.offsetTop + dot.offsetTop + dot.offsetHeight / 2;
  }

  function layoutTimeline() {
    if (!steps.length) return;
    var axis = horizontal.matches ? 'x' : 'y';
    track.centres = steps.map(function (step, i) { return dotCentre(i, axis); });
    track.start = track.centres[0];
    track.length = Math.max(0, track.centres[track.centres.length - 1] - track.start);
    timeline.style.setProperty('--track-start', track.start + 'px');
    timeline.style.setProperty('--track-length', track.length + 'px');
    updateTimeline();
  }

  function updateTimeline() {
    if (!steps.length) return;
    var progress = 1;
    if (!reduceMotion.matches) {
      var rect = timeline.getBoundingClientRect();
      var vh = window.innerHeight;
      progress = horizontal.matches
        ? (vh * 0.85 - rect.top) / (vh * 0.45)
        : (vh * 0.62 - rect.top - track.start) / (track.length || 1);
      progress = clamp(progress, 0, 1);
    }
    timeline.style.setProperty('--progress', progress.toFixed(4));
    var reach = track.start + progress * track.length + 1;
    steps.forEach(function (step, i) { step.classList.toggle('is-active', track.centres[i] <= reach); });
  }

  /* ---------- Scroll spy ---------- */
  var spyLinks = $$('.primary-nav a[href^="#"], .drawer__nav a[href^="#"]');
  var spySections = $$('main section[id]');
  var lastSpyHash = spySections.reduce(function (found, section) {
    var hash = '#' + section.id;
    return spyLinks.some(function (link) { return link.getAttribute('href') === hash; }) ? hash : found;
  }, '');
  function markActive(hash) {
    spyLinks.forEach(function (link) { link.classList.toggle('is-active', link.getAttribute('href') === hash); });
  }
  /* A jump to the very bottom (End key) can skip the last section and leave the spy band in the footer */
  function spyAtBottom() {
    if (supportsIO && lastSpyHash && window.scrollY + window.innerHeight >= root.scrollHeight - 2) markActive(lastSpyHash);
  }

  /* ---------- Scroll, resize ---------- */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      updateHeader();
      updateTimeline();
      spyAtBottom();
      ticking = false;
    });
  }, { passive: true });

  var resizeTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutTimeline, 150);
  });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(layoutTimeline);
  window.addEventListener('load', layoutTimeline);

  /* ---------- Observers: reveal, scroll spy, floating contact ---------- */
  if (supportsIO) {
    if (!reduceMotion.matches) {
      root.classList.add('reveal-on');
      var revealer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealer.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      $$('[data-reveal]').forEach(function (node) { revealer.observe(node); });
    }

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) markActive('#' + entry.target.id);
      });
      spyAtBottom();
    }, { rootMargin: '-45% 0px -54% 0px' });
    spySections.forEach(function (section) { spy.observe(section); });

    var watch = function (node, onChange, margin) {
      if (!node) return;
      new IntersectionObserver(function (entries) {
        entries.forEach(onChange);
        updateFloating();
      }, { rootMargin: margin || '0px' }).observe(node);
    };
    watch(doc.getElementById('heroActions'), function (entry) {
      floatState.heroActionsGone = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
    });
    watch(quote, function (entry) { floatState.quoteVisible = entry.isIntersecting; }, '-15% 0px -15% 0px');
    watch(contactPanel, function (entry) { floatState.contactVisible = entry.isIntersecting; }, '-15% 0px -15% 0px');
    // The footer's last row holds "Back to top", which the floating button would cover
    watch($('.site-footer__bottom'), function (entry) { floatState.footerEndVisible = entry.isIntersecting; });
  } else {
    floatState.heroActionsGone = true;
    floatState.quoteVisible = false;
  }

  doc.addEventListener('focusin', function (event) {
    if (event.target.matches('input, select, textarea')) {
      floatState.fieldFocused = true;
      updateFloating();
    }
  });
  doc.addEventListener('focusout', function (event) {
    if (event.target.matches('input, select, textarea')) {
      floatState.fieldFocused = false;
      updateFloating();
    }
  });

  /* ---------- Start ---------- */
  var year = doc.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
  updateHeader();
  layoutTimeline();
  updateFloating();
})();
