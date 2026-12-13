// PET Connect — shared behaviour. Text content lives in the HTML pages and content.js.
(function () {
  var config = window.SITE_CONTENT || { posts: [] };
  var root = document.documentElement;

  /* ---------- Language ---------- */
  var MSG = {
    bn: {
      empty: 'এই বিভাগে এখনো কোনো লেখা নেই।', more: 'আরও পড়ুন', source: 'দাপ্তরিক সূত্র',
      cats: { 'Project update': 'প্রকল্প হালনাগাদ', 'Newsletter': 'নিউজলেটার', 'Policy watch': 'নীতি পর্যবেক্ষণ' },
      status: { 'Background information': 'পটভূমি তথ্য', 'Proposed policy': 'প্রস্তাবিত নীতি', 'Adopted decision': 'গৃহীত সিদ্ধান্ত' },
      downloaded: 'আপনার খসড়াটি ডাউনলোড হয়েছে। এটি প্রকল্প দলের কাছে পাঠানো হয়নি।',
      mailOpened: 'ইমেইল অ্যাপ খোলার অনুরোধ করা হয়েছে। অনুগ্রহ করে সেখান থেকে বার্তাটি নিজে পাঠান।',
      mailBtn: 'ইমেইলে বার্তা পাঠান ↗', mailNote: 'আপনার ইমেইল অ্যাপ খুলবে। আপনি সেখান থেকে পাঠালেই বার্তা যাবে। এই ওয়েবসাইট কোনো তথ্য সংরক্ষণ করে না।',
      missing: 'অনুগ্রহ করে নাম, সঠিক ইমেইল ও বার্তা লিখুন।',
      wa: 'WhatsApp-এ লিখুন', call: 'ফোন করুন', waText: 'আসসালামু আলাইকুম, PET Connect সম্পর্কে জানতে চাই।',
      noGeo: 'অবস্থান পাওয়া যাচ্ছে না। আপনি মহাখালীর মানচিত্র দেখতে পারেন।',
      waiting: 'আপনার অনুমতির অপেক্ষায়…',
      located: 'মানচিত্রে এখন আপনার আনুমানিক অবস্থান দেখাচ্ছে। PET Connect আপনার অবস্থান সংরক্ষণ করেনি।',
      notShared: 'অবস্থান শেয়ার করা হয়নি। আপনি মহাখালীর মানচিত্র দেখতে পারেন।'
    },
    en: {
      empty: 'No published entries in this category yet.', more: 'Read more', source: 'Official source',
      cats: { 'Project update': 'Project update', 'Newsletter': 'Newsletter', 'Policy watch': 'Policy watch' },
      status: { 'Background information': 'Background information', 'Proposed policy': 'Proposed policy', 'Adopted decision': 'Adopted decision' },
      downloaded: 'Your draft has been downloaded. It has not been sent to the project team.',
      mailOpened: 'Email draft requested. Please send it from your email application.',
      mailBtn: 'Open email enquiry ↗', mailNote: 'Opens your email application. Your message is sent only when you send it there. This website stores no form data.',
      missing: 'Please add your name, a valid email and a message.',
      wa: 'Message on WhatsApp', call: 'Call', waText: 'Hello, I would like to know more about PET Connect.',
      noGeo: 'Location is unavailable. You can still browse the Mohakhali map.',
      waiting: 'Waiting for your location permission…',
      located: 'The map now shows your approximate position. Your location has not been saved by PET Connect.',
      notShared: 'Location was not shared. You can continue browsing the Mohakhali map.'
    }
  };
  function lang() { return root.dataset.lang === 'en' ? 'en' : 'bn'; }
  function m(key) { return MSG[lang()][key]; }
  var onLangChange = [];
  function setLang(l) {
    root.dataset.lang = l; root.lang = l;
    try { localStorage.setItem('petLang', l); } catch (e) { }
    onLangChange.forEach(function (fn) { fn(); });
  }
  var toggle = document.getElementById('lang-toggle');
  if (toggle) toggle.addEventListener('click', function () { setLang(lang() === 'bn' ? 'en' : 'bn'); });

  /* ---------- Menu ---------- */
  var menu = document.getElementById('menu'), nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', function () { var open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }); });
  }

  /* ---------- Journal ---------- */
  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  function pick(p, field) { return (lang() === 'bn' && p[field + '_bn']) ? p[field + '_bn'] : (p[field] || ''); }
  var posts = document.getElementById('posts');
  var currentFilter = 'All';
  function render() {
    if (!posts) return;
    posts.replaceChildren();
    var items = (config.posts || []).filter(function (p) { return currentFilter === 'All' || p.category === currentFilter; });
    if (!items.length) { posts.append(el('p', m('empty'))); return; }
    items.forEach(function (p) {
      var card = el('article', null, 'post');
      var tag = m('cats')[p.category] || p.category;
      if (p.category === 'Policy watch' && p.status) tag += ' · ' + (m('status')[p.status] || p.status);
      card.append(el('span', tag, 'tag'));
      var h = el('h3', pick(p, 'title')); if (lang() === 'bn' && !p.title_bn) h.lang = 'en'; card.append(h);
      if (p.date) {
        var d = new Date(p.date + 'T12:00:00');
        var tm = el('time', d.toLocaleDateString(lang() === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
        tm.dateTime = p.date; card.append(tm);
      }
      card.append(el('p', pick(p, 'summary')));
      var det = el('details'); det.append(el('summary', m('more'))); det.append(el('p', pick(p, 'body')));
      if (p.sourceUrl && /^https:\/\//.test(p.sourceUrl)) {
        var a = el('a', pick(p, 'sourceLabel') || m('source')); a.href = p.sourceUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent += ' ↗'; det.append(a);
      }
      card.append(det); posts.append(card);
    });
  }
  document.querySelectorAll('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-filter]').forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('active'); b.setAttribute('aria-pressed', 'true'); currentFilter = b.dataset.filter; render();
    });
  });
  render(); onLangChange.push(render);

  /* ---------- Contact buttons ---------- */
  function drawContacts() {
    document.querySelectorAll('.contact-buttons').forEach(function (box) {
      box.replaceChildren();
      var wa = String(config.whatsapp || '').replace(/\D/g, ''), ph = String(config.phone || '').replace(/[^\d+]/g, '');
      if (wa) { var a = el('a', m('wa'), 'button wa'); a.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(m('waText')); a.target = '_blank'; a.rel = 'noopener noreferrer'; box.append(a); }
      if (ph) { var c = el('a', m('call') + ' ' + config.phone, 'button call'); c.href = 'tel:' + ph; box.append(c); }
      box.hidden = !(wa || ph);
    });
  }
  drawContacts(); onLangChange.push(drawContacts);

  /* ---------- Enquiry form ---------- */
  var ROLE_HASH = { seller: 'Seller / institution', collector: 'Collector / buyer', ngo: 'NGO / funding partner', research: 'Research / community partner' };
  document.querySelectorAll('form.interest').forEach(function (form) {
    var select = form.querySelector('select[name="role"]');
    var role = ROLE_HASH[location.hash.slice(1)] || new URLSearchParams(location.search).get('role');
    if (role && Array.prototype.some.call(select.options, function (o) { return o.value === role; })) select.value = role;
    var status = form.querySelector('.form-status');
    function mailMode() {
      if (!config.contactEmail) return;
      form.querySelector('.submit').textContent = m('mailBtn');
      form.querySelector('.form-note').textContent = m('mailNote');
    }
    mailMode(); onLangChange.push(mailMode);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var name = String(d.get('name') || '').trim(), email = String(d.get('email') || '').trim(), msg = String(d.get('message') || '').trim();
      if (!name || !msg || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = m('missing'); return; }
      var text = 'PET Connect enquiry\nName: ' + name + '\nEmail: ' + email + '\nInterest: ' + d.get('role') + '\n\n' + msg;
      if (config.contactEmail) {
        location.href = 'mailto:' + encodeURIComponent(config.contactEmail) + '?subject=' + encodeURIComponent('PET Connect — partnership enquiry') + '&body=' + encodeURIComponent(text);
        status.textContent = m('mailOpened');
      } else {
        var u = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
        var a = document.createElement('a'); a.href = u; a.download = 'PET-Connect-enquiry.txt'; document.body.append(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 1500);
        status.textContent = m('downloaded');
      }
    });
  });

  /* ---------- Map and optional location ---------- */
  document.querySelectorAll('.location-page').forEach(function (sec) {
    var explore = sec.querySelector('.explore-map'), choice = sec.querySelector('.location-choice'),
      btn = sec.querySelector('.use-location'), status = sec.querySelector('.location-status'), frame = sec.querySelector('.area-map');
    if (explore) explore.addEventListener('click', function () { explore.hidden = true; if (choice) choice.hidden = false; });
    if (btn) btn.addEventListener('click', function () {
      if (!navigator.geolocation) { status.textContent = m('noGeo'); btn.hidden = true; return; }
      btn.disabled = true; status.textContent = m('waiting');
      navigator.geolocation.getCurrentPosition(function (pos) {
        frame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(pos.coords.latitude + ',' + pos.coords.longitude) + '&z=15&output=embed';
        status.textContent = m('located'); btn.hidden = true;
      }, function () { status.textContent = m('notShared'); btn.hidden = true; },
        { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
    });
  });
})();
