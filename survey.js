// =====================================================================
// PET Connect — SURVEY QUESTIONS, "DID YOU KNOW?" FACTS and CALCULATOR
// Edit questions or facts here. Keep each option's `v` code stable once
// responses are being collected: the Google Sheet stores these codes.
// Every fact must be checked against its source before publishing.
// =====================================================================
(function () {
  var Q = [
    { id: 'role',
      q: { bn: 'আপনার পরিচয় কোনটি?', en: 'Which describes you best?' },
      o: [['office', 'অফিসে কাজ করি', 'I work in an office'], ['student', 'শিক্ষার্থী', 'Student'], ['shop', 'দোকান বা রেস্টুরেন্ট চালাই', 'I run a shop or restaurant'], ['resident', 'এলাকার বাসিন্দা', 'Local resident'], ['collector', 'ভাঙারি বা বোতল সংগ্রহের কাজ করি', 'I collect or trade scrap'], ['other', 'অন্য কিছু', 'Something else']],
      f: { bn: 'দেশের শহরগুলোতে একজন মানুষের বছরে প্লাস্টিক ব্যবহার মাত্র ১৫ বছরে তিন গুণ হয়েছে—২০০৫ সালে ৩ কেজি থেকে ২০২০ সালে ৯ কেজি।', en: 'In Bangladesh’s cities, plastic use per person tripled in 15 years: from 3 kg a year in 2005 to 9 kg in 2020.' },
      s: ['World Bank, 2021', 'https://www.worldbank.org/en/news/feature/2021/12/23/meeting-bangladesh-s-plastic-challenge-through-a-multisectoral-approach'] },
    { id: 'area',
      q: { bn: 'আপনি কোন এলাকায় থাকেন বা কাজ করেন?', en: 'Where do you live or work?' },
      o: [['mohakhali', 'মহাখালী', 'Mohakhali'], ['banani', 'বনানী', 'Banani'], ['gulshan', 'গুলশান', 'Gulshan'], ['tejgaon', 'তেজগাঁও', 'Tejgaon'], ['dhaka_other', 'ঢাকার অন্য এলাকা', 'Elsewhere in Dhaka'], ['outside', 'ঢাকার বাইরে', 'Outside Dhaka']],
      f: { bn: '২০২০ সালে ঢাকায় প্রতিদিন প্রায় ৬৪৬ টন প্লাস্টিক বর্জ্য তৈরি হয়েছে—২০০৫ সালে যা ছিল ১৭৮ টন।', en: 'In 2020, Dhaka produced about 646 tonnes of plastic waste every day, up from 178 tonnes in 2005.' },
      s: ['World Bank, quoted by UNB', 'https://unb.com.bd/news/tag/11844'] },
    { id: 'bottles',
      q: { bn: 'আপনি (বা আপনার অফিস/দোকান) দিনে কয়টি প্লাস্টিকের বোতল খালি করেন?', en: 'How many plastic bottles do you (or your office/shop) empty a day?' },
      o: [['0', 'একটিও না', 'None'], ['1-2', '১–২টি', '1–2'], ['3-5', '৩–৫টি', '3–5'], ['6-10', '৬–১০টি', '6–10'], ['10+', '১০টির বেশি', 'More than 10']],
      f: { bn: 'ঢাকার একজন বাসিন্দা বছরে গড়ে প্রায় ২২ কেজি প্লাস্টিক ব্যবহার করেন—দেশের শহরগুলোর গড়ের প্রায় আড়াই গুণ।', en: 'A Dhaka resident uses about 22 kg of plastic a year, roughly two and a half times the urban average.' },
      s: ['World Bank, 2021', 'https://www.worldbank.org/en/news/press-release/2021/12/20/sustainable-plastic-management-is-key-to-achieve-green-growth-for-bangladesh'] },
    { id: 'route',
      q: { bn: 'খালি বোতলগুলো সাধারণত কোথায় যায়?', en: 'Where do your empty bottles usually go?' },
      o: [['bin', 'ময়লার ঝুড়িতে', 'Into the bin'], ['cleaner', 'পরিচ্ছন্নতাকর্মী বা ভাঙারিওয়ালাকে দিই', 'To a cleaner or scrap dealer'], ['sell', 'নিজেই বিক্রি করি', 'I sell them myself'], ['reuse', 'বাসায় আবার ব্যবহার করি', 'Reused at home'], ['street', 'রাস্তা বা ড্রেনে পড়ে থাকে', 'They end up on the street or in drains'], ['unknown', 'জানি না', 'I don’t know']],
      f: { bn: 'বিশ্বব্যাংকের হিসাবে, খাল আর নদীর ধারের ১,২১২টি জায়গায় প্রতিবছর ২৪ থেকে ৩৬ হাজার টন প্লাস্টিক বর্জ্য ফেলা হয়—আর এর সবই শেষে নদীতে গিয়ে মেশে।', en: 'The World Bank found that 24,000–36,000 tonnes of plastic waste a year are dumped at 1,212 hotspots along canals and rivers, all connected to the river system.' },
      s: ['World Bank, quoted by The Daily Star', 'https://www.thedailystar.net/opinion/views/news/how-plastic-waste-can-drive-the-economy-forward-3433741'] },
    { id: 'separate',
      q: { bn: 'বোতলগুলো কি অন্য ময়লা থেকে আলাদা করে রাখেন?', en: 'Do you keep bottles separate from other waste?' },
      o: [['always', 'সবসময়', 'Always'], ['sometimes', 'মাঝে মাঝে', 'Sometimes'], ['never', 'কখনো না', 'Never']],
      f: { bn: 'বোতলের তলায় ত্রিভুজের ভেতর “১” লেখা থাকলে বুঝবেন সেটি PET প্লাস্টিক। ঢাকনাটা সাধারণত অন্য ধরনের প্লাস্টিকের—তাই ঢাকনা আলাদা রাখা ভালো।', en: 'A “1” inside the triangle on a bottle’s base means it is PET. The cap is usually a different plastic, so it is best kept separate.' },
      s: null },
    { id: 'willing',
      q: { bn: 'কেউ নিয়মিত এসে নিয়ে গেলে কি বোতল আলাদা করে রাখবেন?', en: 'Would you keep bottles separate if someone collected them regularly?' },
      o: [['yes', 'হ্যাঁ, অবশ্যই', 'Yes, definitely'], ['maybe', 'হয়তো', 'Maybe'], ['no', 'না', 'No']],
      f: { bn: 'ঢাকায় প্লাস্টিক রিসাইকেলের হার মাত্র ৩৭ শতাংশ। বাকি প্লাস্টিকের বেশির ভাগই যায় ভাগাড়, ড্রেন বা নদীতে।', en: 'Only about 37% of plastic in Dhaka is recycled; most of the rest ends up in landfills, drains or rivers.' },
      s: ['World Bank blog', 'https://blogs.worldbank.org/en/endpovertyinsouthasia/from-trash-to-treasure--microenterprises-lead-the-way-for-recycl'] },
    { id: 'contact',
      q: { bn: 'বোতল নিতে আসার জন্য কোন উপায়টি আপনার কাছে সবচেয়ে সহজ?', en: 'What would be the easiest way to arrange a pickup?' },
      o: [['whatsapp', 'WhatsApp-এ মেসেজ', 'WhatsApp message'], ['call', 'ফোন কল', 'Phone call'], ['app', 'মোবাইল অ্যাপ', 'Mobile app'], ['droppoint', 'কাছেই নির্দিষ্ট জায়গায় রেখে আসা', 'A fixed drop-off point nearby'], ['none', 'আগ্রহী নই', 'Not interested']],
      f: { bn: 'সমুদ্রে একটি প্লাস্টিক বোতল ভাঙতে আনুমানিক ৪৫০ বছর লাগে। তারপরও তা পুরোপুরি মিলিয়ে যায় না—ভেঙে মাইক্রোপ্লাস্টিক হয়ে থেকে যায়।', en: 'A plastic bottle is estimated to take about 450 years to break down in the sea, and even then it doesn’t vanish: it becomes microplastics.' },
      s: ['NOAA and Woods Hole Sea Grant, via World Economic Forum', 'https://www.weforum.org/stories/2018/11/chart-of-the-day-this-is-how-long-everyday-plastic-items-last-in-the-ocean'] },
    { id: 'motivation',
      q: { bn: 'কোন বিষয়টি আপনাকে সবচেয়ে বেশি উৎসাহ দেবে?', en: 'What would motivate you most?' },
      o: [['clean', 'পরিষ্কার এলাকা', 'A cleaner neighbourhood'], ['cash', 'অল্প কিছু টাকা', 'A little cash'], ['recharge', 'মোবাইল রিচার্জ বা পয়েন্ট', 'Mobile recharge or points'], ['collectors', 'সংগ্রাহকদের আয় বাড়ানো', 'Helping collectors earn more'], ['certificate', 'অফিসের জন্য পরিবেশ সনদ', 'A green certificate for my workplace']],
      f: { bn: 'রিসাইকেল করা PET বোতল থেকে পলিয়েস্টার সুতা তৈরি হয়, যা দিয়ে জামাকাপড়ও বানানো যায়। আজকের খালি বোতল হয়তো একদিন কারও টি-শার্ট হবে!', en: 'Recycled PET bottles can be turned into polyester fibre for clothing. Today’s empty bottle could become someone’s T-shirt.' },
      s: ['The Daily Star', 'https://www.thedailystar.net/opinion/views/news/how-plastic-waste-can-drive-the-economy-forward-3433741'] },
    { id: 'vangari',
      q: { bn: 'আপনার আশপাশে কি কোনো ভাঙারির দোকান চেনেন?', en: 'Do you know a scrap (vangari) shop near you?' },
      o: [['yes', 'হ্যাঁ, চিনি', 'Yes'], ['no', 'না, চিনি না', 'No']],
      f: { bn: 'পাতলা পলিথিন ব্যাগ নিষিদ্ধ করা বিশ্বের প্রথম দেশ বাংলাদেশ—২০০২ সালে। কারণ পলিথিন ড্রেন আটকে বন্যা আর জলাবদ্ধতা বাড়াচ্ছিল।', en: 'Bangladesh was the first country in the world to ban thin polythene bags, in 2002, because they were blocking drains and worsening floods.' },
      s: ['Guinness World Records', 'https://www.guinnessworldrecords.com/world-records/636873-first-country-to-ban-single-use-plastic-bags'] }
  ];
  var BONUS = { f: { bn: 'আগস্ট ২০২৬ থেকে নতুন EPR নির্দেশিকা অনুযায়ী প্লাস্টিক পণ্যের কোম্পানিগুলোকে নিজেদের প্লাস্টিক বর্জ্যের অন্তত ১৫% সংগ্রহ করতে হবে। তাই আপনার আলাদা করে রাখা বোতলের চাহিদা ভবিষ্যতে বাড়তে পারে।', en: 'Since August 2026, new EPR Guidelines require plastic product companies to collect at least 15% of their plastic waste, so the bottles you keep separate may soon be in higher demand.' },
    s: ['The Financial Express', 'https://thefinancialexpress.com.bd/trade/bangladesh-enforces-2026-epr-guidelines-divides-plastic-products-into-5-categories'] };

  var T = {
    bn: { cheers: ['দারুণ!', 'চমৎকার!', 'বাহ্‌!', 'অসাধারণ!', 'খুব ভালো!'], unlocked: 'নতুন তথ্য আনলক হলো', of: 'প্রশ্ন', next: 'পরের প্রশ্ন →', finish: 'ফলাফল দেখুন →', dyk: 'জানেন কি?', src: 'সূত্র', doneH: 'ধন্যবাদ! আপনি আজ ১০টি নতুন তথ্য জানলেন।', doneP: 'আপনার উত্তর মহাখালীতে বোতল সংগ্রহের পরিকল্পনায় কাজে লাগবে। বন্ধুদের সঙ্গে জরিপটি শেয়ার করুন—তাঁরাও নতুন কিছু জানুক।', bonus: 'বোনাস তথ্য', saved: 'আপনার উত্তর নাম-পরিচয় ছাড়াই জমা হয়েছে।', notSaved: '', share: 'WhatsApp-এ শেয়ার করুন', copy: 'লিংক কপি করুন', copied: 'লিংক কপি হয়েছে', again: 'আবার শুরু করুন', all: 'আজ যা জানলেন', shareText: 'বোতল নিয়ে ২ মিনিটের একটি জরিপ—প্রতিটি উত্তরে একটি নতুন তথ্য! ' },
    en: { cheers: ['Nice!', 'Great!', 'Brilliant!', 'Awesome!', 'Well done!'], unlocked: 'New fact unlocked', of: 'Question', next: 'Next question →', finish: 'See my results →', dyk: 'Did you know?', src: 'Source', doneH: 'Thank you! You learned 10 new facts today.', doneP: 'Your answers will help plan easier bottle collection in Mohakhali. Share the survey with friends so they can learn something new too.', bonus: 'Bonus fact', saved: 'Your answers were saved anonymously.', notSaved: '', share: 'Share on WhatsApp', copy: 'Copy link', copied: 'Link copied', again: 'Start again', all: 'What you learned today', shareText: 'A 2-minute survey about bottles — every answer teaches you something new! ' }
  };
  var root = document.documentElement;
  function L() { return root.dataset.lang === 'en' ? 'en' : 'bn'; }
  function tr(k) { return T[L()][k]; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function bnNum(n) { return L() === 'bn' ? String(n).replace(/\d/g, function (d) { return '০১২৩৪৫৬৭৮৯'[d]; }) : String(n); }

  var app = document.getElementById('survey-app');
  var state = { i: -1, answers: {}, answered: false, sent: null };

  function factBox(f, s, label) {
    var box = el('div', 'fact');
    box.append(el('p', 'fact-h', label || tr('dyk')));
    box.append(el('p', 'fact-t', f[L()]));
    if (s) { var a = el('a', 'fact-s', tr('src') + ': ' + s[0] + ' ↗'); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; box.append(a); }
    return box;
  }

  function render() {
    if (!app) return;
    app.replaceChildren();
    if (state.i < 0) {
      var start = el('button', 'button big', L() === 'bn' ? 'শুরু করি →' : 'Let’s start →'); start.type = 'button';
      start.addEventListener('click', function () { state.i = 0; render(); app.scrollIntoView({ block: 'nearest' }); });
      app.append(start); return;
    }
    if (state.i >= Q.length) return renderDone();
    var q = Q[state.i];
    var top = el('div', 'progress');
    top.append(el('span', null, tr('of') + ' ' + bnNum(state.i + 1) + ' / ' + bnNum(Q.length)));
    var bar = el('div', 'bar'); var fill = el('i'); fill.style.width = ((state.i) / Q.length * 100) + '%'; bar.append(fill); top.append(bar);
    app.append(top);
    var h = el('h2', 'q', q.q[L()]); h.tabIndex = -1; app.append(h);
    var opts = el('div', 'opts'); opts.setAttribute('role', 'group'); opts.setAttribute('aria-label', q.q[L()]);
    q.o.forEach(function (o) {
      var b = el('button', 'opt', L() === 'bn' ? o[1] : o[2]); b.type = 'button';
      if (state.answers[q.id] === o[0]) b.classList.add('picked');
      b.setAttribute('aria-pressed', String(state.answers[q.id] === o[0]));
      b.addEventListener('click', function () { if (state.answers[q.id] == null) state.fresh = q.id; state.answers[q.id] = o[0]; state.answered = true; render(); var nx = app.querySelector('.next'); if (nx) nx.focus({ preventScroll: true }); });
      opts.append(b);
    });
    app.append(opts);
    if (state.answers[q.id] != null) {
      var count = Object.keys(state.answers).length;
      var bar2 = el('div', 'reward' + (state.fresh === q.id ? ' pop' : ''));
      var bulb = el('span', 'bulb', '💡'); bulb.setAttribute('aria-hidden', 'true');
      var txt = el('div', 'reward-t');
      txt.append(el('b', null, tr('cheers')[state.i % tr('cheers').length] + ' '), el('span', null, tr('unlocked')));
      var chip = el('span', 'chip', '💡 ' + bnNum(count) + ' / ' + bnNum(Q.length + 1));
      var last = state.i === Q.length - 1;
      var nx = el('button', 'button next', last ? tr('finish') : tr('next')); nx.type = 'button';
      nx.addEventListener('click', function () {
        state.i++; state.fresh = null; if (state.i >= Q.length) submit();
        render(); var hh = app.querySelector('.q, .done-h'); if (hh) hh.focus({ preventScroll: true });
        var top = app.getBoundingClientRect().top + window.scrollY - 110; window.scrollTo({ top: top, behavior: 'smooth' });
      });
      bar2.append(bulb, txt, chip, nx);
      app.append(bar2);
      var fb = factBox(q.f, q.s); app.append(fb);
      if (state.fresh === q.id) {
        var rb = fb.getBoundingClientRect();
        if (rb.bottom > window.innerHeight - 8) {
          var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          var tgt = window.scrollY + Math.min(rb.bottom - window.innerHeight + 16, bar2.getBoundingClientRect().top - 90);
          window.scrollTo({ top: tgt, behavior: reduce ? 'auto' : 'smooth' });
        }
      }
      state.fresh = null;
    }
  }

  function renderDone() {
    var trophy = el('div', 'trophy', '🏆'); trophy.setAttribute('aria-hidden', 'true'); app.append(trophy); var d = el('h2', 'done-h', tr('doneH')); d.tabIndex = -1; app.append(d); app.append(el('p', 'chip big-chip', '💡 ' + bnNum(Q.length + 1) + ' / ' + bnNum(Q.length + 1)));
    app.append(el('p', null, tr('doneP')));
    if (state.sent === true) app.append(el('p', 'saved', tr('saved')));
    app.append(factBox(BONUS.f, BONUS.s, tr('bonus')));
    var row = el('div', 'share-row');
    var url = location.href.split('#')[0].split('?')[0];
    var wa = el('a', 'button', tr('share')); wa.href = 'https://wa.me/?text=' + encodeURIComponent(tr('shareText') + url); wa.target = '_blank'; wa.rel = 'noopener noreferrer';
    var cp = el('button', 'button ghost', tr('copy')); cp.type = 'button';
    cp.addEventListener('click', function () { navigator.clipboard.writeText(url).then(function () { cp.textContent = tr('copied'); }, function () { cp.textContent = url; }); });
    var ag = el('button', 'button ghost', tr('again')); ag.type = 'button';
    ag.addEventListener('click', function () { state = { i: 0, answers: {}, answered: false, sent: null }; render(); });
    row.append(wa, cp, ag); app.append(row);
    var det = el('details', 'all-facts'); det.append(el('summary', null, tr('all')));
    var ol = el('ol'); Q.forEach(function (q) { ol.append(el('li', null, q.f[L()])); }); det.append(ol); app.append(det);
  }

  function submit() {
    var cfg = window.SITE_CONTENT || {};
    var url = String(cfg.surveyEndpoint || '').trim();
    if (!/^https:\/\/script\.google\.com\//.test(url)) { state.sent = false; return; }
    var data = { lang: L() }; Q.forEach(function (q) { data[q.id] = state.answers[q.id] || ''; });
    try {
      fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) })
        .then(function () { state.sent = true; if (state.i >= Q.length) render(); }, function () { state.sent = false; });
    } catch (e) { state.sent = false; }
  }

  var startBtn = document.getElementById('survey-start');
  if (startBtn) startBtn.addEventListener('click', function () { state.i = 0; render(); });
  document.getElementById('lang-toggle') && document.getElementById('lang-toggle').addEventListener('click', function () { setTimeout(function () { if (state.i >= 0) render(); else render(); calc(); }, 0); });

  /* ---------- Bottle calculator ---------- */
  var cb = document.getElementById('c-bottles'), cs = document.getElementById('c-size'), cd = document.getElementById('c-days');
  function fmt(n, dec) { var s = n.toLocaleString('en-US', { maximumFractionDigits: dec, minimumFractionDigits: 0 }); return bnNum(s); }
  function calc() {
    if (!cb) return;
    var b = Math.max(0, Math.min(10000, parseFloat(cb.value) || 0)), g = parseFloat(cs.value) || 15, days = Math.max(1, Math.min(31, parseFloat(cd.value) || 26));
    var month = b * days * g / 1000, year = month * 12;
    document.getElementById('c-month').textContent = fmt(month, month < 10 ? 1 : 0);
    document.getElementById('c-year').textContent = fmt(year, 0);
    document.getElementById('c-count').textContent = fmt(b * days * 12, 0);
    document.getElementById('c-perkg').textContent = fmt(Math.round(1000 / g), 0);
  }
  [cb, cs, cd].forEach(function (x) { if (x) x.addEventListener('input', calc); });
  calc();
})();
