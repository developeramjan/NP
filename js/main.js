/* =========================================================
   Designed & Coded by developeramjan · main.js
   Config sync · typing effect · theme toggle · mobile menu
   · scroll reveal · active nav · stats counters · contact form
   ========================================================= */
(() => {
  'use strict';

  const cfg = window.PORTFOLIO_CONFIG || null;

  /* ---------- Safe helpers ---------- */
  const safeUrl = (url, fallback = '#') => {
    if (typeof url !== 'string') return fallback;
    const trimmed = url.trim();
    if (!trimmed) return '';
    if (/^(https?:|mailto:|tel:|#|\/|\.?\.?\/|[a-z0-9_-]+\/)/i.test(trimmed) && !/^javascript:/i.test(trimmed)) {
      return trimmed;
    }
    return fallback;
  };
  const safeIconClass = (cls, fallback = 'fa-solid fa-code') => (
    typeof cls === 'string' && /^[a-z0-9\s-]+$/i.test(cls.trim()) ? cls.trim() : fallback
  );
  const safeGradient = (grad, fallback = 'linear-gradient(135deg,#818cf8,#6366f1)') => (
    typeof grad === 'string' && /^linear-gradient\([#a-z0-9,\s.%()-]+\)$/i.test(grad.trim())
      ? grad.trim()
      : fallback
  );
  const createEl = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const createIcon = (cls) => {
    const icon = document.createElement('i');
    icon.className = safeIconClass(cls);
    icon.setAttribute('aria-hidden', 'true');
    return icon;
  };
  const createSocialLink = (href, label, iconClass, external = true) => {
    const link = createEl('a', 'social-link');
    link.href = safeUrl(href);
    link.setAttribute('aria-label', label);
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.appendChild(createIcon(iconClass));
    return link;
  };

  /* ---------- Sync portfolio content from js/config.js ---------- */
  const applyPortfolioConfig = (data) => {
    if (!data || typeof data !== 'object') return;

    const setText = (id, val) => {
      if (typeof val !== 'string') return;
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    if (data.title) document.title = data.title;
    if (data.metaDescription) {
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute('content', data.metaDescription);
    }
    if (data.brand || data.name) {
      const authorMeta = document.querySelector('meta[name="author"]');
      if (authorMeta) authorMeta.setAttribute('content', data.brand || data.name);
    }

    setText('headerBrand', data.brand || data.name);
    setText('footerBrand', data.brand || data.name);
    setText('heroAvailability', data.availability);
    setText('heroName', data.brand || data.name);
    setText('heroDesc', data.heroDescription);
    setText('infoName', data.name);
    setText('footerAuthor', (data.footer && data.footer.author) || data.name);

    const hireMeBtn = document.getElementById('hireMeBtn');
    if (hireMeBtn && typeof data.hireMeUrl === 'string' && data.hireMeUrl.trim()) {
      const href = safeUrl(data.hireMeUrl);
      hireMeBtn.setAttribute('href', href);
      if (/^https?:/i.test(href)) {
        hireMeBtn.target = '_blank';
        hireMeBtn.rel = 'noopener noreferrer';
      } else {
        hireMeBtn.removeAttribute('target');
        hireMeBtn.removeAttribute('rel');
      }
    }

    // Code card
    if (data.codeCard) {
      setText('codeCardFile', data.codeCard.file);
      const codeBody = document.getElementById('codeCardBody');
      if (codeBody) {
        const frag = document.createDocumentFragment();
        const addSpan = (cls, txt) => frag.appendChild(createEl('span', cls, txt));
        const addTxt = (txt) => frag.appendChild(document.createTextNode(txt));
        const quote = (s) => `'${String(s ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

        addSpan('c-key', 'const');
        addTxt(' ');
        addSpan('c-var', 'developer');
        addTxt(' = {\n  name: ');
        addSpan('c-str', quote(data.name || 'developeramjan'));
        addTxt(',\n  role: ');
        addSpan('c-str', quote(data.codeCard.role || 'Web Developer'));
        addTxt(',\n  skills: [');
        const cardSkills = Array.isArray(data.codeCard.skills) ? data.codeCard.skills : [];
        cardSkills.forEach((sk, i) => {
          if (i > 0) addTxt(', ');
          addSpan('c-str', quote(sk));
        });
        addTxt('],\n  passion: ');
        addSpan('c-str', quote(data.codeCard.passion || 'Clean code & great UI'));
        addTxt(',\n  hireable: ');
        addSpan('c-fn', '() =>');
        addTxt(' ');
        addSpan('c-key', data.codeCard.hireable === false ? 'false' : 'true');
        addTxt(',\n};');
        codeBody.replaceChildren(frag);
      }
    }

    // About section
    if (data.about) {
      const aboutText = document.getElementById('aboutText');
      if (aboutText && Array.isArray(data.about.paragraphs) && data.about.paragraphs.length) {
        const frag = document.createDocumentFragment();
        data.about.paragraphs.forEach((pText) => {
          frag.appendChild(createEl('p', '', pText));
        });
        aboutText.replaceChildren(frag);
      }
      setText('infoLocation', data.about.locationBadge);
      setText('infoFreelance', data.about.freelanceStatus);

      const aboutAvatar = document.getElementById('aboutAvatar');
      if (aboutAvatar && typeof data.about.avatarUrl === 'string' && data.about.avatarUrl.trim()) {
        const img = document.createElement('img');
        img.src = safeUrl(data.about.avatarUrl);
        img.alt = data.name || 'Profile photo';
        aboutAvatar.replaceChildren(img);
      }

      const cvBtn = document.getElementById('cvBtn');
      if (cvBtn && typeof data.about.cvUrl === 'string' && data.about.cvUrl.trim()) {
        const href = safeUrl(data.about.cvUrl);
        cvBtn.setAttribute('href', href);
        if (href !== '#' && !/^https?:/i.test(href)) {
          cvBtn.setAttribute('download', '');
        } else {
          cvBtn.removeAttribute('download');
        }
      }
    }

    // Stats row
    const statsRow = document.getElementById('statsRow');
    if (statsRow && Array.isArray(data.stats) && data.stats.length) {
      const frag = document.createDocumentFragment();
      data.stats.forEach((item, idx) => {
        const stat = createEl('div', 'stat reveal');
        if (idx > 0) stat.style.setProperty('--d', `${(idx * 0.1).toFixed(1)}s`);
        const num = createEl('span', 'stat-num', '0');
        num.dataset.target = String(parseInt(item.target, 10) || 0);
        num.dataset.suffix = item.suffix || '';
        const label = createEl('span', 'stat-label', item.label || '');
        stat.append(num, label);
        frag.appendChild(stat);
      });
      statsRow.replaceChildren(frag);
    }

    // Skills grid
    const skillsGrid = document.getElementById('skillsGrid');
    if (skillsGrid && Array.isArray(data.skills) && data.skills.length) {
      const frag = document.createDocumentFragment();
      data.skills.forEach((sk, idx) => {
        const pct = Math.max(0, Math.min(100, parseInt(sk.percent, 10) || 0));
        const card = createEl('div', 'skill reveal');
        if (idx > 0) card.style.setProperty('--d', `${(idx * 0.05).toFixed(2)}s`);

        const top = createEl('div', 'skill-top');
        const iconWrap = createEl('span', 'skill-icon');
        iconWrap.appendChild(createIcon(sk.icon));
        const nameEl = createEl('span', 'skill-name', sk.name || '');
        const pctEl = createEl('span', 'skill-pct', `${pct}%`);
        top.append(iconWrap, nameEl, pctEl);

        const bar = createEl('div', 'skill-bar');
        bar.setAttribute('role', 'progressbar');
        bar.setAttribute('aria-label', `${sk.name || 'Skill'} proficiency`);
        bar.setAttribute('aria-valuenow', String(pct));
        bar.setAttribute('aria-valuemin', '0');
        bar.setAttribute('aria-valuemax', '100');
        const fill = createEl('div', 'skill-fill');
        fill.style.setProperty('--w', `${pct}%`);
        bar.appendChild(fill);

        card.append(top, bar);
        frag.appendChild(card);
      });
      skillsGrid.replaceChildren(frag);
    }

    // Extra skill chips
    const skillChips = document.getElementById('skillChips');
    if (skillChips && Array.isArray(data.extraSkills)) {
      const frag = document.createDocumentFragment();
      data.extraSkills.forEach((label) => {
        frag.appendChild(createEl('span', 'chip', label));
      });
      skillChips.replaceChildren(frag);
    }

    // Projects grid
    const projectsGrid = document.getElementById('projectsGrid');
    if (projectsGrid && Array.isArray(data.projects) && data.projects.length) {
      const frag = document.createDocumentFragment();
      data.projects.forEach((proj, idx) => {
        const card = createEl('article', 'project-card reveal');
        const delay = (idx % 3) * 0.1;
        if (delay > 0) card.style.setProperty('--d', `${delay.toFixed(1)}s`);

        const cover = createEl('div', 'project-cover');
        cover.style.background = safeGradient(proj.gradient);
        const iconSpan = createEl('span', 'project-icon');
        iconSpan.appendChild(createIcon(proj.icon || 'fa-solid fa-code'));
        cover.appendChild(iconSpan);

        const body = createEl('div', 'project-body');
        body.appendChild(createEl('h3', 'project-title', proj.title || 'Project'));
        body.appendChild(createEl('p', 'project-desc', proj.description || ''));

        const tagsWrap = createEl('div', 'project-tags');
        (Array.isArray(proj.tags) ? proj.tags : []).forEach((t) => {
          tagsWrap.appendChild(createEl('span', 'tag', t));
        });
        body.appendChild(tagsWrap);

        const linksWrap = createEl('div', 'project-links');
        if (proj.codeUrl) {
          const codeLink = createEl('a', 'p-link');
          codeLink.href = safeUrl(proj.codeUrl);
          codeLink.target = '_blank';
          codeLink.rel = 'noopener noreferrer';
          codeLink.append(createIcon('fa-brands fa-github'), document.createTextNode(' Code'));
          linksWrap.appendChild(codeLink);
        }
        if (proj.liveUrl) {
          const liveLink = createEl('a', 'p-link');
          liveLink.href = safeUrl(proj.liveUrl);
          liveLink.target = '_blank';
          liveLink.rel = 'noopener noreferrer';
          liveLink.append(
            createIcon('fa-solid fa-arrow-up-right-from-square'),
            document.createTextNode(' Live')
          );
          linksWrap.appendChild(liveLink);
        }
        if (linksWrap.childNodes.length) body.appendChild(linksWrap);

        card.append(cover, body);
        frag.appendChild(card);
      });
      projectsGrid.replaceChildren(frag);
    }

    // Contact details
    if (data.contact) {
      if (data.contact.email) {
        setText('infoEmail', data.contact.email);
        const emailLink = document.getElementById('contactEmailLink');
        if (emailLink) {
          emailLink.textContent = data.contact.email;
          emailLink.href = `mailto:${data.contact.email}`;
        }
      }
      if (data.contact.phone) {
        const phoneEl = document.getElementById('contactPhoneText');
        if (phoneEl) {
          const cleaned = data.contact.phone.replace(/[^\d+]/g, '');
          if (!/x/i.test(data.contact.phone) && cleaned.length >= 7) {
            const telLink = createEl('a', '', data.contact.phone);
            telLink.href = `tel:${cleaned}`;
            phoneEl.replaceChildren(telLink);
          } else {
            phoneEl.textContent = data.contact.phone;
          }
        }
      }
      setText('contactLocationText', data.contact.location);
    }

    // Social links (hero & footer)
    const socialDefs = [
      { key: 'github', label: 'GitHub', icon: 'fa-brands fa-github' },
      { key: 'linkedin', label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in' },
      { key: 'facebook', label: 'Facebook', icon: 'fa-brands fa-facebook-f' },
      { key: 'whatsapp', label: 'WhatsApp', icon: 'fa-brands fa-whatsapp' },
      { key: 'telegram', label: 'Telegram', icon: 'fa-brands fa-telegram' },
    ];
    if (data.socials) {
      const heroSocials = document.getElementById('heroSocials');
      if (heroSocials) {
        const frag = document.createDocumentFragment();
        socialDefs.forEach(({ key, label, icon }) => {
          if (data.socials[key]) frag.appendChild(createSocialLink(data.socials[key], label, icon, true));
        });
        if (data.contact && data.contact.email) {
          frag.appendChild(createSocialLink(`mailto:${data.contact.email}`, 'Email', 'fa-solid fa-envelope', false));
        }
        heroSocials.replaceChildren(frag);
      }
      const footerSocials = document.getElementById('footerSocials');
      if (footerSocials) {
        const frag = document.createDocumentFragment();
        socialDefs.forEach(({ key, label, icon }) => {
          if (data.socials[key]) frag.appendChild(createSocialLink(data.socials[key], label, icon, true));
        });
        footerSocials.replaceChildren(frag);
      }
    }
  };

  applyPortfolioConfig(cfg);

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const readStorage = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const writeStorage = (key, value) => {
    try { localStorage.setItem(key, value); } catch {}
  };

  /* ---------- Theme toggle (dark/light) ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const setThemeIcon = (theme) => {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    themeToggle.setAttribute(
      'aria-label',
      theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
    );
  };
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage('theme', theme);
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'light' ? '#f6f8fc' : '#0b1120');
    }
    setThemeIcon(theme);
  };
  const storedTheme = readStorage('theme');
  const savedTheme = (storedTheme === 'light' || storedTheme === 'dark')
    ? storedTheme
    : (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(savedTheme);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ---------- Hero typing effect ---------- */
  const typedEl = document.getElementById('typed');
  const roles = (cfg && Array.isArray(cfg.roles) && cfg.roles.length)
    ? cfg.roles
    : ['Web Developer', 'Frontend Developer', 'MERN Stack Developer', 'Freelancer'];
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      const type = () => {
        const word = roles[roleIdx];
        charIdx += deleting ? -1 : 1;
        typedEl.textContent = word.slice(0, charIdx);

        let delay = deleting ? 45 : 90;
        if (!deleting && charIdx === word.length) {
          delay = 2000;           // full word er por ektu thambe
          deleting = true;
        } else if (deleting && charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          delay = 400;
        }
        setTimeout(type, delay);
      };
      type();
    }
  }

  /* ---------- Header shadow + back-to-top + active nav ---------- */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const navLinkEls = Array.from(document.querySelectorAll('.nav-link'));

  const updateActiveNav = () => {
    if (!sections.length || !navLinkEls.length) return;
    let currentId = sections[0].id;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      currentId = sections[sections.length - 1].id;
    } else {
      const offset = (header ? header.offsetHeight : 76) + 90;
      const scrollPos = window.scrollY + offset;
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          currentId = section.id;
        }
      }
    }
    navLinkEls.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  let scrollTicking = false;
  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 40);
      if (backToTop) backToTop.classList.toggle('show', window.scrollY > 500);
      updateActiveNav();
      scrollTicking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const closeMenu = () => {
    if (!hamburger || !navLinks) return;
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    if (header) header.classList.remove('menu-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('no-scroll');
  };
  const openMenu = () => {
    if (!hamburger || !navLinks) return;
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    if (header) header.classList.add('menu-open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('no-scroll');
  };
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.contains('open') ? closeMenu() : openMenu();
    });
    navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !e.target.closest('.nav')) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navLinks.classList.contains('open')) {
        closeMenu();
      }
      updateActiveNav();
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Animated stat counters ---------- */
  const statNums = document.querySelectorAll('.stat-num');
  const showFinalCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    if (Number.isNaN(target)) return;
    el.textContent = target + (el.dataset.suffix || '');
  };
  const animateCount = (el) => {
    const target = parseInt(el.dataset.target, 10);
    if (Number.isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach((el) => statObserver.observe(el));
  } else {
    statNums.forEach(showFinalCount);
  }

  /* ---------- Toast helper & CV placeholder guard ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };

  const cvBtn = document.querySelector('.cv-btn');
  if (cvBtn) {
    cvBtn.addEventListener('click', (e) => {
      if (cvBtn.getAttribute('href') === '#') {
        e.preventDefault();
        showToast('📄 CV not added yet — place your PDF at assets/cv.pdf.');
      }
    });
  }

  /* ---------- Contact form → opens mail app ---------- */
  const contactEmail = (cfg && cfg.contact && cfg.contact.email) || 'official.ramjanislam@gmail.com';
  const ownerName = (cfg && cfg.name) || 'developeramjan';

  const contactForm = document.getElementById('contactForm');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('cfName');
      const emailEl = document.getElementById('cfEmail');
      const subjectEl = document.getElementById('cfSubject');
      const messageEl = document.getElementById('cfMessage');

      const name = nameEl.value.trim();
      const email = emailEl.value.trim();
      const subject = subjectEl.value.trim();
      const message = messageEl.value.trim();

      if (!name) {
        showToast('⚠️ Please enter your name.');
        nameEl.focus();
        return;
      }
      if (!emailPattern.test(email)) {
        showToast('⚠️ Please enter a valid email address.');
        emailEl.focus();
        return;
      }
      if (!message) {
        showToast('⚠️ Please write a short message.');
        messageEl.focus();
        return;
      }

      const subjectLine = encodeURIComponent(subject || 'Hello from your portfolio!');
      const body = encodeURIComponent(`Hi ${ownerName},\n\n${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${contactEmail}?subject=${subjectLine}&body=${body}`;
      showToast('📬 Opening your mail app…');
      contactForm.reset();
    });
  }

  /* ---------- Digital clock (Bangladesh time) ---------- */
  const clockEl = document.getElementById('digitalClock');
  const dateEl = document.getElementById('digitalDate');
  if (clockEl) {
    const updateClock = () => {
      const now = new Date();
      try {
        clockEl.textContent = now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        if (dateEl) {
          dateEl.textContent = now.toLocaleDateString('en-US', {
            timeZone: 'Asia/Dhaka',
            weekday: 'short',
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          });
        }
      } catch {
        clockEl.textContent = now.toLocaleTimeString();
        if (dateEl) dateEl.textContent = now.toLocaleDateString();
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
