(() => {
    const root = document.documentElement;

    function setTheme(theme) {
        root.dataset.theme = theme;
        document.cookie = `theme=${theme}; path=/; max-age=31536000; samesite=lax`;
    }

    if (!/(?:^|;\s*)theme=/.test(document.cookie)) {
        const light = window.matchMedia('(prefers-color-scheme: light)').matches;
        if (light) setTheme('light');
    }

    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));
    });

    document.querySelectorAll('[data-m]').forEach(a => {
        const addr = () => atob(a.dataset.m).split('').reverse().join('');
        const arm = () => { a.href = 'mailto:' + addr(); };
        ['pointerenter', 'focus', 'touchstart'].forEach(ev => a.addEventListener(ev, arm, { once: true, passive: true }));
        const label = a.querySelector('.mail-label');
        if (!label) return;
        const io = new IntersectionObserver(es => {
            if (es[0].isIntersecting) { label.textContent = addr(); io.disconnect(); }
        });
        io.observe(a);
    });

    const clock = document.querySelector('.clock');
    if (clock) {
        const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Paris' });
        const tick = () => { clock.textContent = fmt.format(new Date()); };
        tick();
        setInterval(tick, 10000);
    }
})();
