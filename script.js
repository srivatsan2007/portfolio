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

    // --- Certificates: category filters + fullscreen preview modal ---
    const certGrid = document.getElementById('cert-grid');
    const certFilters = [...document.querySelectorAll('.cert-filter')];
    const certModal = document.getElementById('cert-modal');

    if (certGrid && certFilters.length) {
        const certCards = [...certGrid.querySelectorAll('.cert-card')];
        certFilters.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                certFilters.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-selected', String(active));
                });
                let idx = 0;
                certCards.forEach((card) => {
                    const show = filter === 'all' || card.dataset.category === filter;
                    card.hidden = !show;
                    if (show) card.style.setProperty('--i', idx++);
                });
                certGrid.classList.remove('swap');
                void certGrid.offsetWidth;
                certGrid.classList.add('swap');
            });
        });
    }

    if (certModal) {
        const modalImg = document.getElementById('cert-modal-img');
        const modalTasks = document.getElementById('cert-modal-tasks');
        const modalTitle = document.getElementById('cert-modal-title');
        const modalIssuer = document.getElementById('cert-modal-issuer');
        const modalMeta = document.getElementById('cert-modal-meta');
        const modalLink = document.getElementById('cert-modal-link');
        let lastTrigger = null;

        const openCert = (btn) => {
            lastTrigger = btn;
            const preview = btn.dataset.certPreview || '';
            const tasks = (btn.dataset.certTasks || '').split('|').filter(Boolean);
            if (preview) {
                modalImg.src = preview;
                modalImg.alt = btn.dataset.certTitle || 'Certificate preview';
                modalImg.hidden = false;
            } else {
                modalImg.removeAttribute('src');
                modalImg.hidden = true;
            }
            if (modalTasks) {
                modalTasks.textContent = '';
                tasks.forEach((t) => {
                    const li = document.createElement('li');
                    li.textContent = t;
                    modalTasks.appendChild(li);
                });
                modalTasks.hidden = !tasks.length;
            }
            modalTitle.textContent = btn.dataset.certTitle || 'Certificate';
            modalIssuer.textContent = btn.dataset.certIssuer || '';
            modalMeta.textContent = btn.dataset.certMeta || '';
            const link = btn.dataset.certLink || '#';
            modalLink.href = link;
            modalLink.innerHTML = preview
                ? '<i class="fab fa-google-drive"></i> Open on Drive ↗'
                : '<i class="fab fa-linkedin"></i> View on LinkedIn ↗';
            certModal.hidden = false;
            document.body.style.overflow = 'hidden';
        };

        const closeCert = () => {
            if (certModal.hidden) return;
            certModal.hidden = true;
            document.body.style.overflow = '';
            if (lastTrigger) lastTrigger.focus();
        };

        document.querySelectorAll('[data-cert-title]').forEach((btn) => {
            btn.addEventListener('click', () => openCert(btn));
        });
        certModal.querySelectorAll('[data-cert-close]').forEach((el) => {
            el.addEventListener('click', closeCert);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !certModal.hidden) closeCert();
        });
    }

    // --- Projects: category filters + detail modal ---
    const projGrid = document.getElementById('proj-grid');
    const projFilters = [...document.querySelectorAll('.proj-filter')];
    const projModal = document.getElementById('proj-modal');

    if (projGrid && projFilters.length) {
        const projCards = [...projGrid.querySelectorAll('.proj-card')];
        projFilters.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.projFilter;
                projFilters.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-selected', String(active));
                });
                let idx = 0;
                projCards.forEach((card) => {
                    const show = filter === 'all' || card.dataset.projCat === filter;
                    card.hidden = !show;
                    if (show) card.style.setProperty('--i', idx++);
                });
                projGrid.classList.remove('swap');
                void projGrid.offsetWidth;
                projGrid.classList.add('swap');
            });
        });
    }

    if (projModal) {
        const pmEyebrow = document.getElementById('proj-modal-eyebrow');
        const pmUrl = document.getElementById('proj-modal-url');
        const pmTitle = document.getElementById('proj-modal-title');
        const pmImg = document.getElementById('proj-modal-img');
        const pmDesc = document.getElementById('proj-modal-desc');
        const pmFeatWrap = document.getElementById('proj-modal-feat-wrap');
        const pmFeat = document.getElementById('proj-modal-feat');
        const pmChips = document.getElementById('proj-modal-chips');
        const pmGh = document.getElementById('proj-modal-gh');
        const pmLive = document.getElementById('proj-modal-live');
        const pmApk = document.getElementById('proj-modal-apk');
        let lastProjTrigger = null, pmHideTimer;

        const openProj = (card, trigger) => {
            lastProjTrigger = trigger;
            const num = card.dataset.pmNum || (card.querySelector('.proj-num') ? card.querySelector('.proj-num').textContent.trim() : '');
            const cat = card.dataset.pmCat || (card.querySelector('.proj-cat') ? card.querySelector('.proj-cat').textContent.trim() : 'Project');
            if (pmEyebrow) pmEyebrow.textContent = (num ? num + ' // ' : '') + cat.toUpperCase();
            const liveUrl = card.dataset.pmLive || '#';
            if (pmUrl) {
                try { pmUrl.textContent = new URL(liveUrl).host; }
                catch { pmUrl.textContent = 'live-preview'; }
            }
            pmTitle.textContent = card.dataset.pmTitle || 'Project';
            pmImg.src = card.dataset.pmImg || '';
            pmImg.alt = card.dataset.pmTitle || 'Project screenshot';
            pmDesc.textContent = card.dataset.pmDesc || '';
            const highlights = (card.dataset.pmHighlights || '').split('|').filter(Boolean);
            if (pmFeat && pmFeatWrap) {
                pmFeat.textContent = '';
                highlights.forEach((h) => {
                    const li = document.createElement('li');
                    li.textContent = h;
                    pmFeat.appendChild(li);
                });
                pmFeatWrap.hidden = !highlights.length;
            }
            pmChips.textContent = '';
            (card.dataset.pmTech || '').split('|').filter(Boolean).forEach((t) => {
                const sp = document.createElement('span');
                sp.textContent = t;
                pmChips.appendChild(sp);
            });
            pmGh.href = card.dataset.pmGh || '#';
            pmLive.href = liveUrl;
            if (card.dataset.pmApk) {
                pmApk.href = card.dataset.pmApk;
                pmApk.hidden = false;
            } else {
                pmApk.hidden = true;
            }
            clearTimeout(pmHideTimer);
            projModal.hidden = false;
            requestAnimationFrame(() => projModal.classList.add('show'));
            document.documentElement.style.overflow = 'hidden';
        };

        const closeProj = () => {
            if (projModal.hidden) return;
            projModal.classList.remove('show');
            document.documentElement.style.overflow = '';
            pmHideTimer = setTimeout(() => { projModal.hidden = true; }, 400);
            if (lastProjTrigger) lastProjTrigger.focus();
        };

        document.querySelectorAll('[data-proj-open]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.proj-card');
                if (card) openProj(card, btn);
            });
        });
        projModal.querySelectorAll('[data-proj-close]').forEach((el) => {
            el.addEventListener('click', closeProj);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !projModal.hidden) closeProj();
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
