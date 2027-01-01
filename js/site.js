(function () {
  var $ = function (id) { return document.getElementById(id); };

  /* Always start cleanly at the top on open/refresh unless navigating to a #section hash */
  if (!window.location.hash) {
    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
    window.scrollTo(0, 0);
  }

  function pills(el, items, cur, on) {
    if (!el) return;
    el.innerHTML = '';
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill press';
      b.textContent = it.label;
      b.setAttribute('aria-pressed', String(it.key === cur));
      b.addEventListener('click', function () { on(it.key); });
      el.appendChild(b);
    });
  }

  function sg(n) { return n === 0 ? '0' : (n > 0 ? '+' : '−') + Math.abs(n); }

  /* ===== BURGER MENU (ALL VIEWPORTS) ===== */
  var menuBtn = $('menuBtn'), mobileMenu = $('mobileMenu');
  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(!mobileMenu.classList.contains('open'));
    });
    mobileMenu.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('click', function (e) {
      if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
        setMenu(false);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) setMenu(false);
    });
  }

  /* ===== ONE-CLICK PRINT / SAVE PDF CV ===== */
  [].forEach.call(document.querySelectorAll('[data-print-cv]'), function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });

  /* ===== SCROLL PROGRESS RAIL + HEADER SCROLL STATE + CHAPTER SCROLL-SPY ===== */
  var scrollFill = $('scrollFill');
  var topBar = document.querySelector('header.top-bar');
  var navLinks = [].slice.call(document.querySelectorAll('#mobileMenu a[data-sec]'));
  var sections = navLinks.map(function (a) { return $(a.getAttribute('data-sec')); }).filter(Boolean);

  function onScroll() {
    if (topBar) topBar.classList.toggle('scrolled', window.scrollY > 12);
    if (scrollFill) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      scrollFill.style.width = pct.toFixed(1) + '%';
    }
    if (sections.length) {
      var activeId = '';
      var offset = window.scrollY + 140;
      sections.forEach(function (sec) {
        if (sec.offsetTop <= offset) activeId = sec.id;
      });
      navLinks.forEach(function (a) {
        var isCur = activeId !== '' && a.getAttribute('data-sec') === activeId;
        a.classList.toggle('active', isCur);
        if (isCur) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ===== HERO TYPEWRITER + SYNCED PORTRAIT TRANSITION ===== */
  var heroType = $('heroType');
  var avatarSlides = [].slice.call(document.querySelectorAll('#heroAvatar .avatar-slide'));
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function showAvatar(idx) {
    if (!avatarSlides.length) return;
    avatarSlides.forEach(function (img, i) {
      img.classList.toggle('active', i === idx);
    });
  }
  if (heroType && !reduceMotion) {
    var phrases = [
      'Hey, I’m Amay Passi.',
      'Data analyst by trade, AI builder by obsession.',
      'From messy spreadsheets to live tools.',
      'I find the gap, then build the fix.',
      'Power BI, SQL, and applied AI.',
      'Teaching teams what AI can actually ship.',
      'Based in Barcelona. Curious everywhere.'
    ];
    var pi = 0, ai = 0, ci = phrases[0].length, deleting = false;
    showAvatar(0);
    function tickType() {
      var word = phrases[pi];
      if (!deleting) {
        ci++;
        heroType.textContent = word.slice(0, ci);
        if (ci === word.length) {
          deleting = true;
          setTimeout(tickType, 2100);
        } else {
          setTimeout(tickType, 68);
        }
      } else {
        ci--;
        heroType.textContent = word.slice(0, ci);
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
          ai = (ai + 1) % avatarSlides.length;
          showAvatar(ai);
          setTimeout(tickType, 340);
        } else {
          setTimeout(tickType, 36);
        }
      }
    }
    setTimeout(function () { deleting = true; tickType(); }, 2200);
  }

  /* ===== SCROLL REVEAL (respects prefers-reduced-motion) ===== */
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ===== CHAPTER 02: INTERACTIVE 4-STOP STORYLINE ===== */
  var STORY = [
    {
      yr: '2016–2018',
      city: 'Munich',
      meta: 'Chapter 01 · Munich International School',
      title: 'Growing up international and curious.',
      body: 'I completed my International Baccalaureate Diploma in Munich, surrounded by people from all over the world. That international environment shaped how I communicate today: explain things clearly, drop unnecessary jargon, and meet people where they are.',
      keyLabel: 'What stuck with me',
      keyVal: 'Clear communication across cultures, plus a lasting love for sports and getting out into the Bavarian forests and trails.'
    },
    {
      yr: '2018–2022',
      city: 'Maastricht',
      meta: 'Chapter 02 · Maastricht University (BSc & MSc)',
      title: 'Business first, then falling in love with data.',
      body: 'I studied Business and Business Economics before specialising in an MSc in Business Intelligence and Smart Services. I never studied computer science — instead, I learned how businesses make decisions and how data sharpens them.',
      keyLabel: 'Turning point',
      keyVal: 'My master’s thesis built a predictive model for US election outcomes — proving to me that turning messy real-world signals into clear forecasts is what I wanted to do.'
    },
    {
      yr: '2022–2025',
      city: 'Barcelona · Junior',
      meta: 'Chapter 03 · Junior Data Analyst, Allianz Technology',
      title: 'Learning the craft on real enterprise data.',
      body: 'Moving to Barcelona in December 2022, I started with operational reporting, ETL pipelines, and data governance. I saw firsthand how quickly trust breaks when two departments show different numbers — so I focused on building one reliable source of truth.',
      keyLabel: 'Foundation built',
      keyVal: 'Automated workflows with Power Automate and SharePoint, standardized multi-source datasets, and led executive walkthroughs.'
    },
    {
      yr: '2025–Now',
      city: 'Barcelona · AI Builder',
      meta: 'Chapter 04 · Senior Data Analyst & AI Builder, Allianz Technology',
      title: 'From exposing broken processes to shipping the fix.',
      body: 'Once a dashboard makes a broken workflow obvious, I do not want to stop at the chart. Today I combine 4+ years of analytics with AI coding agents (Claude Code) — writing clear briefs, making product decisions, and testing every flow myself.',
      keyLabel: 'Shipped in the last year',
      keyVal: 'A live TypeScript & React hiring-approval portal (~70 approvers in 3 months), a SQL write-back workforce planning tool for 20+ global HR partners, safe Python/SQL month-end pipelines, and internal Power BI & GenAI Essentials teaching.'
    }
  ];

  var storyStops = $('storyStops');
  var storyIdx = 0;

  function renderStory(i, focusStop) {
    storyIdx = (i + STORY.length) % STORY.length;
    var s = STORY[storyIdx];
    $('storyMeta').textContent = s.meta;
    $('storyTitle').textContent = s.title;
    $('storyBody').textContent = s.body;
    $('storyKeyLabel').textContent = s.keyLabel;
    $('storyKeyVal').textContent = s.keyVal;
    $('storyCount').textContent = '0' + (storyIdx + 1) + ' / 0' + STORY.length;
    if (storyStops) {
      [].forEach.call(storyStops.children, function (b, j) {
        b.setAttribute('aria-selected', String(j === storyIdx));
        b.tabIndex = j === storyIdx ? 0 : -1;
      });
      if (focusStop && storyStops.children[storyIdx]) storyStops.children[storyIdx].focus();
    }
  }

  if (storyStops) {
    STORY.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'stop-btn press';
      b.setAttribute('role', 'tab');
      b.innerHTML = '<span class="yr"></span><span class="city"></span>';
      b.firstChild.textContent = s.yr;
      b.lastChild.textContent = s.city;
      b.addEventListener('click', function () { renderStory(i); });
      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); renderStory(i + 1, true); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); renderStory(i - 1, true); }
      });
      storyStops.appendChild(b);
    });
    $('storyPrev').addEventListener('click', function () { renderStory(storyIdx - 1); });
    $('storyNext').addEventListener('click', function () { renderStory(storyIdx + 1); });
    renderStory(0);
  }

  /* ===== EXPERIENCE DECK LEFT/RIGHT CONTROLS ===== */
  var expDeck = $('expDeck');
  if (expDeck && $('deckPrev') && $('deckNext')) {
    $('deckPrev').addEventListener('click', function () {
      expDeck.scrollBy({ left: -Math.min(460, expDeck.clientWidth * 0.85), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    $('deckNext').addEventListener('click', function () {
      expDeck.scrollBy({ left: Math.min(460, expDeck.clientWidth * 0.85), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ===== 7 SKILL TABS ===== */
  var panels = [].slice.call(document.querySelectorAll('#panels .panel'));
  var tabs = $('tabs');
  var reel = $('reel'), rt = null;

  function fitReel() {
    if (reel && reel.clientWidth) {
      reel.style.setProperty('--rs', reel.clientWidth / 1280);
    }
  }

  function show(i, focus) {
    if (!panels.length || !tabs) return;
    i = Math.max(0, Math.min(panels.length - 1, i));
    panels.forEach(function (p, j) { p.hidden = j !== i; });
    [].forEach.call(tabs.children, function (t, j) {
      t.setAttribute('aria-selected', String(j === i));
      t.tabIndex = j === i ? 0 : -1;
    });
    if (focus && tabs.children[i]) tabs.children[i].focus();
    if (tabs.scrollWidth > tabs.clientWidth && tabs.children[i]) {
      tabs.scrollLeft = tabs.children[i].offsetLeft - 12;
    }
    fitReel();
  }

  if (tabs && panels.length) {
    panels.forEach(function (p, i) {
      var pid = 'skill-panel-' + i;
      p.id = pid;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab press';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', pid);
      b.innerHTML = '<span class="n">0' + (i + 1) + '</span><span></span>';
      b.lastChild.textContent = p.getAttribute('data-tab');
      b.addEventListener('click', function () { show(i); });
      b.addEventListener('keydown', function (e) {
        var k = e.key, n = -1;
        if (k === 'ArrowRight' || k === 'ArrowDown') n = (i + 1) % panels.length;
        else if (k === 'ArrowLeft' || k === 'ArrowUp') n = (i - 1 + panels.length) % panels.length;
        else if (k === 'Home') n = 0;
        else if (k === 'End') n = panels.length - 1;
        if (n > -1) { e.preventDefault(); show(n, true); }
      });
      tabs.appendChild(b);

      var next = (i + 1) % panels.length;
      var nb = document.createElement('button');
      nb.type = 'button';
      nb.className = 'btn press';
      nb.style.marginTop = '20px';
      nb.textContent = (next ? 'Next skill: ' : 'Back to the first skill: ') + panels[next].getAttribute('data-tab');
      nb.addEventListener('click', function () {
        show(next);
        var skillsSec = $('skills');
        if (skillsSec) skillsSec.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      });
      p.appendChild(nb);
    });
  }

  /* "How I Help" direct demo launchers */
  [].forEach.call(document.querySelectorAll('[data-open-demo]'), function (btn) {
    btn.addEventListener('click', function () {
      var idx = parseInt(btn.getAttribute('data-open-demo'), 10);
      if (!isNaN(idx)) show(idx);
      var skillsSec = $('skills');
      if (skillsSec) skillsSec.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ===== DEMO 1: LOCATION RULE ===== */
  var S = {
    claims: { label: 'Claims platform', hubs: { 'Lisbon': 'primary hub', 'Kraków': 'secondary hub', 'Pune': 'support hub' } },
    data: { label: 'Data warehouse', hubs: { 'Kraków': 'primary hub', 'Manila': 'secondary hub' } },
    desk: { label: 'Workplace support', hubs: null }
  };
  var K = {
    cloud: { label: 'Cloud engineer', m: { 'Lisbon': '1st preferred', 'Kraków': '2nd preferred' } },
    dataeng: { label: 'Data engineer', m: { 'Kraków': '1st preferred', 'Pune': 'support' } },
    analyst: { label: 'Service desk analyst', m: { 'Manila': '1st preferred' } }
  };
  var loc = { s: 'claims', k: 'cloud' };
  function locDraw() {
    if (!$('locOut')) return;
    pills($('locServices'), Object.keys(S).map(function (k) { return { key: k, label: S[k].label }; }), loc.s, function (k) { loc.s = k; locDraw(); });
    pills($('locSkills'), Object.keys(K).map(function (k) { return { key: k, label: K[k].label }; }), loc.k, function (k) { loc.k = k; locDraw(); });
    var hubs = S[loc.s].hubs, m = K[loc.k].m, head, note, rows = [];
    if (!hubs) {
      head = 'This service has no location rule, so the suggestion follows the skill.';
      rows = Object.keys(m).map(function (c) { return [c, m[c] + ' for the skill']; });
      note = 'The requester can still choose another location, with a reason.';
    } else {
      var sh = Object.keys(hubs).filter(function (c) { return m[c]; });
      if (sh.length) {
        head = 'Suggested: where the service and the skill agree.';
        rows = sh.map(function (c) { return [c, hubs[c] + ' for the service, ' + m[c] + ' for the skill']; });
        var left = Object.keys(hubs).filter(function (c) { return !m[c]; });
        note = left.length ? 'Left out: ' + left.join(', ') + '. The service runs there, but the skill is not mandated there.' : 'Every service location is also mandated for this skill.';
      } else {
        head = 'No shared location. The form shows both lists and asks for a reason.';
        rows = Object.keys(hubs).map(function (c) { return [c, hubs[c] + ' for the service']; })
          .concat(Object.keys(m).map(function (c) { return [c, m[c] + ' for the skill']; }));
        note = 'A reason is required before the request can be submitted.';
      }
    }
    var o = $('locOut'); o.innerHTML = '';
    var p = document.createElement('p'); p.className = 'big'; p.textContent = head; p.style.marginBottom = '10px'; o.appendChild(p);
    rows.forEach(function (r) {
      var d = document.createElement('div'); d.className = 'row';
      var b = document.createElement('b'); b.textContent = r[0];
      var s = document.createElement('span'); s.textContent = r[1];
      d.appendChild(b); d.appendChild(s); o.appendChild(d);
    });
    var n = document.createElement('p'); n.className = 'muted'; n.style.marginTop = '10px'; n.textContent = note; o.appendChild(n);
  }

  /* ===== DEMO 2: WATERFALL ===== */
  var D = [
    { k: 'demand', name: 'New demand', short: 'Demand', d: 64 },
    { k: 'gains', name: 'Productivity gains', short: 'Gains', d: -38 },
    { k: 'moves', name: 'Transfers', short: 'Moves', d: -12 },
    { k: 'temp', name: 'Temporary effects', short: 'Temp', d: 9 }
  ];
  var off = {}, base = 1200, floor = 1120, sc = 1.25;
  function brDraw() {
    var ch = $('brChart'), nm = $('brNames');
    if (!ch || !nm) return;
    var bars = [{ n: 'Start', v: base.toLocaleString('en-US'), h: (base - floor) * sc, mb: 0, c: 'var(--ink)' }], cur = base;
    D.forEach(function (d) {
      if (off[d.k]) {
        bars.push({ n: d.short, v: 'off', h: 4, mb: (cur - floor) * sc, c: 'var(--line)' });
      } else {
        var nx = cur + d.d;
        bars.push({ n: d.short, v: sg(d.d), h: Math.abs(d.d) * sc, mb: (Math.min(cur, nx) - floor) * sc, c: d.d > 0 ? 'var(--accent)' : 'var(--muted)' });
        cur = nx;
      }
    });
    bars.push({ n: 'Latest', v: cur.toLocaleString('en-US'), h: (cur - floor) * sc, mb: 0, c: 'var(--ink)' });
    if (!ch.children.length) {
      bars.forEach(function () {
        var c = document.createElement('div'); c.className = 'col';
        c.innerHTML = '<div class="val"></div><div class="bar"></div>';
        ch.appendChild(c); nm.appendChild(document.createElement('div'));
      });
    }
    bars.forEach(function (b, i) {
      var c = ch.children[i]; c.firstChild.textContent = b.v;
      var e = c.lastChild; e.style.height = Math.round(b.h) + 'px'; e.style.marginBottom = Math.round(b.mb) + 'px'; e.style.background = b.c;
      nm.children[i].textContent = b.n;
    });
    var net = cur - base;
    $('brSum').textContent = 'Baseline ' + base.toLocaleString('en-US') + '. Latest month ' + cur.toLocaleString('en-US') + '. Net change ' + sg(net) + '.';
    var ck = $('brChecks');
    if (ck && !ck.children.length) {
      D.forEach(function (d) {
        var l = document.createElement('label');
        var i = document.createElement('input'); i.type = 'checkbox'; i.checked = true;
        i.addEventListener('change', function () { off[d.k] = !i.checked; brDraw(); });
        var s = document.createElement('span'); s.textContent = d.name + ' (' + sg(d.d) + ')';
        l.appendChild(i); l.appendChild(s); ck.appendChild(l);
      });
    }
  }

  /* ===== DEMO 3: REORG ===== */
  var reMode = 'old';
  var RE = {
    old: {
      heads: ['Unit', 'Before', 'After', 'Reported change'],
      rows: [['Apps', '40', '29', '−11'], ['Platform', '30', '0', '−30'], ['Cloud', '0', '30', '+30'], ['Support', '30', '42', '+12']],
      foot: ['Total', '100', '101', '+1'],
      note: 'The report says the reorganisation added one person. A reorganisation only moves people, so that cannot be true.'
    },
    new: {
      heads: ['Unit', 'Plan before', 'Restated plan', 'What happened'],
      rows: [['Apps', '40', '30', '10 people moved to Support'], ['Platform', '30', '0', 'Renamed to Cloud'], ['Cloud', '0', '30', 'Takes over Platform’s plan'], ['Support', '30', '40', 'Received 10 people from Apps']],
      foot: ['Total', '100', '100', 'Totals match'],
      note: 'Following each person shows one rename and one real transfer. The stray +1 was two joiners and one leaver, which are not reorganisation moves.'
    }
  };
  function reDraw() {
    var t = $('reTable'); if (!t) return;
    pills($('reTabs'), [{ key: 'old', label: 'The standard report' }, { key: 'new', label: 'My method' }], reMode, function (k) { reMode = k; reDraw(); });
    var r = RE[reMode]; t.innerHTML = '';
    var th = t.createTHead().insertRow();
    r.heads.forEach(function (h) { var c = document.createElement('th'); c.scope = 'col'; c.textContent = h; th.appendChild(c); });
    var tb = t.createTBody();
    r.rows.forEach(function (row) { var tr = tb.insertRow(); row.forEach(function (v, i) { var c = document.createElement(i ? 'td' : 'th'); if (!i) c.scope = 'row'; c.textContent = v; tr.appendChild(c); }); });
    var tf = t.createTFoot().insertRow();
    r.foot.forEach(function (v, i) { var c = document.createElement(i ? 'td' : 'th'); if (!i) c.scope = 'row'; c.textContent = v; tf.appendChild(c); });
    $('reNote').textContent = r.note;
  }

  /* ===== DEMO 4: PIPELINE ===== */
  var pl = { s: 'clean', ran: false };
  var PN = { clean: 'A normal month', idchange: 'Some IDs changed', lost: 'Some edits cannot be matched' };
  function plDraw() {
    var o = $('plOut'); if (!o) return;
    pills($('plScen'), Object.keys(PN).map(function (k) { return { key: k, label: PN[k] }; }), pl.s, function (k) { pl.s = k; pl.ran = false; plDraw(); });
    o.innerHTML = '';
    if (!pl.ran) {
      var p = document.createElement('p'); p.className = 'muted'; p.textContent = 'Nothing has run yet. Choose a month, then run the load.'; o.appendChild(p); return;
    }
    var st = [
      ['Back up the current table', 'A copy is saved before anything changes.', 'Done', 'g'],
      ['Rebuild calculated columns', 'Joiners, leavers and movers are recalculated.', 'Done', 'g']
    ], v = 'Load complete. The report shows the new month with every edit intact.';
    if (pl.s === 'clean') {
      st.push(['Restore manual edits', 'Every edit matched.', 'Done', 'g'], ['Check for lost edits', 'None at risk.', 'Done', 'g'], ['Load in one transaction', 'Loaded, then verified.', 'Done', 'g']);
    } else if (pl.s === 'idchange') {
      st.push(['Restore manual edits', '3 edits missed the first match and were recovered by person ID.', 'Recovered', ''], ['Check for lost edits', 'None at risk.', 'Done', 'g'], ['Load in one transaction', 'Loaded, then verified.', 'Done', 'g']);
    } else {
      st.push(['Restore manual edits', '2 edits have no match.', 'Flagged', ''], ['Check for lost edits', 'Loading now would erase 2 edits.', 'Stopped', 'k'], ['Load in one transaction', 'Not run. Nothing was written.', 'Skipped', 'g']);
      v = 'Load paused. The table is untouched until someone resolves the 2 edits.';
    }
    st.forEach(function (s) {
      var d = document.createElement('div'); d.className = 'status';
      var b = document.createElement('b'); b.textContent = s[0];
      var sm = document.createElement('small'); sm.textContent = s[1];
      var c = document.createElement('span'); c.className = 'chip ' + s[3]; c.textContent = s[2];
      d.appendChild(b); d.appendChild(c); d.appendChild(sm); o.appendChild(d);
    });
    var p2 = document.createElement('p'); p2.className = 'big'; p2.style.marginTop = '14px'; p2.textContent = v; o.appendChild(p2);
  }
  if ($('plRun')) $('plRun').addEventListener('click', function () { pl.ran = true; plDraw(); });

  /* ===== DEMO 5: PLANNING GRID ===== */
  var T = [['Engineering', 42, 45], ['Data', 18, 20], ['Design', 9, 9], ['Operations', 27, 25]];
  var proj = T.map(function (t) { return t[2]; }), saved = proj.slice(), everSaved = false, plan = 100;
  function grDraw() {
    var t = $('grTable'); if (!t) return;
    t.innerHTML = '';
    var th = t.createTHead().insertRow();
    ['Team', 'Today', 'Year-end projection', 'Change'].forEach(function (h) { var c = document.createElement('th'); c.scope = 'col'; c.textContent = h; th.appendChild(c); });
    var tb = t.createTBody();
    T.forEach(function (r, i) {
      var tr = tb.insertRow();
      var a = document.createElement('th'); a.scope = 'row'; a.textContent = r[0]; tr.appendChild(a);
      tr.insertCell().textContent = r[1];
      var c = tr.insertCell();
      var w = document.createElement('div'); w.className = 'stepper';
      var m = document.createElement('button'); m.type = 'button'; m.className = 'step press'; m.textContent = '−'; m.setAttribute('aria-label', 'Lower the ' + r[0] + ' projection');
      m.addEventListener('click', function () { proj[i] = Math.max(0, proj[i] - 1); grDraw(); });
      var s = document.createElement('span'); s.textContent = proj[i];
      var p = document.createElement('button'); p.type = 'button'; p.className = 'step press'; p.textContent = '+'; p.setAttribute('aria-label', 'Raise the ' + r[0] + ' projection');
      p.addEventListener('click', function () { proj[i]++; grDraw(); });
      w.appendChild(m); w.appendChild(s); w.appendChild(p); c.appendChild(w);
      tr.insertCell().textContent = sg(proj[i] - r[1]);
    });
    var ta = T.reduce(function (a, r) { return a + r[1]; }, 0), tp = proj.reduce(function (a, b) { return a + b; }, 0);
    var tf = t.createTFoot().insertRow();
    var f = document.createElement('th'); f.scope = 'row'; f.textContent = 'Total'; tf.appendChild(f);
    tf.insertCell().textContent = ta; tf.insertCell().textContent = tp; tf.insertCell().textContent = sg(tp - ta);
    var g = tp - plan;
    $('grPlan').textContent = 'Projected ' + tp + ' against a plan of ' + plan + ': ' + (g === 0 ? 'on plan.' : Math.abs(g) + (g > 0 ? ' over plan.' : ' under plan.'));
    var u = proj.filter(function (v, i) { return v !== saved[i]; }).length;
    $('grNote').textContent = u ? u + (u === 1 ? ' unsaved change.' : ' unsaved changes.') : (everSaved ? 'Saved. Everyone with access now sees these numbers.' : 'No changes since the last monthly snapshot.');
  }
  if ($('grSave')) $('grSave').addEventListener('click', function () { saved = proj.slice(); everSaved = true; grDraw(); });

  /* ===== DEMO 6: AI DASHBOARD REVIEWER ===== */
  var RV = {
    sales: {
      label: 'Sales dashboard',
      rows: [['Colours match the theme', 'Pass', ''], ['One font family throughout', 'Pass', ''], ['Every page has a title', 'Pass', ''], ['A button clears all filters', 'Fix', 'k'], ['A contact person is shown', 'Fix', 'k']],
      v: 'Not yet certified: 2 items to fix. The review lists exactly where.'
    },
    ops: {
      label: 'Operations dashboard',
      rows: [['Colours match the theme', 'Pass', ''], ['One font family throughout', 'Pass', ''], ['Every page has a title', 'Pass', ''], ['A button clears all filters', 'Pass', ''], ['A contact person is shown', 'Pass', '']],
      v: 'Silver badge awarded. A live data-model check would unlock Gold.'
    }
  };
  var rv = 'sales';
  function rvDraw() {
    var o = $('rvOut'); if (!o) return;
    pills($('rvPick'), Object.keys(RV).map(function (k) { return { key: k, label: RV[k].label }; }), rv, function (k) { rv = k; rvDraw(); });
    o.innerHTML = '';
    RV[rv].rows.forEach(function (r) {
      var d = document.createElement('div'); d.className = 'status';
      var b = document.createElement('b'); b.textContent = r[0]; b.style.fontWeight = '500';
      var c = document.createElement('span'); c.className = 'chip ' + r[2]; c.textContent = r[1];
      d.appendChild(b); d.appendChild(c); o.appendChild(d);
    });
    var p = document.createElement('p'); p.className = 'big'; p.style.marginTop = '14px'; p.textContent = RV[rv].v; o.appendChild(p);
  }

  /* ===== DEMO 7: ANIMATED REEL ===== */
  if (reel && $('reelBtn')) {
    $('reelBtn').addEventListener('click', function () {
      reel.classList.remove('playing', 'ended');
      void reel.offsetWidth;
      reel.classList.add('playing');
      clearTimeout(rt);
      rt = setTimeout(function () {
        reel.classList.add('ended');
        $('reelBtnText').textContent = 'Play it again';
      }, 33200);
    });
    window.addEventListener('resize', fitReel);
    if (window.ResizeObserver) new ResizeObserver(fitReel).observe(reel);
  }

  /* ===== ANIMATED THEME TOGGLE (View Transitions circular reveal) ===== */
  var tt = $('themeToggle');
  function themeDraw() {
    var d = document.documentElement.dataset.theme === 'dark';
    if (tt) {
      tt.setAttribute('aria-pressed', String(d));
      tt.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }
  function applyTheme(next) {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    themeDraw();
  }
  if (tt) {
    tt.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduce) {
        applyTheme(next);
        return;
      }
      var rect = tt.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var maxDist = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy)
      );
      var transition = document.startViewTransition(function () {
        applyTheme(next);
      });
      transition.ready.then(function () {
        document.documentElement.animate(
          {
            clipPath: [
              'circle(0px at ' + cx + 'px ' + cy + 'px)',
              'circle(' + maxDist + 'px at ' + cx + 'px ' + cy + 'px)'
            ]
          },
          {
            duration: 700,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      });
    });
    themeDraw();
  }

  /* ===== BUTTON SHINE + MAGNETIC PULL (hover-capable, motion-safe only) ===== */
  [].forEach.call(document.querySelectorAll('.btn'), function (b) {
    var sh = document.createElement('span');
    sh.className = 'shine';
    sh.setAttribute('aria-hidden', 'true');
    b.appendChild(sh);
  });
  if (window.matchMedia && matchMedia('(hover:hover) and (prefers-reduced-motion: no-preference)').matches) {
    [].forEach.call(document.querySelectorAll('.btn, .dock a'), function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) / r.width;
        var y = (e.clientY - r.top - r.height / 2) / r.height;
        el.style.transform = 'translate(' + (x * 6) + 'px,' + (y * 4) + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }

  /* ===== INIT + DEEP-LINK DEMO SUPPORT (?demo=N) ===== */
  locDraw(); brDraw(); reDraw(); plDraw(); grDraw(); rvDraw();
  var startDemo = 0;
  try {
    var q = new URLSearchParams(window.location.search).get('demo');
    if (q !== null && !isNaN(parseInt(q, 10))) startDemo = parseInt(q, 10);
  } catch (e) {}
  show(startDemo);
})();
