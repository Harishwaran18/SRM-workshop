// Preloader
    let plP = 0;
    const plBar = document.getElementById('plBar');
    const plInt = setInterval(() => {
        plP = Math.min(plP + Math.random() * 25, 100);
        plBar.style.width = plP + '%';
        if (plP >= 100) {
            clearInterval(plInt);
            setTimeout(() => {
                document.getElementById('pl').classList.add('hidden');
                initReveal();
            }, 300);
        }
    }, 150);

    // Lucide icons
    if (window.lucide) lucide.createIcons();

    // Page navigation
    function go(page) {
        const pt = document.getElementById('pt');
        pt.classList.add('entering');
        setTimeout(() => {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            const target = document.getElementById('page-' + page);
            if (target) target.classList.add('active');
            // Update nav active
            document.querySelectorAll('.nav-l').forEach(n => n.classList.remove('act'));
            document.querySelectorAll('.nav-l[data-page="' + page + '"]').forEach(n => n.classList.add('act'));
            window.scrollTo({ top: 0, behavior: 'instant' });
            // Re-render icons
            if (window.lucide) lucide.createIcons();
            // Re-trigger reveal
            setTimeout(() => {
                pt.classList.remove('entering');
                initReveal();
            }, 100);
        }, 600);
    }

    // Mobile menu
    function cm() { document.getElementById('mobMenu').classList.remove('open'); }
    document.getElementById('mobBtn').addEventListener('click', () => {
        const m = document.getElementById('mobMenu');
        m.classList.toggle('open');
        const ico = document.getElementById('mobIco');
        ico.setAttribute('data-lucide', m.classList.contains('open') ? 'x' : 'menu');
        if (window.lucide) lucide.createIcons();
    });

    // Scroll reveal
    function initReveal() {
        const els = document.querySelectorAll('.page.active .rv-t, .page.active .rv-b, .page.active .rv-u, .page.active .s-bar');
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('on');
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        els.forEach(el => {
            el.classList.remove('on');
            obs.observe(el);
        });
        // Trigger counters in view
        initCounters();
    }

    // Counters
    function initCounters() {
        const counters = document.querySelectorAll('.page.active .counter-v');
        counters.forEach(c => {
            if (c.dataset.done) return;
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        const target = parseFloat(c.dataset.target);
                        const suffix = c.dataset.suffix || '';
                        const isDecimal = target % 1 !== 0;
                        let cur = 0;
                        const steps = 60;
                        const inc = target / steps;
                        const timer = setInterval(() => {
                            cur += inc;
                            if (cur >= target) { cur = target; clearInterval(timer); c.dataset.done = '1'; }
                            c.textContent = (isDecimal ? cur.toFixed(1) : Math.floor(cur).toLocaleString()) + suffix;
                        }, 25);
                        obs.unobserve(c);
                    }
                });
            }, { threshold: 0.5 });
            obs.observe(c);
        });
    }

    // Tabs (academics)
    document.querySelectorAll('.tab-b').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            const page = btn.closest('.page');
            page.querySelectorAll('.tab-b').forEach(b => b.classList.remove('act'));
            btn.classList.add('act');
            page.querySelectorAll('.tab-c').forEach(c => c.classList.remove('act'));
            const content = page.querySelector('#tab-' + tab);
            if (content) content.classList.add('act');
        });
    });

    // Toast
    function showToast(msg) {
        const t = document.getElementById('toast');
        document.getElementById('toastMsg').textContent = msg;
        t.classList.add('show');
        clearTimeout(window._tt);
        window._tt = setTimeout(() => t.classList.remove('show'), 3000);
    }

    // Nav scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('nav');
        if (window.scrollY > 20) nav.style.top = '0px';
        else nav.style.top = '28px';
        // Back to top
        const btt = document.getElementById('btt');
        if (window.scrollY > 500) btt.classList.add('vis');
        else btt.classList.remove('vis');
    });

    // Keyboard nav
    document.addEventListener('keydown', (e) => {
        const pages = ['home','about','academics','campus','placements','research','admissions','contact'];
        if (e.key === 'Escape') cm();
    });
