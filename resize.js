(() => {
    if (location.hash.startsWith('#m=')) return; // customer QR view

    // max keeps the 2x export within phone canvas limits
    const MIN_W = 420, MAX_W = 1700, MIN_H = 500, MAX_H = 2400;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, Math.round(v)));
    let drag = null, scale = 1, frame = 0;

    const style = document.createElement('style');
    style.textContent = `
#grip { position:absolute; z-index:3; width:44px; height:44px; min-height:0; padding:0; border-radius:50%;
  background:var(--a); color:#fff; font-size:22px; touch-action:none; cursor:nwse-resize;
  box-shadow:0 2px 10px #0005; transition:none; }
#grip:active { transform:none; }
#sizebar .row { align-items:center; }
#sizebar button { flex:none; min-width:0; }`;
    document.head.append(style);

    const grip = document.createElement('button');
    grip.id = 'grip';
    grip.textContent = '⤡';
    grip.setAttribute('aria-label', 'Resize page: drag, or use arrow keys');
    $('#stage').append(grip);

    // size is saved with each menu
    pageSize = function () {
        const w = clamp(D().w || 794, MIN_W, MAX_W),
            h = clamp(D().h || 1122, MIN_H, MAX_H),
            pad = w < 700 ? 32 : 56,
            count = Math.max(1, Math.floor((w - 2 * pad + 22) / 322)),
            col = Math.floor((w - 2 * pad - 22 * (count - 1)) / count);
        return { w, h, pad, count, col, colH: h - 238 };
    };

    // replaces the page size and direction dropdowns, also in the Share sheet
    sizeControls = function () {
        const S = pageSize(), n = document.querySelectorAll('.pg').length;
        return `<div class="row"><span>${S.w} × ${S.h}, ${n} page${n === 1 ? '' : 's'}. Drag ⤡ on the preview to resize.</span>${btn('Reset', 'reset')}</div>`;
    };
    A.reset = () => { delete D().w; delete D().h; };

    fit = function () {
        const z = $('#zoom'), pages = [...z.children], n = pages.length;
        if (!n || $('#sheet').oncancel) return;
        const root = document.documentElement.style;
        root.setProperty('--hh', $('header').offsetHeight + 'px');
        root.setProperty('--th', $('#tabs').offsetHeight + 'px');
        flat();
        const S = pageSize(), W = $('#stage').clientWidth, H = $('#stage').clientHeight,
            gap = 12, all = showAll && n > 1;
        view = Math.min(view, n - 1);
        let cols = 1, k = Math.min((W - 44) / S.w, (H - 22) / S.h);
        if (drag) k = Math.min(k, drag.k);
        if (all) {
            k = 0;
            for (let c = 1; c <= n; c++) {
                const r = Math.ceil(n / c),
                    s = Math.min((W - gap * (c - 1)) / (c * S.w), (H - gap * (r - 1)) / (r * S.h));
                if (s > k) [k, cols] = [s, c];
            }
        }
        if (k <= 0) return;
        scale = k;
        const width = cols * S.w + ((cols - 1) * gap) / k,
            left = Math.max(0, (W - width * k) / 2);
        pages.forEach((p, i) => (p.style.display = all || i === view ? '' : 'none'));
        Object.assign(z.style, {
            gap: gap / k + 'px', width: Math.ceil(width) + 'px',
            transform: `scale(${k})`, left: left + 'px',
        });
        Object.assign(grip.style, {
            display: all ? 'none' : '',
            left: left + S.w * k - 22 + 'px',
            top: S.h * k - 22 + 'px',
        });
        $('#pager').style.visibility = n > 1 ? 'visible' : 'hidden';
        $('#pageno').textContent = all ? `${n} pages` : `Page ${view + 1} of ${n}`;
        $('#pgall').textContent = all ? 'One page' : 'All pages';
        $('#prev').disabled = all || view === 0;
        $('#next').disabled = all || view === n - 1;
    };

    // shrink long titles so narrow pages don't cut them off
    const draw = render;
    render = function () {
        draw();
        flat();
        document.querySelectorAll('.pg').forEach((p) => {
            const t = p.querySelector('h1'), banner = p.querySelector('.banner');
            if (banner) t.style.marginRight = banner.offsetWidth + 'px';
            for (let f = 60; f > 24 && t.scrollWidth > t.clientWidth; f -= 2)
                t.style.setProperty('font-size', f - 2 + 'px');
        });
        fit();
    };

    const resize = (w, h) => {
        D().w = clamp(w, MIN_W, MAX_W);
        D().h = clamp(h, MIN_H, MAX_H);
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(render);
    };
    grip.onpointerdown = (e) => {
        e.preventDefault();
        grip.setPointerCapture(e.pointerId);
        const S = pageSize();
        drag = { x: e.clientX, y: e.clientY, w: S.w, h: S.h, k: scale };
    };
    grip.onpointermove = (e) => {
        // width counts twice because the page stays centred
        if (drag) resize(drag.w + (2 * (e.clientX - drag.x)) / drag.k, drag.h + (e.clientY - drag.y) / drag.k);
    };
    grip.onlostpointercapture = () => {
        drag = null;
        cancelAnimationFrame(frame);
        commit();
        all();
    };
    grip.onkeydown = (e) => {
        const step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
        if (!step) return;
        e.preventDefault();
        const S = pageSize();
        resize(S.w + step[0], S.h + step[1]);
        requestAnimationFrame(commit);
    };

    onresize = fit;
    all();
    document.fonts.ready.then(() => render());
})();