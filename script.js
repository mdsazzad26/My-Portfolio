/* =========================================================
   MD. SAZZADUL ALAM — Portfolio
   script.js

   1. CONTENT   all text in English + Bangla (edit text here)
   2. Language switcher
   3. Loader (REC timecode)
   4. Effect 1: hanging, stretchy ID card (Verlet rope)
   5. Effect 2: Iron Man mask reveal lens
   6. Effect 4: cursor follower ring
   7. Scroll: progress line, nav hide, reveal-on-scroll
   8. Copy-email button
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. CONTENT — change any text here (keys match data-i18n
        in index.html). Links/emails live in index.html.
     --------------------------------------------------------- */
  const CONTENT = {
    en: {
      'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects',
      'nav.services': 'Services', 'nav.experience': 'Experience', 'nav.talk': "Let's talk",

      'hero.badge': 'Available for new projects',
      'hero.role': 'Full Stack Web Developer',
      'hero.tagline': 'I build modern, responsive and user-friendly web experiences with clean code and creative ideas.',
      'hero.cta1': 'See my work', 'hero.cta2': 'Start a project',

      'card.crew': 'CREW PASS', 'card.role': 'FULL STACK WEB DEVELOPER', 'card.grab': 'GRAB THE CARD ↑',

      'strip.1': 'Frontend Development', 'strip.2': 'Backend Development', 'strip.5': 'Responsive Design',
      'tag.learning': 'Learning', 'tag.soon': 'Soon',

      'about.hover': 'HOVER THE PHOTO',
      'about.label': '01 — About me',
      'about.title': "Hi, I'm Sazzadul.",
      'about.p1': "I'm MD. SAZZADUL ALAM, a passionate Full Stack Web Developer who loves building modern websites and web applications. I enjoy learning new technologies, solving problems and turning creative ideas into reality.",
      'about.s1': 'Clean & Maintainable Code', 'about.s2': 'Problem Solving', 'about.s3': 'Responsive Web Design',

      'skills.label': '02 — Skills & Technologies', 'skills.title': 'My toolbox.',
      'skills.main': 'Main skills', 'skills.tools': 'Tools', 'skills.learning': 'Currently learning',

      'proj.label': '03 — Featured projects', 'proj.title': "Things I've built.",
      'proj.github': 'GitHub', 'proj.demo': 'Live Demo: Coming Soon', 'proj.ghsoon': 'GitHub: Coming Soon', 'proj.status': 'In Progress',
      'p1.title': 'Modern Calculator', 'p1.desc': 'A modern calculator with a clean interface and interactive functionality.',
      'p2.title': 'Counter App', 'p2.desc': 'A simple interactive counter application with increment and decrement functionality.',
      'p3.title': 'Madrasa Management Website', 'p3.desc': 'An ongoing project to build a modern madrasa website with an admin dashboard.',

      'svc.label': '04 — Services', 'svc.title': 'How I can help.',
      'svc1.title': 'Frontend Website Development', 'svc1.desc': 'Fast, clean websites built with HTML, CSS and JavaScript.',
      'svc2.title': 'Responsive Web Design', 'svc2.desc': 'Layouts that look great on mobile, tablet and desktop.',
      'svc3.title': 'React.js Development', 'svc3.desc': 'Interactive, component-based user interfaces with React.',
      'svc4.title': 'Landing Page Development', 'svc4.desc': 'Focused, attractive landing pages that present your idea clearly.',
      'svc5.title': 'Website Redesign', 'svc5.desc': 'A fresh, modern look for your existing website.',
      'svc6.title': 'Website Maintenance & Bug Fixing', 'svc6.desc': 'Updates, fixes and improvements to keep your site running well.',
      'svc.up': 'Coming soon', 'svc.up1': 'Backend Development', 'svc.up2': 'Full Stack Web Applications',
      'svc.upnote': "I'm currently learning Node.js, Express.js and MongoDB. These services will open as soon as I complete them.",

      'exp.label': '05 — Experience & Education', 'exp.title': 'My background.',
      'exp.h': 'Work experience', 'exp.time': '3 years',
      'exp.role': 'Online Marketplace Executive', 'exp.org': 'Hamd Bazar, Narsingdi',
      'exp.b1': 'Handling customer inquiries through phone and messages',
      'exp.b2': 'Providing product information and pricing',
      'exp.b3': 'Managing organic food orders',
      'exp.b4': 'Following up on deliveries',
      'exp.b5': 'Resolving customer issues',
      'edu.h': 'Education', 'edu.now': 'Currently learning',
      'edu1.title': 'MERN Stack Web Development', 'edu1.org': 'Creative IT Institute (MERN-2602)',
      'edu2.title': 'Dawrah-e-Hadith', 'edu2.org': 'Jamia Islamia Darul Uloom Saheprotab Madrasa, Narsingdi',
      'edu3.title': 'Alim', 'edu3.org': 'Bharapara Kamil Madrasa',
      'edu4.title': 'Dakhil', 'edu4.org': 'Bharapara Kamil Madrasa',

      'jr.label': '06 — Projects & Learning Journey', 'jr.title': 'My web development journey.',
      'jr1.title': 'Started the MERN Stack course', 'jr1.desc': 'Began learning full-stack web development at Creative IT Institute (MERN-2602).',
      'jr2.title': 'Built my first projects', 'jr2.desc': 'Practised HTML, CSS and JavaScript by building a Counter App and a Modern Calculator.',
      'jr3.title': 'Learning React.js', 'jr3.desc': 'Now building component-based interfaces, and working on a Madrasa Management Website with React.js, Tailwind CSS and Firebase.',
      'jr4.title': 'Next: the backend', 'jr4.desc': 'Node.js, Express.js, MongoDB and REST APIs, to complete my full-stack journey.',

      'ct.label': '07 — Contact', 'ct.title': "Let's build something great together.",
      'ct.text': "Have a project or an idea? Send me a message. I'd love to hear about it.",
      'ct.copy': 'Copy', 'ct.copied': 'Copied ✓', 'ct.chat': 'Chat',

      'ft.rights': 'All rights reserved', 'ft.top': 'Back to top ↑',
      'collab': "let's collab"
    },

    bn: {
      'nav.about': 'আমার সম্পর্কে', 'nav.skills': 'দক্ষতা', 'nav.projects': 'প্রজেক্ট',
      'nav.services': 'সেবাসমূহ', 'nav.experience': 'অভিজ্ঞতা', 'nav.talk': 'কথা বলি',

      'hero.badge': 'নতুন প্রজেক্টের জন্য প্রস্তুত',
      'hero.role': 'ফুল স্ট্যাক ওয়েব ডেভেলপার',
      'hero.tagline': 'আমি পরিষ্কার কোড ও সৃজনশীল ভাবনার মাধ্যমে আধুনিক, রেসপন্সিভ ও ব্যবহারবান্ধব ওয়েব অভিজ্ঞতা তৈরি করি।',
      'hero.cta1': 'আমার কাজ দেখুন', 'hero.cta2': 'প্রজেক্ট শুরু করুন',

      'card.crew': 'ক্রু পাস', 'card.role': 'ফুল স্ট্যাক ওয়েব ডেভেলপার', 'card.grab': 'কার্ডটি ধরে টানুন ↑',

      'strip.1': 'ফ্রন্টএন্ড ডেভেলপমেন্ট', 'strip.2': 'ব্যাকএন্ড ডেভেলপমেন্ট', 'strip.5': 'রেসপন্সিভ ডিজাইন',
      'tag.learning': 'শিখছি', 'tag.soon': 'শীঘ্রই',

      'about.hover': 'ছবির উপর মাউস নিন',
      'about.label': '০১ — আমার সম্পর্কে',
      'about.title': 'হ্যালো, আমি সাজ্জাদুল।',
      'about.p1': 'আমি মোঃ সাজ্জাদুল আলম, একজন উদ্যমী ফুল স্ট্যাক ওয়েব ডেভেলপার। আধুনিক ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন তৈরি করতে আমার ভালো লাগে। নতুন প্রযুক্তি শেখা, সমস্যার সমাধান করা এবং সৃজনশীল ভাবনাকে বাস্তবে রূপ দেওয়া আমার প্রিয়।',
      'about.s1': 'পরিচ্ছন্ন ও রক্ষণাবেক্ষণযোগ্য কোড', 'about.s2': 'সমস্যা সমাধান', 'about.s3': 'রেসপন্সিভ ওয়েব ডিজাইন',

      'skills.label': '০২ — দক্ষতা ও প্রযুক্তি', 'skills.title': 'আমার টুলবক্স।',
      'skills.main': 'প্রধান দক্ষতা', 'skills.tools': 'টুলস', 'skills.learning': 'বর্তমানে শিখছি',

      'proj.label': '০৩ — নির্বাচিত প্রজেক্ট', 'proj.title': 'আমার তৈরি কিছু কাজ।',
      'proj.github': 'গিটহাব', 'proj.demo': 'লাইভ ডেমো: শীঘ্রই আসছে', 'proj.ghsoon': 'গিটহাব: শীঘ্রই আসছে', 'proj.status': 'চলমান',
      'p1.title': 'মডার্ন ক্যালকুলেটর', 'p1.desc': 'পরিচ্ছন্ন ইন্টারফেস ও ইন্টারঅ্যাকটিভ ফিচারসহ একটি আধুনিক ক্যালকুলেটর।',
      'p2.title': 'কাউন্টার অ্যাপ', 'p2.desc': 'ইনক্রিমেন্ট ও ডিক্রিমেন্ট সুবিধাসহ একটি সহজ ও ইন্টারঅ্যাকটিভ কাউন্টার অ্যাপ্লিকেশন।',
      'p3.title': 'মাদরাসা ম্যানেজমেন্ট ওয়েবসাইট', 'p3.desc': 'অ্যাডমিন ড্যাশবোর্ডসহ একটি আধুনিক মাদরাসা ওয়েবসাইট তৈরির চলমান প্রজেক্ট।',

      'svc.label': '০৪ — সেবাসমূহ', 'svc.title': 'আমি যেভাবে সাহায্য করতে পারি।',
      'svc1.title': 'ফ্রন্টএন্ড ওয়েবসাইট ডেভেলপমেন্ট', 'svc1.desc': 'HTML, CSS ও JavaScript দিয়ে দ্রুত ও পরিচ্ছন্ন ওয়েবসাইট তৈরি।',
      'svc2.title': 'রেসপন্সিভ ওয়েব ডিজাইন', 'svc2.desc': 'মোবাইল, ট্যাবলেট ও ডেস্কটপ—সব ডিভাইসে সুন্দর দেখায় এমন লেআউট।',
      'svc3.title': 'React.js ডেভেলপমেন্ট', 'svc3.desc': 'React দিয়ে ইন্টারঅ্যাকটিভ ও কম্পোনেন্ট-ভিত্তিক ইউজার ইন্টারফেস।',
      'svc4.title': 'ল্যান্ডিং পেজ ডেভেলপমেন্ট', 'svc4.desc': 'আপনার আইডিয়া স্পষ্টভাবে তুলে ধরে এমন আকর্ষণীয় ল্যান্ডিং পেজ।',
      'svc5.title': 'ওয়েবসাইট রিডিজাইন', 'svc5.desc': 'আপনার বিদ্যমান ওয়েবসাইটকে দিন নতুন ও আধুনিক রূপ।',
      'svc6.title': 'ওয়েবসাইট রক্ষণাবেক্ষণ ও বাগ ফিক্সিং', 'svc6.desc': 'আপনার সাইট সচল রাখতে আপডেট, ত্রুটি সংশোধন ও উন্নয়ন।',
      'svc.up': 'শীঘ্রই আসছে', 'svc.up1': 'ব্যাকএন্ড ডেভেলপমেন্ট', 'svc.up2': 'ফুল স্ট্যাক ওয়েব অ্যাপ্লিকেশন',
      'svc.upnote': 'আমি বর্তমানে Node.js, Express.js ও MongoDB শিখছি। এগুলো সম্পন্ন করার পরই এই সেবাগুলো চালু হবে।',

      'exp.label': '০৫ — অভিজ্ঞতা ও শিক্ষা', 'exp.title': 'আমার পটভূমি।',
      'exp.h': 'কর্ম অভিজ্ঞতা', 'exp.time': '৩ বছর',
      'exp.role': 'অনলাইন মার্কেটপ্লেস এক্সিকিউটিভ', 'exp.org': 'হামদ বাজার, নরসিংদী',
      'exp.b1': 'ফোন ও মেসেজের মাধ্যমে গ্রাহকদের জিজ্ঞাসার উত্তর দেওয়া',
      'exp.b2': 'পণ্যের তথ্য ও মূল্য জানানো',
      'exp.b3': 'অর্গানিক খাবারের অর্ডার ব্যবস্থাপনা',
      'exp.b4': 'ডেলিভারির ফলোআপ করা',
      'exp.b5': 'গ্রাহকদের সমস্যার সমাধান করা',
      'edu.h': 'শিক্ষা', 'edu.now': 'বর্তমানে শিখছি',
      'edu1.title': 'MERN স্ট্যাক ওয়েব ডেভেলপমেন্ট', 'edu1.org': 'ক্রিয়েটিভ আইটি ইনস্টিটিউট (MERN-2602)',
      'edu2.title': 'দাওরায়ে হাদীস', 'edu2.org': 'জামিয়া ইসলামিয়া দারুল উলুম সাহেপ্রতাব মাদরাসা, নরসিংদী',
      'edu3.title': 'আলিম', 'edu3.org': 'ভরাপাড়া কামিল মাদরাসা',
      'edu4.title': 'দাখিল', 'edu4.org': 'ভরাপাড়া কামিল মাদরাসা',

      'jr.label': '০৬ — প্রজেক্ট ও শেখার যাত্রা', 'jr.title': 'আমার ওয়েব ডেভেলপমেন্ট যাত্রা।',
      'jr1.title': 'MERN স্ট্যাক কোর্স শুরু', 'jr1.desc': 'ক্রিয়েটিভ আইটি ইনস্টিটিউটে (MERN-2602) ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট শেখা শুরু করেছি।',
      'jr2.title': 'প্রথম প্রজেক্টগুলো তৈরি', 'jr2.desc': 'কাউন্টার অ্যাপ ও মডার্ন ক্যালকুলেটর বানিয়ে HTML, CSS ও JavaScript অনুশীলন করেছি।',
      'jr3.title': 'React.js শিখছি', 'jr3.desc': 'এখন কম্পোনেন্ট-ভিত্তিক ইন্টারফেস তৈরি করছি এবং React.js, Tailwind CSS ও Firebase দিয়ে মাদরাসা ম্যানেজমেন্ট ওয়েবসাইটে কাজ করছি।',
      'jr4.title': 'পরবর্তী ধাপ: ব্যাকএন্ড', 'jr4.desc': 'ফুল স্ট্যাক যাত্রা সম্পূর্ণ করতে Node.js, Express.js, MongoDB ও REST API শিখব।',

      'ct.label': '০৭ — যোগাযোগ', 'ct.title': 'চলুন, একসাথে দারুণ কিছু তৈরি করি।',
      'ct.text': 'কোনো প্রজেক্ট বা আইডিয়া আছে? আমাকে মেসেজ করুন। আপনার কথা শুনতে আমি আগ্রহী।',
      'ct.copy': 'কপি', 'ct.copied': 'কপি হয়েছে ✓', 'ct.chat': 'চ্যাট',

      'ft.rights': 'সর্বস্বত্ব সংরক্ষিত', 'ft.top': 'উপরে যান ↑',
      'collab': 'চলুন একসাথে কাজ করি'
    }
  };

  const META = {
    en: {
      title: 'MD. SAZZADUL ALAM | Full Stack Web Developer Portfolio',
      description: 'Portfolio of MD. SAZZADUL ALAM, a Full Stack Web Developer from Bangladesh building modern, responsive and user-friendly websites with React.js, Tailwind CSS and clean code.'
    },
    bn: {
      title: 'মোঃ সাজ্জাদুল আলম | ফুল স্ট্যাক ওয়েব ডেভেলপার পোর্টফোলিও',
      description: 'মোঃ সাজ্জাদুল আলমের পোর্টফোলিও। বাংলাদেশের একজন ফুল স্ট্যাক ওয়েব ডেভেলপার, যিনি React.js, Tailwind CSS ও পরিচ্ছন্ন কোড দিয়ে আধুনিক, রেসপন্সিভ ও ব্যবহারবান্ধব ওয়েবসাইট তৈরি করেন।'
    }
  };

  /* ---------- helpers ---------- */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const safe = (fn) => { try { fn(); } catch (err) { console.error(err); } };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------------------------------------------------------
     2. Language switcher (English / Bangla)
     --------------------------------------------------------- */
  let currentLang = 'en';

  function applyLang(lang) {
    if (!CONTENT[lang]) lang = 'en';
    currentLang = lang;
    const dict = CONTENT[lang];

    root.setAttribute('lang', lang);
    $$('[data-i18n]').forEach((el) => {
      const val = dict[el.getAttribute('data-i18n')];
      if (val !== undefined) el.textContent = val;
    });

    document.title = META[lang].title;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', META[lang].description);

    $$('.lang-btn').forEach((btn) => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
  }

  function initLang() {
    let saved = 'en';
    try { saved = localStorage.getItem('lang') || 'en'; } catch (e) { /* ignore */ }
    $$('.lang-btn').forEach((btn) => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));
    if (saved !== 'en') applyLang(saved);
  }

  /* ---------------------------------------------------------
     3. Loader: "● REC 00:00:00:00" timecode, under 1 second
     --------------------------------------------------------- */
  let loaded = false;
  function finishLoad() {
    if (loaded) return;
    loaded = true;
    root.classList.add('is-loaded');
    document.dispatchEvent(new CustomEvent('portfolio:loaded'));
  }

  function runLoader() {
    setTimeout(finishLoad, 3500); // safety: never get stuck on the loader
    const tc = $('#timecode');
    if (reduceMotion || !tc) { finishLoad(); return; }
    const start = performance.now();
    const DURATION = 900;
    const pad = (n) => String(n).padStart(2, '0');
    (function tick(now) {
      const ms = Math.min(DURATION, now - start);
      tc.textContent = 'REC 00:00:' + pad(Math.floor(ms / 1000)) + ':' + pad(Math.floor((ms % 1000) / 1000 * 24));
      if (ms < DURATION) requestAnimationFrame(tick); else finishLoad();
    })(start);
  }

  /* ---------------------------------------------------------
     4. EFFECT 1: Hanging, stretchy ID card
        Verlet rope: 12 segments, gravity 0.55, damping 0.982,
        max speed 16 px/frame, constraint only pulls (never pushes)
     --------------------------------------------------------- */
  function initIdCard() {
    const stage = $('#idStage');
    const card = $('#idCard');
    const band = $('#strapBand');
    const guide = $('#strapGuide');
    if (!stage || !card || !band || !guide) return;

    card.style.zoom = '1'; // size on phones is handled below with scale()

    const N = 12;            // rope segments
    const GRAVITY = 0.55;
    const DAMPING = 0.982;
    const MAX_SPEED = 16;
    const ITERATIONS = 10;

    let k = 1, W = 250, H = 360;       // card scale + size
    let stageLeft = 0, sw = 0, sh = 0; // stage measurements
    let L = 190, seg = L / N, cx = 0;  // rope length, segment, anchor x
    let pts = [];
    let running = false, released = false, dragging = false, restFrames = 0;
    const target = { x: 0, y: 0 };
    const grab = { x: 0, y: 0 };
    let hist = [];

    function measure() {
      sw = stage.clientWidth;
      sh = stage.clientHeight;
      stageLeft = stage.getBoundingClientRect().left;
      k = window.innerWidth <= 560 ? 0.86 : 1;
      W = 250 * k;
      H = 360 * k;
      L = Math.round(clamp(sh * 0.3, 120, 230));
      seg = L / N;
      cx = sw / 2;
    }

    function hang() {
      pts = Array.from({ length: N + 1 }, (_, i) => ({ x: cx, y: i * seg, px: cx, py: i * seg }));
    }

    // Start above the screen so the card drops in and bounces
    function dropPose() {
      pts = Array.from({ length: N + 1 }, (_, i) => {
        const y = -(H + 60) * (i / N);
        const x = cx + i * 0.8;
        return { x, y, px: x, py: y };
      });
    }

    function bounds() {
      return { min: -stageLeft + W / 2 + 8, max: window.innerWidth - stageLeft - W / 2 - 8 };
    }

    function step() {
      const b = bounds();
      for (let i = 1; i <= N; i++) {
        const p = pts[i];
        if (dragging && i === N) continue;
        let vx = (p.x - p.px) * DAMPING;
        let vy = (p.y - p.py) * DAMPING + GRAVITY;
        const sp = Math.hypot(vx, vy);
        if (sp > MAX_SPEED) { vx *= MAX_SPEED / sp; vy *= MAX_SPEED / sp; }
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy;
      }

      if (dragging) {
        const last = pts[N];
        last.px = last.x; last.py = last.y;
        last.x = target.x; last.y = target.y;
      }

      // Distance constraints: only pull when stretched, never push
      for (let it = 0; it < ITERATIONS; it++) {
        for (let i = 0; i < N; i++) {
          const a = pts[i], c = pts[i + 1];
          const dx = c.x - a.x, dy = c.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          if (d <= seg) continue;
          const diff = (d - seg) / d;
          const wa = i === 0 ? 0 : 1;
          const wc = (dragging && i + 1 === N) ? 0 : 1;
          const tw = wa + wc;
          if (!tw) continue;
          a.x += dx * diff * wa / tw; a.y += dy * diff * wa / tw;
          c.x -= dx * diff * wc / tw; c.y -= dy * diff * wc / tw;
        }
      }

      // Keep the card inside the screen (soft bounce off the sides)
      if (b.min < b.max) {
        for (let i = 1; i <= N; i++) {
          const p = pts[i];
          if (p.x < b.min) { const v = p.x - p.px; p.x = b.min; p.px = b.min + v * 0.5; }
          else if (p.x > b.max) { const v = p.x - p.px; p.x = b.max; p.px = b.max + v * 0.5; }
        }
      }
    }

    function render() {
      const last = pts[N], prev = pts[N - 1];
      const angle = Math.atan2(-(last.x - prev.x), last.y - prev.y);
      card.style.transform =
        'translate3d(' + (last.x - cx).toFixed(2) + 'px,' + last.y.toFixed(2) + 'px,0) rotate(' + angle.toFixed(4) + 'rad) scale(' + k + ')';

      let d = 'M ' + cx.toFixed(1) + ' -30 L ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      for (let i = 1; i < N; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        d += ' Q ' + pts[i].x.toFixed(1) + ' ' + pts[i].y.toFixed(1) + ' ' + mx.toFixed(1) + ' ' + my.toFixed(1);
      }
      d += ' L ' + last.x.toFixed(1) + ' ' + last.y.toFixed(1);
      band.setAttribute('d', d);
      guide.setAttribute('d', d);
    }

    function atRest() {
      let max = 0;
      for (let i = 1; i <= N; i++) {
        max = Math.max(max, Math.abs(pts[i].x - pts[i].px), Math.abs(pts[i].y - pts[i].py));
      }
      restFrames = max < 0.03 ? restFrames + 1 : 0;
      return restFrames > 45;
    }

    function frame() {
      if (!running) return;
      step();
      render();
      if (!dragging && atRest()) { running = false; return; }
      requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      running = true;
      restFrames = 0;
      requestAnimationFrame(frame);
    }

    function release() {
      if (released) return;
      released = true;
      if (reduceMotion) { hang(); render(); return; }
      dropPose();
      render();
      start();
    }

    /* --- dragging --- */
    function toStage(e) {
      const r = stage.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function setTarget(x, y) {
      const maxD = L * 1.5; // how far the strap may stretch
      const dx = x - cx, dy = y;
      const d = Math.hypot(dx, dy);
      if (d > maxD) { x = cx + dx * maxD / d; y = dy * maxD / d; }
      const b = bounds();
      if (b.min < b.max) x = clamp(x, b.min, b.max);
      target.x = x;
      target.y = Math.max(10, y);
    }

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      const last = pts[N];
      let vx = 0, vy = 0;
      if (hist.length > 1) {
        const a = hist[0], b = hist[hist.length - 1];
        const frames = Math.max(1, (b.t - a.t) / 16.67);
        vx = (b.x - a.x) / frames;
        vy = (b.y - a.y) / frames;
      }
      // scale the throw down so the card can't leave the screen
      vx = clamp(vx * 0.45, -MAX_SPEED * 0.8, MAX_SPEED * 0.8);
      vy = clamp(vy * 0.45, -MAX_SPEED * 0.8, MAX_SPEED * 0.8);
      last.px = last.x - vx;
      last.py = last.y - vy;
      hist = [];
      start();
    }

    if (!reduceMotion) {
      card.addEventListener('pointerdown', (e) => {
        if (!released) return;
        e.preventDefault();
        try { card.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        dragging = true;
        const m = toStage(e);
        const last = pts[N];
        grab.x = last.x - m.x;
        grab.y = last.y - m.y;
        target.x = last.x;
        target.y = last.y;
        hist = [{ x: m.x, y: m.y, t: performance.now() }];
        start();
      });
      card.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const m = toStage(e);
        hist.push({ x: m.x, y: m.y, t: performance.now() });
        if (hist.length > 6) hist.shift();
        setTarget(m.x + grab.x, m.y + grab.y);
      });
      card.addEventListener('pointerup', endDrag);
      card.addEventListener('pointercancel', endDrag);
      card.addEventListener('lostpointercapture', endDrag);
    }

    /* --- setup --- */
    measure();
    if (reduceMotion) { released = true; hang(); } else { dropPose(); }
    render();

    document.addEventListener('portfolio:loaded', release);

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        measure();
        if (!released) { dropPose(); render(); return; }
        hang();
        render();
      }, 150);
    });
  }

  /* ---------------------------------------------------------
     5. EFFECT 2: Iron Man mask reveal lens
        radius: 20% of frame on hover, 32% while pressed, 0 on leave
     --------------------------------------------------------- */
  function initReveal() {
    const wrap = $('#reveal');
    const frame = wrap && $('.reveal-frame', wrap);
    if (!wrap || !frame) return;

    let tx = 0, ty = 0, x = 0, y = 0, r = 0, tr = 0;
    let raf = 0, pressed = false, inside = false;

    function size() { return frame.getBoundingClientRect().width || 400; }

    function loop() {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      r += (tr - r) * 0.18;
      frame.style.setProperty('--mx', x.toFixed(1) + 'px');
      frame.style.setProperty('--my', y.toFixed(1) + 'px');
      frame.style.setProperty('--r', Math.max(0, r).toFixed(1) + 'px');
      wrap.classList.toggle('is-active', r > 1);

      const moving = Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 || Math.abs(tr - r) > 0.3;
      raf = moving ? requestAnimationFrame(loop) : 0;
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    function setRadius() {
      tr = inside ? size() * (pressed ? 0.32 : 0.2) : 0;
    }

    function pos(e) {
      const rect = frame.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
    }

    frame.addEventListener('pointerenter', (e) => {
      pos(e);
      if (!inside) { x = tx; y = ty; }
      inside = true;
      if (e.pointerType === 'mouse') document.body.classList.add('over-reveal');
      setRadius(); kick();
    });
    frame.addEventListener('pointermove', (e) => { pos(e); kick(); });
    frame.addEventListener('pointerdown', (e) => {
      pos(e);
      if (!inside) { x = tx; y = ty; }
      inside = true; pressed = true;
      if (e.pointerType === 'touch') { tr = size() * 0.26; kick(); return; }
      setRadius(); kick();
    });
    const up = (e) => {
      pressed = false;
      if (e.pointerType === 'touch') { inside = false; }
      setRadius(); kick();
    };
    frame.addEventListener('pointerup', up);
    frame.addEventListener('pointercancel', up);
    frame.addEventListener('pointerleave', () => {
      inside = false; pressed = false;
      document.body.classList.remove('over-reveal');
      setRadius(); kick();
    });
  }

  /* ---------------------------------------------------------
     6. EFFECT 4: Cursor follower ring
        5px dot (exact) + 34px ring (lerp 0.2) + 40px halo (lerp 0.12)
     --------------------------------------------------------- */
  function initCursor() {
    if (isTouch || reduceMotion) return;
    const wrap = $('#cursor');
    const dot = $('#cursorDot');
    const ring = $('#cursorRing');
    const halo = $('#cursorHalo');
    if (!wrap || !dot || !ring || !halo) return;

    const HOVER = 'a, button, [role="button"], video, iframe, summary, input, textarea, select, .idcard, [data-cursor]';
    let mx = -100, my = -100, rx = -100, ry = -100, hx = -100, hy = -100;
    let raf = 0, shown = false;

    function loop() {
      rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2;
      hx += (mx - hx) * 0.12; hy += (my - hy) * 0.12;
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
      halo.style.transform = 'translate3d(' + hx.toFixed(1) + 'px,' + hy.toFixed(1) + 'px,0)';
      const moving = Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1 || Math.abs(mx - hx) > 0.1 || Math.abs(my - hy) > 0.1;
      raf = moving ? requestAnimationFrame(loop) : 0;
    }

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!shown) {
        shown = true;
        rx = hx = mx; ry = hy = my;
        wrap.classList.add('is-on');
      }
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });

    document.addEventListener('pointerover', (e) => {
      const t = e.target;
      wrap.classList.toggle('is-hover', !!(t && t.closest && t.closest(HOVER)));
    });

    document.documentElement.addEventListener('mouseleave', () => { wrap.classList.remove('is-on'); shown = false; });
  }

  /* ---------------------------------------------------------
     7. Scroll: progress line, nav hide, pill, reveal-on-scroll
     --------------------------------------------------------- */
  function initScroll() {
    const nav = $('#navWrap');
    const prog = $('#progress');
    let last = window.scrollY, ticking = false;

    function update() {
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      if (prog) prog.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      if (nav) {
        if (y > last + 6 && y > 140) nav.classList.add('nav-hidden');
        else if (y < last - 6 || y < 140) nav.classList.remove('nav-hidden');
      }
      last = y;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    // Hide the floating pill while the contact section is on screen
    const pill = $('#collabPill');
    const contact = $('#contact');
    if (pill && contact && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        pill.classList.toggle('is-hidden', entries[0].isIntersecting);
      }, { threshold: 0.3 }).observe(contact);
    }
  }

  function initFx() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const targets = $$(
      '.section .label, .section .h2, .about-copy .lead, .pills, .reveal, .panel, .project, .service, .upcoming, .entry, .step, .contact-card'
    );
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
        const delay = (siblings.indexOf(el) % 4) * 90;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('in');
        // Remove helper classes afterwards so hover effects keep working
        setTimeout(() => {
          el.classList.remove('fx', 'in');
          el.style.transitionDelay = '';
        }, 1000 + delay);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    targets.forEach((el) => { el.classList.add('fx'); io.observe(el); });
  }

  /* ---------------------------------------------------------
     8. Copy-email button
     --------------------------------------------------------- */
  function initCopy() {
    const btn = $('#copyEmail');
    if (!btn) return;
    const label = $('span', btn);
    let timer = 0;

    function done() {
      btn.classList.add('is-copied');
      if (label) label.textContent = CONTENT[currentLang]['ct.copied'];
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label) label.textContent = CONTENT[currentLang]['ct.copy'];
      }, 1800);
    }

    btn.addEventListener('click', () => {
      const text = btn.dataset.copy || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
      function fallback() {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (err) { /* ignore */ }
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------------------------------------------------------
     Start everything
     --------------------------------------------------------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  safe(initLang);
  safe(initIdCard);
  safe(initReveal);
  safe(initCursor);
  safe(initScroll);
  safe(initFx);
  safe(initCopy);
  safe(runLoader);
})();
