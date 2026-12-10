document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.style.scrollBehavior = 'auto'; // smooth scrolling is handled below

    let cardLive = false; // ID card physics start when the splash screen is gone

    // --- Splash Screen ---
    const splashScreen = document.getElementById('splash-screen');
    const quotes = document.querySelectorAll('.quote');
    let currentQuote = 0;

    // Rotate quotes every 900ms to fit in 3 seconds total
    const quoteInterval = setInterval(() => {
        quotes[currentQuote].classList.remove('active');
        currentQuote = (currentQuote + 1) % quotes.length;
        quotes[currentQuote].classList.add('active');
    }, 900);

    // Hide splash screen after 3 seconds
    setTimeout(() => {
        clearInterval(quoteInterval);
        splashScreen.style.opacity = '0';
        // Start the page entrance while the splash is still fading, so it cross-fades smoothly
        document.body.classList.add('ready');
        triggerReveal();
        cardLive = true;
        setTimeout(() => {
            splashScreen.style.display = 'none';
        }, 800);
    }, 3000);


    // --- Typing Animation ---
    const typingText = document.querySelector('.typing-text');
    const words = ["Web Developer", "Frontend Developer", "Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        if (!typingText) return;
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before next word
        }

        setTimeout(type, typeSpeed);
    }
    
    // Start typing effect slightly after page loads
    setTimeout(type, 3500);


    // --- Smooth eased scrolling for in-page links (dock, buttons, back-to-top) ---
    let scrollRaf = 0;
    const stopScroll = () => cancelAnimationFrame(scrollRaf);
    ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, stopScroll, { passive: true }));
    function smoothScrollTo(y) {
        stopScroll();
        const start = window.scrollY, dist = y - start;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(dist) < 2) { window.scrollTo(0, y); return; }
        const duration = Math.min(1500, 650 + Math.abs(dist) * 0.22), t0 = performance.now();
        const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const step = (now) => {
            const p = Math.min(1, (now - t0) / duration);
            window.scrollTo(0, start + dist * ease(p));
            if (p < 1) scrollRaf = requestAnimationFrame(step);
        };
        scrollRaf = requestAnimationFrame(step);
    }
    document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href');
        const el = id.length > 1 ? document.querySelector(id) : null;
        if (id.length > 1 && !el) return;
        e.preventDefault();
        smoothScrollTo(id === '#' || id === '#home' ? 0 : el.getBoundingClientRect().top + window.scrollY);
    });

    // --- Scroll Progress Bar ---
    window.addEventListener('scroll', () => {
        const scrollBar = document.getElementById('scroll-bar');
        if (!scrollBar) return;
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollBar.style.width = scrolled + '%';
    });


    // --- Sticky Navbar & Active Link Highlight ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.dock a');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Back to top button
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        }

        // Active Link Highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    });


    // --- Scroll Reveal Animation ---
    function triggerReveal() {
        const reveals = document.querySelectorAll('.reveal');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', triggerReveal);
    // Initial call in case elements are already in view (after splash screen)


    // --- Counter Animation for About Section ---
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    function countUp() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) { counter.innerText = target + '+'; return; }
            const duration = 1800, t0 = performance.now();
            const tick = (now) => {
                const p = Math.min(1, (now - t0) / duration);
                counter.innerText = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? '+' : '');
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
    }

    // Trigger counter when about section is in view
    window.addEventListener('scroll', () => {
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
            const position = aboutSection.getBoundingClientRect();
            if (position.top < window.innerHeight && !hasCounted) {
                hasCounted = true;
                countUp();
            }
        }
    });


    // --- Skills Progress Bar Animation ---
    const progressLines = document.querySelectorAll('.progress-line span');
    let hasProgressed = false;

    function animateProgress() {
        progressLines.forEach(line => {
            const percent = line.parentElement.getAttribute('data-percent');
            line.style.width = percent;
        });
    }

    window.addEventListener('scroll', () => {
        const skillsSection = document.getElementById('skills');
        if (skillsSection) {
            const position = skillsSection.getBoundingClientRect();
            if (position.top < window.innerHeight && !hasProgressed) {
                hasProgressed = true;
                setTimeout(animateProgress, 500); // slight delay for better effect
            }
        }
    });

    // --- Skills: category tabs ---
    const skTabs = [...document.querySelectorAll('.sk-tab')];
    const skBoxes = [...document.querySelectorAll('.skill-box')];
    const skGrid = document.getElementById('skills-grid');

    if (skTabs.length && skGrid) {
        const showCategory = (cat, animate) => {
            skTabs.forEach((t) => {
                const on = t.dataset.cat === cat;
                t.classList.toggle('active', on);
                t.setAttribute('aria-selected', String(on));
            });
            let k = 0;
            skBoxes.forEach((b) => {
                const on = b.dataset.cat === cat;
                b.hidden = !on;
                if (on) b.style.setProperty('--i', k++);
            });
            if (!animate) return;
            skGrid.classList.remove('swap'); void skGrid.offsetWidth; skGrid.classList.add('swap');
            // replay the percentage bars for the tiles now showing
            skBoxes.filter((b) => !b.hidden).forEach((b) => {
                const bar = b.querySelector('.progress-line span');
                if (!bar) return;
                const pct = bar.parentElement.getAttribute('data-percent');
                bar.style.transition = 'none'; bar.style.width = '0'; void bar.offsetWidth; bar.style.transition = '';
                requestAnimationFrame(() => { bar.style.width = pct; });
            });
        };
        skTabs.forEach((t) => t.addEventListener('click', () => showCategory(t.dataset.cat, true)));
        showCategory(skTabs[0].dataset.cat, false);
    }

    // --- Certificates: auto-sliding stack (3s), click the front card to open its Drive link ---
    const cstage = document.getElementById('cstage');
    const cstack = document.getElementById('cstack');
    const cdots = document.getElementById('cdots');

    if (cstage && cstack && cdots) {
        const tidy = (t) => t.replace(/\s+/g, ' ').trim();
        const certs = [...document.querySelectorAll('.certs-data .project-card')].map((card) => {
            const img = card.querySelector('.project-img img');
            const link = card.querySelector('.project-actions a');
            return {
                title: tidy(card.querySelector('h3').textContent),
                img: img ? img.src : '', alt: img ? img.alt : '',
                href: link ? link.getAttribute('href') : '#',
                label: link ? tidy(link.textContent) : ''
            };
        });
        const total = certs.length;
        let cur = 0;

        const ccards = certs.map((it, i) => {
            const a = document.createElement('a');
            a.className = 'ccard'; a.href = it.href; a.target = '_blank'; a.rel = 'noopener';
            a.setAttribute('aria-label', it.title + (it.label ? ' - ' + it.label : ''));
            const im = document.createElement('img'); im.src = it.img; im.alt = it.alt || it.title; im.draggable = false;
            const info = document.createElement('div'); info.className = 'cinfo';
            const t = document.createElement('b'); t.textContent = it.title;
            const l = document.createElement('span');
            const ic = document.createElement('i'); ic.className = 'fab fa-google-drive';
            const lt = document.createElement('em'); lt.textContent = it.label; lt.style.fontStyle = 'normal';
            l.append(ic, lt); info.append(t, l); a.append(im, info);
            // Front card opens the Drive link; a card behind it slides to the front first
            a.addEventListener('click', (e) => { if (i !== cur) { e.preventDefault(); goTo(i); } });
            cstack.appendChild(a);
            return a;
        });

        const dots = certs.map((it, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('aria-label', 'Show ' + it.title);
            b.innerHTML = '<span class="pip"><span class="f"></span></span>';
            b.addEventListener('click', () => goTo(i));
            cdots.appendChild(b);
            return b;
        });

        function render() {
            ccards.forEach((c, i) => {
                const d = (i - cur + total) % total;
                c.dataset.s = d > 2 ? 'h' : String(d);
                c.tabIndex = d === 0 ? 0 : -1;
                c.setAttribute('aria-hidden', d > 2 ? 'true' : 'false');
            });
            dots.forEach((b, i) => {
                b.classList.remove('on');
                b.removeAttribute('aria-current');
            });
            void cdots.offsetWidth; // restart the 3s progress animation
            dots[cur].classList.add('on');
            dots[cur].setAttribute('aria-current', 'true');
        }
        function goTo(i) { cur = (i + total) % total; render(); }

        // The dot's 3s fill animation drives the autoplay, so hovering (pausing it) also pauses the slider
        cdots.addEventListener('animationend', (e) => { if (e.target.classList.contains('f')) goTo(cur + 1); });

        let hovering = false, inView = true;
        const syncPause = () => cstage.classList.toggle('paused', hovering || !inView);
        cstage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; syncPause(); } });
        cstage.addEventListener('pointerleave', () => { hovering = false; syncPause(); });
        cstage.addEventListener('focusin', () => { hovering = true; syncPause(); });
        cstage.addEventListener('focusout', () => { hovering = false; syncPause(); });
        new IntersectionObserver((en) => { inView = en[0].isIntersecting; syncPause(); }, { threshold: 0.25 }).observe(cstage);

        const fit = () => { if (ccards[0]) cstack.style.height = Math.round(ccards[0].offsetHeight * 1.18) + 'px'; };
        fit();
        window.addEventListener('resize', fit);
        render();
    }

    // --- Projects: folder -> fanned cards -> detail popup ---
    const stage = document.getElementById('folder-stage');
    const wrap = document.getElementById('folder-wrap');
    const fcards = document.getElementById('fcards');   // scrolling row
    const hin = document.getElementById('hrow-in');
    const papers = document.getElementById('papers');
    const hprev = document.getElementById('hprev');
    const hnext = document.getElementById('hnext');
    const fToggle = document.getElementById('f-toggle');
    const pm = document.getElementById('pm');

    if (stage && wrap && fcards && hin && fToggle && pm) {
        const clean = (t) => t.replace(/\s+/g, ' ').trim();
        // The popup and fan are built from the project cards already in index.html (hidden .projects-data)
        const items = [...document.querySelectorAll('.projects-data .project-card')].map((card) => {
            const img = card.querySelector('.project-img img');
            const links = [...card.querySelectorAll('.project-actions a')];
            const byIcon = (c) => links.find((l) => l.querySelector(c));
            const apk = links.find((l) => l.classList.contains('btn-apk'));
            const get = (a) => (a ? a.getAttribute('href') : '');
            return {
                title: clean(card.querySelector('.project-content h3').textContent),
                desc: clean(card.querySelector('.project-content > p').textContent),
                img: img ? img.src : '', alt: img ? img.alt : '',
                tech: [...card.querySelectorAll('.tech-stack span')].map((s) => clean(s.textContent)).filter(Boolean),
                github: get(byIcon('.fa-github')), live: get(byIcon('.fa-play')),
                apk: get(apk), apkName: apk ? apk.getAttribute('download') || '' : '',
                features: (card.dataset.features || '').split('|').map(clean).filter(Boolean)
            };
        });

        let isOpen = false, settleTimer, hideTimer, lastFocus = null;

        const cards = items.map((it, i) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'fcard'; b.tabIndex = -1;
            b.setAttribute('aria-label', 'Open project: ' + it.title);
            b.style.setProperty('--z', i + 1);
            const im = document.createElement('img'); im.src = it.img; im.alt = ''; im.draggable = false;
            const ov = document.createElement('span'); ov.className = 'fc-ov';
            const t = document.createElement('b'); t.textContent = it.title;
            const s = document.createElement('i'); s.textContent = it.tech.join(' / ');
            ov.append(t, s); b.append(im, ov);
            b.addEventListener('click', () => openModal(i, b));
            hin.appendChild(b);
            return b;
        });

        // A few papers peeking out of the closed folder (use the first project images)
        items.slice(0, 3).forEach((it, k) => {
            const p = document.createElement('span');
            p.className = 'paper';
            p.style.backgroundImage = 'url("' + it.img + '")';
            p.style.setProperty('--px', [-46, 6, 52][k] + 'px');
            p.style.setProperty('--pr', [-5, 2, 6][k] + 'deg');
            papers.appendChild(p);
        });

        const updateNav = () => {
            const max = fcards.scrollWidth - fcards.clientWidth;
            wrap.classList.toggle('can-scroll', max > 4);
            hprev.disabled = fcards.scrollLeft <= 2;
            hnext.disabled = fcards.scrollLeft >= max - 2;
        };

        // Cards rise out of the folder into one horizontal, scrollable row
        const layout = () => {
            const vw = stage.clientWidth, mob = vw < 760;
            const cw = mob ? Math.min(160, vw * 0.44) : Math.max(150, Math.min(200, vw * 0.15));
            const ch = Math.round(cw * 1.26), fh = wrap.offsetHeight, rowH = ch + 142;
            wrap.style.setProperty('--cw', cw + 'px');
            wrap.style.setProperty('--ch', ch + 'px');
            wrap.style.setProperty('--rw', vw + 'px');
            wrap.style.setProperty('--rowh', rowH + 'px');
            cards.forEach((c, i) => c.style.setProperty('--d', (isOpen ? i * 45 : (cards.length - 1 - i) * 25) + 'ms'));
            stage.style.height = (isOpen ? Math.max(40, rowH - 0.3 * fh) + fh + 50 : fh + 80) + 'px';
            updateNav();
        };
        layout();
        window.addEventListener('resize', layout);
        fcards.addEventListener('scroll', updateNav, { passive: true });
        const stepBy = () => Math.max(200, fcards.clientWidth * 0.8);
        hprev.addEventListener('click', () => fcards.scrollBy({ left: -stepBy(), behavior: 'smooth' }));
        hnext.addEventListener('click', () => fcards.scrollBy({ left: stepBy(), behavior: 'smooth' }));

        // Mouse drag-to-scroll (touch and trackpads scroll natively)
        let dragStart = 0, startLeft = 0, dragging = false, moved = false;
        fcards.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'mouse' || e.button !== 0) return;
            dragging = true; moved = false; dragStart = e.clientX; startLeft = fcards.scrollLeft;
        });
        window.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dx = e.clientX - dragStart;
            if (Math.abs(dx) > 5) { moved = true; fcards.classList.add('dragging'); }
            if (moved) fcards.scrollLeft = startLeft - dx;
        });
        window.addEventListener('pointerup', () => { dragging = false; fcards.classList.remove('dragging'); });
        fcards.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

        fToggle.addEventListener('click', () => {
            isOpen = !isOpen;
            wrap.classList.toggle('open', isOpen);
            wrap.classList.remove('settled');
            fToggle.setAttribute('aria-expanded', String(isOpen));
            fToggle.setAttribute('aria-label', isOpen ? 'Close projects folder' : 'Open projects folder');
            cards.forEach((c) => { c.tabIndex = isOpen ? 0 : -1; });
            if (isOpen) fcards.scrollLeft = 0;
            layout();
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => wrap.classList.add('settled'), 1800);
        });

        // Detail popup
        const $ = (id) => document.getElementById(id);
        function addAction(box, href, icon, label, cls, iconAfter, download) {
            const a = document.createElement('a');
            a.className = 'pm-btn ' + cls; a.href = href; a.target = '_blank'; a.rel = 'noopener';
            if (download) { a.setAttribute('download', download); a.removeAttribute('target'); }
            const i = document.createElement('i'); i.className = icon;
            const sp = document.createElement('span'); sp.textContent = label;
            if (iconAfter) a.append(sp, i); else a.append(i, sp);
            box.appendChild(a);
        }
        function openModal(i, from) {
            const it = items[i];
            lastFocus = from;
            $('pm-title').textContent = it.title;
            const im = $('pm-img'); im.classList.remove('loaded'); im.onload = () => im.classList.add('loaded'); im.src = it.img; im.alt = it.alt || it.title; if (im.complete) im.classList.add('loaded');
            $('pm-desc').textContent = it.desc;
            const chips = $('pm-chips'); chips.textContent = '';
            it.tech.forEach((t) => { const s = document.createElement('span'); s.textContent = t; chips.appendChild(s); });
            const fl = $('pm-feat'); fl.textContent = '';
            it.features.forEach((f) => { const li = document.createElement('li'); li.textContent = f; fl.appendChild(li); });
            $('pm-feat-wrap').hidden = !it.features.length;
            const acts = $('pm-actions'); acts.textContent = '';
            if (it.github) addAction(acts, it.github, 'fab fa-github', 'View Source', '');
            if (it.apk) addAction(acts, it.apk, 'fab fa-android', 'Download Android APK', '', false, it.apkName || 'app.apk');
            if (it.live) addAction(acts, it.live, 'fas fa-arrow-right', 'Open Live Project', 'primary', true);
            $('pm-body').scrollTop = 0;
            clearTimeout(hideTimer);
            pm.hidden = false;
            requestAnimationFrame(() => pm.classList.add('show'));
            document.documentElement.style.overflow = 'hidden';
            $('pm-x').focus();
        }
        function closeModal() {
            pm.classList.remove('show');
            document.documentElement.style.overflow = '';
            hideTimer = setTimeout(() => { pm.hidden = true; }, 520);
            if (lastFocus) lastFocus.focus();
        }
        pm.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
        document.addEventListener('keydown', (e) => {
            if (pm.hidden) return;
            if (e.key === 'Escape') { closeModal(); return; }
            if (e.key === 'Tab') { // keep focus inside the popup
                const f = [...pm.querySelectorAll('a[href],button')].filter((x) => x.offsetParent !== null);
                if (!f.length) return;
                const first = f[0], last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        });
    }

    // --- Hanging ID card on an elastic lanyard ---
    // The card is a mass on a spring-rope: gravity pulls it down, the rope stretches and recoils.
    const rig = document.getElementById('rig');
    const strap = document.getElementById('strap');
    const hang = document.getElementById('hang');
    const cardWrap = document.getElementById('cardwrap');
    const idcard = document.getElementById('idcard');

    if (rig && strap && hang && cardWrap && idcard) {
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const K = 0.02, G = 0.0016, DR = 0.965, DT = 0.996; // stiffness, gravity, radial / sideways damping
        let L = 300, px = 0, py = 0, vx = 0, vy = 0, drag = false, gx = 0, gy = 0, lastMove = 0, last = performance.now();

        const measure = () => { L = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--strap')) || 300; };
        measure();
        px = reduce ? 0 : -0.35 * L;
        py = reduce ? L : 1.3 * L; // start stretched so the card recoils when the splash ends
        window.addEventListener('resize', () => { const o = L; measure(); px *= L / o; py *= L / o; });

        const step = (t) => {
            const d = Math.hypot(px, py) || 1, nx = px / d, ny = py / d, f = -K * (d - L);
            vx += f * nx + Math.sin(t / 1900) * 0.0025;
            vy += f * ny + G * L;
            const vr = vx * nx + vy * ny, tx = vx - vr * nx, ty = vy - vr * ny;
            vx = vr * nx * DR + tx * DT;
            vy = vr * ny * DR + ty * DT;
            px += vx; py += vy;
        };
        const render = () => {
            const d = Math.hypot(px, py) || 1, s = Math.max(0.35, d / L);
            rig.style.transform = 'rotate(' + Math.atan2(-px, py) + 'rad)';
            strap.style.transform = 'scale(' + (1 / Math.sqrt(s)) + ',' + s + ')'; // longer and thinner when stretched
            hang.style.transform = 'translateY(' + (d - L) + 'px)';
        };
        const frame = (t) => {
            const n = Math.min(3, Math.max(1, Math.round((t - last) / 16.67)));
            last = t;
            if (cardLive && !drag && !reduce) { for (let i = 0; i < n; i++) step(t); }
            render();
            requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);

        const origin = () => { const r = cardWrap.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top }; };
        idcard.addEventListener('pointerdown', (e) => {
            const o = origin();
            gx = e.clientX - (o.x + px); gy = e.clientY - (o.y + py);
            drag = true; vx = vy = 0; lastMove = performance.now();
            idcard.setPointerCapture(e.pointerId); e.preventDefault();
        });
        idcard.addEventListener('pointermove', (e) => {
            if (!drag) return;
            const o = origin();
            let tx = e.clientX - gx - o.x, ty = e.clientY - gy - o.y;
            const d = Math.hypot(tx, ty) || 1, m = Math.max(0.5 * L, Math.min(2.6 * L, d));
            tx *= m / d; ty *= m / d;
            vx = vx * 0.5 + (tx - px) * 0.5; vy = vy * 0.5 + (ty - py) * 0.5;
            px = tx; py = ty; lastMove = performance.now();
        });
        const release = () => { drag = false; if (performance.now() - lastMove > 80) { vx = vy = 0; } };
        idcard.addEventListener('pointerup', release);
        idcard.addEventListener('pointercancel', release);
    }


});
