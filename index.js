// ===== Helpers =====
// Shown for any item that has no photo
const NOPIC =
    'data:image/svg+xml,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" fill="#fbe9dc"/><path d="M32 50h32L48 88z" fill="#d99a4e"/><circle cx="48" cy="38" r="21" fill="#f28aa8"/><circle cx="48" cy="15" r="6" fill="#b3123f"/></svg>',
    );
const photo = (i) => (i.img.startsWith('data:') ? i.img : PH[i.img]) || NOPIC;
const $ = (s) => document.querySelector(s),
    uid = () => Math.random().toString(36).slice(2, 8);
const esc = (s) =>
    String(s ?? '').replace(
        /[&<>"]/g,
        (c) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;'
        })[c],
    );

// ===== Starting menus =====
const mk = (k, s) =>
    s
    .trim()
    .split('\n')
    .map((x) => {
        const [n, d, p = ''] = x.split('|');
        return {
            n,
            d,
            p,
            op: '',
            o: '',
            img: PH[k + n] ? k + n : PH['k:' + n] ? 'k:' + n : ''
        };
    });
const base = (title, eyebrow, cats) => ({
    title,
    eyebrow,
    sub: 'Pick a favourite, or try a little of everything',
    foot: 'All prices in ₹',
    theme: 0,
    offers: [],
    cats: cats.map(([name, items]) => ({
        name,
        items
    })),
});
const scoops = () =>
    base('Scoops', 'THE ICE CREAM MENU', [
        [
            'Natural Fruit',
            mk(
                '',
                `
Guava|Guava pulp, milk|80
Mix Berry|Mix berries, milk|60
Sitaphal (Custard Apple)|Custard apple pulp, cream|70
Strawberry|Strawberry puree, cream, milk|70
Alphanso Mango|Mango, milk|70
Tender Coconut|Coconut pulp, milk|65
Dates & Coconut|Dates, coconut, milk|60
`,
            ),
        ],
        [
            'Chocolates',
            mk(
                '',
                `
Dark Chocolate|70% dark chocolate, cocoa|75
Milk Chocolate|Milk chocolate, cocoa, cream|65
Belgian Chocolate|Belgian cocoa, cream, sugar|90
Chocolate Chip|Vanilla base, chocolate chips|70
Choco Brownie|Chocolate, brownie chunks|85
Chocolate Fudge|Chocolate fudge sauce, cream|80
Chocolate Hazelnut|Hazelnut spread, cocoa, milk|90
`,
            ),
        ],
        [
            'Dry Fruits',
            mk(
                '',
                `
Pista|Roasted pistachio, milk, cream|95
Badam (Almond)|Almond paste, milk, cardamom|95
Kesar Pista|Saffron, pistachio, cream|110
Anjeer (Fig)|Dried fig, milk, honey|105
Cashew Caramel|Cashew, caramel, salt|100
Walnut Honey|Walnut, honey, cream|100
`,
            ),
        ],
        [
            'Delights',
            mk(
                '',
                `
Rabdi Malai|Reduced milk, saffron|110
Paan|Betel leaf, gulkand, fennel|90
Gulkand|Rose petal jam, milk, cream|95
Kesar Elaichi|Saffron, cardamom, milk|100
Tutti Frutti|Candied fruit, vanilla, cream|80
Butterscotch|Caramel, butter, cream|85
`,
            ),
        ],
    ]);
const kulfi = () =>
    base('Kulfi', 'THE KULFI MENU', [
        [
            'Fruit Bliss',
            mk(
                'k:',
                `
Guava|Guava pulp, cream, sugar
Mix Berry|Mixed berries, cream
Strawberry|Strawberry puree, cream
Mixed Fruit|Seasonal fruit, cream
Custard Apple|Custard apple pulp, cream
Alphonso Mango|Alphonso pulp, cream, sugar
Tender Coconut|Tender coconut, milk, sugar
Dates & Coconut|Dates, coconut, milk
Pineapple Orange|Pineapple, orange, cream
`,
            ),
        ],
        [
            'Dry Fruits',
            mk(
                'k:',
                `
Rajbhog|Cashew, almond, pistachio
Kajudraksh|Kaju, raisins
Afghan Meva|Dry fruits, coconut, thandai
Honey Anjeer|Honey, anjeer
Almond Caramel|Roasted almond, caramel, honey
American Dry Fruit|Jelly, chocolate chips, cashew
`,
            ),
        ],
        [
            'Delights',
            mk(
                'k:',
                `
Gotalo|Thandai peda, milk
Kaju Katri|Cashew, mava, honey
Tuttifocity|Tutti fruity
`,
            ),
        ],
        [
            'Chocolate',
            mk(
                'k:',
                `
Choco Chips|Chocolate chips, vanilla base
Choco Brownie|Brownie, chocolate syrup
Biscoff|Biscoff biscuit and spread
Butter Scotch|Butterscotch, caramel, cream
`,
            ),
        ],
    ]);
// name, background, header, header text, highlight, text, card, accent, heading font

// ===== Designs =====
const P = "'Instrument Serif', serif",
    B = P,
    L = P;
const T = [
    ['Classic cocoa', '#fbf7ef', '#3e2318', '#fffaf0', '#e3b366', '#3e2318', '', '', P],
    ['Mango summer', '#fff8e1', '#f2a900', '#3a2200', '#fff1b8', '#3a2200', '#ffedb3', '#a34700', B],
    ['Strawberry', '#fff3f5', '#b3234a', '#fff', '#ffd1dc', '#43121f', '#ffe0e7', '#b3234a', P],
    ['Pista green', '#f5f9ef', '#3f5e2a', '#fff', '#d9e9a8', '#22331a', '#e4efd5', '#3f5e2a', P],
    ['Royal kesar', '#fff9ee', '#4b1f5c', '#fff', '#f4b942', '#2c1436', '#f6ebd5', '#7a2f8f', P],
    ['Blueberry', '#f2f5fd', '#23356e', '#fff', '#a9c4ff', '#16213f', '#dfe7fb', '#2e4aa0', B],
    ['Festive red', '#fff7e8', '#8e1616', '#fff3d0', '#ffcc4d', '#3d0b0b', '#fdeac2', '#8e1616', P],
    ['Cool mint', '#effaf7', '#0f6b63', '#fff', '#aef0dc', '#0b332f', '#d5f1ea', '#0f6b63', B],
    ['Night dessert', '#17131f', '#2b2140', '#fff', '#ffd479', '#f6f0ff', '#251f33', '#ffb3c7', P],
    ['Simple print (saves ink)', '#fff', '#fff', '#000', '#eee', '#000', '#fff', '#000', L],
];
const PC = [
    ['#f9e1e6', '#b8305a'],
    ['#f0e2d8', '#5a2f1d'],
    ['#f4ebd0', '#8a6a16'],
    ['#e3eedd', '#4c7a34'],
];
let db,
    tab = 0,
    hist = [],
    last,
    open = {
        0: 1
    },
    warned;
const D = () => db.m[db.cur].d;

// ===== Saving and undo =====
function save() {
    try {
        localStorage.menus = JSON.stringify(db);
    } catch (e) {
        if (!warned++) alert('Storage is full. Download a backup, then delete old menus or photos.');
    }
}
warned = 0;

function commit() {
    const s = JSON.stringify(db);
    if (s !== last) {
        hist.push(last);
        if (hist.length > 30) hist.shift();
        last = s;
        save();
    }
}
const live = (i) => D().offers.find((o) => o.id === i.o && o.on);

// ===== Drawing the menu pages =====
// An item's first size is kept on the item itself; any extra sizes are in item.v
const sizes = (i) => [{
    s: i.s,
    p: i.p,
    op: i.op
}, ...(i.v || [])].filter((x) => x.s || (x.p ?? '') !== '');
const price = (i, x) =>
    live(i) && (x.op ?? '') !== '' ?
    `<s>₹${esc(x.p)}</s> ₹${esc(x.op)}` :
    (x.p ?? '') !== '' ?
    '₹' + esc(x.p) :
    '';

function row(i) {
    const o = i.op !== '' && live(i),
        src = photo(i);
    return `<div class="m ${i.out ? 'out' : ''}"><img src="${src}" alt="">
<div class="tx"><b>${esc(i.n)}</b>${i.new ? '<em class="tag">NEW</em>' : ''}${i.out ? '<em class="tag">SOLD OUT</em>' : ''}<span>${esc(i.d)}</span>${
    sizes(i).length > 1
      ? `<div class="chips">${sizes(i)
          .map((x) => `<div class="chip">${x.s ? `<em>${esc(x.s)}</em> ` : ''}${price(i, x)}</div>`)
          .join('')}</div>`
      : ''
  }</div>${
    sizes(i).length > 1
      ? ''
      : sizes(i)
          .map((x) => `${x.s ? `<em class="size">${esc(x.s)}</em>` : ''}<div class="pr">${price(i, x).replace('</s> ', '</s>')}</div>`)
          .join('')
  }</div>`;
}
// ===== Page sizes =====
// name, width, height (screen pixels, 96 = 1 inch), picture width for social sizes
const SIZES = {
    a4: ['A4 (normal paper)', 794, 1122],
    a5: ['A5 (half of A4)', 559, 794],
    a3: ['A3 (poster)', 1122, 1587],
    letter: ['Letter', 816, 1056],
    legal: ['Legal', 816, 1344],
    tabloid: ['Tabloid', 1056, 1632],
    square: ['Square post (1:1)', 794, 794, 1080],
    portrait: ['Instagram post (4:5)', 794, 992, 1080],
    story: ['WhatsApp / Instagram status (9:16)', 594, 1056, 1080],
};

function pageSize() {
    let [, w, h, px] = SIZES[db.size] || SIZES.a4;
    if (!px && db.land === 'yes')[w, h] = [h, w]; // social sizes keep their shape
    const pad = w < 700 ? 32 : 56,
        count = Math.max(1, Math.floor((w - 2 * pad + 22) / 322)),
        col = Math.floor((w - 2 * pad - 22 * (count - 1)) / count);
    return {
        w,
        h,
        px,
        pad,
        count,
        col,
        colH: h - 238
    };
}

function sizeControls() {
    const key = SIZES[db.size] ? db.size : 'a4';
    const option = (v, label, on) => `<option value="${v}" ${on ? 'selected' : ''}>${label}</option>`;
    const pages = document.querySelectorAll('.pg').length;
    return `<div class="row"><label>Page size<select data-size="size">${Object.entries(SIZES)
    .map(([k, v]) => option(k, v[0], k === key))
    .join('')}</select></label>${
    SIZES[key][3]
      ? ''
      : `<label>Direction<select data-size="land">${option('no', 'Upright', db.land !== 'yes')}${option('yes', 'Sideways', db.land === 'yes')}</select></label>`
  }</div><p class="hint">This menu needs ${pages} page${pages === 1 ? '' : 's'} at this size.</p>`;
}

function render() {
    const d = D(),
        t = T[d.theme],
        z = $('#zoom');
    flat();
    z.innerHTML = '';
    const S = pageSize();
    z.style.width = S.w + 'px';
    let cols = [],
        n = 0;
    const names = d.offers
        .filter((o) => o.on)
        .map((o) => esc(o.name))
        .join('<br>');

    function page() {
        const p = document.createElement('div');
        p.className = S.w < 700 ? 'pg small' : 'pg';
        p.style.cssText = `--bg:${t[1]};--head:${t[2]};--ht:${t[3]};--gold:${t[4]};--ink:${t[5]};--f:${t[8]};--w:${S.w}px;--h:${S.h}px;--pad:${S.pad}px;--col:${S.col}px;--ch:${S.colH}px`;
        p.innerHTML = `<div class="hd"><small>${esc(d.eyebrow)}</small><h1>${esc(d.title)}</h1>
<div>${esc(d.sub)}</div></div>${names ? `<div class="banner">${names}</div>` : ''}<div class="cols">
${'<div class="col"></div>'.repeat(S.count)}</div>
<div class="ft"><span>${esc(d.foot)}</span><span class="no"></span></div>`;
        z.append(p);
        cols.push(...p.querySelectorAll('.col'));
    }
    page();
    const used = (c) => [...c.children].reduce((a, e) => a + e.offsetHeight + 14, 0);
    d.cats.forEach((c, ci) => {
        if (!c.items.length) return;
        // start each type in the emptiest column of the current page
        const first = n - (n % S.count);
        n = first;
        for (let k = first + 1; k < first + S.count; k++)
            if (used(cols[k]) < used(cols[n])) n = k;
        const card = (more) => {
            const e = document.createElement('div');
            e.className = 'card';
            const [bg, fg] = t[6] ? [t[6], t[7]] : PC[ci % 4];
            e.style.cssText = `--cb:${bg};--c:${fg}`;
            e.innerHTML = `<h2>${esc(c.name)}${more ? ' (more)' : ''}</h2>`;
            cols[n].append(e);
            return e;
        };
        const next = () => {
            n++;
            if (n >= cols.length) page();
        };
        let e = card();
        c.items.forEach((item, index) => {
            e.insertAdjacentHTML('beforeend', row(item));
            const r = e.lastChild;
            // keep moving right / to a new page until the item really fits
            while (used(cols[n]) > S.colH + 14 && !(cols[n].children.length === 1 && e.children.length === 2)) {
                r.remove();
                if (e.children.length === 1) e.remove(); // only the heading is left
                next();
                e = card(index > 0);
                e.append(r);
            }
        });
    });
    [...z.querySelectorAll('.no')].forEach(
        (s, i, a) => (s.textContent = a.length > 1 ? `Page ${i + 1} of ${a.length}` : ''),
    );
    $('#sizebar').innerHTML = sizeControls();
    fit();
}
let view = 0, showAll = false;

// real size, all pages visible (for measuring and export)
function flat() {
    const z = $('#zoom');
    Object.assign(z.style, { transform: 'none', left: '0px', gap: '0px', width: pageSize().w + 'px' });
    [...z.children].forEach((p) => (p.style.display = ''));
}

function fit() {
    const z = $('#zoom'), pages = [...z.children], n = pages.length;
    // oncancel is set only while files are being made
    if (!n || $('#sheet').oncancel) return;
    const root = document.documentElement.style;
    root.setProperty('--hh', $('header').offsetHeight + 'px');
    root.setProperty('--th', $('#tabs').offsetHeight + 'px');
    flat();
    const S = pageSize(), W = $('#stage').clientWidth, H = $('#stage').clientHeight,
        gap = 12, all = showAll && n > 1;
    view = Math.min(view, n - 1);
    let cols = 1, k = Math.min(W / S.w, H / S.h);
    if (all) {
        k = 0;
        for (let c = 1; c <= n; c++) {
            const r = Math.ceil(n / c),
                s = Math.min((W - gap * (c - 1)) / (c * S.w), (H - gap * (r - 1)) / (r * S.h));
            if (s > k) [k, cols] = [s, c];
        }
    }
    if (k <= 0) return;
    const width = cols * S.w + ((cols - 1) * gap) / k;
    pages.forEach((p, i) => (p.style.display = all || i === view ? '' : 'none'));
    Object.assign(z.style, {
        gap: gap / k + 'px',
        width: Math.ceil(width) + 'px',
        transform: `scale(${k})`,
        left: Math.max(0, (W - width * k) / 2) + 'px',
    });
    $('#pager').style.visibility = n > 1 ? 'visible' : 'hidden';
    $('#pageno').textContent = all ? `${n} pages` : `Page ${view + 1} of ${n}`;
    $('#pgall').textContent = all ? 'One page' : 'All pages';
    $('#prev').disabled = all || view === 0;
    $('#next').disabled = all || view === n - 1;
}

// ===== Editor screens =====
const inp = (label, path, val, type = 'text') =>
    `<label>${label}<input data-p="${path}" type="${type}" value="${esc(val)}" ${type === 'number' ? 'inputmode="numeric" min="0"' : ''}></label>`;
const chk = (label, path, v) =>
    `<label class="chk"><input type="checkbox" data-p="${path}" ${v ? 'checked' : ''}>${label}</label>`;
const btn = (label, a, x = '', y = '', c = '') =>
    `<button class="${c}" data-a="${a}" data-x="${x}" data-y="${y}">${label}</button>`;
const sum = (i) => {
    return `<img src="${photo(i)}" alt="">
<div><b>${esc(i.n)}</b><span>${
    sizes(i).length > 1
      ? sizes(i).length + ' sizes'
      : (i.s ? esc(i.s) + ', ' : '') +
        (i.p === '' ? 'No price yet' : '₹' + esc(live(i) && i.op !== '' ? i.op : i.p))
  }${i.out ? ', sold out' : ''}</span></div>`;
};
const head = (t, h) => `<h3>${t}</h3><p class="hint">${h}</p>`;

function editor() {
    const d = D();
    document.body.dataset.tab = tab;
    $('#sel').innerHTML =
        Object.entries(db.m)
        .map(
            ([k, v]) =>
            `<option value="${k}" ${k === db.cur ? 'selected' : ''}>${esc(v.name)}</option>`,
        )
        .join('') + '<option value="+">＋ New menu…</option>';
    $('#tabs').innerHTML = [
            ['🍨', 'Items'],
            ['🏷️', 'Offers'],
            ['🎨', 'Design'],
            ['👁️', 'Preview'],
        ]
        .map(
            ([i, t], n) =>
            `<button class="${tab == n ? 'on' : ''} ${n == 3 ? 'pv' : ''}" data-a="tab" data-x="${n}"><b>${i}</b>${t}</button>`,
        )
        .join('');
    let h = '';
    if (tab == 0 || tab == 3)
        h =
        head('Your items', 'Tap a type, then tap an item to change it.') +
        d.cats
        .map(
            (c, a) => `<details class="cat" data-k="${a}" ${open[a] ? 'open' : ''}>
<summary><span>${esc(c.name)}</span><small>${c.items.length}</small></summary>${c.items
            .map((i, b) => {
              const p = `cats.${a}.items.${b}.`,
                k = a + '.' + b;
              return `<details class="item" data-k="${k}" ${open[k] ? 'open' : ''}>
<summary>${sum(i)}</summary>
<div class="row">${inp('Item name', p + 'n', i.n)}</div>
<div class="row">${inp('Size (e.g. 500 g, 50 ml)', p + 's', i.s)}</div>
<div class="row">${inp('Price ₹', p + 'p', i.p, 'number')}<label>Offer<select data-p="${p}o"><option value="">No offer</option>${d.offers.map((o) => `<option value="${o.id}" ${o.id === i.o ? 'selected' : ''}>${esc(o.name)}</option>`).join('')}</select></label></div>${i.o ? `<div class="row">${inp('Offer price ₹', p + 'op', i.op, 'number')}</div>` : ''}${(i.v || [])
  .map(
    (x, n) => `<div class="more"><div class="row">${inp('Size', `${p}v.${n}.s`, x.s)}${inp('Price ₹', `${p}v.${n}.p`, x.p, 'number')}</div>
<div class="row">${i.o ? inp('Offer price ₹', `${p}v.${n}.op`, x.op, 'number') : ''}${btn('Remove size', 'rmv', k, n, 'del')}</div></div>`,
  )
  .join('')}<div class="row">${btn('+ Add another size', 'addv', k)}</div>
<div class="row">${inp('What is in it', p + 'd', i.d)}</div>
<div class="row">${chk('New', p + 'new', i.new)}${chk('Sold out', p + 'out', i.out)}</div>
<div class="row">
<label class="btn">📷 Photo<input type="file" accept="image/*" data-img="${k}" hidden></label>${btn('↑ Move up', 'up', a, b)}${btn('Remove', 'rm', a, b, 'del')}</div></details>`;
            })
            .join('')}<div class="row">${btn('+ Add item', 'add', a, '', 'go')}</div>
<div class="row">${inp('Rename this type', `cats.${a}.name`, c.name)}</div>${btn('Remove this type', 'rmc', a, '', 'del wide')}</details>`,
        )
        .join('') +
        btn('+ Add new type', 'addc', '', '', 'go wide');
    if (tab == 1)
        h =
        head('Offers', 'Create an offer, then pick it on each item. Switch it off when it ends.') +
        d.offers
        .map(
            (
                o,
                a,
            ) => `<div class="box">${inp('Offer name', `offers.${a}.name`, o.name)}<div class="row">${chk('Show on menu', `offers.${a}.on`, o.on)}</div>
<div class="row">${btn('10% off everything', 'all', a)}${btn('Remove', 'rmo', a, '', 'del')}</div></div>`,
        )
        .join('') +
        btn('+ New offer', 'addo', '', '', 'go wide');
    if (tab == 2)
        h =
        head('Design', 'Pick a look and set your shop’s words.') +
        `<div class="box">
<div class="row">${T.map((t, i) => `<button data-a="theme" data-x="${i}" style="background:${t[2]};color:${t[3]};min-height:64px;border:2px solid var(--l);${d.theme == i ? 'outline:3px solid var(--a);outline-offset:2px' : ''}">${d.theme == i ? '✓ ' : ''}${t[0]}</button>`).join('')}</div></div>
<div class="box">${[
        ['Big title', 'title'],
        ['Small line above', 'eyebrow'],
        ['Line below', 'sub'],
        ['Bottom note (shop name, phone)', 'foot'],
      ]
        .map(([l, k]) => `<div class="row">${inp(l, k, d[k])}</div>`)
        .join('')}</div>`;
    $('#edit').innerHTML = h;
    const now = tab + db.cur,
        E = $('#edit');
    E.classList.toggle('enter', now !== shown);
    shown = now;
}
let files = [],
    shown;
const sheet = (h) => {
    const s = $('#sheet');
    s.innerHTML = h + '<button data-a="close">Close</button>';
    if (!s.open) s.showModal();
};
const all = () => {
    editor();
    render();
};

function dl(url, name) {
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
}

// ===== Button actions =====
const A = {
      step: (x) => { view += +x; fit(); },
    pgall: () => { showAll = !showAll; fit(); },
    see: () => { $('#sheet').close(); tab = 3; scrollTo(0, 0); editor(); fit(); },
    tab: (x) => {
        tab = +x;
        scrollTo(0, 0);
    },
    close: () => $('#sheet').close(),
    menu: () =>
        sheet(
            head('This menu', 'Saved on this phone. Download a backup now and then.') +
            btn('＋ New menu', 'newm', '', '', 'go') +
            btn('Save a copy', 'copy') +
            btn('Rename', 'ren') +
            btn('Delete this menu', 'del', '', '', 'del') +
            btn('Download backup', 'bk') +
            btn('QR code for this menu', 'qr') +
            '<label class="btn wide" style="margin-top:8px">Restore backup<input type="file" accept=".json" id="rs" hidden></label>',
        ),
    get: () =>
        sheet(
            head('Share your menu', 'Pictures are best for WhatsApp. PDF is best for printing.') +
            sizeControls() +
            btn('Preview this size', 'see', '', '', 'wide') +
            '<p><b>This menu</b></p>' +
            btn('QR code for this menu', 'qr', '', '', 'wide') +
            btn('Pictures', 'make', 'png', 'one', 'go wide') +
            btn('PDF', 'make', 'pdf', 'one', 'wide') +
            '<p><b>All menus together</b></p>' +
            btn('Pictures of all menus', 'make', 'png', 'all', 'go wide') +
            btn('One PDF of all menus', 'make', 'pdf', 'all', 'wide'),
        ),
    share: () => navigator.share({
        files
    }).catch(() => {}),
    save: async () => {
        for (const f of files) {
            dl(URL.createObjectURL(f), f.name);
            await new Promise((r) => setTimeout(r, 600));
        }
    },
    make: (kind, scope) => makeFiles(kind, scope === 'all'),
    addv: (k) => {
        const [a, b] = k.split('.');
        (D().cats[a].items[b].v ||= []).push({
            s: '',
            p: '',
            op: ''
        });
    },
    rmv: (k, n) => {
        const [a, b] = k.split('.');
        D().cats[a].items[b].v.splice(n, 1);
    },
    qr: () => showQR(),
    theme: (x) => (D().theme = +x),
    add: (a) =>
        (open[a + '.' + D().cats[a].items.length] = D().cats[a].items.push({
            n: 'New item',
            d: '',
            p: '',
            op: '',
            o: '',
            img: '',
            new: true,
        })),
    rm: (a, b) => D().cats[a].items.splice(b, 1),
    up: (a, b) => {
        const l = D().cats[a].items;
        if (+b) l.splice(b - 1, 0, ...l.splice(b, 1));
    },
    addc: () => {
        open[D().cats.length] = 1;
        D().cats.push({
            name: 'New type',
            items: []
        });
        A.add(D().cats.length - 1);
    },
    rmc: (a) => confirm('Remove this whole type and its items?') && D().cats.splice(a, 1),
    addo: () => D().offers.push({
        id: uid(),
        name: 'Festival Offer',
        on: true
    }),
    rmo: (a) => D().offers.splice(a, 1),
    all: (a) =>
        confirm('Put every priced item in this offer at 10% off?') &&
        D().cats.forEach((c) =>
            c.items.forEach((i) => {
                const priced = [i, ...(i.v || [])].filter((x) => x.p !== '');
                if (priced.length) i.o = D().offers[a].id;
                priced.forEach((x) => (x.op = Math.round(x.p * 0.9)));
            }),
        ),
    newm: () => {
        const n = (prompt('Name of the new menu (e.g. Shakes)') || '').trim();
        if (!n) return;
        const id = uid(),
            d = base(n, 'THE ' + n.toUpperCase() + ' MENU', [
                ['New type', []]
            ]);
        d.theme = D().theme;
        d.foot = D().foot;
        db.m[id] = {
            name: n,
            d
        };
        db.cur = id;
        tab = 0;
        open = {
            0: 1
        };
        A.add(0);
    },
    copy: () => {
        const n = prompt('Name for the copy', db.m[db.cur].name + ' copy');
        if (n) {
            const id = uid();
            db.m[id] = {
                name: n,
                d: structuredClone(D())
            };
            db.cur = id;
        }
    },
    ren: () => {
        const n = prompt('New name', db.m[db.cur].name);
        if (n) db.m[db.cur].name = n;
    },
    del: () => {
        if (Object.keys(db.m).length < 2) return alert('Keep at least one menu.');
        if (confirm('Delete this menu?')) {
            delete db.m[db.cur];
            db.cur = Object.keys(db.m)[0];
        }
    },
    undo: () => {
        if (hist.length) {
            last = hist.pop();
            db = JSON.parse(last);
            save();
        }
    },
    bk: () =>
        dl(
            URL.createObjectURL(new Blob([JSON.stringify(db)], {
                type: 'application/json'
            })),
            'menu-backup.json',
        ),
};

// ===== Pictures and PDF =====
async function makeFiles(kind, all) {
    if (!window.html2canvas || !window.jspdf)
        return alert('Connect to the internet and reload, then try again.');
    sheet('<h3>Making your files…</h3><p>Please wait. Do not close this screen.</p>');
    $('#sheet button').remove();
    $('#sheet').oncancel = (e) => e.preventDefault(); // stay open while working
    const current = db.cur;
    let pdf;
    files = [];
    try {
        for (const id of all ? Object.keys(db.m) : [current]) {
            db.cur = id;
            render();
            flat();
            let n = 0;
            const S = pageSize(),
                mm = [(S.w * 25.4) / 96, (S.h * 25.4) / 96],
                turn = S.w > S.h ? 'l' : 'p';
            for (const page of document.querySelectorAll('.pg')) {
                await Promise.all([...page.querySelectorAll('img')].map((i) => i.decode().catch(() => {})));
                const canvas = await html2canvas(page, {
                    scale: S.px ? S.px / S.w : 2
                });
                if (kind === 'pdf') {
                    if (pdf) pdf.addPage(mm, turn);
                    else pdf = new jspdf.jsPDF({
                        unit: 'mm',
                        format: mm,
                        orientation: turn
                    });
                    pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, mm[0], mm[1]);
                } else {
                    const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
                    files.push(new File([blob], `${db.m[id].name}-${++n}.png`, {
                        type: 'image/png'
                    }));
                }
            }
        }
        if (pdf)
            files = [
                new File([pdf.output('blob')], `${all ? 'All menus' : db.m[current].name}.pdf`, {
                    type: 'application/pdf',
                }),
            ];
        const canShare = navigator.canShare?.({
            files
        });
        sheet(
            head(
                'Ready',
                kind === 'pdf' ?
                'Your PDF is ready.' :
                files.length + ' picture(s). If your phone asks to allow several downloads, tap Allow.',
            ) +
            (canShare ? btn('Send on WhatsApp or other apps', 'share', '', '', 'go wide') : '') +
            btn('Save to phone', 'save', '', '', 'wide'),
        );
    } catch (e) {
        sheet(head('That did not work', 'Please try again, or make one menu at a time.'));
    } finally {
        db.cur = current;
        $('#sheet').oncancel = null;
        render();
    }
}

// ===== QR code =====
async function pipe(bytes, stream) {
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}
async function menuLink() {
    const d = structuredClone(D());
    d.offers = d.offers.filter((o) => o.on);
    // your own uploaded photos are too big for a QR code
    d.cats.forEach((c) => c.items.forEach((i) => i.img.startsWith('data:') && (i.img = '')));
    const json = JSON.stringify(d, (k, v) => (v === '' || v === false ? undefined : v));
    const zip = await pipe(new TextEncoder().encode(json), new CompressionStream('deflate-raw'));
    const code = btoa(String.fromCharCode(...zip)).replace(/\+/g, '-').replace(/\//g, '_');
    return location.href.split('#')[0] + '#m=' + code;
}
async function showQR() {
    if (!location.protocol.startsWith('http'))
        return alert('Open the page from your website address first, then make the QR code.');
    try {
        const q = qrcode(0, 'L');
        q.addData(await menuLink());
        q.make();
        const n = q.getModuleCount(),
            px = Math.ceil(1000 / (n + 8)),
            size = (n + 8) * px,
            c = document.createElement('canvas'),
            g = c.getContext('2d');
        c.width = size;
        c.height = size + 120;
        g.fillStyle = '#fff';
        g.fillRect(0, 0, c.width, c.height);
        g.fillStyle = '#000';
        for (let r = 0; r < n; r++)
            for (let k = 0; k < n; k++)
                if (q.isDark(r, k)) g.fillRect((k + 4) * px, (r + 4) * px, px, px);
        await document.fonts.ready;
        g.textAlign = 'center';
        g.font = "64px 'Instrument Serif', serif";
        g.fillText(`Scan for our ${D().title} menu`, size / 2, size + 60, size - 40);
        const url = c.toDataURL('image/png');
        sheet(
            head('QR code', 'Make a new one after you change this menu.') +
            `<img src="${url}" alt="QR code for this menu" style="width:100%">` +
            `<a class="btn go wide" href="${url}" download="${esc(db.m[db.cur].name)} QR.png">Save QR code</a>`,
        );
    } catch (e) {
        console.error(e);
        sheet(
            head(
                'Could not make the QR code',
                String(e.message || e).includes('overflow') ?
                'This menu is too long for one code. Split it into two menus.' :
                'Error: ' + esc(e.message || e),
            ),
        );
    }
}
// What a customer sees after scanning: only the menu
async function showShared() {
    document.body.className = 'view';
    try {
        const code = location.hash.slice(3).replace(/-/g, '+').replace(/_/g, '/');
        const bytes = Uint8Array.from(atob(code), (x) => x.charCodeAt(0));
        const d = JSON.parse(new TextDecoder().decode(await pipe(bytes, new DecompressionStream('deflate-raw'))));
        d.cats.forEach(
            (c) => (c.items = c.items.map((i) => ({
                n: '',
                d: '',
                p: '',
                op: '',
                o: '',
                img: '',
                ...i
            }))),
        );
        db = {
            cur: 'v',
            m: {
                v: {
                    name: d.title,
                    d
                }
            }
        };
        const t = T[d.theme] || T[0];
        document.title = `${d.title || ''} menu`;
        document.body.style.cssText = `--bg:${t[1]};--head:${t[2]};--ht:${t[3]};--gold:${t[4]};--ink:${t[5]}`;
        document.body.innerHTML =
            `<div class="hd"><small>${esc(d.eyebrow)}</small><h1>${esc(d.title)}</h1><div>${esc(d.sub)}</div>` +
            d.offers.map((o) => `<div class="banner">${esc(o.name)}</div>`).join('') +
            '</div><div class="list">' +
            d.cats
            .filter((c) => c.items.length)
            .map((c, n) => {
                const [bg, fg] = t[6] ? [t[6], t[7]] : PC[n % 4];
                return `<div class="card" style="--cb:${bg};--c:${fg}"><h2>${esc(c.name)}</h2>${c.items.map(row).join('')}</div>`;
            })
            .join('') +
            `<p>${esc(d.foot)}</p></div>`;
    } catch (e) {
        document.body.textContent = 'This menu link did not open. Please scan the code again.';
    }
}

// ===== Taps and typing =====
document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const {
        a,
        x,
        y
    } = b.dataset;
    if (['newm', 'copy', 'ren', 'del'].includes(a)) $('#sheet').close();
    A[a](x, y);
    if (a === 'tab') fit();
    if (!['make', 'qr', 'bk', 'menu', 'get', 'close', 'share', 'save'].includes(a)) {
        if (a !== 'undo' && a !== 'tab') commit();
        all();
    }
});
document.addEventListener(
    'toggle',
    (e) => {
        if (e.target.dataset.k) open[e.target.dataset.k] = e.target.open;
    },
    true,
);
document.addEventListener('input', (e) => {
    const p = e.target.dataset.p;
    if (!p) return;
    const k = p.split('.'),
        f = k.pop(),
        o = k.reduce((o, k) => o[k], D());
    o[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    render();
    const it = e.target.closest('.item');
    if (it) {
        const [a, b] = it.dataset.k.split('.');
        it.querySelector('summary').innerHTML = sum(D().cats[a].items[b]);
    }
});
document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.size) {
        db[t.dataset.size] = t.value;
        commit();
        render();
        if (t.closest('#sheet')) A.get();
        return;
    }
    if (t.id === 'sel') {
        if (t.value === '+') {
            A.newm();
            commit();
            return all();
        }
        db.cur = t.value;
        commit();
        return all();
    }
    if (t.id === 'rs') {
        $('#sheet').close();
        t.files[0]
            .text()
            .then((s) => {
                const j = JSON.parse(s);
                if (!j.m[j.cur]) throw 0;
                db = j;
                commit();
                all();
            })
            .catch(() => alert('This is not a menu backup file.'));
        return;
    }
    if (t.dataset.img) {
        const [a, b] = t.dataset.img.split('.'),
            im = new Image();
        im.onload = () => {
            const c = document.createElement('canvas'),
                s = Math.min(im.width, im.height);
            c.width = c.height = 132;
            c.getContext('2d').drawImage(
                im,
                (im.width - s) / 2,
                (im.height - s) / 2,
                s,
                s,
                0,
                0,
                132,
                132,
            );
            D().cats[a].items[b].img = c.toDataURL('image/jpeg', 0.8);
            commit();
            all();
        };
        im.src = URL.createObjectURL(t.files[0]);
        return;
    }
    if (t.dataset.p) {
        commit();
        if (t.tagName === 'SELECT') editor();
    }
});
// ===== Built-in photos (picture data, no need to edit) =====
const PH = {
    "Alphanso Mango": "data:image/jpeg;base64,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",
    "Sitaphal (Custard Apple)": "data:image/jpeg;base64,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",
    "Strawberry": "data:image/jpeg;base64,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",
    "Dark Chocolate": "data:image/jpeg;base64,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",
    "Milk Chocolate": "data:image/jpeg;base64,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",
    "Belgian Chocolate": "data:image/jpeg;base64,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",
    "Chocolate Chip": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCABgAGADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD0Sw1G11KLzLSVXX2qzjFeHeENdudCtxdRSecsn3o89D61sXnja8LrcedsUsMoOwri5Gdh6u1MJqPSruDULCCeKVSXQHrUkymM4PehpolNMYaic+lO3UjYxUlDATS00mnQxyTuEhQsT6UIGJmmmtH+yLgRh2dAT/D3qFLSLyDPNdIkW0nLHbz+NPlkTzIplsVE3J4qQKs0Ykt5FmU9ChyKg5U81LZSR4lDby31lus4JI4gMbUXkmoLHw1rs90UW1kER5zIMCvbWuSowkUSj2Wqs1zIf4vyrR1LC5bnN+G9C1jTZo5Li9EMK/8ALMNnNds+qG8nijjBCr1J71gSTc8mtLRoyxaUg46Cs3NvQrlW5qlqXdmonbB6GtzSrREhilkjzK7ZGRnaOxpRTYpOyIo9JfzIGcgxFSZcnBB7Aeta6KkK/uowvsoqKW3LTyTyHzFVQI4+ykdT9TTI5Z54iXj8hlbBAO7IrpceVaGF77jLy8SzXfIJJCxwI4xkk+1V737LeJ5d0kTo/BSRAT+Iqw6hN5cAL6sck1zNymsC7kO63htlXMMsq7mcnsVzkY/Ws22aJIj0/QLXSbxJNIkljgbcGje4ZlPJPyqeF59KgTxHpV7qUulxSo08JzI6cgeoBPX3oi86QbdRQvckgh1GxGAPAC/w+uM03WLT7cwuJNomjyAyrghT1Ue3T8qly3TKS2sUtSvrawjaW6mWNB1Jqmt/BcW6zwSB4nGVYd68+8YXd3qG66ZStoGwPc1L4TnnOlHzZ4reyEnlxPIcfN1xQ6btcpPWx2tsXvbpYYecnk+grubWOG0tliXHA5rzG01l7FnGmxxTBQfNuZXKop9AccmtXRfEq6vqBsY5AZBHvB6EnuMUlFrWwPU72BFuJdqRmTAyQpGauJYXdtZ3kiTuZJIyYYW+7F7Ajnn/APVVfwoyxxzCTBlLcn0XH+Na0N3FczyLCysIxhwD0J6VpG1kZSvcwfDkmrQaAk9zFNdXckO8xnCsrc/uxnHA9TzzWxaoLa3XzmImk+ZgTlsntj9KffG4hkSWBgylgrpI2Bt7nPqP1rmpbjVp/FL28tu6WEHzrd7cB8j7oP45pylfRAl1Nm8vLZBieSNSrYyzcIewNZFzr2nvqg05bhJLs/vFXrwPU9PpUPiXQ0uLO8ktBKZ5o9oWMb9w91Pf37VxfhjwrcWt6Li/WQTxs4D55wR3HY1DS5SkdRqMlw17GRbvNGnMkqsAqn0xnJNU9e1waZb5do3nkyYYmO0sBWy+EUYA+XoP61z3iGzstTt5d8UFxcwrtiSTg5POM9ulZK19S+hzdno9teW7z6hu+zSs0bRjjJx1z+Nclrl5FdXDaZbYXT7Y7YEUYCn1HvnvUelX+ttePZWX7+NsExuflQDvmmeIbY2vk3ELRNJLncseQq8443e9ddiG7o2LNNR1Tw2JvPUpFlDF0wV46981k6VP/Z0RvLdphNg5kSM7VP8Ad3dKPB1wwvWsr5z9lIZxCG4kbPQnrj6Vq38oFuYkK7DyMDilLTQI6q513wg8TZlu7W8JMsz+YSx6jpivSNN0WaDxBcanFeslhNFg2AXjf/fJ9ev518/aHqi6Zr0V95avcKQ+48ALjGABxmve7TxJZXekxX8UiMJEJVC2GbHUe5FRotWDv0NW01T7VbvJNA0Klm8oN1lUfxY7Z9KcZQ0RcAsp5GfvCsvSr+CXTYJFVgdnLOpGGPseRWXa6hftqMkWoRERSSYt5V4QcdD3z+n41LlezBR3NHUA5mDW00kK/wAbA43fhVHz4bXzAs8bcb5d5wwz0ye1O1c3VjZvPbouYucSZKse2e+K8/8AEvhvVJJf7UjhF5LMC80MDsoH0yQOOoBrOMVJtlXsjstSudtjLcQqzHyyducfiDXBaDpmq3esm7M8y2uVkzI+SeOldrpMcltp1tFIZXYphVfBI74NWn3RKMRqCWC8AAYqea3ulW6nl1hd6do3h/7PgDUJT/pGTkuR6e1c8kUmvakLZ7qNFjQ7A54x1wPesq5neRD5p3DsPSuz8CWaWulT300IV3BHmS8fh7etdtramV7uxySWZ024aeZWkMUgWNFON3XnPtV+Rb+Czjm+yu8UmWjJOMj2FLqE9s8s20OQ5IP1qil2XtpDuO9m6Z+X8BRuGkdEWdLtbnWLo3TRvBaxHY0oHyp3IY1dl1aHSruGXRp3L20u+FZRvQnuQDwM1fnvRJ4YhaBhFGFKmJRtye7E9/TFZT2ATQBcXayxSvIrW65xuQA5P8setJ7gtEe66Brx1DRIXuXi+0TR5dQepPXnvV6x1K1uIoorlgjxZ3L2PPFeN+DxqJgLwOJ40PKBsMPqK6/TLyawmX7XDd3DMmSvlnCnd6/Suad7lxSsb11qcsuoCOGKR7XeTJvJJUH+LPp7VXXWA99HEC1oHViIrhtrOvdh/nipJdZtY5PMiE6OTzuXj86wPEqWmuSWzzaktsbcMrEOBuVxhl9+KmO9mU/I6iRwNoiYLk5PzZ/I1wnihtYnud07yCUSMsUcMhAK54Yj1xWlouoQxbtNlvHa3QAW7kcke57f4VmapqV19ruI7K3LYcBbmQZ6dcf40ldMejNmL4R6WgbzpZZt3UscfyqW++GaTR7LbVLuGLbgRKFKD8+a9JcY6frTcY7ZrqMLnkA+EkrTZkv2kQDHQDitSw+FekW6kTxtMRzksRivSiAeny0hA/H3o1A87vfhxpn2XZaGW3VX8xlU7t2O3PauP8c/ZzJArNjy0AVSQuPbFe5FFzzgVm32h6TeSmW7020mc9XkiDH86L2KTPD/AATem012ORXZ0wQ2wcEV7Hayx3KZ8oqp6Zq7baJpdqQ1tp9tEw7pGBWgLeMDIUD8Khq7C5lPZxnHyK3sRUEmj2jjJt4j/wABFbTRqD0oaEHkilyoLnPDRLROBCpJ9qP7GhwcJit/Yi9Rk+tNKZPFLkQ+Zn//2Q==",
    "Choco Brownie": "data:image/jpeg;base64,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",
    "Chocolate Fudge": "data:image/jpeg;base64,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",
    "Chocolate Hazelnut": "data:image/jpeg;base64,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",
    "Pista": "data:image/jpeg;base64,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",
    "Badam (Almond)": "data:image/jpeg;base64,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",
    "Kesar Pista": "data:image/jpeg;base64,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",
    "Anjeer (Fig)": "data:image/jpeg;base64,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",
    "Cashew Caramel": "data:image/jpeg;base64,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",
    "Walnut Honey": "data:image/jpeg;base64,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",
    "Rabdi Malai": "data:image/jpeg;base64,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",
    "Paan": "data:image/jpeg;base64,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",
    "Gulkand": "data:image/jpeg;base64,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",
    "Kesar Elaichi": "data:image/jpeg;base64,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",
    "Tutti Frutti": "data:image/jpeg;base64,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",
    "Butterscotch": "data:image/jpeg;base64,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",
    "k:Guava": "data:image/jpeg;base64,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",
    "k:Mix Berry": "data:image/jpeg;base64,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",
    "k:Strawberry": "data:image/jpeg;base64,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",
    "k:Mixed Fruit": "data:image/jpeg;base64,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",
    "k:Custard Apple": "data:image/jpeg;base64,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",
    "k:Alphonso Mango": "data:image/jpeg;base64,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",
    "k:Tender Coconut": "data:image/jpeg;base64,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",
    "k:Dates & Coconut": "data:image/jpeg;base64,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",
    "k:Pineapple Orange": "data:image/jpeg;base64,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",
    "k:Gotalo": "data:image/jpeg;base64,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",
    "k:Kaju Katri": "data:image/jpeg;base64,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",
    "k:Tuttifocity": "data:image/jpeg;base64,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",
    "k:Rajbhog": "data:image/jpeg;base64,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",
    "k:Kajudraksh": "data:image/jpeg;base64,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",
    "k:Afghan Meva": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCABgAGADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD2Go2HOMjPpXD6p45lgV5LaMPblCUlYY+b3HXHPXFeb38viu5V79dTle4uTtjihmZSoB4K4+XkepzXmqtTfWx2ulKO579tNBGRXK+Fdcvm0q3stT2zarBb77nnkckKDjjOMV0djdx30QeE4YjmMn5h+FVGpGTshOLWrJTxTcg9Kk25qjrF4NM0+a68syFFJCDvTemokWCSO1MeeFPvzRr/ALzgV4//AMJF4p8VXPkWMzRqWPyxER+WP9o9a0v+Ec023tIm1u4nvr2ZsDdKVVD357/jWMqyiWo3PSBNbyNlbiE/SQVOu3GcjA7g143ZW8U+69hSMQNJtV4yFGF6gL68iu00vV9Ph0sxTXEqSScIoDE/jj/9VT7dJ2sPkv1N/Ur6KGCab5GaJC7bjgbR71zml+Kp75AYLWNg4aRTG/CAdUPfPfPvUPinzriwjt4ZFt0BEjPJna2APvY57ce9cbHpt3pdtNexSokyHCoo4ZepII5wc/j3pe0um72ZSSSuy3EbjxDrINrb/a9Nt3UXC71jAU56nt0q5NHYx3V4fDl1dW7wE+WjqrxRkn7wBH+c1o67rWk6ppd19ldIRcrhjbsA/HQcd+341V0d7XRvCaQvbypLMWJE64LtkkB29h0H0NcsmlHtY6787u0cTH4r8QaX4guNS27zKwglYR5SZgB0xxu74FdjfXV/JNZvqEsmnO8XnfuXG7noP0NYVxrFzbadEYdrvFul8mSPhTkncD/Ef8K0/D0Wo65JJq1yjSu8ICTzfJEG5yM+oGMD3rapepHmjGzXYyjBQlZs9E8M6499p5NzMJrmEfO4ABcdMkVs6ghktpEUAtjIBGa4rw1psNrO9uJnme4YSXcrnA2r0VR6ZP41var4u0fTLkw3VyfOHJRF3EfWuhT9y0nqczVpXRyl/e6Xp80u3TmiY4GbaTbuwcnOffNZGpatFqDReXdTQoowyNGrBx6dOPwq74otrXW4Y9W0WUiNmKyxONpP0964uKcQORO6gqfu5zXLZ+psrHSD7ALVY0gZEUEOyHqOxx6jnn3qpbavtvIbW2T935gG+Q/MBngcVf0HQ9b1+2MtjEkNrnBlmO0MO5X1xWpp/gvTIdVePU7q4NxGqvDHEwUyDGS3TpnjFJRafv6Ck49Ny1q1zFb3UsUkKZkCtvd88gDovYdunWub1Vdl4IrZJmtYyFldCWGRyMY7c8j6V1uvap4eitYrW8iknkmYxnCY8s9t3oAf8ao3fhm6u7eOa1vYJlVv3eDtAXA+bP6YPXFaeze61Fsk2R2fhrQdPvBdw6bPLKpJUz3pYDPU/d61Zv7Oyvoik1owiPVftJYMPQjHT2qHUNSgQb1mjPphxWRca00jiCBHknb7qRjJOaUpObvLUtR5djWup7KBYgtraxmHHlssYVlx71QvPEivI3mTMzn+73qxc+DXn0qC91TU205y4+0JKAdiE8FQMn/vrFaK6f4TE2naFMJJpTHmOQII5JTk/MXHPPp7VuqXdmLqLojGs/EdrZrl5czM2Nicn6VIdF0rVZXu8Ss7sWZFkxznnj1qs/gky6xIrxR2OlRGRVAJLJ5ZX5ix6hgTio5p7eKd9R02R47aCUwCOMFiD2DA8H6/1rCfuS5WdCiprQzL5Lr7XDZRhXiSTbEqEkDnOMHAz613mmeDLa/ksby/0uK4Q5LbjtGRjBI5yP8ACpPCpXVZIYbzTo03fvIpCPvDOGI9Dwa7S7vYbWGGNgdk77IxGcHH19a1pRTXNcwqS5fdSKOvx3d3ZxLpeom2+YHbEvzSfj24zWHrCPNYpATcRXYciN7U75AN3LknHJGc/WumieCV5DasreVlRxhQe446/wAqyri6t2d4lnDSeWN8EeAU6fNx2+tKaUrsmLaSXY82ji0q61CSO6ZrkeYVMN5Dk7l6spz3rprd57MzQTIIsfvI3jcsoU8bcY9qsalp0czqbMwLGpDvJGP3nHbPX8PSsuaCO3khnmuJN0b7UYSNgk9mB6j60o+6rFyakclr13Zynbp8Ecjs21Y4vmZj2AA9eufavTPClpc2HhSwudRhQakVK8wKrhB90dM5C/yq5c2mn6PZJHfeRLcRyGePyowpz6fr+lcTqXimLU3/ALO853MYkkEkOV3HJ4B5wAMk9c47U/ackOS2tvuNfZ+1fMtrmvqE5mu5rWbEsgIzG8gDsG74bqMHr0xXL2E40n7Zc6uIru9S7UxFpR+7VehBXB78jpwK6Tw34etbLbr2ovDBKIiLcSAhnUjBaTJ5GOgGOMGqkF7peiu0UHlz39422SUrkRA9DtPX8xWEKTou6e/3lzcZ3SV7GZqvjbSLqEtfz3kN1JIFu7O36BhxvUsCNvJyPpWp4h0K2v8ARba88NzOtolsu4xxlmuSMbSVHOfesB/Amn27JKPMubpQWLu25JW6kgDp+ZrC1e+1zQ9Zh1GWYwM+WieLJAz2K9ASM/zrrvSqScUtTBOUVdPQ9e+GFhqFlpk/9sI6zeYDGHIbapUcqe3ofxrrWitwIXkA3Q5KE9s9T/8AXrgPBWsajc/bLvUba7j822QxSS8Kwz2GPxz6Gui0K6urmCeaTb5XmsNvXcMDGD2HWlGolaNjKcG25Nli8YPby27SJBx0hGGLHqB/9auV03w0dK1iTUYbvzI2TH75iXjfOBkjhhjIwc+vat06pHfT3cUbtHJblVdnjxuBzgr7cdayYvNhkuEI22zSbsdS2Rg/qeTUc7i7D5St4hlu5bNhp8Q+0kHe2PLz2BB4Ge/PWs6wuzeaR5l2SGVdsiyKDtYep9a17hYsOAyAIQSitnJAGBmoGiVgBgIWI3KP5H1qWzRbWKGpaPd3rTQC/leRQPLXyAIyB0I+brz1rL8FaVPpHii8iuBbz6lbwh0YOT5CsMZ24wSQeuehre07wjqDalFdf2qbi3ly8fzsA0Y/iY9O/T3rUuNS0TQjdy5S5u5gY2nijWM7c4EZYYLADueuM1NOlKN7uy6FupOem5galq17dS3cd/Jbm3hCujBMtuB6E+uRmuS1zTdWeaS4vbJUghMckpUCNnjckAjBOfunmuwstd8PWwd7mASTfaka3iUEuOB1PcA84z1rJ8c2r3Fql5b6g0kM5EsoZGLYBOAFxwBzxV0IJLmm7suc5L3YqyMiDT5F01dUa4khaRSkER52r/CSc89DXoGl21vofh62uQfOup4leaSQDIDDdj6CvJb3XJrzSxpGm27SRWqhVlhDMQgByx/T867C38QJ/wAIpa2up2skciWYVVAP76IDAIbsSMcVNSlOKbaFzRlZRJdS8RLeRyRpMtvMvywTFuMtxjjseldnovizTJbSK1k/0SYIFNv1YN6gDp6/jXmFpaWh0KJJbS2kMjCVDGuJY0DYCse2cY681ch0jVI2a4025hkvIZVZQoCSTjuCTgcDGDn1qqVr8iepFWDtzM6q5sZRr0F9bF0Ukef28wEHr9f6VfklSKUMRgtjB9xwMfhXP2nie8a28rWYLhL9ZPIZXTGW9VxwRx1FaUOp2c3lR39xEMKcJvA5HHX6+tTJSTsyb31KOuahc2jRpYwIxb7w25BBPT+tWpJ2WJTKPLO3l2yQme49ajGq6e8ZFuI2kUnDM2R/n9Ko3Wv2sYdoneWYR5jRtwGe444FLdaAeotFNsniV0EDoFjhC7Vj9enrXnup/D26ubofYrqOKLH3XDMBx2r0ljTQxBypwfWuyUFLczhUlH4TzDR/CMuiaibnUJUuo4kIAhhIAyOeT39MdDVK5nnub4QqFgikcqhdiAPqT0r1hY1VNg5HvWdq+nR3FkyRWNvcShgyJKdq7h0JNclXC80ubp2OiGItozA0jQdJ0va9jFA2oNai23QsRlOMkgnaenXFT+LNDimjsDb+WojIUyOv7sJt5JA/T8K0k0hbgWNzeoIby2+bNu2F3dx9Kq+JtOvtR8mCCOKS2OfNDvtK8cEfjiumU5ODUkc6SUrpnDTPpdtbs91PtmB8vZGylZk3HkkdDjpmpvD3hy5vobmWWRhBHJlPMc72T0IHI+tXrfwFdw3Uc73kbeW4ZQseMfma7GysVt0cY+eT77Dqxrnp0rSvJG0q0nGxhvDLqFxGyQYWD5Vd+SoPXbnt+tR3Xgu1IU7NzMGJBA5zzke+a6uCJLdQI14HTNKFAO7JLdAxPIrflv8AEY3tseaQaXnWFSWErD5OG/0V0VSCRyenQdelap07T1s1uLSBrpWbbiLk12bRnLMzs5P97FNWJFHyqFH+yMVCpWVkW5rof//Z",
    "k:Honey Anjeer": "data:image/jpeg;base64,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",
    "k:Almond Caramel": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCABgAGADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD1AmkOaccUmDXEdI0Uhp5pNtAxm2jHFOINJjFIBmKju5o7Ozlu7g7YYlyzH/PWrM8UyWrSoFDH7gfoTXJ+MdGudcMNvBfEYXa8SElN3Y4PU+9YVaypuzNqVLn66G9Df2kwzDMHGAV2j7w9qrf21ZK0qzF4XQZVJBzJ9MZrMtNX0zw5AkcsM896f3bwRrghe7c4AzgVW0XxXo9xeK11ZQ2c8jl1eeP3wPm7HHc96hVJTtZo1dBRveLOmtbmO5gjkHyM67gj8MB649KlK1xWr3UtxrK35eFf3oCMsu/dD0KAdCCcnngZ9a2P7WmsrSK6kiMdsXCPbyHMij++CMj8M1SrLZkSovRrqdQcUUTyRwRtLMwRFGSx7Vz134shjuVgtbOS4dzhAGwSc+nYd810yko7mMKcp/CjfkZI13SOqL6scCsyfxFpFuxWa8RcNtJxxn61ynjvXobzQ5o7aUm7QqRbQvuY7W+Y/gBXKwaJqslml3KiQRSR7v3j8r9R69/xrnnWa1jsddLCxkvfep7FbXNveRebaTxzR/3o2BFWrZVMqmRSUzj8a8NtNUvtAvIbyGVXjVvLLRnKvyOCPWvbprkvpNoYw8TXKq23GSuRnH1qvaqMHN9DCpQ5ZqK6lGSdr/U2s4G2qmcM2ePXip4oYtJU+fN5mAXLYBPuFHWri20Gmxu8f35OWZ+2Byf/AK1cZrOt3F/eeRpyZdjsTAyfwriklR9+prNv+kdEE6z5YaRRZ+3qPtE0+nq8soKxZ6quDgHPXr2rmGtIdO0pkCQs13xLHN8zKVGARnoPY121hoLQ25W/uZZJ2XJZSBj26VBqt1plk0JvzFbrjYjSj8v0o9nV5dXYpVIc1oq5xmhajpuktaG8thmMsskmNy4PTA/z60tlLcazPdTyKUkdt0TZOx88Y9AMAfXmpdbsbO7kDaNieNvvbT8v/AaraRqf2COd3EhkjT7qDO7HTIoV2+SZo7Nc8NzoE8RT6rZ3MdxIkcJjYqyDY/HUg9vT8a5bStRht72wnSAIoBLmY7pQ208/56in+JNf0eB5reCVFVRtZBkKSv3QMcbRzXMWsWpa/MZtPjKQiQl7+diiqe2Mds46V0JSa97bzHaMPhW56FpOm6foNsdW1FUe7csVbdkEuxPA/vYPQ8ds1yviTxKGcxwS43Z3Z+8uewP8I9hmq2vwSrZpHcX7+aF2yNGuVY/7x5IzXCXEM6XEccjghmAWRG4X8qcKfttW9hzn7BaK7Z6J4LurfUb2ysriJgPMyHDYJA5wB617Jpbi51C4klUbRnbnoOeK8gsdEfSU0vVt5d7ZwxcsAcdNp55616R4f1y3uY9QVMbMmXLHOB0A+uSKwnyxqRs9Lt/hoRVU5RenT9SLxdqbSMYIiRu4P0FY3gGwmuNXF/crIqxbtkRwQnTG7nqeamsy0+uW+EeXdJz6ADk5ro0spLSwuxo8Vvb3Msx3Ps4HA+b3P1rHDSdabrS76fIdW1Kn7KPVF6/uAhKZyxBIUdfwrmp4murhp54l3Ko8rPDIvfJ9/wCR/CnaPp7W4e5E1zPcSoRGZZSSF6t1PsME9Kpm6h1C4lt4raZZYUD7HcJz+eGyfWuqc+aVjmjDlTsPNusL+dbRRRtJnO194UdsAgcVz+u2M1vdm9/dBGOAEHJ+ta+oXgsEMl1FEWZQCsJXzMfj1A9u9I6jUbHakcwgb7rydQfoeaiouZGlKThK55fe6GllqXn65bSxQKpkKId3mkEfKSOF69TUuoeMWlh+zWiRQWg+VI17J/dI6H1z1zXVXqKwEcd0sn2jd5YXltnHDZ6jGeOvvxVLw1oel2An1mSJZZJpdlgkvzbRnDNjjD9cdvat4TjJWn02N5RlF3gtzK0vw7qesIt1qQuI7JjsjQOFkPHAG7he3Xr2pNT0vRLK6XTBab5I2wZTMcvnHOQdoYflW94i1+3iVbUwSGaNt0LCTiM5z8/HLd+2OnavP9SuWlXy4gDJIedzZP1zWiUnotCZcqXNJXOm1zUX02w8oOs9v5irHubLg4PI7Ee9bvw+muVlvnvreWOFoRFmRCnHBBGevIH4c1x+laT4iR4bmOKN1iO4LKeAa3fFmr3i6TDb6jIBLG4crGflHHAJH8qwnGOkFq31HzSldvRHrGg2Utkhul8u4jZOfKYEp3/H6CtK9vPs9qXmXI64AwATXlXw98QzRXUME1yUtZiMBjkMTwTn1H9K39Y1O3Blit7mSX94Sdx+UZx0/KsXfD0rRMuT21XU0zeGWKecyspjUsRGMttHYD05FZUNxDdwG4ibbIcfMxyAc4IB6H0p+m3SyWiwu+zcdwXcPnHcfTpTLq0gmuobht5MO4eWrALg88jFZwSUFzblSXvNIS30q0fUnvnR5Jg2U8052cY49u/1q7q0qpp84kJ2shBO7GPfPaql3q1pZRMZJNmB8oYYz9PWqcIub6I3V+zWlon/ACwIwZR/tZ/hNbXbRFtdTm9T0rXbqMTzaeJkAAMluBk+571b128kS1srXckZtYBlscoNmAPqc5NdzfWN1p8aXOnlxImPNMZyrnsSOp78EYFef+IdH1DWtRZ7JEErDc6FggZs9Qe+fSiM05KL0f4HRCejlujlb/UZbsxidIVW3XhFX/PXr9Tmm6FouqanqP23yFghPIeQYAHqB36VuaT4a/sjU2uvErRR+USBa7wWdiP5c/41rap4p0+SDyoVIjXgQvEuAO+T1H4V1ynyK0dWzKMPatN6JFDWrcNEfNu5HMQUHaMBGwc/L6ViLqEUcW2diztGUBLlgx3YORjgYyBVqyk1LxPqK6bANyj5ppehCjuW7kZp+peCbyz81bK8Z9zncJRgbeoII79KzjyrSo7Mubl/y7V0ZcOqXGkXcNzptyjqvWFDn5c9PfFdfq+s2t95c4haCVkxIB93cOTgfiK5nQtPg0y6kGpRJ5mNwY4cbepb+Y45rq7e30/UVitIof3JbCupIVd38eWxknuB6CnXjGUbbmVFSUufYXRpYNXEVjLcCJ42zBIJCrj2HHT2roH8O6gyOp1y3ijV93yw7mK4x83PJrmLvwydN1eB7N0NuRtzMwG0+nPf0p9oNWN+ga4P2VSxdcZOPXNc6UVZFyvK8lsdJc3Gm6Ukc8mLiS3YBJThn+bgnHbnP4Vz+reIUk3NLch0bOwIdpx6EVn3Xh68MrXscpMUpJRg4JwCeo6g5qkdMWI/OPmPUmpbitGVCnfVHvEsKSD5gc9eCRWBqfh+W5maZJ1LdsrtIP4YFdIRTT06V21aEKitJHn0604O8Tz+98HzXh26hEJlByJd2WH9T9KytV+HVibV5rZZWVOHdXOQf908gfWvUsHNRy26Sgg5UnuvBrH6u4r3JP7zb602/eSPJ9A0f+wXebTbhRNtAeOQ4B9gTwTUWueKEuA9vNEbaeJmKhs45PcD16+ld/e+GDMWaKdSf4Qy9Kxm8CLPMXuni3eu3P8AWsUqjl78PxOqNWlGPuyOG0xNO1NFTWAY5Z5cRSrkYGMc46CtG68H6jHqJaxuY71EKukLylCuPbIH412SeBrVQOFkAORu4xWpb6H9liK2ypG+3Ck5OP1rqSlt0OX2iTunqclqGjatrTIl9Y+REgyFRt5z65FaOn+HZY4BCLh155LDJ+ldfbQzLarHdsrybcOy8BjUvlqAAFAApezT3I9rJaIwItItPMUXaHCj5jnAP5ViXOnTXmbbT7lIrPOGSaDLt/wLHFd0y5ULgcdM03ylP8I/Kl7GNxqvJH//2Q==",
    "k:American Dry Fruit": "data:image/jpeg;base64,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",
    "k:Choco Chips": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCABgAGADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDt9A8RWWvRs1ox3KcMp6itMyRq20uAfTNeCeHtTm0mzW6spWjmbh93ers3iy5dluPtMjyhgWAbjrXHyO52Ht7c1GTVDQNdsNVsIGSQCRl5UnnNaFyvlMATwelJxa1JTvoMJqGQmnbqRiDUlDATS5ppOKt2unXFwCwARfV+9CTewm7FbNN71sf2RGqg+YXJGMHpn8KztXudL0m1e4uxNtyAAqsQv1I/rVcjFzJlZmxUXXmn2slvqcDXGnSpLECBw4b9RUbIyH5lI+oqHcpWPKYfCeuX1vuuLHy2HATcAKitvhtqouvMluYYYzyVbJr06SVz1c1VmkPXJq3Va2DlvuY+jeG7fSLmO5e7kllToinC11EF7Le3a7shFHArDkmwa3NGt3EHnEfe6Vm5NjskXi1PiVppFRASSccDOKidXz0roNNe3itIiJUKJku4IwpzyCfY04ptik7Ib9nsbO8jE08KvIgVIXYDc2eoB61oPuIIVsdqgSOF0kkidXdmyZGwSvHGPTjFRWokktY3vJElkwQXRSqsPYZNdElYwWpHdXj24byLZpzn+FgP51BdXVu0bRtGZN4GQynZj3zx+dWZHMQEZBLHhNvHH9K5uTR5ftEzzX80nmMzLBGQsXPqOSfzFZ3exokiOdhYpcy6ZBbmdY/khhQIJT6YHBJ6ZqnpXiCXUPm1eweyLcRxSH5lX/aHrnNXFllh2W7GISIPk8sY3j+npUF3aW01xBdtEDNEcBd3PPXNRz2VmXbqYPiPX7XR4WeT55O0a96qWWtw6jp6XkIKq2QVbqCDg1xPieNrxZbx52aSMDMZHI/pUuiGHStHju9VadUuJNogUYKj+8e4z/WrdPTQL62O60dDqF6NxxEpyx9a7X7XDFGsaEAKMCvJ5r+5itTcLcG0scjyoFx5kn1PUCrnhXXxf6p9nmmCwNa+Zl3zsIJ4yanklFXG7M9Y0hTeTl0I2x9SRnk9Kdf6JFFomqW+nr5dxcxs5MXy5lx1HuT/ADqp4O1O1nsrgWbrMkbkMy5zu9K09K1WDUL28EQ2tbkRsCw+b1OBzweOa0i1ZGTvdlHSdNvE8M21hKIdPnMYEixHzApxzjOOTyT6EnrWo1wkbC3BBdEyTnsO/uaddwkTRyr9wMfMXaDuBGPwx7VzWnaNqlrrd3fajcLeRMFjtFxt8qMEkkjoWOevsKJSb0Ektxt/4qtIJngEc4AXmd/ljz/d3dc/hWTo/jOLXr25ghgkitoc7Hx/rD0zjtn0rS8UaJZ63byIsywyKD+8YkDn1Xo349Kx/CXh9tHscSyRPISSzRZ2ufXJ5/CobVjRIuJBOmovcNKwSSPaIGG4KM5yT2PasjxDr40++hsIpGSd2jcuU+TYxI2g+vFdBdSxwxvJK6pGgyzMcAVytxPpfjG2FkkxWRZBKQuN3H9Kzj3ZTM3TJ9Lis5rt2juLpZNjQ5BKDtx3z7+lcVr19JqOsTz3asqMgRYz0CgYX9MUzSfD1xqEj35eWOyV8PMp2lyOw9TT/FAsVht0tFKXOD5zE7mOOOfw5rqsQ27GjplvY33h1BLcTSagd2FTLMwXOAB9AKpw6ffWqPALW0GchpftI3/zxms7wrfxabqrM8rbZIZI14xhmQgH8zWvdXAniUqx57dwaJaBHVHV/BrWbiLUJdNwGR1yXPG1h7/jXrttpllZS3WpWsCDUp4T5khY4fHPIzjqBz1r5usdUfTdQhlhmkjmh+fA4DegNexaf46sNcsYLC2fdqVxF80RO1UbHzZPp1qHpqDWtjtlupksQ7bXkEYZieBnuB7Co2vo3QNC6uCMlR8wz3FZoubiLTfL1GBFQKsavG2A2eFx754qpaaVdWWoDfcF4XjwVxjB68+vWolJ3uCii1doJG8+dA+AQMdCK5w+L9JeeRP3gaI7RtjYqTnH0x71o+IbYXtgILe5ZhLg5hfZgDpg81hah4PsZRC1pdeV5LiY5OTIx65+pNQuXqVqWdeE91p8i2cIuWfaWRXUDbnnk+3FY3gzwrDojfarjIuyDyDwoPb8K6mCJgSC0QAOVIQg9PrWVqGoWU09xp41FEMG03AXoB/dJ9D3H0qE5WstirI8zl1/7BpJ0y3WN7aL7pX7y+59TWboVkusXsjTQSS2xBDTB9oRsZGayXWWWM+RHI577UJrsdBu7HQ9BMVy0f2x+RDJ97n1HTFduyMVqzn5IhpjyNYSEOJMMWGSqj0+tT3MEht2aO5ZZHG7aB8oB7iqk1+sk8jL/rMkjZmoohcz2gUQXBO4nKxscn34o9R3WyNmy0X+zLSTU9YlDO43LGBlj757VRu7+4uGinf92okBDR8BR1wfpV7UZ7qbSrVnhle5c7GV0ILHsAD6VJr1rLpVrZ2EOVkkXzbrdyC5/h9MDpSeo9lZHqOkeKLS90cW7yZjMO1snvjv9a2NI125keRGjhJVfkZDnjGOnbpXmXg2xstTgeCCQxXSj5oicgj1UHtXbR6bqdncM9o8McbIo2hO4zznv16VzSTUrotWtYsC31GeV7iLUYreZiASY9wb3xWXNr8Oj6u0GrO/2l3xE6riN0I+/wCxBwPrV64fXdwItoH9dp21mapbSXUqTz6C0s6rtDu68frn8KmKsrMb1Nu6liubVz5rKJUIEithl46+3rXG/wBjw2Oo2wS8lg0yPBk3tnLZzkn1NaWm/wBpW7yr/Z0bRMCd0jlm3EYwfasmTQtRuXBvJHkGchNx2j8KlXWgz1OHw9pcB/c2cUZ9lqG88LaPe/NdafA7EckoMn8a3mHemnrXXYwucqngPw+j7l05F+hNacOiWdqgS3gREHAArW69cGkPJ7UrBcxNQ0S2u4smGMzLzG5HKn1rzrxL4S1+9uWljsCdp4/fphh9O1evkAfSmMuTRsNM8g8J+EPEOn6kLySzjhYAhW8wHbnrXplvBchB55DHvWkfSnblxU2ux3KJt89sUj2wPQf1q6cZ9qCF9DRZCuZxtcnIUAfSm/Ykzyoq+7gcHoaQbe5FKyHdn//Z",
    "k:Choco Brownie": "data:image/jpeg;base64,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",
    "k:Biscoff": "data:image/jpeg;base64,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",
    "k:Butter Scotch": "data:image/jpeg;base64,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",
};

// ===== Start the app =====
onhashchange = () => location.reload();
if (location.hash.startsWith('#m=')) showShared();
else {
    try {
        db = JSON.parse(localStorage.menus);
    } catch (e) {}
    if (!db) {
        db = {
            cur: 'a',
            m: {
                a: {
                    name: 'Scoops menu',
                    d: scoops()
                },
                b: {
                    name: 'Kulfi menu',
                    d: kulfi()
                }
            },
        };
    }
    onresize = fit;
    document.fonts.onloadingdone = () => render(); // redo page breaks if a font arrives late
    last = JSON.stringify(db);
    all();
    document.fonts.ready.then(render);
}

// ===== QR library: qrcode-generator 1.4.4, MIT licence, (c) Kazuhiko Arase (no need to edit) =====
var qrcode = (function() {
    var P = function(x, w) {
        var g = 236,
            l = 17,
            n = x,
            s = O[w],
            t = null,
            r = 0,
            h = null,
            i = [],
            v = {},
            _ = function(a, f) {
                r = n * 4 + 17, t = (function(e) {
                    for (var u = new Array(e), o = 0; o < e; o += 1) {
                        u[o] = new Array(e);
                        for (var d = 0; d < e; d += 1) u[o][d] = null
                    }
                    return u
                })(r), B(0, 0), B(r - 7, 0), B(0, r - 7), E(), T(), m(a, f), n >= 7 && N(a), h == null && (h = nr(n, s, i)), U(h, f)
            },
            B = function(a, f) {
                for (var e = -1; e <= 7; e += 1)
                    if (!(a + e <= -1 || r <= a + e))
                        for (var u = -1; u <= 7; u += 1) f + u <= -1 || r <= f + u || (0 <= e && e <= 6 && (u == 0 || u == 6) || 0 <= u && u <= 6 && (e == 0 || e == 6) || 2 <= e && e <= 4 && 2 <= u && u <= 4 ? t[a + e][f + u] = !0 : t[a + e][f + u] = !1)
            },
            y = function() {
                for (var a = 0, f = 0, e = 0; e < 8; e += 1) {
                    _(!0, e);
                    var u = k.getLostPoint(v);
                    (e == 0 || a > u) && (a = u, f = e)
                }
                return f
            },
            T = function() {
                for (var a = 8; a < r - 8; a += 1) t[a][6] == null && (t[a][6] = a % 2 == 0);
                for (var f = 8; f < r - 8; f += 1) t[6][f] == null && (t[6][f] = f % 2 == 0)
            },
            E = function() {
                for (var a = k.getPatternPosition(n), f = 0; f < a.length; f += 1)
                    for (var e = 0; e < a.length; e += 1) {
                        var u = a[f],
                            o = a[e];
                        if (t[u][o] == null)
                            for (var d = -2; d <= 2; d += 1)
                                for (var c = -2; c <= 2; c += 1) d == -2 || d == 2 || c == -2 || c == 2 || d == 0 && c == 0 ? t[u + d][o + c] = !0 : t[u + d][o + c] = !1
                    }
            },
            N = function(a) {
                for (var f = k.getBCHTypeNumber(n), e = 0; e < 18; e += 1) {
                    var u = !a && (f >> e & 1) == 1;
                    t[Math.floor(e / 3)][e % 3 + r - 8 - 3] = u
                }
                for (var e = 0; e < 18; e += 1) {
                    var u = !a && (f >> e & 1) == 1;
                    t[e % 3 + r - 8 - 3][Math.floor(e / 3)] = u
                }
            },
            m = function(a, f) {
                for (var e = s << 3 | f, u = k.getBCHTypeInfo(e), o = 0; o < 15; o += 1) {
                    var d = !a && (u >> o & 1) == 1;
                    o < 6 ? t[o][8] = d : o < 8 ? t[o + 1][8] = d : t[r - 15 + o][8] = d
                }
                for (var o = 0; o < 15; o += 1) {
                    var d = !a && (u >> o & 1) == 1;
                    o < 8 ? t[8][r - o - 1] = d : o < 9 ? t[8][15 - o - 1 + 1] = d : t[8][15 - o - 1] = d
                }
                t[r - 8][8] = !a
            },
            U = function(a, f) {
                for (var e = -1, u = r - 1, o = 7, d = 0, c = k.getMaskFunction(f), p = r - 1; p > 0; p -= 2)
                    for (p == 6 && (p -= 1);;) {
                        for (var b = 0; b < 2; b += 1)
                            if (t[u][p - b] == null) {
                                var C = !1;
                                d < a.length && (C = (a[d] >>> o & 1) == 1);
                                var A = c(u, p - b);
                                A && (C = !C), t[u][p - b] = C, o -= 1, o == -1 && (d += 1, o = 7)
                            } if (u += e, u < 0 || r <= u) {
                            u -= e, e = -e;
                            break
                        }
                    }
            },
            H = function(a, f) {
                for (var e = 0, u = 0, o = 0, d = new Array(f.length), c = new Array(f.length), p = 0; p < f.length; p += 1) {
                    var b = f[p].dataCount,
                        C = f[p].totalCount - b;
                    u = Math.max(u, b), o = Math.max(o, C), d[p] = new Array(b);
                    for (var A = 0; A < d[p].length; A += 1) d[p][A] = 255 & a.getBuffer()[A + e];
                    e += b;
                    var R = k.getErrorCorrectPolynomial(C),
                        I = K(d[p], R.getLength() - 1),
                        S = I.mod(R);
                    c[p] = new Array(R.getLength() - 1);
                    for (var A = 0; A < c[p].length; A += 1) {
                        var X = A + S.getLength() - c[p].length;
                        c[p][A] = X >= 0 ? S.getAt(X) : 0
                    }
                }
                for (var Z = 0, A = 0; A < f.length; A += 1) Z += f[A].totalCount;
                for (var J = new Array(Z), Q = 0, A = 0; A < u; A += 1)
                    for (var p = 0; p < f.length; p += 1) A < d[p].length && (J[Q] = d[p][A], Q += 1);
                for (var A = 0; A < o; A += 1)
                    for (var p = 0; p < f.length; p += 1) A < c[p].length && (J[Q] = c[p][A], Q += 1);
                return J
            },
            nr = function(a, f, e) {
                for (var u = Y.getRSBlocks(a, f), o = G(), d = 0; d < e.length; d += 1) {
                    var c = e[d];
                    o.put(c.getMode(), 4), o.put(c.getLength(), k.getLengthInBits(c.getMode(), a)), c.write(o)
                }
                for (var p = 0, d = 0; d < u.length; d += 1) p += u[d].dataCount;
                if (o.getLengthInBits() > p * 8) throw "code length overflow. (" + o.getLengthInBits() + ">" + p * 8 + ")";
                for (o.getLengthInBits() + 4 <= p * 8 && o.put(0, 4); o.getLengthInBits() % 8 != 0;) o.putBit(!1);
                for (; !(o.getLengthInBits() >= p * 8 || (o.put(g, 8), o.getLengthInBits() >= p * 8));) o.put(l, 8);
                return H(o, u)
            };
        v.addData = function(a, f) {
            f = f || "Byte";
            var e = null;
            switch (f) {
                case "Numeric":
                    e = $(a);
                    break;
                case "Alphanumeric":
                    e = W(a);
                    break;
                case "Byte":
                    e = V(a);
                    break;
                case "Kanji":
                    e = q(a);
                    break;
                default:
                    throw "mode:" + f
            }
            i.push(e), h = null
        }, v.isDark = function(a, f) {
            if (a < 0 || r <= a || f < 0 || r <= f) throw a + "," + f;
            return t[a][f]
        }, v.getModuleCount = function() {
            return r
        }, v.make = function() {
            if (n < 1) {
                for (var a = 1; a < 40; a++) {
                    for (var f = Y.getRSBlocks(a, s), e = G(), u = 0; u < i.length; u++) {
                        var o = i[u];
                        e.put(o.getMode(), 4), e.put(o.getLength(), k.getLengthInBits(o.getMode(), a)), o.write(e)
                    }
                    for (var d = 0, u = 0; u < f.length; u++) d += f[u].dataCount;
                    if (e.getLengthInBits() <= d * 8) break
                }
                n = a
            }
            _(!1, y())
        }, v.createTableTag = function(a, f) {
            a = a || 2, f = typeof f > "u" ? a * 4 : f;
            var e = "";
            e += '<table style="', e += " border-width: 0px; border-style: none;", e += " border-collapse: collapse;", e += " padding: 0px; margin: " + f + "px;", e += '">', e += "<tbody>";
            for (var u = 0; u < v.getModuleCount(); u += 1) {
                e += "<tr>";
                for (var o = 0; o < v.getModuleCount(); o += 1) e += '<td style="', e += " border-width: 0px; border-style: none;", e += " border-collapse: collapse;", e += " padding: 0px; margin: 0px;", e += " width: " + a + "px;", e += " height: " + a + "px;", e += " background-color: ", e += v.isDark(u, o) ? "#000000" : "#ffffff", e += ";", e += '"/>';
                e += "</tr>"
            }
            return e += "</tbody>", e += "</table>", e
        }, v.createSvgTag = function(a, f, e, u) {
            var o = {};
            typeof arguments[0] == "object" && (o = arguments[0], a = o.cellSize, f = o.margin, e = o.alt, u = o.title), a = a || 2, f = typeof f > "u" ? a * 4 : f, e = typeof e == "string" ? {
                text: e
            } : e || {}, e.text = e.text || null, e.id = e.text ? e.id || "qrcode-description" : null, u = typeof u == "string" ? {
                text: u
            } : u || {}, u.text = u.text || null, u.id = u.text ? u.id || "qrcode-title" : null;
            var d = v.getModuleCount() * a + f * 2,
                c, p, b, C, A = "",
                R;
            for (R = "l" + a + ",0 0," + a + " -" + a + ",0 0,-" + a + "z ", A += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', A += o.scalable ? "" : ' width="' + d + 'px" height="' + d + 'px"', A += ' viewBox="0 0 ' + d + " " + d + '" ', A += ' preserveAspectRatio="xMinYMin meet"', A += u.text || e.text ? ' role="img" aria-labelledby="' + F([u.id, e.id].join(" ").trim()) + '"' : "", A += ">", A += u.text ? '<title id="' + F(u.id) + '">' + F(u.text) + "</title>" : "", A += e.text ? '<description id="' + F(e.id) + '">' + F(e.text) + "</description>" : "", A += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', A += '<path d="', b = 0; b < v.getModuleCount(); b += 1)
                for (C = b * a + f, c = 0; c < v.getModuleCount(); c += 1) v.isDark(b, c) && (p = c * a + f, A += "M" + p + "," + C + R);
            return A += '" stroke="transparent" fill="black"/>', A += "</svg>", A
        }, v.createDataURL = function(a, f) {
            a = a || 2, f = typeof f > "u" ? a * 4 : f;
            var e = v.getModuleCount() * a + f * 2,
                u = f,
                o = e - f;
            return er(e, e, function(d, c) {
                if (u <= d && d < o && u <= c && c < o) {
                    var p = Math.floor((d - u) / a),
                        b = Math.floor((c - u) / a);
                    return v.isDark(b, p) ? 0 : 1
                } else return 1
            })
        }, v.createImgTag = function(a, f, e) {
            a = a || 2, f = typeof f > "u" ? a * 4 : f;
            var u = v.getModuleCount() * a + f * 2,
                o = "";
            return o += "<img", o += ' src="', o += v.createDataURL(a, f), o += '"', o += ' width="', o += u, o += '"', o += ' height="', o += u, o += '"', e && (o += ' alt="', o += F(e), o += '"'), o += "/>", o
        };
        var F = function(a) {
                for (var f = "", e = 0; e < a.length; e += 1) {
                    var u = a.charAt(e);
                    switch (u) {
                        case "<":
                            f += "&lt;";
                            break;
                        case ">":
                            f += "&gt;";
                            break;
                        case "&":
                            f += "&amp;";
                            break;
                        case '"':
                            f += "&quot;";
                            break;
                        default:
                            f += u;
                            break
                    }
                }
                return f
            },
            ar = function(a) {
                var f = 1;
                a = typeof a > "u" ? f * 2 : a;
                var e = v.getModuleCount() * f + a * 2,
                    u = a,
                    o = e - a,
                    d, c, p, b, C, A = {
                        "\u2588\u2588": "\u2588",
                        "\u2588 ": "\u2580",
                        " \u2588": "\u2584",
                        "  ": " "
                    },
                    R = {
                        "\u2588\u2588": "\u2580",
                        "\u2588 ": "\u2580",
                        " \u2588": " ",
                        "  ": " "
                    },
                    I = "";
                for (d = 0; d < e; d += 2) {
                    for (p = Math.floor((d - u) / f), b = Math.floor((d + 1 - u) / f), c = 0; c < e; c += 1) C = "\u2588", u <= c && c < o && u <= d && d < o && v.isDark(p, Math.floor((c - u) / f)) && (C = " "), u <= c && c < o && u <= d + 1 && d + 1 < o && v.isDark(b, Math.floor((c - u) / f)) ? C += " " : C += "\u2588", I += a < 1 && d + 1 >= o ? R[C] : A[C];
                    I += `
`
                }
                return e % 2 && a > 0 ? I.substring(0, I.length - e - 1) + Array(e + 1).join("\u2580") : I.substring(0, I.length - 1)
            };
        return v.createASCII = function(a, f) {
            if (a = a || 1, a < 2) return ar(f);
            a -= 1, f = typeof f > "u" ? a * 2 : f;
            var e = v.getModuleCount() * a + f * 2,
                u = f,
                o = e - f,
                d, c, p, b, C = Array(a + 1).join("\u2588\u2588"),
                A = Array(a + 1).join("  "),
                R = "",
                I = "";
            for (d = 0; d < e; d += 1) {
                for (p = Math.floor((d - u) / a), I = "", c = 0; c < e; c += 1) b = 1, u <= c && c < o && u <= d && d < o && v.isDark(p, Math.floor((c - u) / a)) && (b = 0), I += b ? C : A;
                for (p = 0; p < a; p += 1) R += I + `
`
            }
            return R.substring(0, R.length - 1)
        }, v.renderTo2dContext = function(a, f) {
            f = f || 2;
            for (var e = v.getModuleCount(), u = 0; u < e; u++)
                for (var o = 0; o < e; o++) a.fillStyle = v.isDark(u, o) ? "black" : "white", a.fillRect(u * f, o * f, f, f)
        }, v
    };
    P.stringToBytesFuncs = {
        default: function(x) {
            for (var w = [], g = 0; g < x.length; g += 1) {
                var l = x.charCodeAt(g);
                w.push(l & 255)
            }
            return w
        }
    }, P.stringToBytes = P.stringToBytesFuncs.default, P.createStringToBytes = function(x, w) {
        var g = (function() {
                for (var n = rr(x), s = function() {
                        var T = n.read();
                        if (T == -1) throw "eof";
                        return T
                    }, t = 0, r = {};;) {
                    var h = n.read();
                    if (h == -1) break;
                    var i = s(),
                        v = s(),
                        _ = s(),
                        B = String.fromCharCode(h << 8 | i),
                        y = v << 8 | _;
                    r[B] = y, t += 1
                }
                if (t != w) throw t + " != " + w;
                return r
            })(),
            l = 63;
        return function(n) {
            for (var s = [], t = 0; t < n.length; t += 1) {
                var r = n.charCodeAt(t);
                if (r < 128) s.push(r);
                else {
                    var h = g[n.charAt(t)];
                    typeof h == "number" ? (h & 255) == h ? s.push(h) : (s.push(h >>> 8), s.push(h & 255)) : s.push(l)
                }
            }
            return s
        }
    };
    var D = {
            MODE_NUMBER: 1,
            MODE_ALPHA_NUM: 2,
            MODE_8BIT_BYTE: 4,
            MODE_KANJI: 8
        },
        O = {
            L: 1,
            M: 0,
            Q: 3,
            H: 2
        },
        L = {
            PATTERN000: 0,
            PATTERN001: 1,
            PATTERN010: 2,
            PATTERN011: 3,
            PATTERN100: 4,
            PATTERN101: 5,
            PATTERN110: 6,
            PATTERN111: 7
        },
        k = (function() {
            var x = [
                    [],
                    [6, 18],
                    [6, 22],
                    [6, 26],
                    [6, 30],
                    [6, 34],
                    [6, 22, 38],
                    [6, 24, 42],
                    [6, 26, 46],
                    [6, 28, 50],
                    [6, 30, 54],
                    [6, 32, 58],
                    [6, 34, 62],
                    [6, 26, 46, 66],
                    [6, 26, 48, 70],
                    [6, 26, 50, 74],
                    [6, 30, 54, 78],
                    [6, 30, 56, 82],
                    [6, 30, 58, 86],
                    [6, 34, 62, 90],
                    [6, 28, 50, 72, 94],
                    [6, 26, 50, 74, 98],
                    [6, 30, 54, 78, 102],
                    [6, 28, 54, 80, 106],
                    [6, 32, 58, 84, 110],
                    [6, 30, 58, 86, 114],
                    [6, 34, 62, 90, 118],
                    [6, 26, 50, 74, 98, 122],
                    [6, 30, 54, 78, 102, 126],
                    [6, 26, 52, 78, 104, 130],
                    [6, 30, 56, 82, 108, 134],
                    [6, 34, 60, 86, 112, 138],
                    [6, 30, 58, 86, 114, 142],
                    [6, 34, 62, 90, 118, 146],
                    [6, 30, 54, 78, 102, 126, 150],
                    [6, 24, 50, 76, 102, 128, 154],
                    [6, 28, 54, 80, 106, 132, 158],
                    [6, 32, 58, 84, 110, 136, 162],
                    [6, 26, 54, 82, 110, 138, 166],
                    [6, 30, 58, 86, 114, 142, 170]
                ],
                w = 1335,
                g = 7973,
                l = 21522,
                n = {},
                s = function(t) {
                    for (var r = 0; t != 0;) r += 1, t >>>= 1;
                    return r
                };
            return n.getBCHTypeInfo = function(t) {
                for (var r = t << 10; s(r) - s(w) >= 0;) r ^= w << s(r) - s(w);
                return (t << 10 | r) ^ l
            }, n.getBCHTypeNumber = function(t) {
                for (var r = t << 12; s(r) - s(g) >= 0;) r ^= g << s(r) - s(g);
                return t << 12 | r
            }, n.getPatternPosition = function(t) {
                return x[t - 1]
            }, n.getMaskFunction = function(t) {
                switch (t) {
                    case L.PATTERN000:
                        return function(r, h) {
                            return (r + h) % 2 == 0
                        };
                    case L.PATTERN001:
                        return function(r, h) {
                            return r % 2 == 0
                        };
                    case L.PATTERN010:
                        return function(r, h) {
                            return h % 3 == 0
                        };
                    case L.PATTERN011:
                        return function(r, h) {
                            return (r + h) % 3 == 0
                        };
                    case L.PATTERN100:
                        return function(r, h) {
                            return (Math.floor(r / 2) + Math.floor(h / 3)) % 2 == 0
                        };
                    case L.PATTERN101:
                        return function(r, h) {
                            return r * h % 2 + r * h % 3 == 0
                        };
                    case L.PATTERN110:
                        return function(r, h) {
                            return (r * h % 2 + r * h % 3) % 2 == 0
                        };
                    case L.PATTERN111:
                        return function(r, h) {
                            return (r * h % 3 + (r + h) % 2) % 2 == 0
                        };
                    default:
                        throw "bad maskPattern:" + t
                }
            }, n.getErrorCorrectPolynomial = function(t) {
                for (var r = K([1], 0), h = 0; h < t; h += 1) r = r.multiply(K([1, M.gexp(h)], 0));
                return r
            }, n.getLengthInBits = function(t, r) {
                if (1 <= r && r < 10) switch (t) {
                    case D.MODE_NUMBER:
                        return 10;
                    case D.MODE_ALPHA_NUM:
                        return 9;
                    case D.MODE_8BIT_BYTE:
                        return 8;
                    case D.MODE_KANJI:
                        return 8;
                    default:
                        throw "mode:" + t
                } else if (r < 27) switch (t) {
                    case D.MODE_NUMBER:
                        return 12;
                    case D.MODE_ALPHA_NUM:
                        return 11;
                    case D.MODE_8BIT_BYTE:
                        return 16;
                    case D.MODE_KANJI:
                        return 10;
                    default:
                        throw "mode:" + t
                } else if (r < 41) switch (t) {
                    case D.MODE_NUMBER:
                        return 14;
                    case D.MODE_ALPHA_NUM:
                        return 13;
                    case D.MODE_8BIT_BYTE:
                        return 16;
                    case D.MODE_KANJI:
                        return 12;
                    default:
                        throw "mode:" + t
                } else throw "type:" + r
            }, n.getLostPoint = function(t) {
                for (var r = t.getModuleCount(), h = 0, i = 0; i < r; i += 1)
                    for (var v = 0; v < r; v += 1) {
                        for (var _ = 0, B = t.isDark(i, v), y = -1; y <= 1; y += 1)
                            if (!(i + y < 0 || r <= i + y))
                                for (var T = -1; T <= 1; T += 1) v + T < 0 || r <= v + T || y == 0 && T == 0 || B == t.isDark(i + y, v + T) && (_ += 1);
                        _ > 5 && (h += 3 + _ - 5)
                    }
                for (var i = 0; i < r - 1; i += 1)
                    for (var v = 0; v < r - 1; v += 1) {
                        var E = 0;
                        t.isDark(i, v) && (E += 1), t.isDark(i + 1, v) && (E += 1), t.isDark(i, v + 1) && (E += 1), t.isDark(i + 1, v + 1) && (E += 1), (E == 0 || E == 4) && (h += 3)
                    }
                for (var i = 0; i < r; i += 1)
                    for (var v = 0; v < r - 6; v += 1) t.isDark(i, v) && !t.isDark(i, v + 1) && t.isDark(i, v + 2) && t.isDark(i, v + 3) && t.isDark(i, v + 4) && !t.isDark(i, v + 5) && t.isDark(i, v + 6) && (h += 40);
                for (var v = 0; v < r; v += 1)
                    for (var i = 0; i < r - 6; i += 1) t.isDark(i, v) && !t.isDark(i + 1, v) && t.isDark(i + 2, v) && t.isDark(i + 3, v) && t.isDark(i + 4, v) && !t.isDark(i + 5, v) && t.isDark(i + 6, v) && (h += 40);
                for (var N = 0, v = 0; v < r; v += 1)
                    for (var i = 0; i < r; i += 1) t.isDark(i, v) && (N += 1);
                var m = Math.abs(100 * N / r / r - 50) / 5;
                return h += m * 10, h
            }, n
        })(),
        M = (function() {
            for (var x = new Array(256), w = new Array(256), g = 0; g < 8; g += 1) x[g] = 1 << g;
            for (var g = 8; g < 256; g += 1) x[g] = x[g - 4] ^ x[g - 5] ^ x[g - 6] ^ x[g - 8];
            for (var g = 0; g < 255; g += 1) w[x[g]] = g;
            var l = {};
            return l.glog = function(n) {
                if (n < 1) throw "glog(" + n + ")";
                return w[n]
            }, l.gexp = function(n) {
                for (; n < 0;) n += 255;
                for (; n >= 256;) n -= 255;
                return x[n]
            }, l
        })();

    function K(x, w) {
        if (typeof x.length > "u") throw x.length + "/" + w;
        var g = (function() {
                for (var n = 0; n < x.length && x[n] == 0;) n += 1;
                for (var s = new Array(x.length - n + w), t = 0; t < x.length - n; t += 1) s[t] = x[t + n];
                return s
            })(),
            l = {};
        return l.getAt = function(n) {
            return g[n]
        }, l.getLength = function() {
            return g.length
        }, l.multiply = function(n) {
            for (var s = new Array(l.getLength() + n.getLength() - 1), t = 0; t < l.getLength(); t += 1)
                for (var r = 0; r < n.getLength(); r += 1) s[t + r] ^= M.gexp(M.glog(l.getAt(t)) + M.glog(n.getAt(r)));
            return K(s, 0)
        }, l.mod = function(n) {
            if (l.getLength() - n.getLength() < 0) return l;
            for (var s = M.glog(l.getAt(0)) - M.glog(n.getAt(0)), t = new Array(l.getLength()), r = 0; r < l.getLength(); r += 1) t[r] = l.getAt(r);
            for (var r = 0; r < n.getLength(); r += 1) t[r] ^= M.gexp(M.glog(n.getAt(r)) + s);
            return K(t, 0).mod(n)
        }, l
    }
    var Y = (function() {
            var x = [
                    [1, 26, 19],
                    [1, 26, 16],
                    [1, 26, 13],
                    [1, 26, 9],
                    [1, 44, 34],
                    [1, 44, 28],
                    [1, 44, 22],
                    [1, 44, 16],
                    [1, 70, 55],
                    [1, 70, 44],
                    [2, 35, 17],
                    [2, 35, 13],
                    [1, 100, 80],
                    [2, 50, 32],
                    [2, 50, 24],
                    [4, 25, 9],
                    [1, 134, 108],
                    [2, 67, 43],
                    [2, 33, 15, 2, 34, 16],
                    [2, 33, 11, 2, 34, 12],
                    [2, 86, 68],
                    [4, 43, 27],
                    [4, 43, 19],
                    [4, 43, 15],
                    [2, 98, 78],
                    [4, 49, 31],
                    [2, 32, 14, 4, 33, 15],
                    [4, 39, 13, 1, 40, 14],
                    [2, 121, 97],
                    [2, 60, 38, 2, 61, 39],
                    [4, 40, 18, 2, 41, 19],
                    [4, 40, 14, 2, 41, 15],
                    [2, 146, 116],
                    [3, 58, 36, 2, 59, 37],
                    [4, 36, 16, 4, 37, 17],
                    [4, 36, 12, 4, 37, 13],
                    [2, 86, 68, 2, 87, 69],
                    [4, 69, 43, 1, 70, 44],
                    [6, 43, 19, 2, 44, 20],
                    [6, 43, 15, 2, 44, 16],
                    [4, 101, 81],
                    [1, 80, 50, 4, 81, 51],
                    [4, 50, 22, 4, 51, 23],
                    [3, 36, 12, 8, 37, 13],
                    [2, 116, 92, 2, 117, 93],
                    [6, 58, 36, 2, 59, 37],
                    [4, 46, 20, 6, 47, 21],
                    [7, 42, 14, 4, 43, 15],
                    [4, 133, 107],
                    [8, 59, 37, 1, 60, 38],
                    [8, 44, 20, 4, 45, 21],
                    [12, 33, 11, 4, 34, 12],
                    [3, 145, 115, 1, 146, 116],
                    [4, 64, 40, 5, 65, 41],
                    [11, 36, 16, 5, 37, 17],
                    [11, 36, 12, 5, 37, 13],
                    [5, 109, 87, 1, 110, 88],
                    [5, 65, 41, 5, 66, 42],
                    [5, 54, 24, 7, 55, 25],
                    [11, 36, 12, 7, 37, 13],
                    [5, 122, 98, 1, 123, 99],
                    [7, 73, 45, 3, 74, 46],
                    [15, 43, 19, 2, 44, 20],
                    [3, 45, 15, 13, 46, 16],
                    [1, 135, 107, 5, 136, 108],
                    [10, 74, 46, 1, 75, 47],
                    [1, 50, 22, 15, 51, 23],
                    [2, 42, 14, 17, 43, 15],
                    [5, 150, 120, 1, 151, 121],
                    [9, 69, 43, 4, 70, 44],
                    [17, 50, 22, 1, 51, 23],
                    [2, 42, 14, 19, 43, 15],
                    [3, 141, 113, 4, 142, 114],
                    [3, 70, 44, 11, 71, 45],
                    [17, 47, 21, 4, 48, 22],
                    [9, 39, 13, 16, 40, 14],
                    [3, 135, 107, 5, 136, 108],
                    [3, 67, 41, 13, 68, 42],
                    [15, 54, 24, 5, 55, 25],
                    [15, 43, 15, 10, 44, 16],
                    [4, 144, 116, 4, 145, 117],
                    [17, 68, 42],
                    [17, 50, 22, 6, 51, 23],
                    [19, 46, 16, 6, 47, 17],
                    [2, 139, 111, 7, 140, 112],
                    [17, 74, 46],
                    [7, 54, 24, 16, 55, 25],
                    [34, 37, 13],
                    [4, 151, 121, 5, 152, 122],
                    [4, 75, 47, 14, 76, 48],
                    [11, 54, 24, 14, 55, 25],
                    [16, 45, 15, 14, 46, 16],
                    [6, 147, 117, 4, 148, 118],
                    [6, 73, 45, 14, 74, 46],
                    [11, 54, 24, 16, 55, 25],
                    [30, 46, 16, 2, 47, 17],
                    [8, 132, 106, 4, 133, 107],
                    [8, 75, 47, 13, 76, 48],
                    [7, 54, 24, 22, 55, 25],
                    [22, 45, 15, 13, 46, 16],
                    [10, 142, 114, 2, 143, 115],
                    [19, 74, 46, 4, 75, 47],
                    [28, 50, 22, 6, 51, 23],
                    [33, 46, 16, 4, 47, 17],
                    [8, 152, 122, 4, 153, 123],
                    [22, 73, 45, 3, 74, 46],
                    [8, 53, 23, 26, 54, 24],
                    [12, 45, 15, 28, 46, 16],
                    [3, 147, 117, 10, 148, 118],
                    [3, 73, 45, 23, 74, 46],
                    [4, 54, 24, 31, 55, 25],
                    [11, 45, 15, 31, 46, 16],
                    [7, 146, 116, 7, 147, 117],
                    [21, 73, 45, 7, 74, 46],
                    [1, 53, 23, 37, 54, 24],
                    [19, 45, 15, 26, 46, 16],
                    [5, 145, 115, 10, 146, 116],
                    [19, 75, 47, 10, 76, 48],
                    [15, 54, 24, 25, 55, 25],
                    [23, 45, 15, 25, 46, 16],
                    [13, 145, 115, 3, 146, 116],
                    [2, 74, 46, 29, 75, 47],
                    [42, 54, 24, 1, 55, 25],
                    [23, 45, 15, 28, 46, 16],
                    [17, 145, 115],
                    [10, 74, 46, 23, 75, 47],
                    [10, 54, 24, 35, 55, 25],
                    [19, 45, 15, 35, 46, 16],
                    [17, 145, 115, 1, 146, 116],
                    [14, 74, 46, 21, 75, 47],
                    [29, 54, 24, 19, 55, 25],
                    [11, 45, 15, 46, 46, 16],
                    [13, 145, 115, 6, 146, 116],
                    [14, 74, 46, 23, 75, 47],
                    [44, 54, 24, 7, 55, 25],
                    [59, 46, 16, 1, 47, 17],
                    [12, 151, 121, 7, 152, 122],
                    [12, 75, 47, 26, 76, 48],
                    [39, 54, 24, 14, 55, 25],
                    [22, 45, 15, 41, 46, 16],
                    [6, 151, 121, 14, 152, 122],
                    [6, 75, 47, 34, 76, 48],
                    [46, 54, 24, 10, 55, 25],
                    [2, 45, 15, 64, 46, 16],
                    [17, 152, 122, 4, 153, 123],
                    [29, 74, 46, 14, 75, 47],
                    [49, 54, 24, 10, 55, 25],
                    [24, 45, 15, 46, 46, 16],
                    [4, 152, 122, 18, 153, 123],
                    [13, 74, 46, 32, 75, 47],
                    [48, 54, 24, 14, 55, 25],
                    [42, 45, 15, 32, 46, 16],
                    [20, 147, 117, 4, 148, 118],
                    [40, 75, 47, 7, 76, 48],
                    [43, 54, 24, 22, 55, 25],
                    [10, 45, 15, 67, 46, 16],
                    [19, 148, 118, 6, 149, 119],
                    [18, 75, 47, 31, 76, 48],
                    [34, 54, 24, 34, 55, 25],
                    [20, 45, 15, 61, 46, 16]
                ],
                w = function(n, s) {
                    var t = {};
                    return t.totalCount = n, t.dataCount = s, t
                },
                g = {},
                l = function(n, s) {
                    switch (s) {
                        case O.L:
                            return x[(n - 1) * 4 + 0];
                        case O.M:
                            return x[(n - 1) * 4 + 1];
                        case O.Q:
                            return x[(n - 1) * 4 + 2];
                        case O.H:
                            return x[(n - 1) * 4 + 3];
                        default:
                            return
                    }
                };
            return g.getRSBlocks = function(n, s) {
                var t = l(n, s);
                if (typeof t > "u") throw "bad rs block @ typeNumber:" + n + "/errorCorrectionLevel:" + s;
                for (var r = t.length / 3, h = [], i = 0; i < r; i += 1)
                    for (var v = t[i * 3 + 0], _ = t[i * 3 + 1], B = t[i * 3 + 2], y = 0; y < v; y += 1) h.push(w(_, B));
                return h
            }, g
        })(),
        G = function() {
            var x = [],
                w = 0,
                g = {};
            return g.getBuffer = function() {
                return x
            }, g.getAt = function(l) {
                var n = Math.floor(l / 8);
                return (x[n] >>> 7 - l % 8 & 1) == 1
            }, g.put = function(l, n) {
                for (var s = 0; s < n; s += 1) g.putBit((l >>> n - s - 1 & 1) == 1)
            }, g.getLengthInBits = function() {
                return w
            }, g.putBit = function(l) {
                var n = Math.floor(w / 8);
                x.length <= n && x.push(0), l && (x[n] |= 128 >>> w % 8), w += 1
            }, g
        },
        $ = function(x) {
            var w = D.MODE_NUMBER,
                g = x,
                l = {};
            l.getMode = function() {
                return w
            }, l.getLength = function(t) {
                return g.length
            }, l.write = function(t) {
                for (var r = g, h = 0; h + 2 < r.length;) t.put(n(r.substring(h, h + 3)), 10), h += 3;
                h < r.length && (r.length - h == 1 ? t.put(n(r.substring(h, h + 1)), 4) : r.length - h == 2 && t.put(n(r.substring(h, h + 2)), 7))
            };
            var n = function(t) {
                    for (var r = 0, h = 0; h < t.length; h += 1) r = r * 10 + s(t.charAt(h));
                    return r
                },
                s = function(t) {
                    if ("0" <= t && t <= "9") return t.charCodeAt(0) - 48;
                    throw "illegal char :" + t
                };
            return l
        },
        W = function(x) {
            var w = D.MODE_ALPHA_NUM,
                g = x,
                l = {};
            l.getMode = function() {
                return w
            }, l.getLength = function(s) {
                return g.length
            }, l.write = function(s) {
                for (var t = g, r = 0; r + 1 < t.length;) s.put(n(t.charAt(r)) * 45 + n(t.charAt(r + 1)), 11), r += 2;
                r < t.length && s.put(n(t.charAt(r)), 6)
            };
            var n = function(s) {
                if ("0" <= s && s <= "9") return s.charCodeAt(0) - 48;
                if ("A" <= s && s <= "Z") return s.charCodeAt(0) - 65 + 10;
                switch (s) {
                    case " ":
                        return 36;
                    case "$":
                        return 37;
                    case "%":
                        return 38;
                    case "*":
                        return 39;
                    case "+":
                        return 40;
                    case "-":
                        return 41;
                    case ".":
                        return 42;
                    case "/":
                        return 43;
                    case ":":
                        return 44;
                    default:
                        throw "illegal char :" + s
                }
            };
            return l
        },
        V = function(x) {
            var w = D.MODE_8BIT_BYTE,
                g = x,
                l = P.stringToBytes(x),
                n = {};
            return n.getMode = function() {
                return w
            }, n.getLength = function(s) {
                return l.length
            }, n.write = function(s) {
                for (var t = 0; t < l.length; t += 1) s.put(l[t], 8)
            }, n
        },
        q = function(x) {
            var w = D.MODE_KANJI,
                g = x,
                l = P.stringToBytesFuncs.SJIS;
            if (!l) throw "sjis not supported.";
            (function(t, r) {
                var h = l(t);
                if (h.length != 2 || (h[0] << 8 | h[1]) != r) throw "sjis not supported."
            })("\u53CB", 38726);
            var n = l(x),
                s = {};
            return s.getMode = function() {
                return w
            }, s.getLength = function(t) {
                return ~~(n.length / 2)
            }, s.write = function(t) {
                for (var r = n, h = 0; h + 1 < r.length;) {
                    var i = (255 & r[h]) << 8 | 255 & r[h + 1];
                    if (33088 <= i && i <= 40956) i -= 33088;
                    else if (57408 <= i && i <= 60351) i -= 49472;
                    else throw "illegal char at " + (h + 1) + "/" + i;
                    i = (i >>> 8 & 255) * 192 + (i & 255), t.put(i, 13), h += 2
                }
                if (h < r.length) throw "illegal char at " + (h + 1)
            }, s
        },
        j = function() {
            var x = [],
                w = {};
            return w.writeByte = function(g) {
                x.push(g & 255)
            }, w.writeShort = function(g) {
                w.writeByte(g), w.writeByte(g >>> 8)
            }, w.writeBytes = function(g, l, n) {
                l = l || 0, n = n || g.length;
                for (var s = 0; s < n; s += 1) w.writeByte(g[s + l])
            }, w.writeString = function(g) {
                for (var l = 0; l < g.length; l += 1) w.writeByte(g.charCodeAt(l))
            }, w.toByteArray = function() {
                return x
            }, w.toString = function() {
                var g = "";
                g += "[";
                for (var l = 0; l < x.length; l += 1) l > 0 && (g += ","), g += x[l];
                return g += "]", g
            }, w
        },
        z = function() {
            var x = 0,
                w = 0,
                g = 0,
                l = "",
                n = {},
                s = function(r) {
                    l += String.fromCharCode(t(r & 63))
                },
                t = function(r) {
                    if (!(r < 0)) {
                        if (r < 26) return 65 + r;
                        if (r < 52) return 97 + (r - 26);
                        if (r < 62) return 48 + (r - 52);
                        if (r == 62) return 43;
                        if (r == 63) return 47
                    }
                    throw "n:" + r
                };
            return n.writeByte = function(r) {
                for (x = x << 8 | r & 255, w += 8, g += 1; w >= 6;) s(x >>> w - 6), w -= 6
            }, n.flush = function() {
                if (w > 0 && (s(x << 6 - w), x = 0, w = 0), g % 3 != 0)
                    for (var r = 3 - g % 3, h = 0; h < r; h += 1) l += "="
            }, n.toString = function() {
                return l
            }, n
        },
        rr = function(x) {
            var w = x,
                g = 0,
                l = 0,
                n = 0,
                s = {};
            s.read = function() {
                for (; n < 8;) {
                    if (g >= w.length) {
                        if (n == 0) return -1;
                        throw "unexpected end of file./" + n
                    }
                    var r = w.charAt(g);
                    if (g += 1, r == "=") return n = 0, -1;
                    if (r.match(/^\s$/)) continue;
                    l = l << 6 | t(r.charCodeAt(0)), n += 6
                }
                var h = l >>> n - 8 & 255;
                return n -= 8, h
            };
            var t = function(r) {
                if (65 <= r && r <= 90) return r - 65;
                if (97 <= r && r <= 122) return r - 97 + 26;
                if (48 <= r && r <= 57) return r - 48 + 52;
                if (r == 43) return 62;
                if (r == 47) return 63;
                throw "c:" + r
            };
            return s
        },
        tr = function(x, w) {
            var g = x,
                l = w,
                n = new Array(x * w),
                s = {};
            s.setPixel = function(i, v, _) {
                n[v * g + i] = _
            }, s.write = function(i) {
                i.writeString("GIF87a"), i.writeShort(g), i.writeShort(l), i.writeByte(128), i.writeByte(0), i.writeByte(0), i.writeByte(0), i.writeByte(0), i.writeByte(0), i.writeByte(255), i.writeByte(255), i.writeByte(255), i.writeString(","), i.writeShort(0), i.writeShort(0), i.writeShort(g), i.writeShort(l), i.writeByte(0);
                var v = 2,
                    _ = r(v);
                i.writeByte(v);
                for (var B = 0; _.length - B > 255;) i.writeByte(255), i.writeBytes(_, B, 255), B += 255;
                i.writeByte(_.length - B), i.writeBytes(_, B, _.length - B), i.writeByte(0), i.writeString(";")
            };
            var t = function(i) {
                    var v = i,
                        _ = 0,
                        B = 0,
                        y = {};
                    return y.write = function(T, E) {
                        if (T >>> E) throw "length over";
                        for (; _ + E >= 8;) v.writeByte(255 & (T << _ | B)), E -= 8 - _, T >>>= 8 - _, B = 0, _ = 0;
                        B = T << _ | B, _ = _ + E
                    }, y.flush = function() {
                        _ > 0 && v.writeByte(B)
                    }, y
                },
                r = function(i) {
                    for (var v = 1 << i, _ = (1 << i) + 1, B = i + 1, y = h(), T = 0; T < v; T += 1) y.add(String.fromCharCode(T));
                    y.add(String.fromCharCode(v)), y.add(String.fromCharCode(_));
                    var E = j(),
                        N = t(E);
                    N.write(v, B);
                    var m = 0,
                        U = String.fromCharCode(n[m]);
                    for (m += 1; m < n.length;) {
                        var H = String.fromCharCode(n[m]);
                        m += 1, y.contains(U + H) ? U = U + H : (N.write(y.indexOf(U), B), y.size() < 4095 && (y.size() == 1 << B && (B += 1), y.add(U + H)), U = H)
                    }
                    return N.write(y.indexOf(U), B), N.write(_, B), N.flush(), E.toByteArray()
                },
                h = function() {
                    var i = {},
                        v = 0,
                        _ = {};
                    return _.add = function(B) {
                        if (_.contains(B)) throw "dup key:" + B;
                        i[B] = v, v += 1
                    }, _.size = function() {
                        return v
                    }, _.indexOf = function(B) {
                        return i[B]
                    }, _.contains = function(B) {
                        return typeof i[B] < "u"
                    }, _
                };
            return s
        },
        er = function(x, w, g) {
            for (var l = tr(x, w), n = 0; n < w; n += 1)
                for (var s = 0; s < x; s += 1) l.setPixel(s, n, g(s, n));
            var t = j();
            l.write(t);
            for (var r = z(), h = t.toByteArray(), i = 0; i < h.length; i += 1) r.writeByte(h[i]);
            return r.flush(), "data:image/gif;base64," + r
        };
    return P
})();
(function() {
    qrcode.stringToBytesFuncs["UTF-8"] = function(P) {
        function D(O) {
            for (var L = [], k = 0; k < O.length; k++) {
                var M = O.charCodeAt(k);
                M < 128 ? L.push(M) : M < 2048 ? L.push(192 | M >> 6, 128 | M & 63) : M < 55296 || M >= 57344 ? L.push(224 | M >> 12, 128 | M >> 6 & 63, 128 | M & 63) : (k++, M = 65536 + ((M & 1023) << 10 | O.charCodeAt(k) & 1023), L.push(240 | M >> 18, 128 | M >> 12 & 63, 128 | M >> 6 & 63, 128 | M & 63))
            }
            return L
        }
        return D(P)
    }
})(), (function(P) {
    typeof define == "function" && define.amd ? define([], P) : typeof exports == "object" && (module.exports = P())
})(function() {
    return qrcode
});
