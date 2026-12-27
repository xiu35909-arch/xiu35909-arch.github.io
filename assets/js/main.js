(() => {
  'use strict';

  // TODO: 替换 14｜对应 HTML 中 01–13 的英文、口径和图表文案。中文从原始 DOM 收集。
  const I18N = {
    zh: {
      close: '关闭菜单', copied: '已复制 ✓', toast: '邮箱已复制', cv: '简历',
      'cv.projects': '项目经历', 'cv.exp': '工作经历', 'cv.cap': '专业能力',
      'cv.support': '梳理售前咨询与人工转接流程，针对响应慢和重复答疑的问题，交付需求文档与核心流程图。',
      'cv.aigc': '围绕家装内容制作耗时和质量波动，设计辅助生成与方案展示流程，交付完整产品需求文档。'
    },
    en: {
      "meta.title": "Wang Jing · AI Product Manager",
      "meta.description": "Wang Jing, AI Product Manager based in Beijing. AI support and content tools for home renovation, speech recognition, LLM evaluation and agent review.",
      "meta.social": "Wang Jing’s work in speech evaluation, AI support and content tools for home renovation, and independent software.",
      "skip": "Skip to content",
      "home": "Wang Jing, back to top",
      "name": "Wang Jing",
      "nav.label": "Main navigation",
      "nav.about": "About",
      "nav.exp": "Experience",
      "nav.work": "Projects",
      "nav.cap": "Capabilities",
      "nav.contact": "Contact",
      "nav.indie": "Independent projects",
      "langs": "Change language",
      "resume.short": "Résumé",
      "menu": "Open menu",
      "status": "AI PM · Independent developer",
      "city": "Beijing, UTC+8",
      "meta.pitch": "Turning model capability into products people actually use.",
      "hero.line1": "Turning model",
      "hero.line2": "capability into products",
      "hero.line3": "people ",
      "hero.name": "Wang Jing",
      "role": "AI Product Manager",
      "hero.bio": "I led design for AI support and content tools in home renovation.",
      "hero.belief": "I started in radio operations, evaluating speech and Q&A systems.",
      "hero.cta": "View projects",
      "resume": "Download CV",
      "copy": "Copy email",
      "hero.focus": "AI support · Content",
      "hero.background": "Radio and navigation",
      "hero.now": "Agent evaluation tools",
      "scroll": "Scroll to About",
      "tick.llm": "LLM applications",
      "tick.agent": "Conversation design",
      "tick.eval": "Model evaluation",
      "tick.mm": "Speech recognition",
      "tick.data": "Training data",
      "tick.user": "Knowledge bases",
      "tick.cost": "Human handoff",
      "about.title": "When is AI good enough to use?",
      "about.dek": "From radio transcripts to conversations with homeowners.",
      "about.a": "A speech model can transcribe almost every word correctly and still change the meaning of an instruction by missing a single digit. Alongside word error rate, I tracked ",
      "about.b": "recall for critical instructions",
      "about.c": ".",
      "about.d": "I take the same approach to home renovation. When someone asks how much a remodel will cost, what do we still need to know? What can the assistant answer, and when should an advisor step in? I map those decisions with the people who handle the calls.",
      "m0.label": "Years in radio and navigation",
      "m0.info": "Period of radio and navigation work",
      "m0.scope": "Dec 2019 – Sep 2025 · Naval Aviation",
      "m0.detail": "Time spent in radio and navigation support, including equipment checks, calibration and troubleshooting.",
      "m1.label": "AI product lines",
      "m1.info": "Which AI product lines are included",
      "m1.scope": "Hengcai · Support and content",
      "m1.detail": "I led product design for two lines at Hengcai, a pre-sales assistant and an AI content tool.",
      "m2.label": "Speech data preparation steps",
      "m2.info": "How I prepared speech data",
      "m2.scope": "Cleaning · Transcription · Review",
      "m2.detail": "Audio was segmented and cleaned, transcripts normalized, and samples reviewed by experts. Training and test sets were kept separate.",
      "m3.label": "Areas of independent work",
      "m3.info": "Which independent projects are included",
      "m3.scope": "Content · Games · Tools · Evals",
      "m3.detail": "I explore generative content, AI games, an AI product workbench and agent evaluation. This counts areas of interest. Public projects are linked below.",
      "about.now": "Now",
      "now.make": "I build Xiu Studio for short videos and posters.",
      "now.study": "With Errata, I trace agent errors and check whether fixes hold.",
      "about.how": "How I work",
      "how1": "Walk through a real task with the team.",
      "how2": "Turn likely failure cases into tests.",
      "how3": "Specify exactly when a person takes over.",
      "exp.title": "Experience.",
      "exp.dek": "From radio systems and model evaluation to AI product design.",
      "job1.company": "Zhejiang Hengcai Technology · Hangzhou",
      "job1.a": "Led two AI product lines for home renovation. I worked with frontline teams to identify repeated questions and lost leads, then wrote requirements, process maps and acceptance criteria.",
      "job1.b": "Designed the pre-sales dialogue and knowledge base so the assistant could gather requirements, answer common questions and pass the conversation to an advisor with context.",
      "job1.c": "Designed prompt workflows and prototypes for content creation and design presentations. I worked with engineering and business teams to refine demos using feedback and performance data.",
      "job2.role": "Radio Communications, Navigation and AI Evaluation",
      "job2.company": "PLA Naval Aviation",
      "job2.a": "Kept communications and navigation equipment running, calibrated systems and diagnosed faults. I maintained an incident-free record throughout my service.",
      "job2.b": "Defined domain data standards for Whisper fine-tuning. I curated terminology and difficult read-back cases, built LoRA training and independent test sets, and tracked word error rate (WER) and recall for critical instructions.",
      "job2.c": "Turned manuals and maintenance logs into supervised fine-tuning (SFT) examples. I added cases requiring refusal or escalation and worked with specialists to evaluate retrieval-augmented generation (RAG) for troubleshooting.",
      "work.dek": "Two renovation products and the creative and evaluation tools I build independently.",
      "work.service": "AI support",
      "work.indie": "GitHub",
      "case.1.title": "AI support for home renovation",
      "case.1.lead": "When a homeowner asks for a price, what should the assistant ask next?",
      "case.1.type": "Pre-sales support",
      "case.1.role": "AI Product Manager",
      "case.1.company": "Hengcai Technology",
      "case.1.deliverables": "PRD and core flowcharts",
      "case.1.diagram": "Pre-sales handoff concept",
      "case.1.alt": "Clarify the enquiry, check the knowledge base, draft and verify a reply. Pass unresolved questions to an advisor.",
      "case.1.stage0": "01–02 Intake",
      "case.1.stage1": "03–06 Response",
      "case.1.hint": "Needs review",
      "case.1.node0": "Enquiry",
      "case.1.node1": "Clarify",
      "case.1.node2": "Look up",
      "case.1.node3": "Draft",
      "case.1.node4": "Verify",
      "case.1.node5": "Respond",
      "case.1.human": "Advisor",
      "context": "Context",
      "case.1.context": "Homeowners often ask about price first and share the floor area or scope later. Staff answer the same questions repeatedly, and customers can lose interest if an advisor asks for the same details again.",
      "decisions": "Product decisions",
      "case.1.decision0": "Separate routine questions from individual estimates.",
      "case.1.why0": "The knowledge base can explain standard services. An estimate depends on the home and the work involved.",
      "case.1.decision1": "Ask for what is missing.",
      "case.1.why1": "If the homeowner has given the floor area, ask which rooms need work. Each question should help the advisor make a decision.",
      "case.1.decision2": "Carry context into the handoff.",
      "case.1.why2": "Pass along what the homeowner has confirmed and what is still open, so the advisor knows where to pick up.",
      "outcome": "Proposed evaluation metrics",
      "case.1.metric0": "Time to first useful reply",
      "case.1.method0": "Median time from the enquiry to the first answer or relevant follow-up question.",
      "case.1.metric1": "FAQ accuracy",
      "case.1.method1": "Correct answers as judged by staff, divided by all sampled FAQ answers.",
      "case.1.metric2": "Handoff completeness",
      "case.1.method2": "Share of reviewed handoffs that retain every confirmed requirement.",
      "limits": "Where people step in",
      "case.1.boundary": "The assistant can explain services. An advisor confirms prices and commitments. In a review, I would check whether the homeowner had to repeat anything.",
      "case.2.title": "AI content for home renovation",
      "case.2.lead": "How can a team get from a renovation brief to a useful first draft?",
      "case.2.type": "Content generation",
      "case.2.role": "AI Product Manager",
      "case.2.company": "Hengcai Technology",
      "case.2.deliverables": "Product requirements document",
      "case.2.diagram": "Draft and review concept",
      "case.2.alt": "Set the purpose, gather requirements, build a prompt and draft the content. Check the brief and edit discrepancies before presenting it.",
      "case.2.stage0": "01–03 Brief",
      "case.2.stage1": "04–06 Review",
      "case.2.hint": "Mismatch",
      "case.2.node0": "Purpose",
      "case.2.node1": "Brief",
      "case.2.node2": "Prompt",
      "case.2.node3": "Draft",
      "case.2.node4": "Check",
      "case.2.node5": "Present",
      "case.2.human": "Edit",
      "case.2.context": "One renovation brief can serve several audiences. Marketing copy highlights features, while a homeowner needs to understand the design choices. Starting each version from scratch takes time and makes details easy to miss.",
      "case.2.decision0": "Start with the audience.",
      "case.2.why0": "A promotional piece and a design presentation need different inputs. The intended use determines what to ask for.",
      "case.2.decision1": "Make recurring instructions reusable.",
      "case.2.why1": "Prompts can set the format and tone. The team then adds the rooms, style and needs specific to each home.",
      "case.2.decision2": "Count editing time too.",
      "case.2.why2": "A fast draft saves little time if someone has to rewrite it. I would measure the whole task through final approval.",
      "case.2.metric0": "Time to final draft",
      "case.2.method0": "Median time from preparing the brief to approval, including edits, for comparable tasks.",
      "case.2.metric1": "Brief adherence",
      "case.2.method1": "Verified requirements met, divided by all checkable items in the brief.",
      "case.2.metric2": "First-draft acceptance",
      "case.2.method2": "Share of first drafts accepted without changes for the same type of task.",
      "case.2.boundary": "Generated material helps explain a proposal. Staff should verify specifications, budgets and feasibility against the original brief before sharing it with a homeowner.",
      "indie.title": "Independent projects",
      "indie.role": "Independent developer · AI Product Manager",
      "indie.intro": "I explore generative content, AI games, product management tools and agent evaluation. These two public projects help people create content and review agent behavior.",
      "indie.studio": "A workbench for short videos and posters. Turn a script into a storyboard, then edit visuals, copy and narration on the timeline.",
      "indie.errata": "Errata",
      "indie.eval": "An agent review tool. Trace errors through conversations and tool calls, save evidence and retest fixes.",
      "cap.title": "Product, data and evaluation.",
      "cap.dek": "The methods I use to understand a task, prototype a solution and test its limits.",
      "cap.0": "AI product design",
      "skill.0.0": "Discovery and task analysis",
      "skill.0.1": "Pre-sales conversation design",
      "skill.0.2": "Knowledge base structure",
      "skill.0.3": "Generative content workflows",
      "skill.0.4": "Handoff and refusal rules",
      "skill.0.5": "Prototyping and demo testing",
      "cap.1": "Data and evaluation",
      "skill.1.0": "Speech data for Whisper",
      "skill.1.1": "SFT examples and negative cases",
      "skill.1.2": "Data preparation for LoRA",
      "skill.1.3": "RAG evaluation for troubleshooting",
      "skill.1.4": "WER and critical instruction recall",
      "skill.1.5": "Agent review and regression tests",
      "cap.2": "Delivery and collaboration",
      "skill.2.0": "Field research and conversion analysis",
      "skill.2.1": "Product requirements documents",
      "skill.2.2": "Process maps and interaction specs",
      "skill.2.3": "Shared test sets and acceptance criteria",
      "skill.2.4": "Engineering and business coordination",
      "skill.2.5": "User feedback and iteration reviews",
      "contact.sub": "Interested in AI for home renovation, content creation or agent evaluation? Send me an email.",
      "send": "Send email",
      "wechat.label": "WeChat Official Account",
      "wechat.about": "I write about building AI products, comparing models and evaluating agents.",
      "wechat.zoom": "Enlarge the WeChat QR code for 貅说AI",
      "wechat.scan": "Scan or long-press to follow",
      "wechat.open": "Open in WeChat",
      "wechat.article": "Read about agent evaluation",
      "wechat.archive": "GitHub archive",
      "repos": "Repositories",
      "top": "Back to top",
      "close": "Close menu",
      "copied": "Copied ✓",
      "toast": "Email copied",
      "cv": "CV",
      "cv.projects": "Selected projects",
      "cv.exp": "Experience",
      "cv.cap": "Skills",
      "cv.support": "Mapped routine enquiries, needs collection and advisor handoffs to address slow replies and repeated questions. Delivered a PRD and core flowcharts.",
      "cv.aigc": "Designed an assisted writing and presentation workflow to address inconsistent drafts and long production times. Delivered a complete PRD."
    }
  };

  const root = document.documentElement;
  const one = (selector, el = document) => el.querySelector(selector);
  const all = (selector, el = document) => Array.from(el.querySelectorAll(selector));
  const header = one('.header');
  const nav = one('#nav');
  const toggle = one('.menu-toggle');
  const links = all('#nav > a');
  const sections = links.map(a => one(a.hash));
  const toast = one('.toast');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width:900px)');
  const fine = matchMedia('(pointer:fine)');
  let lang = root.lang === 'en' ? 'en' : 'zh';
  let menuOpen = false;
  let copied = false;

  one('.track').append(one('.keywords').cloneNode(true));
  const bindings = all('[data-i18n],[data-i18n-attr]').map(node => {
    const [attr, key] = node.dataset.i18nAttr?.split(':') || [null, node.dataset.i18n];
    I18N.zh[key] = attr ? node.getAttribute(attr) : node.textContent;
    return { node, attr, key };
  });

  // 在重排前记住贴近视口顶部的段落，以应对两种语言行数不同。
  function changeLanguage(next, switching = false) {
    const reading = switching && all('section, article, .story, .section-head, .boundary, .metrics, .cap-list, footer')
      .filter(el => el.getBoundingClientRect().top <= 116 && el.getBoundingClientRect().bottom > 116).pop();
    const before = reading && reading.getBoundingClientRect().top;
    lang = next;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = I18N[lang];
    for (const { node, attr, key } of bindings) {
      const value = dict[key] ?? I18N.zh[key];
      if (dict === I18N.en && value === I18N.zh[key]) continue;
      if (attr) node.setAttribute(attr, value);
      else node.textContent = key === 'copy' && copied ? dict.copied : value;
    }
    if (menuOpen) toggle.setAttribute('aria-label', dict.close);
    if (toast.textContent) toast.textContent = dict.toast;
    all('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed', btn.dataset.lang === lang));
    if (reading) scrollBy({ top: reading.getBoundingClientRect().top - before, behavior: 'instant' });
    if (switching) {
      root.classList.add('is-switching');
      setTimeout(() => root.classList.remove('is-switching'), 110);
      try { localStorage.setItem('site-lang', lang); } catch {}
      updateScroll();
    }
  }
  if (lang === 'en') changeLanguage(lang);
  all('[data-lang]').forEach(btn => btn.addEventListener('click', () => changeLanguage(btn.dataset.lang, true)));

  // 导航、阅读进度、移动菜单与 Tab 循环
  const progress = one('.progress');
  let current;
  function highlight() {
    let active = -1;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 120) active = i;
    });
    if (scrollY + innerHeight >= root.scrollHeight - 2) active = links.length - 1;
    if (current === active) return;
    current = active;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function updateScroll() {
    header.classList.toggle('scrolled', scrollY > 40);
    const ratio = Math.max(0, Math.min(1, scrollY / (root.scrollHeight - innerHeight)));
    progress.style.transform = 'scaleX(' + ratio + ')';
    highlight();
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(highlight, {rootMargin: '-120px 0px 0px', threshold: 0});
    sections.forEach(section => spy.observe(section));
  }
  requestAnimationFrame(updateScroll);

  function setMenu(open) {
    menuOpen = open;
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', I18N[lang][open ? 'close' : 'menu']);
    one('path', toggle).setAttribute('d', open ? 'M4 4l16 16M4 20 20 4' : 'M3 9h18M3 15h18');
    (open ? links[0] : toggle).focus({preventScroll:true});
  }
  toggle.addEventListener('click', () => setMenu(!menuOpen));
  nav.addEventListener('click', event => {
    if (menuOpen && event.target.closest('a')) setMenu(false);
  });
  desktop.addEventListener('change', () => { if (menuOpen) setMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (menuOpen) setMenu(false);
      all('.scope').forEach(scope => {
        if (scope.matches(':hover,:focus-within,.open')) {
          scope.classList.remove('open');
          scope.classList.add('dismissed');
        }
      });
    }
    if (menuOpen && event.key === 'Tab') {
      const first = links[0];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        toggle.focus();
      } else if (!event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // 触屏可点按查看附加说明，统计范围始终保留在页面上。
  all('.scope').forEach(scope => {
    one('button', scope).addEventListener('click', () => {
      const opened = scope.classList.toggle('open');
      scope.classList.toggle('dismissed', !opened);
    });
    scope.addEventListener('pointerleave', () => scope.classList.remove('dismissed'));
    scope.addEventListener('focusout', () => scope.classList.remove('open', 'dismissed'));
  });
  document.addEventListener('click', event => {
    all('.scope.open').forEach(scope => {
      if (!scope.contains(event.target)) scope.classList.remove('open');
    });
  });

  const labels = all('[data-i18n="copy"]');
  let restore, dismiss;
  all('[data-copy]').forEach(link => link.addEventListener('click', async event => {
    if (!navigator.clipboard?.writeText) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(link.getAttribute('href').slice(7));
    } catch {
      location.href = link.href;
      return;
    }
    copied = true;
    labels.forEach(label => label.textContent = I18N[lang].copied);
    toast.textContent = I18N[lang].toast;
    clearTimeout(restore);
    clearTimeout(dismiss);
    restore = setTimeout(() => {
      copied = false;
      labels.forEach(label => label.textContent = I18N[lang].copy);
    }, 2000);
    dismiss = setTimeout(() => toast.textContent = '', 2400);
  }));

  // TODO: 替换 15｜当地时区、简历内容和公开链接。
  const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Shanghai', hour:'2-digit', minute:'2-digit'});
  function tick() {
    one('#clock').textContent = clock.format(new Date());
    one('#year').textContent = new Date().getFullYear();
    setTimeout(tick, 60000 - Date.now() % 60000);
  }
  requestAnimationFrame(tick);

  function downloadCV() {
    const t = I18N[lang];
    const cv = document.implementation.createHTMLDocument(t.name + ' · ' + t.cv);
    cv.documentElement.lang = root.lang;
    cv.head.prepend(one('meta[charset]').cloneNode(), one('meta[name=viewport]').cloneNode());
    const style = cv.createElement('style');
    style.textContent = `
      body{max-width:800px;margin:5% auto;padding:0 5%;font:15px/1.6 system-ui;color:#111110}
      h1,h2,h3,p,ul{margin:0}li,p{text-wrap:pretty}h1{font-size:2em;line-height:1.25}
      h2{margin:1.25em 0 .45em;border-top:1px solid rgba(17,17,16,.22);padding-top:.55em;color:#C93A12;font-size:1.13em}
      h3{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:.2em 1em;margin:.85em 0 .2em;font-size:1.04em}
      small{font:400 .88em ui-monospace,monospace;color:#6B6862}h2,h3{break-after:avoid}
      ul{padding-left:1.2em}li,p{margin-top:.28em}li::marker{color:#C93A12}
      a{color:inherit;text-underline-offset:3px;overflow-wrap:anywhere}
      @page{size:A4;margin:14mm 16mm}
      @media print{body{font-size:10pt;line-height:1.46;padding:0;margin:0}body:lang(zh){font-size:10.5pt;line-height:1.56}a{font-weight:500}}`;
    cv.head.append(style);
    function add(tag, text, parent = cv.body) {
      const el = cv.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    }
    add('h1', t.name + ' — ' + t.role);
    const contact = add('p', t.city);
    for (const url of [one('.address').href, one('link[rel=canonical]').href, one('.spec-link').href]) {
      contact.append('  ·  ');
      add('a', url.replace(/^(mailto:|https:\/\/)/, ''), contact).href = url;
    }
    add('h2', t['cv.exp']);
    all('.job').forEach(job => {
      const title = add('h3', one('.company', job).textContent + ' / ' + one('h3', job).textContent);
      add('small', one('.date', job).textContent, title);
      const list = add('ul', '');
      all('li', job).forEach(item => add('li', item.textContent, list));
    });
    add('h2', t['cv.projects']);
    all('.case').forEach(card => {
      const title = add('h3', one('h3', card).textContent);
      add('small', one('.period', card).textContent, title);
      add('p', t['cv.' + card.id]);
    });
    add('h3', t['indie.title']);
    all('.repo-link').forEach(repo => {
      const line = add('p', '');
      add('a', one('strong', repo).textContent, line).href = repo.href;
      line.append(' — ' + one(':scope > [data-i18n]', repo).textContent);
    });
    add('h2', t['cv.cap']);
    all('.cap-list article').forEach(group => add('p', all('li', group).map(el => el.textContent).join(' · ')));
    const file = new Blob(['<!doctype html>',cv.documentElement.outerHTML], {type:'text/html;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = t.name + '-' + t.cv + '.html';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }
  all('button.resume').forEach(button => button.addEventListener('click', downloadCV));
  // 保留终值供屏幕阅读器使用，只改变装饰层中的数字。
  function count(el) {
    if (reduced.matches) return;
    const value = el.textContent;
    const plain = value.replace(/,/g, '');
    const digits = (plain.split('.')[1] || '').length;
    const target = Number(plain.replace('−', '-'));
    const format = new Intl.NumberFormat('en-US', {
      minimumIntegerDigits: plain.startsWith('0') && !digits ? plain.length : 1,
      minimumFractionDigits: digits, maximumFractionDigits: digits
    });
    const layer = document.createElement('span');
    layer.setAttribute('aria-hidden', 'true');
    el.classList.add('sr-only');
    el.after(layer);
    const start = performance.now();
    function frame(now) {
      const t = Math.max(0, (now - start) / 900);
      if (t >= 1 || reduced.matches) {
        el.classList.remove('sr-only');
        layer.remove();
        return;
      }
      layer.textContent = format.format(target * (1 - 2 ** (-10 * t))).replace('-', '−');
      requestAnimationFrame(frame);
    }
    frame(start);
  }
  function stagger(selector) {
    all(selector).forEach(group => {
      all(':scope > [data-reveal],:scope > .node,:scope > a', group)
        .forEach((el, i) => el.style.setProperty('--i', i));
    });
  }
  stagger('.metrics,.outcomes,.methods,.cap-list,.nav,.diagram,.jobs,.case-aside');
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(({isIntersecting,target}) => {
        if (!isIntersecting) return;
        reveal.unobserve(target);
        target.classList.add('is-in');
        if (target.hasAttribute('data-count')) count(target);
      });
    }, {threshold: .12});
    all('[data-reveal],.rule,[data-count]').forEach(el => reveal.observe(el));
  } else {
    all('[data-reveal],.rule').forEach(el => el.classList.add('is-in'));
  }
  root.classList.add('ready');

  // 40px 底网与同心采样点共用一块画布，总数不超过 500。
  function signalField() {
    const canvas = one('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const style = getComputedStyle(root);
    const ink = style.getPropertyValue('--ink');
    const accent = style.getPropertyValue('--accent');
    let width, height, points, radius, frameId, last = 0, phase = 0, visible = false;
    let x = -500, y = -500, leftAt = -1000;
    const canMove = () => desktop.matches && fine.matches && !reduced.matches;

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(width, height) * .425;
      points = [];
      for (let i = 0; i < width / 2 - 6; i += 40) {
        for (let j = 0; j < height / 2 - 6; j += 40) {
          for (const a of i ? [-i,i] : [0]) {
            for (const b of j ? [-j,j] : [0]) points.push({a,b,r:1,alpha:.12});
          }
        }
      }
      const total = Math.min(height < 250 ? 180 : 360, 500 - points.length);
      const scale = radius / 195;
      // 黄金角分布让每个采样点保持独立，中心留空放置信号源。
      for (let i = 0; i < total; i++) {
        const t = i / total;
        const angle = i * Math.PI * (3 - Math.sqrt(5));
        const d = radius * Math.sqrt(.038 + .962 * t);
        points.push({a:Math.cos(angle)*d, b:Math.sin(angle)*d,
          r:scale * (1 + 2.25 * (1-t)), alpha:.2 + .74 * (1-t)**.6});
      }
      if (visible && canMove()) sync();
      else draw(performance.now());
    }
    function draw(now) {
      ctx.clearRect(0,0,width,height);
      ctx.save();
      ctx.translate(width/2,height/2);
      const drift = canMove() ? Math.sin(phase) * 3 : 0;
      const strength = canMove() ? Math.max(0, Math.min(1, 1 - (now-leftAt)/600)) ** 2 : 0;
      ctx.lineWidth = .75;
      ctx.strokeStyle = ink;
      ctx.globalAlpha = .16;
      for (const k of [.19,.51,.82,1.04]) {
        ctx.beginPath();
        ctx.arc(0,0,radius*k,0,Math.PI*2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-radius*1.12,0);
      ctx.lineTo(radius*1.12,0);
      ctx.moveTo(0,-radius*1.12);
      ctx.lineTo(0,radius*1.12);
      ctx.stroke();
      ctx.globalAlpha = .6;
      ctx.beginPath();
      for (const a of [10-width/2,width/2-10]) {
        for (const b of [10-height/2,height/2-10]) {
          ctx.moveTo(a-5,b);ctx.lineTo(a+5,b);
          ctx.moveTo(a,b-5);ctx.lineTo(a,b+5);
        }
      }
      ctx.stroke();
      const active = [];
      for (const p of points) {
        const a = p.a + drift;
        const b = p.b + drift * .55;
        const level = strength * Math.max(0,Math.min(1,(120 - Math.hypot(x-a,y-b))/32));
        const size = p.r + level * (Math.max(1.8,p.r+.6) - p.r);
        ctx.beginPath();
        ctx.arc(a,b,size,0,Math.PI*2);
        ctx.fillStyle = ink;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        if (level > 0) {
          ctx.globalAlpha = level;
          ctx.fillStyle = accent;
          ctx.fill();
          active.push({a,b});
        }
      }
      ctx.strokeStyle = accent;
      ctx.globalAlpha = .12 * strength;
      ctx.lineWidth = .5;
      ctx.beginPath();
      for (const p of active) {
        let nearest, min = 44 ** 2;
        for (const q of active) {
          const d = (p.a-q.a)**2 + (p.b-q.b)**2;
          if (d > 0 && d < min) { nearest = q; min = d; }
        }
        if (nearest) {
          ctx.moveTo(p.a,p.b);
          ctx.lineTo(nearest.a,nearest.b);
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0,0,Math.max(3,radius*.033),0,Math.PI*2);
      ctx.fill();
      ctx.restore();
    }
    function animate(now) {
      phase += Math.min(40, now-last) * .00053;
      last = now;
      draw(now);
      frameId = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
      if (!width) return;
      if (visible && !document.hidden && canMove()) {
        canvas.addEventListener('pointermove', move);
        canvas.addEventListener('pointerleave', leave);
        frameId = requestAnimationFrame(animate);
      } else {
        leftAt = -1000;
        draw(performance.now());
      }
    }
    function move(event) {
      x = event.offsetX - width/2;
      y = event.offsetY - height/2;
      leftAt = Infinity;
    }
    function leave() { leftAt = performance.now(); }
    new ResizeObserver(resize).observe(canvas);
    document.addEventListener('visibilitychange', sync);
    for (const query of [reduced, desktop, fine]) query.addEventListener('change', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (canMove()) sync();
      }).observe(canvas);
    }
  }
  requestAnimationFrame(signalField);

  // 细指针设备上按需跟随，停止移动后不再请求动画帧。
  const point = one('.pointer');
  const ring = one('.cursor');
  let px, py, rx, ry, raf;
  function follow() {
    rx += (px-rx)*.18;
    ry += (py-ry)*.18;
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    raf = Math.hypot(rx-px,ry-py) > .1 ? requestAnimationFrame(follow) : 0;
  }
  function pointer(event) {
    px = event.clientX;
    py = event.clientY;
    if (!root.classList.contains('pointing')) { rx = px; ry = py; }
    root.classList.add('pointing');
    point.style.transform = 'translate(' + px + 'px,' + py + 'px)';
    const link = event.target.closest('button,a');
    ring.classList.toggle('over-link', Boolean(link));
    for (const el of [point,ring]) {
      el.classList.toggle('on-dark', Boolean(event.target.closest('.section--dark,.primary')));
      el.classList.toggle('view', Boolean(event.target.closest('.repo-link')));
    }
    if (!raf) follow();
  }
  function clearPointer() {
    root.classList.remove('pointing');
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function syncPointer() {
    clearPointer();
    document.removeEventListener('pointermove', pointer);
    if (desktop.matches && fine.matches && !reduced.matches) document.addEventListener('pointermove', pointer);
  }
  root.addEventListener('pointerleave', clearPointer);
  window.addEventListener('blur', clearPointer);
  for (const query of [reduced,desktop,fine]) query.addEventListener('change', syncPointer);
  syncPointer();
})();
