// Product guide pages: long-form pages for one GSM / product family, served from the blog path
// (/p/...) because that URL already ranks, but built from the SAME catalog data as the product
// pages so a rate, colour or size change reaches the guide on the next generate. Ketu 17-Oct-2026:
// "4 to 5 real product pages a month" instead of the auto-blog. Output is deterministic (the date
// lives in the guide config, never Date.now()) because CI re-runs the generator and diffs it.
var fs = require('fs');
var path = require('path');

var HOST = 'https://www.bulkplaintshirt.com';
var WA = 'https://api.whatsapp.com/send/?phone=919336695049&text=';
var PHONE_DISPLAY = '+91 93366 95049';
var GODOWN = 'F-120, Shutter Wali Gali, Near Gujjar Chowk, Khanpur, New Delhi 110062';
var HOURS = 'Mon–Sat 10 am–6 pm, Sun 12–4 pm';
var GSTIN = '07BBNPG0866M2Z7';
var BUS_STATES = 'Bihar, Chandigarh, Goa, Gujarat, Haryana, Himachal Pradesh, J&K, Madhya Pradesh, Maharashtra, Punjab, Rajasthan, Uttar Pradesh and Uttarakhand';
var FAR_TRANSPORT = 'Gujarat, Maharashtra, Goa and J&K take 2–4 days';

var GUIDES = [
  {
    out: 'p/Dropshoulders.html',
    updated: '2026-11-30',
    main: 'oversize-240gsm',
    gsm: 240,
    compare: ['oversize-180gsm', 'oversize-210gsm', 'oversize-240gsm', 'acidwash-oversize', 'oversize-260gsm', 'shorts'],
    photos: [[15, 'Black'], [4, 'White'], [17, 'Off-white'], [12, 'Beige'], [3, 'Rose Pink'], [6, 'Powder Blue'],
             [11, 'Lavender'], [8, 'Brown'], [20, 'Red'], [23, 'Maroon'], [24, 'Army Green'], [27, 'Charcoal']],
    video: { src: '/ph/vid/oversize-240gsm-royalblue-navy.mp4', poster: '/ph/vid/oversize-240gsm-royalblue-navy.jpg', label: 'Royal Blue and Navy' },
    related: [
      ['/p/260-gsm-oversized-t-shirt-wholesale.html', '260 GSM oversized T-shirts: buyer guide (price by size, moon patch)'],
      ['/p/dtf-vs-screen-print-vs-embroidery-real-cost-breakdown-on.html', 'DTF vs screen print vs embroidery: real cost on a ₹500 T-shirt'],
      ['/p/index.html', 'All buyer guides']
    ]
  },
  {
    kind: 'sublimation',
    out: 'p/sublimation-t-shirts-wholesale.html',
    updated: '2026-10-23',
    main: 'sublimation-t-shirt',
    crumb: 'Sublimation T-shirts',
    linkText: 'Read the full sublimation T-shirt buyer guide: how sublimation works, size chart, prices and delivery',
    compare: ['sublimation-t-shirt', 'true-biowash-round-neck', 'biowash-round-neck'],
    photos: [[1, 'White, front'], [2, 'White, side'], [3, 'Back and shoulder'], [4, 'Sleeve'], [5, 'Fabric close-up'], [6, 'After sublimation printing']],
    video: { src: '/ph/vid/sublimation.mp4', poster: '/ph/vid/sublimation.jpg', label: 'The sublimation T-shirt' },
    related: [
      ['/p/Dropshoulders.html', '240 GSM drop-shoulder T-shirts: buyer guide'],
      ['/p/index.html', 'All buyer guides']
    ]
  },
  {
    kind: 'hoodie',
    out: 'p/plainhoodie.html',
    updated: '2026-10-24',
    main: 'hoodie-320gsm',
    crumb: 'Plain hoodies wholesale',
    h1: 'Plain Hoodies Wholesale in India',
    titleLead: 'Plain Hoodies Wholesale India',
    titleGsm: true,
    descLead: 'Blank plain hoodies wholesale',
    faqName: 'a plain hoodie',
    tab: 'Hoodie 320gsm',
    wa: 'Hi, I want plain hoodies',
    linkText: 'Read the full plain hoodie buyer guide: prices by colour, size chart, 320 vs 430 GSM and delivery',
    compare: ['hoodie-320gsm', 'hoodie-430gsm', 'zip-hoodie', 'sweatshirt'],
    photos: [['hoodie-320gsm-black', 1, 'Black'], ['hoodie-320gsm', 20, 'White'], ['hoodie-320gsm', 17, 'Navy'], ['hoodie-320gsm', 23, 'Grey'],
             ['hoodie-320gsm', 5, 'Off-white'], ['hoodie-320gsm', 9, 'Red'], ['hoodie-320gsm', 12, 'Army Green'], ['hoodie-320gsm', 24, 'Maroon']],
    video: { src: '/ph/vid/hoodie-320gsm-black-v2.mp4', poster: '/ph/vid/hoodie-320gsm-black-v2.jpg', label: 'The Black hoodie' },
    related: [
      ['/p/430gsm-dropshoulder-hoodie.html', '430 GSM drop-shoulder hoodies: buyer guide'],
      ['/p/Dropshoulders.html', '240 GSM drop-shoulder T-shirts: buyer guide'],
      ['/p/index.html', 'All buyer guides']
    ]
  },
  {
    kind: 'hoodie',
    out: 'p/430gsm-dropshoulder-hoodie.html',
    updated: '2026-10-24',
    main: 'hoodie-430gsm',
    crumb: '430 GSM drop-shoulder hoodies',
    h1: '430 GSM Drop-Shoulder Hoodies: Wholesale in India',
    titleLead: '430 GSM Drop-Shoulder Hoodies Wholesale India',
    descLead: 'Drop-shoulder hoodies wholesale',
    faqName: 'a 430 GSM drop-shoulder hoodie',
    tab: 'Dropsho Hoodie 430gsm',
    wa: 'Hi, I want 430 GSM drop-shoulder hoodies',
    linkText: 'Read the full 430 GSM drop-shoulder hoodie buyer guide: prices by colour, size chart, 430 vs 320 GSM and delivery',
    compare: ['hoodie-320gsm', 'hoodie-430gsm', 'zip-hoodie', 'sweatshirt'],
    photos: [['dropshoulder-hoodie-430gsm', 1, 'Black'], ['dropshoulder-hoodie-430gsm', 10, 'Black, side'], ['dropshoulder-hoodie-430gsm', 11, 'Black, back'],
             ['hoodie-430gsm', 6, 'Navy'], ['hoodie-430gsm', 8, 'Navy, back'], ['hoodie-430gsm', 12, 'White'], ['hoodie-430gsm', 1, 'Off-white'],
             ['hoodie-430gsm', 4, 'Off-white, hood up']],
    video: { src: '/ph/vid/hoodie-430gsm-black-v2.mp4', poster: '/ph/vid/hoodie-430gsm-black-v2.jpg', label: 'The Black 430 GSM hoodie' },
    related: [
      ['/p/plainhoodie.html', 'Plain hoodies wholesale: buyer guide'],
      ['/p/Dropshoulders.html', '240 GSM drop-shoulder T-shirts: buyer guide'],
      ['/p/index.html', 'All buyer guides']
    ]
  },
  {
    kind: 'kidshoodie',
    out: 'p/kids-hoodie-wholesale.html',
    updated: '2026-11-07',
    main: 'kids-hoodie',
    crumb: 'Kids hoodies wholesale',
    h1: 'Kids Hoodies Wholesale in India',
    tab: 'Kids Hoodie',
    wa: 'Hi, I want kids hoodies',
    linkText: 'Read the kids hoodie buyer guide: price by age, size chart, kids vs adult hoodie and delivery',
    compare: ['kids-hoodie', 'hoodie-320gsm', 'zip-hoodie', 'kids-round-neck'],
    photos: [['kids-hoodie', 1, 'Black, laid flat'], ['kids-hoodie', 2, 'Black, hood and drawstrings'], ['kids-hoodie', 3, 'Black, size label'],
             ['kids-hoodie', 4, 'Black, brushed inside'], ['kids-hoodie', 5, 'Black, next to our adult 320 GSM hoodie']],
    video: { src: '/ph/vid/kids-hoodie-black.mp4', poster: '/ph/vid/kids-hoodie-black.jpg', label: 'The Black kids hoodie' },
    related: [
      ['/p/plainhoodie.html', 'Plain hoodies wholesale (adult sizes): buyer guide'],
      ['/p/430gsm-dropshoulder-hoodie.html', '430 GSM drop-shoulder hoodies: buyer guide'],
      ['/p/index.html', 'All buyer guides']
    ]
  },
  {
    kind: 'acid',
    out: 'p/AcidWashTshirt.html',
    updated: '2026-12-23',
    main: 'acidwash-oversize',
    crumb: 'Acid wash T-shirts',
    tab: 'AcidWash OS',
    wa: 'Hi, I want acid wash T-shirts',
    linkText: 'Read the full acid wash T-shirt buyer guide: what acid wash is, size chart, printing, what to expect after washing and delivery',
    compare: ['oversize-180gsm', 'oversize-210gsm', 'oversize-240gsm', 'acidwash-oversize', 'oversize-260gsm'],
    photos: [['m2', 'All six colours, laid flat'], [1, 'Front, on a model'], [2, 'Side, on a model'], [3, 'Back, on a model']],
    video: { src: '/ph/vid/acidwash-os-multi-v2.mp4', poster: '/ph/vid/acidwash-os-multi-v2.jpg', label: 'All the acid wash colours' },
    related: [
      ['/p/Dropshoulders.html', '240 GSM oversized drop-shoulder T-shirts: buyer guide'],
      ['/p/plainhoodie.html', 'Plain hoodies wholesale: buyer guide'],
      ['/p/index.html', 'All buyer guides']
    ]
  },
  {
    kind: 'os260',
    out: 'p/260-gsm-oversized-t-shirt-wholesale.html',
    updated: '2026-12-05',
    main: 'oversize-260gsm',
    crumb: '260 GSM oversized T-shirts',
    tab: 'Oversize 260gsm',
    wa: 'Hi, I want 260 GSM oversized T-shirts',
    carton: 5,
    linkText: 'Read the full 260 GSM oversized T-shirt buyer guide: price by size, size chart, moon patch, 260 vs 240 GSM and delivery',
    compare: ['oversize-180gsm', 'oversize-210gsm', 'oversize-240gsm', 'acidwash-oversize', 'oversize-260gsm'],
    photos: [['m2', 'Black'], ['1b', 'Black, front (model wears S)'], ['2b', 'Black, side'], ['3b', 'Black, back'],
             ['5b', 'White, front (model wears S)'], ['6b', 'White, side'], ['7b', 'White, back'],
             ['4b', 'Inside the back neck: the moon patch'], ['9b', 'Rib collar and size label']],
    video: { src: '/ph/vid/oversize-260gsm-white.mp4', poster: '/ph/vid/oversize-260gsm-white.jpg', label: 'The White 260 GSM T-shirt' },
    related: [
      ['/p/Dropshoulders.html', '240 GSM oversized drop-shoulder T-shirts: buyer guide'],
      ['/p/AcidWashTshirt.html', 'Acid wash oversized T-shirts: buyer guide'],
      ['/p/index.html', 'All buyer guides']
    ]
  },
  {
    kind: 'biowash',
    out: 'p/true-bio-rneck.html',
    updated: '2026-12-07',
    main: 'true-biowash-round-neck',
    second: 'biowash-round-neck',
    also: ['biowash-round-neck'],
    crumb: 'Bio wash T-shirts',
    tab: 'True Bio Rneck',
    tab2: 'Bio Rneck',
    wa: 'Hi, I want bio wash T-shirts',
    carton: 10,
    linkText: 'Read the full bio wash T-shirt buyer guide: what bio wash is, True Biowash vs Biowash vs Non Bio, price by size, size chart and delivery',
    compare: ['true-biowash-round-neck', 'biowash-round-neck', 'non-bio-round-neck', 'sublimation-t-shirt'],
    photos: [['true-biowash-round-neck', 11, 'Black, True Biowash'], ['true-biowash-round-neck', 1, 'White, True Biowash'], ['true-biowash-round-neck', 8, 'Navy, True Biowash'],
             ['true-biowash-round-neck', 12, 'Red, True Biowash'], ['true-biowash-round-neck', 6, 'Maroon, True Biowash'], ['true-biowash-round-neck', 10, 'Royal Blue, True Biowash'],
             ['true-biowash-round-neck', 7, 'Mustard Yellow, True Biowash'], ['biowash-round-neck', 10, 'Black, Biowash'], ['biowash-round-neck', 7, 'White, Biowash'],
             ['biowash-round-neck', 4, 'Navy, Biowash'], ['biowash-round-neck', 22, 'Off-white, Biowash']],
    video: { src: '/ph/vid/true-bio-vs-bio-rneck-white.mp4', poster: '/ph/vid/true-bio-vs-bio-rneck-white.jpg', label: 'True Biowash and Biowash in White' },
    related: [
      ['/p/sublimation-t-shirts-wholesale.html', 'Sublimation T-shirts (polyester): buyer guide'],
      ['/p/Dropshoulders.html', '240 GSM oversized drop-shoulder T-shirts: buyer guide'],
      ['/p/index.html', 'All buyer guides']
    ]
  }
];

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function rs(n) { return '₹' + n; }
function inr(n) {
  var r = Math.round(n * 100), whole = String(Math.floor(r / 100)), paise = r % 100;
  var last3 = whole.slice(-3), rest = whole.slice(0, -3);
  return '₹' + (rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3 : last3) + (paise ? '.' + (paise < 10 ? '0' : '') + paise : '');
}
function costTable(p) {
  if (!sameAllSizes(p)) return '';
  var rows = [10, 50, 100, 500].map(function (n) {
    var goods = p.rate * n, gst = goods * 0.05;
    return '<tr><td>' + n + ' pcs</td><td>' + inr(goods) + '</td><td>' + inr(gst) + '</td><td><b>' + inr(goods + gst) + '</b></td></tr>';
  }).join('');
  return '<h2>What an order costs</h2>\n' +
    '<p>The price per piece is the same from ' + (p.moq || 10) + ' pieces up: ' + rs(p.rate) + ' for every size and colour.</p>\n' +
    '<div class="tbl"><table><tr><th>Order</th><th>T-shirts</th><th>GST 5%</th><th>Total</th></tr>' + rows + '</table></div>\n' +
    '<p class="note">Before delivery and before the full-carton discount: when every size of a colour is a multiple of 10 pieces, the website takes a per-piece discount off by itself. Checkout shows your exact total.</p>\n';
}
function range(lo, hi) { return lo === hi ? rs(lo) : rs(lo) + '–' + hi; }
function sizeSpan(sizes) { return sizes.length > 1 ? sizes[0] + '–' + sizes[sizes.length - 1] : sizes[0]; }
function gsmOf(p) { var m = (p.description + ' ' + p.name).match(/(\d{3})\s*gsm/i); return m ? +m[1] : null; }
function prettyDate(iso) {
  var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var d = iso.split('-');
  return (+d[2]) + ' ' + M[+d[1] - 1] + ' ' + d[0];
}
function sameAllSizes(p) { return p.rate === p.rateMax; }

function priceLine(p) {
  return sameAllSizes(p) ? rs(p.rate) + '/pc' : range(p.rate, p.rateMax) + '/pc by size';
}

function sizeChartTable(chart, sep) {
  if (!chart) return '';
  var head = '<tr><th>Size</th>' + chart.sizes.map(function (s) { return '<th>' + esc(s) + '</th>'; }).join('') + '</tr>';
  var rows = chart.rows.map(function (r) {
    return '<tr><th>' + esc(r.label) + '</th>' + r.values.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '</tr>';
  }).join('');
  return '<div class="tbl"><table class="sz"><caption>' + esc(chart.title) + (sep || ' — ') + 'measurements in inches</caption>' + head + rows + '</table></div>';
}

function compareTable(list, mainSlug) {
  var rows = list.map(function (p) {
    var g = gsmOf(p);
    var fit = /short/i.test(p.name) ? 'Shorts' : /acid/i.test(p.name) ? 'Oversized, acid wash' : 'Oversized drop-shoulder';
    var cls = p.slug === mainSlug ? ' class="here"' : '';
    return '<tr' + cls + '><td><a href="/catalog/p/' + p.slug + '/">' + esc(p.name) + '</a></td><td>' + (g || '') + '</td><td>' + esc(fit) +
      '</td><td>' + esc(priceLine(p)) + '</td><td>' + esc(range(p.samplePrice, p.samplePriceMax)) + '</td><td>' + p.colors.length +
      '</td><td>' + esc(sizeSpan(p.sizes)) + '</td></tr>';
  }).join('');
  return '<div class="tbl"><table class="cmp"><tr><th>Product</th><th>GSM</th><th>Fit</th><th>Bulk price</th><th>1 sample</th><th>Colours</th><th>Sizes</th></tr>' + rows + '</table></div>';
}

function faqList(g, p, bySlug) {
  var heavy = bySlug['oversize-260gsm'];
  var light = bySlug['oversize-180gsm'], mid = bySlug['oversize-210gsm'];
  var acid = bySlug['acidwash-oversize'];
  var shorts = bySlug['shorts'];
  var f = [
    ['What is the wholesale price of a 240 GSM T-shirt?',
     'Our ' + p.name + ' drop-shoulder T-shirt is ' + rs(p.rate) + ' per piece for 10 pieces or more' +
     (sameAllSizes(p) ? ', the same for every size and colour' : ' (' + priceLine(p) + ')') + '. GST 5% is extra and you get a GST bill.'],
    ['What is the minimum order?',
     (p.moq || 10) + ' pieces. You can mix any products, colours and sizes to reach it.'],
    ['Can I buy one piece as a sample first?',
     'Yes. A single sample piece costs ' + range(p.samplePrice, p.samplePriceMax) + ' plus GST, so you can check the fabric and test your print before a bulk order.'],
    ['Which colours are available in 240 GSM?',
     p.colors.length + ' colours: ' + p.colors.join(', ') + '. The website shows which colours and sizes are in stock right now.'],
    ['Which sizes do you have, and how big is the oversized fit?',
     'Sizes ' + p.sizes.join(', ') + '. In the oversized fit, chest goes from ' + g._chest[0] + ' to ' + g._chest[1] + ' inches and length from ' +
     g._len[0] + ' to ' + g._len[1] + ' inches (S to XXL). See the size chart on this page.'],
    ['What fabric is it?',
     'Terry cotton / loopknit, heavy gauge, 100% cotton, bio-washed — 240 GSM.'],
    ['Is 240 GSM good for T-shirts?',
     'Yes, for oversized and drop-shoulder T-shirts. 240 GSM is a heavy fabric, so the T-shirt hangs straight, keeps its shape and gives a print a thick, stable base. ' +
     'For a regular-fit T-shirt, 180 GSM is the usual weight.'],
    ['What does 240 GSM mean, and how thick is it?',
     'GSM is grams per square metre: one square metre of this fabric weighs 240 grams. A regular T-shirt is about 160 to 180 GSM, ' +
     'so 240 GSM is about a third heavier and feels thicker in the hand.'],
    ['240 GSM or 180 GSM: which should I buy?',
     light ? 'Pick by fit and budget. ' + light.name + ' is lighter (' + priceLine(light) + '); ' + p.name + ' is the heavyweight (' + priceLine(p) + '). ' +
       'Streetwear and premium brands mostly take 240 GSM; summer drops and budget orders take 180 GSM. One sample piece of each shows the difference in the hand.' : ''],
    ['Do you have 220 GSM T-shirts?',
     mid ? 'No. The closest we make are ' + mid.name + ' (' + priceLine(mid) + ') and ' + p.name + ' (' + priceLine(p) + ').' : ''],
    ['What is the difference between 240 GSM and 260 GSM?',
     heavy ? '260 GSM is heavier. Our ' + heavy.name + ' comes in ' + heavy.colors.join(' and ') + ', sizes ' + sizeSpan(heavy.sizes) +
       ', and costs ' + priceLine(heavy) + '. 240 GSM gives you ' + p.colors.length + ' colours at ' + rs(p.rate) + '/pc.' : ''],
    ['Do you have acid wash or shorts in 240 GSM?',
     (acid ? 'Yes: ' + acid.name + ' (240 GSM, ' + acid.colors.length + ' colours, ' + priceLine(acid) + ')' : '') +
     (acid && shorts ? ' and ' : '') +
     (shorts ? shorts.name + ' in 240 GSM terry cotton (' + shorts.colors.length + ' colours, ' + priceLine(shorts) + ')' : '') + '.'],
    ['Is 240 GSM too warm for summer?',
     light && mid ? 'It is heavier and a little warmer than a regular T-shirt. Many brands sell 240 GSM oversized tees all year; for peak summer, buyers also pick our ' +
       light.name + ' (' + priceLine(light) + ') or ' + mid.name + ' (' + priceLine(mid) + ').' : ''],
    ['Which size ratio should I order?',
     'In our website orders from May to November 2026, 240 GSM oversized tees sold about 1% XS, 19% S, 27% M, 26% L, 18% XL and 9% XXL. ' +
     'For 200 pieces of one colour, about 40 S, 50 M, 50 L, 40 XL and 20 XXL.'],
    ['How do you deliver?', DELIVERY_FAQ],
    ['Can I visit the godown?', GODOWN_FAQ]
  ];
  return f.filter(function (x) { return x[1]; });
}

var CSS = '<style>' +
  ':root{--ink:#111827;--muted:#4b5563;--line:#e5e7eb;--bg:#ffffff;--soft:#f3f4f6;--brand:#1d4ed8;--ok:#047857}' +
  '*{box-sizing:border-box}body{margin:0;font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink);background:var(--bg)}' +
  'a{color:var(--brand)}header.top,footer.end{background:var(--soft);border-bottom:1px solid var(--line)}footer.end{border-top:1px solid var(--line);border-bottom:0;margin-top:40px}' +
  '.wrap{max-width:980px;margin:0 auto;padding:0 16px}.top .wrap{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;padding:12px 16px}' +
  '.top .brand{font-weight:800;text-decoration:none;color:var(--ink)}.top nav a{margin-right:14px;font-size:15px}' +
  '.crumbs{font-size:14px;color:var(--muted);margin:14px 0 0}h1{font-size:30px;line-height:1.2;margin:10px 0 8px}' +
  'h2{font-size:23px;margin:34px 0 10px}h3{font-size:18px;margin:18px 0 6px}.lede{font-size:18px;color:var(--muted);margin:0 0 16px}' +
  '.price{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0}.pill{border:1px solid var(--line);border-radius:12px;padding:10px 14px;background:var(--soft)}' +
  '.pill b{display:block;font-size:22px}.pill span{font-size:14px;color:var(--muted)}' +
  '.cta{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 6px}.btn{display:inline-block;padding:12px 18px;border-radius:10px;font-weight:700;text-decoration:none}' +
  '.btn.main{background:var(--brand);color:#fff}.btn.alt{border:2px solid var(--brand);color:var(--brand);background:#fff}' +
  '.note{font-size:14px;color:var(--muted)}.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin:14px 0}' +
  '.gal figure{margin:0}.gal img{width:100%;height:auto;border-radius:10px;display:block;background:var(--soft)}.gal figcaption{font-size:13px;color:var(--muted);text-align:center}' +
  '.tbl{overflow-x:auto;margin:10px 0}table{border-collapse:collapse;width:100%;font-size:15px}th,td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}' +
  'th{background:var(--soft)}caption{text-align:left;font-size:14px;color:var(--muted);padding:4px 0}tr.here td{background:#eef2ff;font-weight:600}' +
  '.specs th{width:38%}.colors{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:8px 16px}.colors li{display:flex;align-items:center;gap:6px;font-size:15px}' +
  '.sw{width:18px;height:18px;border-radius:50%;border:1px solid #9ca3af;display:inline-block}' +
  'details{border:1px solid var(--line);border-radius:10px;padding:10px 14px;margin:8px 0}summary{font-weight:700;cursor:pointer}' +
  'video{width:100%;max-width:420px;border-radius:12px;display:block;margin:8px 0}' +
  '.end .wrap{padding:18px 16px;font-size:14px;color:var(--muted)}' +
  '@media(max-width:600px){h1{font-size:25px}h2{font-size:20px}}' +
  '</style>\n';

var DELIVERY_FAQ = 'By courier to any pincode in India; the website shows the delivery date for your pincode at checkout. Within about 60 km of our Delhi godown we can send same-day by Porter bike. Bulk orders can also go by train parcel to main railway cities, or by transport to ' + BUS_STATES + ' (' + FAR_TRANSPORT + '). Or collect from the godown.';
var GODOWN_FAQ = 'Yes. ' + GODOWN + '. Open ' + HOURS + '.';

function headHtml(title, desc, url, image, ld) {
  return '<!DOCTYPE html>\n<html lang="en-IN">\n<head>\n' +
    '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(title) + '</title>\n' +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<link rel="canonical" href="' + url + '">\n' +
    '<meta property="og:type" content="product">\n<meta property="og:title" content="' + esc(title) + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n<meta property="og:url" content="' + url + '">\n' +
    '<meta property="og:image" content="' + image + '">\n<meta name="twitter:card" content="summary_large_image">\n' +
    ld.map(function (o) { return '<script type="application/ld+json">' + JSON.stringify(o) + '</script>'; }).join('\n') + '\n' +
    CSS + '</head>\n<body>\n';
}

function topHeader(waText) {
  return '<header class="top"><div class="wrap"><a class="brand" href="/">BulkPlainTshirt.com</a><nav>' +
    '<a href="/catalog/">Catalogue &amp; rates</a><a href="/delhi-stock.html">Live stock</a><a href="https://dtf.bulkplaintshirt.com/">DTF printing</a>' +
    '<a href="' + WA + waText + '">WhatsApp</a></nav></div></header>\n';
}

function deliveryHtml() {
  return '<h2>Delivery</h2>\n<ul>' +
    '<li><b>Courier</b> to any pincode in India.</li>' +
    '<li><b>Same-day bike (Porter)</b> within about 60 km of our Delhi godown.</li>' +
    '<li><b>Train parcel</b> to main railway cities, and <b>transport</b> to ' + BUS_STATES + ' (' + FAR_TRANSPORT + '), for bulk orders.</li>' +
    '<li><b>Pick up</b> from the godown: ' + esc(GODOWN) + ' · ' + HOURS + '.</li>' +
    '</ul>\n';
}

function footerHtml() {
  return '<footer class="end"><div class="wrap"><b>OWN KNITTED BLANK WEARS</b> · ' + esc(GODOWN) + ' · GSTIN ' + GSTIN + '<br>' +
    'Godown: ' + HOURS + ' · Call or WhatsApp ' + PHONE_DISPLAY + ' · <a href="/">bulkplaintshirt.com</a> · <a href="/catalog/">Catalogue</a></div></footer>\n' +
    '</body>\n</html>\n';
}

function render(g, p, list, bySlug, sizeCharts) {
  var url = HOST + '/' + g.out;
  var chart = sizeCharts[p.sizeChart];
  var chestRow = chart && chart.rows.filter(function (r) { return /chest/i.test(r.label); })[0];
  var lenRow = chart && chart.rows.filter(function (r) { return /length/i.test(r.label) && !/sleeve/i.test(r.label); })[0];
  g._chest = chestRow ? [chestRow.values[0], chestRow.values[chestRow.values.length - 1]] : ['', ''];
  g._len = lenRow ? [lenRow.values[0], lenRow.values[lenRow.values.length - 1]] : ['', ''];

  var title = g.gsm + ' GSM Oversized Drop-Shoulder T-Shirts Wholesale India – ' + rs(p.rate) + '/pc, ' + p.colors.length + ' Colours | BulkPlainTshirt.com';
  var desc = g.gsm + ' GSM oversized drop-shoulder T-shirts wholesale: ' + rs(p.rate) + '/pc + GST for ' + (p.moq || 10) + '+ pcs, sample ' +
    rs(p.samplePrice) + ', ' + p.colors.length + ' colours, ' + sizeSpan(p.sizes) + ', 100% cotton terry bio-wash. Ships from our Delhi godown.';
  var imgBase = '/catalog/images/' + p.slug + '/';
  var images = g.photos.map(function (ph) { return HOST + imgBase + ph[0] + '.webp'; });
  var faqs = faqList(g, p, bySlug);
  var waText = encodeURIComponent('Hi, I want ' + g.gsm + ' GSM oversized T-shirts');

  var ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name + ' Drop-Shoulder T-Shirt (blank)', sku: p.nickname || p.slug,
      description: p.description, material: '100% Cotton',
      brand: { '@type': 'Brand', name: 'Sale91' },
      image: images,
      offers: {
        '@type': 'Offer', url: url, priceCurrency: 'INR', price: p.rate.toFixed(2),
        availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
        eligibleQuantity: { '@type': 'QuantitativeValue', minValue: p.moq || 10, unitCode: 'C62' },
        priceSpecification: { '@type': 'UnitPriceSpecification', price: p.rate.toFixed(2), priceCurrency: 'INR', valueAddedTaxIncluded: false },
        seller: { '@id': HOST + '/#business' }
      }
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOST + '/' },
        { '@type': 'ListItem', position: 2, name: 'Buyer guides', item: HOST + '/p/index.html' },
        { '@type': 'ListItem', position: 3, name: g.gsm + ' GSM drop-shoulder T-shirts', item: url }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url: url, name: title, description: desc,
      dateModified: g.updated, isPartOf: { '@id': HOST + '/#website' }, about: { '@id': HOST + '/#business' }
    }
  ];

  var swatches = p.colors.map(function (c, i) {
    return '<li><span class="sw" style="background:' + esc(p.colorCodes[i] || '#ccc') + '"></span>' + esc(c) + '</li>';
  }).join('');
  var gallery = g.photos.map(function (ph, i) {
    return '<figure><img src="' + imgBase + ph[0] + '.webp" width="600" height="600" alt="' + esc(p.name + ' drop-shoulder T-shirt in ' + ph[1]) + '"' +
      (i < 2 ? '' : ' loading="lazy"') + ' decoding="async"><figcaption>' + esc(ph[1]) + '</figcaption></figure>';
  }).join('');
  var faqHtml = faqs.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('');
  var related = g.related.map(function (r) { return '<li><a href="' + r[0] + '">' + esc(r[1]) + '</a></li>'; }).join('');
  var heavy = bySlug['oversize-260gsm'], light = bySlug['oversize-180gsm'], mid = bySlug['oversize-210gsm'];

  return headHtml(title, desc, url, images[0], ld) +
    topHeader(waText) +
    '<main class="wrap">\n' +
    '<p class="crumbs"><a href="/">Home</a> › <a href="/p/index.html">Buyer guides</a> › ' + g.gsm + ' GSM drop-shoulder T-shirts</p>\n' +
    '<h1>' + g.gsm + ' GSM Oversized Drop-Shoulder T-Shirts — Wholesale in India</h1>\n' +
    '<p class="lede">Blank oversized T-shirts in heavyweight ' + g.gsm + ' GSM terry cotton, in ' + p.colors.length +
    ' colours, shipped from our Delhi godown. Buy from ' + (p.moq || 10) + ' pieces, or one sample piece first; the website shows live stock.</p>\n' +
    '<div class="price"><div class="pill"><b>' + esc(priceLine(p)) + '</b><span>bulk, ' + (p.moq || 10) + '+ pcs · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(range(p.samplePrice, p.samplePriceMax)) + '</b><span>one sample piece</span></div>' +
    '<div class="pill"><b>' + p.colors.length + ' colours</b><span>sizes ' + esc(sizeSpan(p.sizes)) + '</span></div></div>\n' +
    '<div class="cta"><a class="btn main" href="/">Order on the website</a><a class="btn alt" href="/delhi-stock.html">See live stock</a>' +
    '<a class="btn alt" href="' + WA + waText + '">WhatsApp ' + PHONE_DISPLAY + '</a></div>\n' +
    '<p class="note">Prices and colours on this page come from our live catalogue. Guide updated ' + prettyDate(g.updated) + '.</p>\n' +
    '<div class="gal">' + gallery + '</div>\n' +
    '<h2>Specifications</h2>\n<div class="tbl"><table class="specs">' +
    '<tr><th>Product</th><td>' + esc(p.name) + ' (' + esc(p.nickname || '') + ')</td></tr>' +
    '<tr><th>Fabric</th><td>' + esc(p.description) + '</td></tr>' +
    '<tr><th>Weight</th><td>' + g.gsm + ' GSM (grams per square metre)</td></tr>' +
    '<tr><th>Fit</th><td>Oversized, drop shoulder</td></tr>' +
    '<tr><th>Sizes</th><td>' + esc(p.sizes.join(', ')) + '</td></tr>' +
    '<tr><th>Bulk price</th><td>' + esc(priceLine(p)) + (sameAllSizes(p) ? ', same for every size and colour' : '') + ' · GST 5% extra</td></tr>' +
    '<tr><th>Minimum order</th><td>' + (p.moq || 10) + ' pieces — mix any products, colours and sizes</td></tr>' +
    '<tr><th>Sample</th><td>1 piece for ' + esc(range(p.samplePrice, p.samplePriceMax)) + ' + GST</td></tr>' +
    '<tr><th>Ships from</th><td>Our godown in Khanpur, New Delhi · GST bill with every order</td></tr>' +
    '</table></div>\n' +
    costTable(p) +
    '<h2>Colours</h2>\n<ul class="colors">' + swatches + '</ul>\n' +
    (g.video ? '<p>' + esc(g.video.label) + ' on video:</p><video controls preload="none" playsinline poster="' + g.video.poster + '"><source src="' + g.video.src + '" type="video/mp4"></video>\n' : '') +
    '<h2>Size chart</h2>\n' + sizeChartTable(chart) +
    '<p class="note">Drop-shoulder tees are cut wide on purpose. Measure a T-shirt you like and compare it with this chart.</p>\n' +
    '<h2>What does ' + g.gsm + ' GSM mean?</h2>\n' +
    '<p>GSM is the weight of the fabric in grams per square metre. A higher number means a thicker, heavier fabric. Everyday T-shirts are usually 160–180 GSM; ' +
    g.gsm + ' GSM is a heavyweight fabric.</p>\n' +
    '<p>For an oversized drop-shoulder T-shirt the weight matters a lot. Heavier fabric falls straight and keeps the wide, boxy shape instead of clinging to the body. ' +
    'It is also less see-through in light colours like White, Off-white and Beige, and it feels more premium in the hand — which is why many streetwear brands choose 220–260 GSM.</p>\n' +
    '<h2>' + g.gsm + ' GSM vs 180, 210 and 260 GSM</h2>\n' +
    '<p>All our oversized tees in one table. Bulk prices are per piece for ' + (p.moq || 10) + '+ pieces, before 5% GST.</p>\n' +
    compareTable(list, p.slug) +
    '<h3>Which one should you pick?</h3>\n<ul>' +
    (light ? '<li><b>' + esc(light.name) + '</b> — lightest and lowest price (' + esc(priceLine(light)) + '); good for summer and budget orders.</li>' : '') +
    (mid ? '<li><b>' + esc(mid.name) + '</b> — a step heavier (' + esc(priceLine(mid)) + ') in ' + mid.colors.length + ' colours.</li>' : '') +
    '<li><b>' + esc(p.name) + '</b> — the heavyweight streetwear choice with the widest colour range (' + p.colors.length + ' colours) at ' + esc(priceLine(p)) + '.</li>' +
    (heavy ? '<li><b>' + esc(heavy.name) + '</b> — heaviest, in ' + esc(heavy.colors.join(' and ')) + ', priced by size (' + esc(priceLine(heavy)) + ').</li>' : '') +
    '</ul>\n' +
    '<h2>Printing on 240 GSM</h2>\n<ul>' +
    '<li><b>DTF</b> — works on 100% cotton. We print DTF sheets too: <a href="https://dtf.bulkplaintshirt.com/">order DTF prints</a>. They come as a separate parcel from the T-shirts.</li>' +
    '<li><b>Screen printing</b> — the thick, stable fabric gives a smooth base for plastisol and water-based inks.</li>' +
    '<li><b>DTG</b> — direct-to-garment printing gives its best colours on 100% cotton.</li>' +
    '<li><b>Embroidery and puff print</b> — heavier fabric holds stitches and raised prints better than a thin tee.</li>' +
    '</ul>\n<p class="note">Always test your print on one sample piece before a bulk run.</p>\n' +
    '<h3>Which colours suit which print method</h3>\n<ul>' +
    '<li><b>DTF</b>: every colour, dark ones too, because the transfer carries its own white base.</li>' +
    '<li><b>DTG</b>: brightest on white and light colours. Dark colours need a pre-treatment first.</li>' +
    '<li><b>Screen printing</b>: every colour. On dark colours plan a white under-base, which adds one screen.</li>' +
    '<li><b>Vinyl (HTV)</b>: every colour. Pick a vinyl colour with strong contrast.</li>' +
    '</ul>\n' +
    '<h2>Terry cotton and bio-wash: what you are buying</h2>\n' +
    '<p>Our catalogue lists it as: ' + esc(p.description) + '. Terry, also called loopknit, is knitted with small loops on the inside and a smooth face on the outside. ' +
    'The loops give the T-shirt its weight and body without making it stiff, and the smooth outside gives your print a clean, even surface.</p>\n' +
    '<p>Bio-wash is an enzyme wash done after dyeing. It takes off the loose fibres on the surface, so the T-shirt feels soft from the first wear and stays smoother after washing.</p>\n' +
    '<h2>Drop-shoulder or regular fit?</h2>\n' +
    '<p>In a drop-shoulder T-shirt the shoulder seam sits below the wearer\'s own shoulder, on the upper arm, and the body is cut wide and boxy. ' +
    'That is the relaxed oversized look streetwear buyers ask for, and it gives a wide, flat chest and back for big prints. ' +
    'A regular-fit T-shirt has its seam on the shoulder and a closer body. For a regular fit, see the round neck T-shirts in our <a href="/catalog/">catalogue</a>.</p>\n' +
    '<h2>Which sizes to order</h2>\n' +
    '<p>In our website orders of ' + g.gsm + ' GSM oversized T-shirts from May to November 2026, every 100 pieces split like this. Black alone splits the same way.</p>\n' +
    '<div class="tbl"><table><tr><th>Size</th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th><th>XXL</th></tr>' +
    '<tr><th>Pieces in 100</th><td>1</td><td>19</td><td>27</td><td>26</td><td>18</td><td>9</td></tr></table></div>\n' +
    '<p>So for 200 pieces in one colour, about 40 S, 50 M, 50 L, 40 XL and 20 XXL is a safe start. When every size of a colour is a full carton of 10 pieces, the website takes a per-piece discount off by itself.</p>\n' +
    '<h2>Who buys ' + g.gsm + ' GSM oversized T-shirts</h2>\n<ul>' +
    '<li><b>Streetwear and clothing brands</b> that sell oversized tees under their own name.</li>' +
    '<li><b>Printing businesses</b> doing DTF, screen print, DTG or embroidery for their customers.</li>' +
    '<li><b>College fests, events and teams</b> that want merchandise that feels premium.</li>' +
    '<li><b>Companies</b> ordering staff and gift T-shirts with their logo.</li>' +
    '<li><b>Online sellers and resellers</b> on their own website, Instagram or marketplaces. We also ship <a href="/p/dropshipping.html">drop-shipping orders</a> straight to your customer.</li>' +
    '</ul>\n' +
    '<h2>How to check a ' + g.gsm + ' GSM blank before a bulk order</h2>\n<ul>' +
    '<li>Order one sample piece first: it costs ' + esc(range(p.samplePrice, p.samplePriceMax)) + ' + GST.</li>' +
    '<li>Feel both sides: smooth outside, small loops inside.</li>' +
    '<li>Hold it up to the light: the heavier the fabric, the less you can see through it, which matters most in white and light colours.</li>' +
    '<li>Stretch the neck rib and let go: it should spring back flat.</li>' +
    '<li>Wash it once, then measure the chest and length against the size chart above.</li>' +
    '<li>Print your real design on it before you print the whole run.</li>' +
    '</ul>\n' +
    '<h2>Mistakes to avoid when buying ' + g.gsm + ' GSM blanks</h2>\n<ul>' +
    '<li><b>Judging by GSM alone.</b> Two ' + g.gsm + ' GSM T-shirts can feel different: terry (loopknit) and single jersey of the same weight drape differently. Ask what the fabric is.</li>' +
    '<li><b>Equal pieces in every size.</b> Most buyers sell more M and L than S or XXL; see the size split above.</li>' +
    '<li><b>Skipping the sample.</b> One piece tells you more about fabric, fit and print than any photo.</li>' +
    '<li><b>Promising colours before checking stock.</b> Check the <a href="/delhi-stock.html">live stock</a> for every colour and size before you take your customer\'s order.</li>' +
    '</ul>\n' +
    '<h2>Care tips for your customers</h2>\n<ul>' +
    '<li>Wash inside out in cold water.</li>' +
    '<li>Dry in shade, not in a hot dryer.</li>' +
    '<li>Iron inside out, and never iron directly on the print.</li>' +
    '<li>Wash dark and light colours apart for the first few washes.</li>' +
    '</ul>\n' +
    '<h2>Made in Tiruppur, shipped from Delhi</h2>\n' +
    '<p>Our T-shirts are made in Tiruppur, India\'s knitwear hub, and kept ready in our Delhi godown in Khanpur. Orders ship from the godown, and you can visit it to see the fabric and colours before you buy.</p>\n' +
    '<h2>How to order</h2>\n<ol>' +
    '<li>Open <a href="/">bulkplaintshirt.com</a> (same as sale91.com), choose <b>' + esc(p.name) + '</b>, and pick your colours and sizes.</li>' +
    '<li>Reach ' + (p.moq || 10) + ' pieces in total — you can mix products, colours and sizes. For one piece, choose the sample.</li>' +
    '<li>Enter your pincode: the website shows the delivery options and the delivery date for it.</li>' +
    '<li>Pay at checkout. Every order gets a GST bill.</li>' +
    '</ol>\n' +
    deliveryHtml() +
    '<h2>Also in 240 GSM</h2>\n<ul>' +
    ['acidwash-oversize', 'shorts'].filter(function (s) { return bySlug[s]; }).map(function (s) {
      var q = bySlug[s];
      return '<li><a href="/catalog/p/' + q.slug + '/">' + esc(q.name) + '</a> — ' + esc(q.description) + ' · ' + esc(priceLine(q)) + ', ' + q.colors.length + ' colours</li>';
    }).join('') +
    '</ul>\n' +
    '<h2>Questions buyers ask</h2>\n' + faqHtml + '\n' +
    '<h2>More guides</h2>\n<ul>' + related + '<li><a href="/catalog/">Full catalogue with live rates</a></li></ul>\n' +
    '</main>\n' +
    footerHtml();
}

function fabricOf(p) {
  var d = p.description;
  if (/100% cotton/i.test(d)) return '100% cotton';
  var m = d.match(/(\d+)%\s*cotton,?\s*(\d+)%\s*polyester/i);
  if (m) return m[1] + '% cotton, ' + m[2] + '% polyester';
  if (/polyester/i.test(d)) return /cotton feel/i.test(d) ? 'cotton-feel polyester' : 'polyester';
  return '';
}

function fitOf(p) {
  var d = p.description;
  var fit = /regular fit/i.test(d) ? 'Regular fit' : /oversize/i.test(d) ? 'Oversized' : '';
  var neck = /round neck/i.test(d) ? 'round neck' : /polo/i.test(d) ? 'polo collar' : '';
  return [fit, neck].filter(Boolean).join(', ');
}

function priceBySize(p) {
  if (sameAllSizes(p)) return rs(p.rate) + ' for every size';
  var groups = p.tiers.length === 1 ? p.tiers[0].priceGroups : null;
  if (!groups) return priceLine(p);
  return groups.map(function (gr) { return rs(gr.price) + ' for sizes ' + gr.label; }).join(' and ');
}

function compareTableRegular(list, mainSlug) {
  var rows = list.map(function (p) {
    var cls = p.slug === mainSlug ? ' class="here"' : '';
    return '<tr' + cls + '><td><a href="/catalog/p/' + p.slug + '/">' + esc(p.name) + '</a></td><td>' + (gsmOf(p) || '') + '</td><td>' + esc(fabricOf(p)) +
      '</td><td>' + esc(priceLine(p)) + '</td><td>' + esc(range(p.samplePrice, p.samplePriceMax)) + '</td><td>' + p.colors.length +
      '</td><td>' + esc(sizeSpan(p.sizes)) + '</td></tr>';
  }).join('');
  return '<div class="tbl"><table class="cmp"><tr><th>Product</th><th>GSM</th><th>Fabric</th><th>Bulk price</th><th>1 sample</th><th>Colours</th><th>Sizes</th></tr>' + rows + '</table></div>';
}

function renderSublimation(g, p, list, bySlug, sizeCharts) {
  var url = HOST + '/' + g.out;
  var chart = sizeCharts[p.sizeChart];
  var chestRow = chart && chart.rows.filter(function (r) { return /chest/i.test(r.label); })[0];
  var lenRow = chart && chart.rows.filter(function (r) { return /length/i.test(r.label) && !/sleeve/i.test(r.label); })[0];
  var chest = chestRow ? [chestRow.values[0], chestRow.values[chestRow.values.length - 1]] : null;
  var len = lenRow ? [lenRow.values[0], lenRow.values[lenRow.values.length - 1]] : null;
  var sizeIsChest = chestRow && chestRow.values.join() === p.sizes.join();
  var gsm = gsmOf(p);
  var fabric = fabricOf(p);
  var fit = fitOf(p);
  var moq = p.moq || 10;
  var oneColour = p.colors.length === 1;
  var colourWord = oneColour ? p.colors[0] : p.colors.length + ' colours';
  var whiteOnly = oneColour && /white/i.test(p.colors[0]);
  var sample = range(p.samplePrice, p.samplePriceMax);

  var title = 'Sublimation T-Shirts Wholesale India: from ' + rs(p.rate) + '/pc, ' + gsm + ' GSM ' + (oneColour ? p.colors[0] + ' ' : '') + 'Polyester | BulkPlainTshirt.com';
  var desc = 'Blank sublimation T-shirts wholesale: ' + gsm + ' GSM ' + fabric + ', ' + colourWord.toLowerCase() + ', ' + fit.toLowerCase() + ', sizes ' + sizeSpan(p.sizes) + '. ' +
    priceLine(p) + ' + GST for ' + moq + '+ pcs, sample ' + sample + '. Ships from our Delhi godown.';
  var imgBase = '/catalog/images/' + p.slug + '/';
  var images = g.photos.map(function (ph) { return HOST + imgBase + ph[0] + '.webp'; });
  var waText = encodeURIComponent('Hi, I want sublimation T-shirts');

  var faqs = [
    ['What is the wholesale price of a sublimation T-shirt?',
     'Our ' + p.name + ' is ' + priceBySize(p) + ', per piece for ' + moq + ' pieces or more. GST 5% is extra and you get a GST bill.'],
    ['What is the minimum order?',
     moq + ' pieces. You can mix any products, colours and sizes to reach it.'],
    ['Can I buy one piece as a sample first?',
     'Yes. A single sample piece costs ' + sample + ' plus GST, so you can test your print before a bulk order.'],
    ['Which colours are available?',
     oneColour ? 'Only ' + p.colors[0] + '.' + (whiteOnly ? ' Sublimation needs a white or very light fabric, because the inks are see-through and there is no white ink.' : '')
       : p.colors.length + ' colours: ' + p.colors.join(', ') + '.'],
    ['Which sizes do you have?',
     'Sizes ' + p.sizes.join(', ') + (sizeIsChest ? ' (the size is the chest in inches)' : '') + '.' +
     (chest && len ? ' Chest goes from ' + chest[0] + ' to ' + chest[1] + ' inches and length from ' + len[0] + ' to ' + len[1] + ' inches. See the size chart on this page.' : '')],
    ['What fabric is it?',
     gsm + ' GSM ' + fabric + (fit ? ', ' + fit.toLowerCase() : '') + '. It is made for sublimation printing.'],
    ['Can I do sublimation on a cotton T-shirt?',
     'No. Sublimation ink bonds with polyester, so on cotton the print fades or washes out. For cotton T-shirts use DTF, screen printing or DTG.'],
    ['Can I use sublimation on a black or dark T-shirt?',
     'No. Sublimation inks are see-through and there is no white ink, so a design only shows its real colours on white or very light fabric.'],
    ['How do you deliver?', DELIVERY_FAQ],
    ['Can I visit the godown?', GODOWN_FAQ]
  ];

  var offers = {
    '@type': sameAllSizes(p) ? 'Offer' : 'AggregateOffer', url: url, priceCurrency: 'INR',
    availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
    eligibleQuantity: { '@type': 'QuantitativeValue', minValue: moq, unitCode: 'C62' },
    seller: { '@id': HOST + '/#business' }
  };
  if (sameAllSizes(p)) offers.price = p.rate.toFixed(2);
  else { offers.lowPrice = p.rate.toFixed(2); offers.highPrice = p.rateMax.toFixed(2); offers.offerCount = p.sizes.length; }

  var ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name + ' (blank' + (oneColour ? ', ' + p.colors[0].toLowerCase() : '') + ')', sku: p.nickname || p.slug,
      description: p.description, material: 'Polyester',
      brand: { '@type': 'Brand', name: 'Sale91' },
      image: images,
      offers: offers
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOST + '/' },
        { '@type': 'ListItem', position: 2, name: 'Buyer guides', item: HOST + '/p/index.html' },
        { '@type': 'ListItem', position: 3, name: g.crumb, item: url }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url: url, name: title, description: desc,
      dateModified: g.updated, isPartOf: { '@id': HOST + '/#website' }, about: { '@id': HOST + '/#business' }
    }
  ];

  var gallery = g.photos.map(function (ph, i) {
    return '<figure><img src="' + imgBase + ph[0] + '.webp" width="600" height="600" alt="' + esc('Blank sublimation T-shirt: ' + ph[1].toLowerCase()) + '"' +
      (i < 2 ? '' : ' loading="lazy"') + ' decoding="async"><figcaption>' + esc(ph[1]) + '</figcaption></figure>';
  }).join('');
  var faqHtml = faqs.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('');
  var related = g.related.map(function (r) { return '<li><a href="' + r[0] + '">' + esc(r[1]) + '</a></li>'; }).join('');
  var others = list.filter(function (q) { return q.slug !== p.slug; });

  return headHtml(title, desc, url, images[0], ld) +
    topHeader(waText) +
    '<main class="wrap">\n' +
    '<p class="crumbs"><a href="/">Home</a> › <a href="/p/index.html">Buyer guides</a> › ' + esc(g.crumb) + '</p>\n' +
    '<h1>Sublimation T-Shirts Wholesale in India</h1>\n' +
    '<p class="lede">Blank ' + (oneColour ? p.colors[0].toLowerCase() + ' ' : '') + 'sublimation T-shirts in ' + gsm + ' GSM ' + fabric + (fit ? ', ' + fit.toLowerCase() : '') +
    ', shipped from our Delhi godown. Buy from ' + moq + ' pieces, or one sample piece first. The website shows live stock.</p>\n' +
    '<div class="price"><div class="pill"><b>' + esc(priceLine(p)) + '</b><span>bulk, ' + moq + '+ pcs · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(sample) + '</b><span>one sample piece</span></div>' +
    '<div class="pill"><b>' + esc(oneColour ? p.colors[0] + ' only' : colourWord) + '</b><span>sizes ' + esc(sizeSpan(p.sizes)) + '</span></div></div>\n' +
    '<div class="cta"><a class="btn main" href="/">Order on the website</a><a class="btn alt" href="/delhi-stock.html">See live stock</a>' +
    '<a class="btn alt" href="' + WA + waText + '">WhatsApp ' + PHONE_DISPLAY + '</a></div>\n' +
    '<p class="note">Prices and colours on this page come from our live catalogue. Guide updated ' + prettyDate(g.updated) + '.</p>\n' +
    '<div class="gal">' + gallery + '</div>\n' +
    '<h2>Specifications</h2>\n<div class="tbl"><table class="specs">' +
    '<tr><th>Product</th><td>' + esc(p.name) + (p.nickname ? ' (' + esc(p.nickname) + ')' : '') + '</td></tr>' +
    '<tr><th>Fabric</th><td>' + esc(p.description) + '</td></tr>' +
    '<tr><th>Weight</th><td>' + gsm + ' GSM (grams per square metre)</td></tr>' +
    (fit ? '<tr><th>Fit</th><td>' + esc(fit) + '</td></tr>' : '') +
    '<tr><th>' + (oneColour ? 'Colour' : 'Colours') + '</th><td>' + esc(p.colors.join(', ')) + '</td></tr>' +
    '<tr><th>Sizes</th><td>' + esc(p.sizes.join(', ')) + (sizeIsChest ? ' (chest in inches)' : '') + '</td></tr>' +
    '<tr><th>Bulk price</th><td>' + esc(priceBySize(p)) + ' · GST 5% extra</td></tr>' +
    '<tr><th>Minimum order</th><td>' + moq + ' pieces, mix any products, colours and sizes</td></tr>' +
    '<tr><th>Sample</th><td>1 piece for ' + esc(sample) + ' + GST</td></tr>' +
    '<tr><th>Ships from</th><td>Our godown in Khanpur, New Delhi · GST bill with every order</td></tr>' +
    '</table></div>\n' +
    (g.video ? '<p>' + esc(g.video.label) + ' on video:</p><video controls preload="none" playsinline poster="' + g.video.poster + '"><source src="' + g.video.src + '" type="video/mp4"></video>\n' : '') +
    '<h2>Size chart</h2>\n' + sizeChartTable(chart, ': ') +
    '<p class="note">' + (fit ? fit + '. ' : '') + 'Measure a T-shirt you like and compare it with this chart.</p>\n' +
    '<h2>What is sublimation printing?</h2>\n' +
    '<p>Sublimation is a heat-press printing method. The design is printed on sublimation paper with sublimation ink and then pressed onto the T-shirt. ' +
    'The heat turns the ink into a gas that bonds with the polyester fibres, so the print becomes part of the fabric instead of a layer on top.</p>\n' +
    '<p>Because there is no layer on top, the print does not crack or peel, and the printed area feels the same as the rest of the T-shirt. ' +
    'Sublimation suits full-colour designs and photos, sports and team jerseys, school and event T-shirts, and all-over prints.</p>\n' +
    '<h2>Before you print</h2>\n<ul>' +
    '<li><b>Polyester only.</b> Sublimation ink bonds with polyester. On cotton it has nothing to hold on to, so the print fades or washes out. This T-shirt is ' + fabric + '.</li>' +
    '<li><b>White or very light fabric.</b> Sublimation inks are see-through and there is no white ink, so colours only come out true on a white or very light base.' + (whiteOnly ? ' This T-shirt is white.' : '') + '</li>' +
    '<li><b>Heat press settings.</b> Use the time, temperature and pressure your sublimation paper and ink maker recommends. Pre-press the T-shirt for a few seconds first to remove moisture and creases.</li>' +
    '<li><b>Test first.</b> Print your design on one sample piece before a bulk run.</li>' +
    '</ul>\n' +
    '<h2>Sublimation vs cotton T-shirts</h2>\n' +
    '<p>Our round-neck T-shirts in one table. Bulk prices are per piece for ' + moq + '+ pieces, before 5% GST.</p>\n' +
    compareTableRegular(list, p.slug) +
    '<h3>Which one should you pick?</h3>\n<ul>' +
    '<li><b>' + esc(p.name) + '</b>: for sublimation printing, ' + esc(priceLine(p)) + ', in ' + esc(p.colors.join(', ')) + '.</li>' +
    others.map(function (q) {
      return '<li><b>' + esc(q.name) + '</b>: ' + esc(fabricOf(q)) + ' in ' + q.colors.length + ' colours at ' + esc(priceLine(q)) + ', for DTF, screen printing, DTG and embroidery.</li>';
    }).join('') +
    '</ul>\n' +
    '<p>For cotton T-shirts we also print DTF sheets: <a href="https://dtf.bulkplaintshirt.com/">order DTF prints</a>. They come as a separate parcel from the T-shirts.</p>\n' +
    '<h2>How to order</h2>\n<ol>' +
    '<li>Open <a href="/">bulkplaintshirt.com</a> (same as sale91.com), choose <b>' + esc(p.name) + '</b>, and pick your sizes.</li>' +
    '<li>Reach ' + moq + ' pieces in total. You can mix products, colours and sizes. For one piece, choose the sample.</li>' +
    '<li>Enter your pincode: the website shows the delivery options and the delivery date for it.</li>' +
    '<li>Pay at checkout. Every order gets a GST bill.</li>' +
    '</ol>\n' +
    deliveryHtml() +
    '<h2>Questions buyers ask</h2>\n' + faqHtml + '\n' +
    '<h2>More guides</h2>\n<ul>' + related + '<li><a href="/catalog/">Full catalogue with live rates</a></li></ul>\n' +
    '</main>\n' +
    footerHtml();
}

function joinAnd(a) { return a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
function knitOf(p) { var m = p.description.match(/cotton brushed loopknit/i); return m ? m[0].toLowerCase() : ''; }
function isDrop(p) { return /dropshoulder|drop shoulder/i.test(p.description); }

function hoodieFeatures(p) {
  var d = p.description.replace(/non-zipper/ig, 'pullover');
  var f = /sweatshirt/i.test(d) ? 'no hood' : /zipper/i.test(d) ? 'with a zip' : 'pullover, no zip';
  return isDrop(p) ? f + ', drop shoulder' : f;
}

function hoodieStyle(p) {
  var d = p.description;
  if (/sweatshirt/i.test(d)) return 'Sweatshirt, no hood';
  var s = /non-zipper/i.test(d) ? 'Pullover hoodie, no zip' : /zipper/i.test(d) ? 'Zip hoodie' : 'Hoodie';
  return isDrop(p) ? s + ', drop shoulder' : s;
}

function chartSpan(chart, re) {
  var row = chart && chart.rows.filter(function (r) { return re.test(r.label); })[0];
  return row ? { lo: row.values[0], hi: row.values[row.values.length - 1], label: row.label.toLowerCase() } : null;
}

function tierColourWords(p, t, i) {
  return i > 0 && t.colors.length > 3 ? 'the other ' + t.colors.length + ' colours' : joinAnd(t.colors);
}

function tierPriceSentence(p) {
  return joinAnd(p.tiers.map(function (t, i) {
    var gr = t.priceGroups;
    return rs(gr[0].price) + (gr.length > 1 ? ' (' + gr.slice(1).map(function (x) { return rs(x.price) + ' for ' + x.label; }).join(', ') + ')' : '') +
      (p.tiers.length > 1 ? ' in ' + tierColourWords(p, t, i) : '');
  }));
}

function tierSampleSentence(p) {
  if (p.tiers.length < 2) return rs(p.samplePrice);
  return joinAnd(p.tiers.map(function (t, i) { return rs(t.samplePrice) + ' in ' + tierColourWords(p, t, i); }));
}

function tierTable(p) {
  var rows = p.tiers.map(function (t) {
    return '<tr><td>' + esc(t.colors.join(', ')) + '</td><td>' + esc(t.priceGroups.map(function (gr) { return rs(gr.price) + ' (' + gr.label + ')'; }).join(' · ')) +
      '</td><td>' + esc(rs(t.samplePrice)) + '</td></tr>';
  }).join('');
  return '<div class="tbl"><table class="cmp"><tr><th>Colours</th><th>Bulk price per piece</th><th>1 sample</th></tr>' + rows + '</table></div>';
}

function hoodieCompareTable(list, mainSlug) {
  var rows = list.map(function (q) {
    var cls = q.slug === mainSlug ? ' class="here"' : '';
    return '<tr' + cls + '><td><a href="/catalog/p/' + q.slug + '/">' + esc(q.name) + '</a></td><td>' + (gsmOf(q) || '') + '</td><td>' + esc(hoodieStyle(q)) +
      '</td><td>' + esc(range(q.rate, q.rateMax)) + '/pc</td><td>' + esc(range(q.samplePrice, q.samplePriceMax)) + '</td><td>' + esc(sizeSpan(q.sizes)) + '</td></tr>';
  }).join('');
  return '<div class="tbl"><table class="cmp"><tr><th>Product</th><th>GSM</th><th>Style</th><th>Bulk price</th><th>1 sample</th><th>Sizes</th></tr>' + rows + '</table></div>';
}

function renderHoodie(g, p, list, bySlug, sizeCharts) {
  var url = HOST + '/' + g.out;
  var chart = sizeCharts[p.sizeChart];
  var chest = chartSpan(chart, /^chest$/i);
  var len = chartSpan(chart, /^(length|height)$/i);
  var gsm = gsmOf(p);
  var fabric = fabricOf(p);
  var knit = knitOf(p);
  var style = hoodieStyle(p);
  var drop = isDrop(p);
  var moq = p.moq || 10;
  var sample = range(p.samplePrice, p.samplePriceMax);
  var price = range(p.rate, p.rateMax) + '/pc';
  var shop = '/?tab=' + encodeURIComponent(g.tab);
  var others = list.filter(function (q) { return q.slug !== p.slug; });
  var heaviest = list.every(function (q) { return (gsmOf(q) || 0) <= gsm; });
  var hoodies = others.filter(function (q) { return /hoodie/i.test(q.description) && !/zipper hoodie/i.test(q.description.replace(/non-zipper/ig, '')); });
  var heavier = hoodies.filter(function (q) { return gsmOf(q) > gsm; })[0];
  var lighter = hoodies.filter(function (q) { return gsmOf(q) < gsm; })[0];
  var zip = others.filter(function (q) { return /zipper hoodie/i.test(q.description.replace(/non-zipper/ig, '')); })[0];
  var sweat = others.filter(function (q) { return /sweatshirt/i.test(q.description); })[0];
  var cheapest = list.reduce(function (a, q) { return q.rate < a.rate ? q : a; }, list[0]);
  var byColour = p.tiers.length > 1 ? 'by colour and size' : 'by size';
  var photos = g._photos;

  var title = g.titleLead + ': ' + (g.titleGsm ? gsm + ' GSM ' : '') + 'from ' + rs(p.rate) + '/pc, ' + p.colors.length + ' Colours | BulkPlainTshirt.com';
  var desc = g.descLead + ': ' + gsm + ' GSM ' + knit + ' (' + fabric + ')' + (heaviest ? ', our heaviest hoodie' : '') + ', ' + p.colors.length +
    ' colours, sizes ' + sizeSpan(p.sizes) + '. ' + price + ' + GST for ' + moq + '+ pcs, sample ' + sample + '. ' +
    (heaviest ? '' : 'Also ' + joinAnd(others.map(function (q) { return q.name; })) + '. ') + 'Ships from our Delhi godown.';
  var images = photos.map(function (ph) { return HOST + '/catalog/images/' + ph[0] + '/' + ph[1] + '.webp'; });
  var waText = encodeURIComponent(g.wa);
  var lede = (heaviest ? 'Our heaviest blank hoodie: ' + gsm + ' GSM ' + knit + (drop ? ' with a drop-shoulder fit' : '')
    : 'Blank ' + (/non-zipper/i.test(p.description) ? 'pullover ' : '') + 'hoodies in ' + gsm + ' GSM ' + knit) +
    ', in ' + p.colors.length + ' colours, sold wholesale from ' + moq + ' pieces and shipped from our Delhi godown. Or buy one sample piece first. The website shows live stock.';

  var faqs = [
    ['What is the wholesale price of ' + g.faqName + '?',
     'Our ' + p.name + ' is ' + tierPriceSentence(p) + ', per piece for ' + moq + ' pieces or more. GST 5% is extra and you get a GST bill.'],
    ['What is the minimum order?',
     moq + ' pieces. You can mix any products, colours and sizes to reach it.'],
    ['Can I buy one piece as a sample first?',
     'Yes. A single sample piece costs ' + tierSampleSentence(p) + ', plus GST, so you can check the fabric and test your print before a bulk order.'],
    ['Which colours are available?',
     p.colors.length + ' colours: ' + joinAnd(p.colors) + '. The website shows which colours and sizes are in stock right now.'],
    ['Which sizes do you have?',
     'Sizes ' + p.sizes.join(', ') + '.' + (chest && len ? ' Chest goes from ' + chest.lo + ' to ' + chest.hi + ' inches and ' + len.label + ' from ' + len.lo + ' to ' + len.hi +
       ' inches (' + p.sizes[0] + ' to ' + p.sizes[p.sizes.length - 1] + '). See the size chart on this page.' : '')],
    ['What fabric is it?',
     gsm + ' GSM ' + knit + ', ' + fabric + '. The inside is brushed, so it feels soft like fleece.'],
    heavier ? ['Do you have a heavier hoodie?',
     'Yes. Our ' + heavier.name + ' is ' + gsmOf(heavier) + ' GSM (' + hoodieStyle(heavier).toLowerCase() + ') at ' + range(heavier.rate, heavier.rateMax) + '/pc.'] :
    lighter ? ['What is the difference between ' + gsm + ' GSM and ' + gsmOf(lighter) + ' GSM hoodies?',
     (function () {
       var lc = chartSpan(sizeCharts[lighter.sizeChart], /^chest$/i);
       return gsm + ' GSM is heavier and warmer.' + (drop && chest ? ' Our ' + p.name + ' also has a drop-shoulder cut, chest ' + chest.lo + ' to ' + chest.hi + ' inches' +
         (lc ? ' against ' + lc.lo + ' to ' + lc.hi + ' inches on the ' + lighter.name : '') + '.' : '') +
         ' The ' + lighter.name + ' costs ' + range(lighter.rate, lighter.rateMax) + '/pc.';
     })()] : null,
    (zip || sweat) ? ['Do you have zip hoodies and sweatshirts?',
     (zip ? 'Yes. ' + zip.name + ': ' + gsmOf(zip) + ' GSM with a zip, ' + range(zip.rate, zip.rateMax) + '/pc. ' : '') +
     (sweat ? (zip ? '' : 'Yes. ') + sweat.name + ': ' + gsmOf(sweat) + ' GSM, no hood, ' + range(sweat.rate, sweat.rateMax) + '/pc by colour and size.' : '')] : null,
    ['How do you deliver?', DELIVERY_FAQ],
    ['Can I visit the godown?', GODOWN_FAQ]
  ].filter(Boolean);

  var offers = {
    '@type': 'AggregateOffer', url: url, priceCurrency: 'INR',
    lowPrice: p.rate.toFixed(2), highPrice: p.rateMax.toFixed(2), offerCount: p.colors.length * p.sizes.length,
    itemCondition: 'https://schema.org/NewCondition',
    eligibleQuantity: { '@type': 'QuantitativeValue', minValue: moq, unitCode: 'C62' },
    seller: { '@id': HOST + '/#business' }
  };
  var ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name + ' (blank ' + (drop ? 'drop-shoulder ' : '') + (/non-zipper/i.test(p.description) ? 'pullover ' : '') + 'hoodie)', sku: p.nickname || p.slug,
      description: p.description, material: fabric,
      brand: { '@type': 'Brand', name: 'Sale91' },
      image: images,
      offers: offers
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOST + '/' },
        { '@type': 'ListItem', position: 2, name: 'Buyer guides', item: HOST + '/p/index.html' },
        { '@type': 'ListItem', position: 3, name: g.crumb, item: url }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url: url, name: title, description: desc,
      dateModified: g.updated, isPartOf: { '@id': HOST + '/#website' }, about: { '@id': HOST + '/#business' }
    }
  ];

  var swatches = p.colors.map(function (c, i) {
    return '<li><span class="sw" style="background:' + esc(p.colorCodes[i] || '#ccc') + '"></span>' + esc(c) + '</li>';
  }).join('');
  var gallery = photos.map(function (ph, i) {
    return '<figure><img src="/catalog/images/' + ph[0] + '/' + ph[1] + '.webp" width="600" height="600" alt="' + esc(p.name + ' in ' + ph[2]) + '"' +
      (i < 2 ? '' : ' loading="lazy"') + ' decoding="async"><figcaption>' + esc(ph[2]) + '</figcaption></figure>';
  }).join('');
  var faqHtml = faqs.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('');
  var related = g.related.map(function (r) { return '<li><a href="' + r[0] + '">' + esc(r[1]) + '</a></li>'; }).join('');
  var guideOf = {};
  GUIDES.forEach(function (x) { if (x.out !== g.out) guideOf[x.main] = '/' + x.out; });

  return headHtml(title, desc, url, images[0], ld) +
    topHeader(waText) +
    '<main class="wrap">\n' +
    '<p class="crumbs"><a href="/">Home</a> › <a href="/p/index.html">Buyer guides</a> › ' + esc(g.crumb) + '</p>\n' +
    '<h1>' + esc(g.h1) + '</h1>\n' +
    '<p class="lede">' + esc(lede) + '</p>\n' +
    '<div class="price"><div class="pill"><b>' + esc(price) + '</b><span>bulk, ' + moq + '+ pcs · ' + byColour + ' · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(sample) + '</b><span>one sample piece</span></div>' +
    '<div class="pill"><b>' + p.colors.length + ' colours</b><span>sizes ' + esc(sizeSpan(p.sizes)) + '</span></div></div>\n' +
    '<div class="cta"><a class="btn main" href="' + shop + '">Order on the website</a><a class="btn alt" href="/delhi-stock.html">See live stock</a>' +
    '<a class="btn alt" href="' + WA + waText + '">WhatsApp ' + PHONE_DISPLAY + '</a></div>\n' +
    '<p class="note">Prices and colours on this page come from our live catalogue. Guide updated ' + prettyDate(g.updated) + '.</p>\n' +
    '<div class="gal">' + gallery + '</div>\n' +
    '<h2>Price by colour</h2>\n' + tierTable(p) +
    '<p class="note">Bulk price per piece for ' + moq + ' pieces or more in total, before 5% GST. You can mix any products, colours and sizes.</p>\n' +
    '<h2>Specifications</h2>\n<div class="tbl"><table class="specs">' +
    '<tr><th>Product</th><td>' + esc(p.name) + (p.nickname ? ' (' + esc(p.nickname) + ')' : '') + '</td></tr>' +
    '<tr><th>Fabric</th><td>' + esc(p.description) + '</td></tr>' +
    '<tr><th>Weight</th><td>' + gsm + ' GSM (grams per square metre)</td></tr>' +
    '<tr><th>Style</th><td>' + esc(style) + '</td></tr>' +
    '<tr><th>Sizes</th><td>' + esc(p.sizes.join(', ')) + '</td></tr>' +
    '<tr><th>Bulk price</th><td>' + esc(tierPriceSentence(p)) + ' · GST 5% extra</td></tr>' +
    '<tr><th>Minimum order</th><td>' + moq + ' pieces, mix any products, colours and sizes</td></tr>' +
    '<tr><th>Sample</th><td>1 piece: ' + esc(tierSampleSentence(p)) + ', plus GST</td></tr>' +
    '<tr><th>Ships from</th><td>Our godown in Khanpur, New Delhi · GST bill with every order</td></tr>' +
    '</table></div>\n' +
    '<h2>Colours</h2>\n<ul class="colors">' + swatches + '</ul>\n' +
    '<p class="note">The website shows which colours and sizes are in stock right now.</p>\n' +
    (g.video ? '<p>' + esc(g.video.label) + ' on video:</p><video controls preload="none" playsinline poster="' + g.video.poster + '"><source src="' + g.video.src + '" type="video/mp4"></video>\n' : '') +
    '<h2>Size chart</h2>\n' + sizeChartTable(chart, ': ') +
    '<p class="note">' + (drop ? 'A drop-shoulder hoodie is cut wide on purpose. ' : '') + 'Measure a hoodie you like and compare it with this chart.</p>\n' +
    '<h2>What does ' + gsm + ' GSM brushed loopknit mean?</h2>\n' +
    '<p>GSM is the weight of the fabric in grams per square metre. A higher number means a thicker, heavier fabric. Everyday T-shirts are usually 160–180 GSM, so a ' +
    gsm + ' GSM hoodie is ' + (heaviest ? 'very heavy and warm.' : 'a warm winter weight.') + '</p>\n' +
    '<p>Loopknit has small loops on the inside of the fabric. In brushed loopknit those loops are brushed up, so the inside feels soft like fleece and holds more warmth. ' +
    'This fabric is ' + esc(fabric) + '.</p>\n' +
    (drop ? '<p>In a drop-shoulder hoodie the shoulder seam sits lower, on the upper arm, and the body is cut wider. That gives the relaxed, boxy streetwear look, and the heavy fabric helps it keep that shape.</p>\n' : '') +
    '<h2>Our hoodies and sweatshirts</h2>\n' +
    '<p>All of them in one table. Bulk prices are per piece for ' + moq + '+ pieces, before 5% GST.</p>\n' +
    hoodieCompareTable(list, p.slug) +
    '<h3>Which one should you pick?</h3>\n<ul>' +
    list.map(function (q) {
      var notes = [];
      if (list.every(function (x) { return (gsmOf(x) || 0) <= (gsmOf(q) || 0); })) notes.push('our heaviest');
      if (q === cheapest) notes.push('lowest price');
      var link = guideOf[q.slug] ? ' <a href="' + guideOf[q.slug] + '">Read its buyer guide</a>' : '';
      return '<li><b>' + esc(q.name) + '</b>: ' + gsmOf(q) + ' GSM, ' + esc(hoodieFeatures(q)) + ', ' + esc(range(q.rate, q.rateMax)) + '/pc' +
        (notes.length ? ', ' + notes.join(', ') : '') + '.' + link + '</li>';
    }).join('') +
    '</ul>\n' +
    '<h2>Printing on hoodies</h2>\n<ul>' +
    '<li><b>DTF</b>: works on cotton and cotton-polyester fabric like this one. We print DTF sheets too: <a href="https://dtf.bulkplaintshirt.com/">order DTF prints</a>. They come as a separate parcel from the hoodies.</li>' +
    '<li><b>Screen printing</b>: the thick, smooth outside of the fabric takes front and back prints well.</li>' +
    '<li><b>Embroidery</b>: heavy fabric holds stitches well, good for chest logos.</li>' +
    '</ul>\n<p class="note">Always test your print on one sample piece before a bulk run.</p>\n' +
    '<h2>How to order</h2>\n<ol>' +
    '<li>Open <a href="' + shop + '">' + esc(p.name) + '</a> on bulkplaintshirt.com (same as sale91.com) and pick your colours and sizes.</li>' +
    '<li>Reach ' + moq + ' pieces in total. You can mix products, colours and sizes. For one piece, choose the sample.</li>' +
    '<li>Enter your pincode: the website shows the delivery options and the delivery date for it.</li>' +
    '<li>Pay at checkout. Every order gets a GST bill.</li>' +
    '</ol>\n' +
    deliveryHtml() +
    '<h2>Questions buyers ask</h2>\n' + faqHtml + '\n' +
    '<h2>More guides</h2>\n<ul>' + related + '<li><a href="/catalog/">Full catalogue with live rates</a></li></ul>\n' +
    '</main>\n' +
    footerHtml();
}

// Kids sizes are ages ("3-4 Year", "5-6" ... on the sheet): shown as "3-4 years" here.
function ageOf(size) { return String(size).replace(/\s*years?$/i, ''); }
function agesOf(p) { return p.sizes.map(ageOf); }
function agePriceGroups(p) {
  var t = p.tiers[0], out = [];
  p.sizes.forEach(function (s, i) {
    var pr = t.bulkPrices[i], last = out[out.length - 1];
    if (last && last.price === pr) last.ages.push(ageOf(s)); else out.push({ price: pr, ages: [ageOf(s)] });
  });
  return out;
}
function agePriceSentence(p) {
  return joinAnd(agePriceGroups(p).map(function (gr) { return rs(gr.price) + ' for ' + joinAnd(gr.ages) + ' years'; }));
}

function kidsSizeSpan(q) {
  if (!/year/i.test(q.sizes[0])) return sizeSpan(q.sizes);
  var a = q.sizes.map(ageOf);
  return a[0] + ' to ' + a[a.length - 1] + ' years';
}

function kidsCompareTable(list, mainSlug) {
  var rows = list.map(function (q) {
    var cls = q.slug === mainSlug ? ' class="here"' : '';
    var who = /kids/i.test(q.name) ? 'Kids' : 'Adults';
    var style = /round neck/i.test(q.description) ? 'Round neck T-shirt' : hoodieStyle(q);
    return '<tr' + cls + '><td><a href="/catalog/p/' + q.slug + '/">' + esc(q.name) + '</a></td><td>' + esc(who) + '</td><td>' + (gsmOf(q) || '') + '</td><td>' + esc(style) +
      '</td><td>' + esc(range(q.rate, q.rateMax)) + '/pc</td><td>' + esc(range(q.samplePrice, q.samplePriceMax)) + '</td><td>' + esc(kidsSizeSpan(q)) + '</td></tr>';
  }).join('');
  return '<div class="tbl"><table class="cmp"><tr><th>Product</th><th>For</th><th>GSM</th><th>Style</th><th>Bulk price</th><th>1 sample</th><th>Sizes</th></tr>' + rows + '</table></div>';
}

function renderKidsHoodie(g, p, list, bySlug, sizeCharts) {
  var url = HOST + '/' + g.out;
  var chart = sizeCharts[p.sizeChart];
  var chest = chartSpan(chart, /^chest$/i);
  var len = chartSpan(chart, /^length$/i);
  var gsm = gsmOf(p);
  var fabric = fabricOf(p);
  var knit = knitOf(p);
  var moq = p.moq || 10;
  var sample = range(p.samplePrice, p.samplePriceMax);
  var price = range(p.rate, p.rateMax) + '/pc';
  var shop = '/?tab=' + encodeURIComponent(g.tab);
  var ages = agesOf(p);
  var ageSpan = ages[0] + ' to ' + ages[ages.length - 1] + ' years';
  var colourWord = p.colors.length === 1 ? p.colors[0] : p.colors.length + ' colours';
  var others = list.filter(function (q) { return q.slug !== p.slug; });
  var adult = others.filter(function (q) { return q.slug === 'hoodie-320gsm'; })[0];
  var zip = others.filter(function (q) { return q.slug === 'zip-hoodie'; })[0];
  var tee = others.filter(function (q) { return /round neck/i.test(q.description) && /kids/i.test(q.name); })[0];
  var photos = g._photos;

  var title = 'Kids Hoodies Wholesale India: ' + gsm + ' GSM, ' + ageSpan + ', from ' + rs(p.rate) + '/pc | BulkPlainTshirt.com';
  var desc = 'Blank kids hoodies wholesale: ' + gsm + ' GSM ' + knit + ' (' + fabric + '), brushed inside, pullover with a drawstring hood, ' +
    colourWord + ', sizes ' + ageSpan + '. ' + price + ' + GST for ' + moq + '+ pcs, sample ' + sample + '. Ships from our Delhi godown.';
  var images = photos.map(function (ph) { return HOST + '/catalog/images/' + ph[0] + '/' + ph[1] + '.webp'; });
  var waText = encodeURIComponent(g.wa);
  var lede = 'Blank pullover hoodies for kids aged ' + ageSpan + ', in ' + gsm + ' GSM ' + knit + ', the same fabric as our adult hoodie. ' +
    'Sold wholesale from ' + moq + ' pieces and shipped from our Delhi godown, or buy one sample piece first. The website shows live stock, and when a new lot is on the way you can pre-book it there.';

  var faqs = [
    ['What is the wholesale price of a kids hoodie?',
     'Our ' + p.name + ' is ' + agePriceSentence(p) + ', per piece for ' + moq + ' pieces or more. GST 5% is extra and you get a GST bill.'],
    ['What is the minimum order?',
     moq + ' pieces. You can mix sizes, and other products too, to reach it.'],
    ['Can I buy one piece as a sample first?',
     'Yes. A single sample piece costs ' + sample + ', plus GST, so you can check the fabric and the fit before a bulk order.'],
    ['Which ages and sizes do you have?',
     'Sizes by age: ' + joinAnd(ages) + ' years.' + (chest && len ? ' Chest goes from ' + chest.lo + ' to ' + chest.hi + ' inches and length from ' + len.lo + ' to ' + len.hi +
       ' inches. See the size chart on this page.' : '')],
    ['Which colours are available?',
     (p.colors.length === 1 ? p.colors[0] + ' for now.' : p.colors.length + ' colours: ' + joinAnd(p.colors) + '.') + ' The website shows which sizes are in stock right now.'],
    ['What fabric is it?',
     gsm + ' GSM ' + knit + ', ' + fabric + '. The inside is brushed, so it feels soft like fleece.'],
    adult ? ['Is it the same fabric as your adult hoodie?',
     'Yes. Our ' + adult.name + ' (sizes ' + sizeSpan(adult.sizes) + ', ' + range(adult.rate, adult.rateMax) + '/pc) is the same ' + gsmOf(adult) + ' GSM ' + knit +
       ', so you can sell kids and adult sizes from one range' + (zip ? '. There is also a ' + zip.name + ' for adults at ' + range(zip.rate, zip.rateMax) + '/pc.' : '.')] : null,
    tee ? ['Do you have kids T-shirts too?',
     'Yes. ' + tee.name + ': ' + gsmOf(tee) + ' GSM, ' + tee.colors.length + ' colours, ' + range(tee.rate, tee.rateMax) + '/pc. You can mix them with kids hoodies to reach ' + moq + ' pieces.'] : null,
    ['How do you deliver?', DELIVERY_FAQ],
    ['Can I visit the godown?', GODOWN_FAQ]
  ].filter(Boolean);

  var offers = {
    '@type': 'AggregateOffer', url: url, priceCurrency: 'INR',
    lowPrice: p.rate.toFixed(2), highPrice: p.rateMax.toFixed(2), offerCount: p.colors.length * p.sizes.length,
    itemCondition: 'https://schema.org/NewCondition',
    eligibleQuantity: { '@type': 'QuantitativeValue', minValue: moq, unitCode: 'C62' },
    seller: { '@id': HOST + '/#business' }
  };
  var ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name + ' (blank pullover hoodie for kids)', sku: p.nickname || p.slug,
      description: p.description, material: fabric,
      brand: { '@type': 'Brand', name: 'Sale91' },
      audience: { '@type': 'PeopleAudience', suggestedMinAge: parseInt(ages[0], 10), suggestedMaxAge: parseInt(ages[ages.length - 1].split('-').pop(), 10) },
      image: images,
      offers: offers
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOST + '/' },
        { '@type': 'ListItem', position: 2, name: 'Buyer guides', item: HOST + '/p/index.html' },
        { '@type': 'ListItem', position: 3, name: g.crumb, item: url }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url: url, name: title, description: desc,
      dateModified: g.updated, isPartOf: { '@id': HOST + '/#website' }, about: { '@id': HOST + '/#business' }
    }
  ];

  var gallery = photos.map(function (ph, i) {
    return '<figure><img src="/catalog/images/' + ph[0] + '/' + ph[1] + '.webp" width="600" height="600" alt="' + esc(p.name + ': ' + ph[2]) + '"' +
      (i < 2 ? '' : ' loading="lazy"') + ' decoding="async"><figcaption>' + esc(ph[2]) + '</figcaption></figure>';
  }).join('');
  var ageRows = agePriceGroups(p).map(function (gr) {
    return '<tr><td>' + esc(joinAnd(gr.ages)) + ' years</td><td>' + esc(rs(gr.price)) + '/pc</td></tr>';
  }).join('');
  var faqHtml = faqs.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('');
  var related = g.related.map(function (r) { return '<li><a href="' + r[0] + '">' + esc(r[1]) + '</a></li>'; }).join('');
  var guideOf = {};
  GUIDES.forEach(function (x) { if (x.out !== g.out) guideOf[x.main] = '/' + x.out; });

  return headHtml(title, desc, url, images[0], ld) +
    topHeader(waText) +
    '<main class="wrap">\n' +
    '<p class="crumbs"><a href="/">Home</a> › <a href="/p/index.html">Buyer guides</a> › ' + esc(g.crumb) + '</p>\n' +
    '<h1>' + esc(g.h1) + '</h1>\n' +
    '<p class="lede">' + esc(lede) + '</p>\n' +
    '<div class="price"><div class="pill"><b>' + esc(price) + '</b><span>bulk, ' + moq + '+ pcs · by size · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(sample) + '</b><span>one sample piece</span></div>' +
    '<div class="pill"><b>' + esc(colourWord) + '</b><span>ages ' + esc(ageSpan) + '</span></div></div>\n' +
    '<div class="cta"><a class="btn main" href="' + shop + '">Order on the website</a><a class="btn alt" href="/delhi-stock.html">See live stock</a>' +
    '<a class="btn alt" href="' + WA + waText + '">WhatsApp ' + PHONE_DISPLAY + '</a></div>\n' +
    '<p class="note">Prices and sizes on this page come from our live catalogue. Guide updated ' + prettyDate(g.updated) + '.</p>\n' +
    '<div class="gal">' + gallery + '</div>\n' +
    '<h2>Price by age</h2>\n<div class="tbl"><table class="cmp"><tr><th>Size (age)</th><th>Bulk price per piece</th></tr>' + ageRows + '</table></div>\n' +
    '<p class="note">For ' + moq + ' pieces or more in total, before 5% GST. One sample piece: ' + esc(sample) + '. You can mix sizes and products.</p>\n' +
    '<h2>Specifications</h2>\n<div class="tbl"><table class="specs">' +
    '<tr><th>Product</th><td>' + esc(p.name) + (p.nickname ? ' (' + esc(p.nickname) + ')' : '') + '</td></tr>' +
    '<tr><th>Fabric</th><td>' + esc(p.description) + '</td></tr>' +
    '<tr><th>Weight</th><td>' + gsm + ' GSM (grams per square metre)</td></tr>' +
    '<tr><th>Style</th><td>Pullover hoodie, no zip, drawstring hood</td></tr>' +
    '<tr><th>Colour</th><td>' + esc(joinAnd(p.colors)) + '</td></tr>' +
    '<tr><th>Sizes</th><td>' + esc(ages.join(', ')) + ' years</td></tr>' +
    '<tr><th>Bulk price</th><td>' + esc(agePriceSentence(p)) + ' · GST 5% extra</td></tr>' +
    '<tr><th>Minimum order</th><td>' + moq + ' pieces, mix any sizes and products</td></tr>' +
    '<tr><th>Sample</th><td>1 piece: ' + esc(sample) + ', plus GST</td></tr>' +
    '<tr><th>Ships from</th><td>Our godown in Khanpur, New Delhi · GST bill with every order</td></tr>' +
    '</table></div>\n' +
    (g.video ? '<p>' + esc(g.video.label) + ' on video:</p><video controls preload="none" playsinline poster="' + g.video.poster + '"><source src="' + g.video.src + '" type="video/mp4"></video>\n' : '') +
    '<h2>Size chart by age</h2>\n' + sizeChartTable(chart, ': ') +
    '<p class="note">Chest is measured all round. Children of the same age differ in size, so compare the chest and length with a hoodie that fits the child.</p>\n' +
    '<h2>What does ' + gsm + ' GSM brushed loopknit mean?</h2>\n' +
    '<p>GSM is the weight of the fabric in grams per square metre. A higher number means a thicker, heavier fabric. Everyday T-shirts are usually 160–180 GSM, so a ' +
    gsm + ' GSM hoodie is a warm winter weight.</p>\n' +
    '<p>Loopknit has small loops on the inside of the fabric. In brushed loopknit those loops are brushed up, so the inside feels soft like fleece and holds more warmth. ' +
    'This fabric is ' + esc(fabric) + '.</p>\n' +
    '<h2>Kids hoodie, adult hoodies and kids T-shirts</h2>\n' +
    '<p>Bulk prices are per piece for ' + moq + '+ pieces, before 5% GST.</p>\n' +
    kidsCompareTable(list, p.slug) +
    '<ul>' + others.map(function (q) {
      var link = guideOf[q.slug] ? ' <a href="' + guideOf[q.slug] + '">Read its buyer guide</a>' : '';
      return '<li><b>' + esc(q.name) + '</b>: ' + gsmOf(q) + ' GSM, ' + esc(/round neck/i.test(q.description) ? 'kids round neck T-shirt' : hoodieFeatures(q)) + ', ' +
        esc(range(q.rate, q.rateMax)) + '/pc, sizes ' + esc(sizeSpan(q.sizes)) + '.' + link + '</li>';
    }).join('') + '</ul>\n' +
    '<h2>Printing on kids hoodies</h2>\n<ul>' +
    '<li><b>DTF</b>: works on cotton and cotton-polyester fabric like this one. We print DTF sheets too: <a href="https://dtf.bulkplaintshirt.com/">order DTF prints</a>. They come as a separate parcel from the hoodies.</li>' +
    '<li><b>Screen printing</b>: the thick, smooth outside of the fabric takes front and back prints well.</li>' +
    '<li><b>Embroidery</b>: heavy fabric holds stitches well, good for small chest logos and names.</li>' +
    '</ul>\n<p class="note">Kids sizes have a smaller print area, so size your design for the chest. Always test your print on one sample piece before a bulk run.</p>\n' +
    '<h2>How to order</h2>\n<ol>' +
    '<li>Open <a href="' + shop + '">' + esc(p.name) + '</a> on bulkplaintshirt.com (same as sale91.com) and pick the sizes.</li>' +
    '<li>Reach ' + moq + ' pieces in total. You can mix sizes and products. For one piece, choose the sample.</li>' +
    '<li>If a size is sold out and a new lot is on the way, the website offers pre-booking with the day it reaches our godown.</li>' +
    '<li>Enter your pincode: the website shows the delivery options and the delivery date for it.</li>' +
    '<li>Pay at checkout. Every order gets a GST bill.</li>' +
    '</ol>\n' +
    deliveryHtml() +
    '<h2>Questions buyers ask</h2>\n' + faqHtml + '\n' +
    '<h2>More guides</h2>\n<ul>' + related + '<li><a href="/catalog/">Full catalogue with live rates</a></li></ul>\n' +
    '</main>\n' +
    footerHtml();
}

function acidFaqs(p, bySlug, chest, len) {
  var plain = bySlug['oversize-240gsm'];
  var moq = p.moq || 10;
  return [
    ['What is the wholesale price of an acid wash T-shirt?',
     'Our ' + p.name + ' is ' + rs(p.rate) + ' per piece for ' + moq + ' pieces or more' +
     (sameAllSizes(p) ? ', the same for every size and colour' : ' (' + priceLine(p) + ')') + '. GST 5% is extra and every order gets a GST bill.'],
    ['What is the minimum order?',
     moq + ' pieces. You can mix acid wash colours and sizes, and other products too, to reach it.'],
    ['Can I buy one acid wash T-shirt as a sample?',
     'Yes. One sample piece costs ' + range(p.samplePrice, p.samplePriceMax) + ' plus GST. Check the fabric, the wash look and your print on it before a bulk order.'],
    ['Which colours are available?',
     p.colors.length + ' colours: ' + p.colors.join(', ') + '. The website shows which colours and sizes are in stock right now.'],
    ['Do you have black acid wash T-shirts?',
     p.colors.indexOf('Black') >= 0 ? 'Yes. Black acid wash is one of the ' + p.colors.length + ' colours, at ' + priceLine(p) + ' for ' + moq + '+ pieces. Washed black looks charcoal grey with a marbled pattern.' : ''],
    ['Which sizes do you have, and how big is the fit?',
     'Sizes ' + p.sizes.join(', ') + '. It is an oversized, drop-shoulder fit' + (chest[0] ? ': chest ' + chest[0] + ' to ' + chest[1] + ' inches and length ' + len[0] + ' to ' + len[1] + ' inches from S to XXL' : '') + '. See the size chart on this page.'],
    ['What fabric and GSM is it?',
     '240 GSM. Our catalogue lists it as: ' + p.description + '.'],
    ['Does acid wash fade after washing?',
     'Yes, the acid look gets lighter with washing. Acid wash is a finish on the surface, and the acid-wash makers say it usually starts getting lighter after about 4 to 5 washes. That is normal for acid wash. Hand wash it and do not rub it hard.'],
    ['Will every piece look the same?',
     'No. Acid washing marks every T-shirt a little differently, so the pattern changes from piece to piece, and light lines or patches from the wash are part of the finish. If your customer needs every piece identical, choose a plain T-shirt.'],
    ['Can I print on acid wash T-shirts?',
     'Yes. DTF works on every colour. Screen printing and embroidery also work; bold, solid designs read best on the marbled surface. Always test your design on one sample piece first.'],
    ['Do you have a plain (not acid wash) version?',
     plain ? 'Yes: ' + plain.name + ', the same 240 GSM oversized drop-shoulder T-shirt without the wash, in ' + plain.colors.length + ' colours at ' + priceLine(plain) + '.' : ''],
    ['How do you deliver?', DELIVERY_FAQ],
    ['Can I visit the godown?', GODOWN_FAQ]
  ].filter(function (x) { return x[1]; });
}

function renderAcid(g, p, list, bySlug, sizeCharts) {
  var url = HOST + '/' + g.out;
  var moq = p.moq || 10;
  var chart = sizeCharts[p.sizeChart];
  var chestRow = chart && chart.rows.filter(function (r) { return /chest/i.test(r.label); })[0];
  var lenRow = chart && chart.rows.filter(function (r) { return /length/i.test(r.label) && !/sleeve/i.test(r.label); })[0];
  var chest = chestRow ? [chestRow.values[0], chestRow.values[chestRow.values.length - 1]] : ['', ''];
  var len = lenRow ? [lenRow.values[0], lenRow.values[lenRow.values.length - 1]] : ['', ''];
  var gsm = gsmOf(p) || 240;
  var plain = bySlug['oversize-240gsm'];
  var shop = '/?tab=' + encodeURIComponent(g.tab);

  var title = 'Acid Wash T-Shirts Wholesale India: ' + gsm + ' GSM Oversized, ' + rs(p.rate) + '/pc, ' + p.colors.length + ' Colours | BulkPlainTshirt.com';
  var desc = 'Acid wash T-shirts wholesale: ' + gsm + ' GSM oversized drop-shoulder, 100% cotton French terry, ' + p.colors.length + ' colours incl. black, sizes ' +
    sizeSpan(p.sizes) + '. ' + rs(p.rate) + '/pc + GST for ' + moq + '+ pcs, sample ' + rs(p.samplePrice) + '. Ships from our Delhi godown.';
  var imgBase = '/catalog/images/' + p.slug + '/';
  var images = g.photos.map(function (ph) { return HOST + imgBase + ph[0] + '.webp'; });
  var faqs = acidFaqs(p, bySlug, chest, len);
  var waText = encodeURIComponent(g.wa);

  var ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product',
      name: 'Acid Wash Oversized T-Shirt ' + gsm + ' GSM (blank)', sku: p.nickname || p.slug,
      description: p.description, material: '100% Cotton',
      brand: { '@type': 'Brand', name: 'Sale91' },
      color: p.colors.join(', '),
      image: images,
      offers: {
        '@type': 'Offer', url: url, priceCurrency: 'INR', price: p.rate.toFixed(2),
        availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
        eligibleQuantity: { '@type': 'QuantitativeValue', minValue: moq, unitCode: 'C62' },
        priceSpecification: { '@type': 'UnitPriceSpecification', price: p.rate.toFixed(2), priceCurrency: 'INR', valueAddedTaxIncluded: false },
        seller: { '@id': HOST + '/#business' }
      }
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOST + '/' },
        { '@type': 'ListItem', position: 2, name: 'Buyer guides', item: HOST + '/p/index.html' },
        { '@type': 'ListItem', position: 3, name: g.crumb, item: url }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url: url, name: title, description: desc,
      dateModified: g.updated, isPartOf: { '@id': HOST + '/#website' }, about: { '@id': HOST + '/#business' }
    }
  ];

  var swatches = p.colors.map(function (c, i) {
    return '<li><span class="sw" style="background:' + esc(p.colorCodes[i] || '#ccc') + '"></span>' + esc(c) + '</li>';
  }).join('');
  var gallery = g.photos.map(function (ph, i) {
    return '<figure><img src="' + imgBase + ph[0] + '.webp" width="600" height="600" alt="' + esc('Acid wash oversized T-shirt, ' + ph[1].toLowerCase()) + '"' +
      (i < 2 ? '' : ' loading="lazy"') + ' decoding="async"><figcaption>' + esc(ph[1]) + '</figcaption></figure>';
  }).join('');
  var faqHtml = faqs.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('');
  var related = g.related.map(function (r) { return '<li><a href="' + r[0] + '">' + esc(r[1]) + '</a></li>'; }).join('');

  return headHtml(title, desc, url, images[0], ld) +
    topHeader(waText) +
    '<main class="wrap">\n' +
    '<p class="crumbs"><a href="/">Home</a> › <a href="/p/index.html">Buyer guides</a> › ' + esc(g.crumb) + '</p>\n' +
    '<h1>Acid Wash T-Shirts Wholesale in India: ' + gsm + ' GSM Oversized</h1>\n' +
    '<p class="lede">Blank acid wash T-shirts in heavyweight ' + gsm + ' GSM cotton, oversized drop-shoulder fit, in ' + p.colors.length +
    ' colours, shipped from our Delhi godown. Buy from ' + moq + ' pieces, or one sample piece first; the website shows live stock.</p>\n' +
    '<div class="price"><div class="pill"><b>' + esc(priceLine(p)) + '</b><span>bulk, ' + moq + '+ pcs · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(range(p.samplePrice, p.samplePriceMax)) + '</b><span>one sample piece</span></div>' +
    '<div class="pill"><b>' + p.colors.length + ' colours</b><span>sizes ' + esc(sizeSpan(p.sizes)) + '</span></div></div>\n' +
    '<div class="cta"><a class="btn main" href="' + shop + '">Order on the website</a><a class="btn alt" href="/delhi-stock.html">See live stock</a>' +
    '<a class="btn alt" href="' + WA + waText + '">WhatsApp ' + PHONE_DISPLAY + '</a></div>\n' +
    '<p class="note">Prices and colours on this page come from our live catalogue. Guide updated ' + prettyDate(g.updated) + '.</p>\n' +
    '<div class="gal">' + gallery + '</div>\n' +
    '<h2>Specifications</h2>\n<div class="tbl"><table class="specs">' +
    '<tr><th>Product</th><td>' + esc(p.name) + ' (' + esc(p.nickname || '') + ')</td></tr>' +
    '<tr><th>Fabric</th><td>' + esc(p.description) + '</td></tr>' +
    '<tr><th>Weight</th><td>' + gsm + ' GSM (grams per square metre)</td></tr>' +
    '<tr><th>Finish</th><td>Acid wash: a marbled, washed-out look, different on every piece</td></tr>' +
    '<tr><th>Fit</th><td>Oversized, drop shoulder</td></tr>' +
    '<tr><th>Sizes</th><td>' + esc(p.sizes.join(', ')) + '</td></tr>' +
    '<tr><th>Colours</th><td>' + esc(p.colors.join(', ')) + '</td></tr>' +
    '<tr><th>Bulk price</th><td>' + esc(priceLine(p)) + (sameAllSizes(p) ? ', same for every size and colour' : '') + ' · GST 5% extra</td></tr>' +
    '<tr><th>Minimum order</th><td>' + moq + ' pieces · mix any products, colours and sizes</td></tr>' +
    '<tr><th>Sample</th><td>1 piece for ' + esc(range(p.samplePrice, p.samplePriceMax)) + ' + GST</td></tr>' +
    '<tr><th>Ships from</th><td>Our godown in Khanpur, New Delhi · GST bill with every order</td></tr>' +
    '</table></div>\n' +
    costTable(p) +
    '<h2>Colours</h2>\n<ul class="colors">' + swatches + '</ul>\n' +
    '<p>Acid washing takes colour off the surface unevenly, so each colour comes out as a lighter, marbled version of itself. Black, for example, turns a washed charcoal grey.</p>\n' +
    (g.video ? '<p>' + esc(g.video.label) + ' on video:</p><video controls preload="none" playsinline poster="' + g.video.poster + '"><source src="' + g.video.src + '" type="video/mp4"></video>\n' : '') +
    '<h2>Size chart</h2>\n' + sizeChartTable(chart, ': ') +
    '<p class="note">Oversized drop-shoulder T-shirts are cut wide on purpose. Measure a T-shirt you like and compare it with this chart.</p>\n' +
    '<h2>What is acid wash?</h2>\n' +
    '<p>Acid wash is a finish given to a garment after it is made. The T-shirts are usually tumbled with pumice stones soaked in a bleaching agent. ' +
    'Where the stones touch the fabric they take colour off, so the T-shirt comes out with a marbled, washed-out, vintage look. ' +
    'Because the stones touch every piece differently, no two acid wash T-shirts look exactly the same.</p>\n' +
    '<h3>Acid wash, stone wash and bio-wash</h3>\n<ul>' +
    '<li><b>Stone wash</b>: tumbled with pumice stones only. The fade is softer and more even.</li>' +
    '<li><b>Acid wash</b>: the stones carry a bleaching agent, so the fade is stronger and patchy, with a marbled pattern. It is also called a snow wash or moon wash.</li>' +
    '<li><b>Bio-wash (enzyme wash)</b>: an enzyme wash that takes off loose fibres on the surface, so the fabric feels soft and smooth. It does not fade the colour. Our acid wash fabric is also bio-washed.</li>' +
    '</ul>\n' +
    '<h2>Why buyers stock acid wash T-shirts</h2>\n<ul>' +
    '<li><b>A ready-made vintage look.</b> The wash gives a plain T-shirt the worn-in streetwear look buyers pay more for, with no extra work from you.</li>' +
    '<li><b>One of a kind.</b> Every piece has its own pattern, which suits small drops and limited runs.</li>' +
    '<li><b>A good base for simple designs.</b> A small chest logo, a back print or a one-line text looks finished on the washed surface.</li>' +
    '<li><b>Heavyweight and oversized.</b> ' + gsm + ' GSM and the drop-shoulder cut give the boxy, premium feel streetwear buyers expect.</li>' +
    '</ul>\n' +
    '<h2>Black acid wash</h2>\n' +
    '<p>Black is the colour most people search for in acid wash. Washed black does not stay jet black: it turns a charcoal grey with darker and lighter patches, the classic vintage band-T-shirt look. ' +
    'White and light prints stand out well on it. If you want a solid, deep black instead, choose the plain ' + (plain ? '<a href="/p/Dropshoulders.html">' + esc(plain.name) + '</a> (' + esc(priceLine(plain)) + ')' : '240 GSM oversized T-shirt') + '.</p>\n' +
    (function () {
      var sp = function (c, re) {
        var r = c && c.rows.filter(function (x) { return re.test(x.label); })[0];
        return r ? [Math.min.apply(null, r.values), Math.max.apply(null, r.values)] : null;
      };
      var rn = sizeCharts.roundneck;
      var oc = sp(chart, /^chest$/i), osh = sp(chart, /^shoulder$/i), ol = sp(chart, /^length$/i);
      var rc = sp(rn, /^chest$/i), rsh = sp(rn, /^shoulder$/i);
      if (!(oc && osh && ol && rc && rsh)) return '';
      var r = function (a) { return a[0] + '–' + a[1] + ' in'; };
      return '<h2>Oversized fit: chest, shoulder and length</h2>\n' +
        '<p>' + esc(p.name) + ' is cut oversized, with a dropped shoulder: the shoulder seam sits down on the upper arm, not on the shoulder bone. ' +
        'Across sizes ' + esc(sizeSpan(chart.sizes)) + ' the chest measures ' + r(oc) + ', the shoulder ' + r(osh) + ' and the length ' + r(ol) + '.</p>\n' +
        '<p>Our regular-fit round neck T-shirts measure ' + r(rc) + ' at the chest and ' + r(rsh) + ' at the shoulder. ' +
        'So the oversized cut is wider in the body and much wider across the shoulder, while the length grows only a little. That is what gives acid wash its boxy streetwear shape.</p>\n' +
        '<p>To pick a size, measure a T-shirt your customer already likes, laid flat: chest from armpit to armpit, times two, and length from the top of the shoulder to the hem. Then choose the closest size in the chart above.</p>\n';
    })() +
    '<h2>Unisex fit</h2>\n' +
    '<p>The oversized, drop-shoulder cut is meant to sit loose, so the same T-shirt works for men and women. For a looser or closer look, go one size up or down. ' +
    'Use the chest and length in the size chart to choose.</p>\n' +
    '<h2>Fabric: ' + gsm + ' GSM French terry</h2>\n' +
    '<p>Our catalogue lists it as: ' + esc(p.description) + '. French terry, also called loopknit, has small loops on the inside and a smooth face on the outside. ' +
    'The loops give the T-shirt its weight and body, and the smooth outside takes the wash and your print. GSM is the weight of the fabric in grams per square metre: everyday T-shirts are about 160 to 180 GSM, so ' +
    gsm + ' GSM is a heavyweight T-shirt.</p>\n' +
    '<h2>' + esc(p.name) + ' and our other oversized T-shirts</h2>\n' +
    '<p>All our oversized T-shirts in one table. Bulk prices are per piece for ' + moq + '+ pieces, before 5% GST.</p>\n' +
    compareTable(list, p.slug) +
    (plain ? '<h2>Acid wash or plain ' + gsm + ' GSM: which to stock?</h2>\n' +
      '<div class="tbl"><table><tr><th></th><th>' + esc(p.name) + '</th><th>' + esc(plain.name) + '</th></tr>' +
      '<tr><th>Look</th><td>Washed, marbled, vintage; every piece a little different</td><td>Solid, even colour; every piece the same</td></tr>' +
      '<tr><th>After washing</th><td>The acid look gets lighter, usually after about 4 to 5 washes</td><td>Stays a plain T-shirt</td></tr>' +
      '<tr><th>Bulk price</th><td>' + esc(priceLine(p)) + '</td><td>' + esc(priceLine(plain)) + '</td></tr>' +
      '<tr><th>Sample</th><td>' + esc(range(p.samplePrice, p.samplePriceMax)) + '</td><td>' + esc(range(plain.samplePrice, plain.samplePriceMax)) + '</td></tr>' +
      '<tr><th>Colours</th><td>' + p.colors.length + '</td><td>' + plain.colors.length + '</td></tr>' +
      '<tr><th>Sizes</th><td>' + esc(sizeSpan(p.sizes)) + '</td><td>' + esc(sizeSpan(plain.sizes)) + '</td></tr>' +
      '</table></div>\n' +
      '<p>Pick acid wash when the look itself is what you sell: vintage drops, band and event merchandise, streetwear with small prints. ' +
      'Pick the plain ' + gsm + ' GSM T-shirt when you need the same colour on every piece, many colours, or big full-colour prints. ' +
      'You can also stock both: the fit and the weight are the same, so one size chart works for both. ' +
      '<a href="/p/Dropshoulders.html">Read the 240 GSM buyer guide</a>.</p>\n' : '') +
    '<h2>Printing on acid wash T-shirts</h2>\n<ul>' +
    '<li><b>DTF</b>: works on every colour, because the transfer carries its own white base. We print DTF sheets too: <a href="https://dtf.bulkplaintshirt.com/">order DTF prints</a>. They come as a separate parcel from the T-shirts.</li>' +
    '<li><b>Screen printing</b>: works well. Thick, solid ink covers the marbled surface; thin or light ink lets the pattern show through, which some designs use on purpose.</li>' +
    '<li><b>DTG</b>: possible, but these are dark, washed colours, so they need a pre-treatment and a white base first. Test it on a sample.</li>' +
    '<li><b>Embroidery</b>: the heavy terry fabric holds stitches well, good for small chest logos.</li>' +
    '</ul>\n<p class="note">Bold, simple designs read best on a washed surface. Always test your print on one sample piece before a bulk run.</p>\n' +
    '<h2>What to expect after washing</h2>\n' +
    '<p>Acid wash is a finish on the surface of the fabric, not a dye. So:</p>\n<ul>' +
    '<li>The acid look gets lighter with washing. The acid-wash makers say it usually starts getting lighter after about 4 to 5 washes. That is normal for acid wash.</li>' +
    '<li>Light lines or patches left by the wash are part of the finish, not a fault.</li>' +
    '<li>Every piece looks a little different from the next.</li>' +
    '</ul>\n<p>Tell your customers how to wash it:</p>\n<ul>' +
    '<li>Hand wash.</li>' +
    '<li>Keep the wash short, with no long soaking.</li>' +
    '<li>Do not rub it hard.</li>' +
    '</ul>\n<p>If your customers need a colour that stays the same wash after wash, choose a plain T-shirt instead' + (plain ? ', like our <a href="/p/Dropshoulders.html">' + esc(plain.name) + '</a>' : '') + '.</p>\n' +
    '<h2>Who buys acid wash T-shirts</h2>\n<ul>' +
    '<li><b>Streetwear and clothing brands</b> that sell vintage-look oversized T-shirts under their own name.</li>' +
    '<li><b>Printing businesses</b> doing DTF, screen print or embroidery for their customers.</li>' +
    '<li><b>Online sellers</b> on their own website, Instagram or marketplaces. We also ship <a href="/p/dropshipping.html">drop-shipping orders</a> straight to your customer.</li>' +
    '<li><b>College fests, bands and events</b> that want merchandise with a vintage look.</li>' +
    '</ul>\n' +
    '<h2>How to check an acid wash blank before a bulk order</h2>\n<ul>' +
    '<li>Order one sample piece first: it costs ' + esc(range(p.samplePrice, p.samplePriceMax)) + ' + GST.</li>' +
    '<li>Look at the wash in daylight, front and back, and compare it with the photos and the video on this page.</li>' +
    '<li>Feel both sides: smooth outside, small loops inside.</li>' +
    '<li>Stretch the neck rib and let go: it should spring back flat.</li>' +
    '<li>Print your real design on it before you print the whole run.</li>' +
    '<li>Wash it once by hand and see how the look changes, so you know what to tell your customers.</li>' +
    '</ul>\n' +
    '<h2>Mistakes to avoid</h2>\n<ul>' +
    '<li><b>Promising identical pieces.</b> The wash pattern changes from piece to piece. Show your customers that it is part of the look.</li>' +
    '<li><b>Promising a colour that never changes.</b> The acid look gets lighter with washing. Say so on your listing.</li>' +
    '<li><b>Skipping the sample.</b> One piece tells you more about the wash, the fit and your print than any photo.</li>' +
    '<li><b>Promising colours before checking stock.</b> Check the <a href="/delhi-stock.html">live stock</a> for every colour and size before you take your customer\'s order.</li>' +
    '</ul>\n' +
    '<h2>How to order acid wash T-shirts</h2>\n<ol>' +
    '<li>Open <a href="' + shop + '">' + esc(p.name) + '</a> on bulkplaintshirt.com (same as sale91.com) and pick your colours and sizes.</li>' +
    '<li>Reach ' + moq + ' pieces in total. You can mix colours, sizes and other products. For one piece, choose the sample.</li>' +
    '<li>Enter your pincode: the website shows the delivery options and the delivery date for it.</li>' +
    '<li>Pay at checkout. Every order gets a GST bill.</li>' +
    '</ol>\n' +
    deliveryHtml() +
    '<h2>Questions buyers ask</h2>\n' + faqHtml + '\n' +
    '<h2>More guides</h2>\n<ul>' + related + '<li><a href="/catalog/">Full catalogue with live rates</a></li></ul>\n' +
    '</main>\n' +
    footerHtml();
}

function os260Faqs(g, p, bySlug, chart) {
  var moq = p.moq || 10;
  var t = p.tiers[0];
  var by = p.sizes.map(function (sz, i) { return sz + ' ' + rs(t.bulkPrices[i]); }).join(', ');
  var chest = chartSpan(chart, /^chest$/i), len = chartSpan(chart, /^length$/i);
  var s240 = bySlug['oversize-240gsm'], light = bySlug['oversize-180gsm'], mid = bySlug['oversize-210gsm'];
  return [
    ['What is the wholesale price of a 260 GSM T-shirt?',
     'Our ' + p.name + ' oversized T-shirt is priced by size, per piece for ' + moq + ' pieces or more: ' + by + '. GST 5% is extra and you get a GST bill.'],
    ['What is the minimum order?',
     moq + ' pieces. You can mix any products, colours and sizes to reach it.'],
    ['Can I buy one piece as a sample first?',
     'Yes. One sample piece in any size costs ' + range(p.samplePrice, p.samplePriceMax) + ' plus GST, so you can feel the fabric and test your print before a bulk order.'],
    ['Which colours are available in 260 GSM?',
     joinAnd(p.colors) + '. The website shows which sizes are in stock right now.'],
    ['Which sizes do you have?',
     p.sizes.length + ' sizes: ' + p.sizes.join(', ') + '.' + (chest && len ? ' Chest goes from ' + chest.lo + ' to ' + chest.hi + ' inches and length from ' + len.lo + ' to ' + len.hi + ' inches. See the size chart on this page.' : '')],
    ['What fabric is it?',
     p.description + '.'],
    ['What is a moon patch?',
     'A half-moon shaped piece of fabric sewn inside the back of the neck, just under the size label. It covers the neck seam, so the inside looks clean and finished. It is a detail you usually see on premium streetwear T-shirts.'],
    s240 ? ['What is the difference between 260 GSM and 240 GSM?',
     '260 GSM is about ' + Math.round((260 - 240) / 240 * 100) + '% heavier per square metre, has the moon patch and comes in ' + sizeSpan(p.sizes) + ', priced by size (' + range(p.rate, p.rateMax) + '/pc). ' +
     'Our ' + s240.name + ' costs ' + priceLine(s240) + ' for every size and comes in ' + s240.colors.length + ' colours, sizes ' + sizeSpan(s240.sizes) + '.'] : null,
    light && mid ? ['Is 260 GSM too warm for summer?',
     'It is our heaviest oversized T-shirt, so it is warmer than a regular one. For peak summer, buyers also pick our ' + light.name + ' (' + priceLine(light) + ') or ' + mid.name + ' (' + priceLine(mid) + ').'] : null,
    ['Is there a discount for full cartons?',
     'Yes. A carton of 260 GSM T-shirts is ' + g.carton + ' pieces. When every size of a colour in your order is a multiple of ' + g.carton + ', the website takes a per-piece discount off by itself at checkout.'],
    ['How do you deliver?', DELIVERY_FAQ],
    ['Can I visit the godown?', GODOWN_FAQ]
  ].filter(Boolean);
}

function renderOs260(g, p, list, bySlug, sizeCharts) {
  var url = HOST + '/' + g.out;
  var moq = p.moq || 10;
  var chart = sizeCharts[p.sizeChart];
  var gsm = gsmOf(p) || 260;
  var t = p.tiers[0];
  var shop = '/?tab=' + encodeURIComponent(g.tab);
  var s240 = bySlug['oversize-240gsm'], light = bySlug['oversize-180gsm'], mid = bySlug['oversize-210gsm'], acid = bySlug['acidwash-oversize'];
  var widest = list.every(function (q) { return q.sizes.length <= p.sizes.length; });
  var price = range(p.rate, p.rateMax) + '/pc';
  var sample = range(p.samplePrice, p.samplePriceMax);

  var title = gsm + ' GSM Oversized T-Shirts Wholesale India: ' + price + ', ' + joinAnd(p.colors) + ' | BulkPlainTshirt.com';
  var desc = gsm + ' GSM oversized drop-shoulder T-shirts wholesale: heavyweight terry loopknit, 100% cotton, bio-washed, with a moon patch. ' +
    joinAnd(p.colors) + ', sizes ' + sizeSpan(p.sizes) + '. ' + price + ' + GST for ' + moq + '+ pcs by size, sample ' + sample + '. Ships from our Delhi godown.';
  var imgBase = '/catalog/images/' + p.slug + '/';
  var images = g.photos.map(function (ph) { return HOST + imgBase + ph[0] + '.webp'; });
  var faqs = os260Faqs(g, p, bySlug, chart);
  var waText = encodeURIComponent(g.wa);

  var ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name + ' Oversized Drop-Shoulder T-Shirt (blank)', sku: p.nickname || p.slug,
      description: p.description, material: '100% Cotton',
      brand: { '@type': 'Brand', name: 'Sale91' },
      color: p.colors.join(', '),
      image: images,
      offers: {
        '@type': 'AggregateOffer', url: url, priceCurrency: 'INR',
        lowPrice: p.rate.toFixed(2), highPrice: p.rateMax.toFixed(2), offerCount: p.colors.length * p.sizes.length,
        itemCondition: 'https://schema.org/NewCondition',
        eligibleQuantity: { '@type': 'QuantitativeValue', minValue: moq, unitCode: 'C62' },
        seller: { '@id': HOST + '/#business' }
      }
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOST + '/' },
        { '@type': 'ListItem', position: 2, name: 'Buyer guides', item: HOST + '/p/index.html' },
        { '@type': 'ListItem', position: 3, name: g.crumb, item: url }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url: url, name: title, description: desc,
      dateModified: g.updated, isPartOf: { '@id': HOST + '/#website' }, about: { '@id': HOST + '/#business' }
    }
  ];

  var chestRow = chart && chart.rows.filter(function (r) { return /^chest$/i.test(r.label); })[0];
  var lenRow = chart && chart.rows.filter(function (r) { return /^length$/i.test(r.label); })[0];
  var sizeRows = p.sizes.map(function (sz, i) {
    var pr = t.bulkPrices[i];
    return '<tr><th>' + esc(sz) + '</th><td>' + rs(pr) + '</td><td>' + inr(pr * 1.05) + '</td>' +
      (chestRow ? '<td>' + chestRow.values[i] + '"</td>' : '') + (lenRow ? '<td>' + lenRow.values[i] + '"</td>' : '') + '</tr>';
  }).join('');
  var priceTable = '<div class="tbl"><table><tr><th>Size</th><th>Per piece</th><th>With 5% GST</th>' +
    (chestRow ? '<th>Chest</th>' : '') + (lenRow ? '<th>Length</th>' : '') + '</tr>' + sizeRows + '</table></div>';

  var vs240 = '';
  if (s240) {
    var both = p.sizes.filter(function (sz) { return s240.sizes.indexOf(sz) >= 0; });
    var p240 = s240.tiers[0];
    vs240 = '<div class="tbl"><table><tr><th>Size</th><th>' + esc(s240.name) + '</th><th>' + esc(p.name) + '</th><th>Difference</th></tr>' +
      both.map(function (sz) {
        var a = p240.bulkPrices[s240.sizes.indexOf(sz)], b = t.bulkPrices[p.sizes.indexOf(sz)], d = b - a;
        return '<tr><th>' + esc(sz) + '</th><td>' + rs(a) + '</td><td>' + rs(b) + '</td><td>' + (d === 0 ? 'same' : (d > 0 ? '+' : '−') + rs(Math.abs(d))) + '</td></tr>';
      }).join('') + '</table></div>\n' +
      '<p>Only ' + esc(p.name) + ' has ' + esc(joinAnd(p.sizes.filter(function (sz) { return s240.sizes.indexOf(sz) < 0; }))) + '. ' +
      'Prices are per piece for ' + moq + '+ pieces, before 5% GST.</p>\n';
  }

  var swatches = p.colors.map(function (c, i) {
    return '<li><span class="sw" style="background:' + esc(p.colorCodes[i] || '#ccc') + '"></span>' + esc(c) + '</li>';
  }).join('');
  var gallery = g.photos.map(function (ph, i) {
    return '<figure><img src="' + imgBase + ph[0] + '.webp" width="600" height="600" alt="' + esc(p.name + ' oversized T-shirt: ' + ph[1]) + '"' +
      (i < 2 ? '' : ' loading="lazy"') + ' decoding="async"><figcaption>' + esc(ph[1]) + '</figcaption></figure>';
  }).join('');
  var faqHtml = faqs.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('');
  var related = g.related.map(function (r) { return '<li><a href="' + r[0] + '">' + esc(r[1]) + '</a></li>'; }).join('');

  return headHtml(title, desc, url, images[0], ld) +
    topHeader(waText) +
    '<main class="wrap">\n' +
    '<p class="crumbs"><a href="/">Home</a> › <a href="/p/index.html">Buyer guides</a> › ' + esc(g.crumb) + '</p>\n' +
    '<h1>' + gsm + ' GSM Oversized T-Shirts: Wholesale in India</h1>\n' +
    '<p class="lede">Our heaviest blank oversized T-shirt: ' + gsm + ' GSM terry loopknit, 100% cotton, bio-washed, with a drop shoulder and a moon patch inside the neck. ' +
    'In ' + esc(joinAnd(p.colors)) + ', sizes ' + esc(sizeSpan(p.sizes)) + ', shipped from our Delhi godown. Buy from ' + moq + ' pieces, or one sample piece first; the website shows live stock.</p>\n' +
    '<div class="price"><div class="pill"><b>' + esc(price) + '</b><span>bulk by size, ' + moq + '+ pcs · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(sample) + '</b><span>one sample piece, any size</span></div>' +
    '<div class="pill"><b>' + esc(joinAnd(p.colors)) + '</b><span>sizes ' + esc(sizeSpan(p.sizes)) + '</span></div></div>\n' +
    '<div class="cta"><a class="btn main" href="' + shop + '">Order on the website</a><a class="btn alt" href="/delhi-stock.html">See live stock</a>' +
    '<a class="btn alt" href="' + WA + waText + '">WhatsApp ' + PHONE_DISPLAY + '</a></div>\n' +
    '<p class="note">Prices, colours and sizes on this page come from our live catalogue. Guide updated ' + prettyDate(g.updated) + '.</p>\n' +
    '<div class="gal">' + gallery + '</div>\n' +
    '<h2>Specifications</h2>\n<div class="tbl"><table class="specs">' +
    '<tr><th>Product</th><td>' + esc(p.name) + ' (' + esc(p.nickname || '') + ')</td></tr>' +
    '<tr><th>Fabric</th><td>' + esc(p.description) + '</td></tr>' +
    '<tr><th>Weight</th><td>' + gsm + ' GSM (grams per square metre)</td></tr>' +
    '<tr><th>Fit</th><td>Oversized, drop shoulder</td></tr>' +
    '<tr><th>Neck</th><td>Rib collar, moon patch inside the back neck</td></tr>' +
    '<tr><th>Colours</th><td>' + esc(joinAnd(p.colors)) + '</td></tr>' +
    '<tr><th>Sizes</th><td>' + esc(p.sizes.join(', ')) + '</td></tr>' +
    '<tr><th>Bulk price</th><td>' + esc(price) + ' by size · GST 5% extra</td></tr>' +
    '<tr><th>Minimum order</th><td>' + moq + ' pieces · mix any products, colours and sizes</td></tr>' +
    '<tr><th>Sample</th><td>1 piece for ' + esc(sample) + ' + GST</td></tr>' +
    '<tr><th>Carton</th><td>' + g.carton + ' pieces</td></tr>' +
    '<tr><th>Ships from</th><td>Our godown in Khanpur, New Delhi · GST bill with every order</td></tr>' +
    '</table></div>\n' +
    '<h2>Price by size</h2>\n' +
    '<p>The price goes up with the size. Per piece for ' + moq + ' pieces or more:</p>\n' + priceTable +
    '<p class="note">Example: 10 pieces in size M cost ' + inr(t.bulkPrices[p.sizes.indexOf('M')] * 10) + ' + ' + inr(t.bulkPrices[p.sizes.indexOf('M')] * 10 * 0.05) + ' GST = ' +
    inr(t.bulkPrices[p.sizes.indexOf('M')] * 10 * 1.05) + ', before delivery and before the full-carton discount. When every size of a colour is a multiple of ' + g.carton +
    ' pieces (one carton), the website takes a per-piece discount off by itself. Checkout shows your exact total.</p>\n' +
    '<h2>Colours</h2>\n<ul class="colors">' + swatches + '</ul>\n' +
    '<p>Both colours take every print method; see Printing below.</p>\n' +
    (g.video ? '<p>' + esc(g.video.label) + ' on video:</p><video controls preload="none" playsinline poster="' + g.video.poster + '"><source src="' + g.video.src + '" type="video/mp4"></video>\n' : '') +
    '<h2>Size chart</h2>\n' + sizeChartTable(chart) +
    '<p class="note">Oversized drop-shoulder tees are cut wide on purpose. Measure a T-shirt you like and compare it with this chart. ' +
    (widest ? 'With ' + p.sizes.length + ' sizes from ' + esc(p.sizes[0]) + ' to ' + esc(p.sizes[p.sizes.length - 1]) + ', this is the widest size range of our oversized tees.' : '') + '</p>\n' +
    '<h2>What is a moon patch?</h2>\n' +
    '<p>Turn the T-shirt inside out and look under the size label: a half-moon shaped piece of fabric is sewn across the back of the neck. That is the moon patch. ' +
    'It covers the neck seam, so the inside looks clean and finished. Premium streetwear T-shirts often have one. The photos above show it in both colours.</p>\n' +
    '<h2>What does ' + gsm + ' GSM mean?</h2>\n' +
    '<p>GSM is the weight of the fabric in grams per square metre. Everyday T-shirts are usually 160–180 GSM. At ' + gsm + ' GSM this is a heavyweight fabric, and the heaviest of our oversized T-shirts.</p>\n' +
    '<p>For an oversized T-shirt the weight matters: heavier fabric falls straight and holds the wide, boxy shape instead of clinging to the body. It is less see-through in White, and it feels thick and premium in the hand.</p>\n' +
    '<h2>260 GSM or 240 GSM: which should you buy?</h2>\n' +
    (s240 ? '<p>Both are oversized, drop-shoulder and 100% cotton terry. The ' + gsm + ' GSM one is about ' + Math.round((gsm - 240) / 240 * 100) + '% heavier per square metre, has the moon patch and the extra sizes. ' +
      'The ' + esc(s240.name) + ' has one price for every size (' + esc(priceLine(s240)) + ') and ' + s240.colors.length + ' colours. Here is the price side by side:</p>\n' + vs240 +
      '<ul><li><b>Pick ' + gsm + ' GSM</b> for a heavier, premium feel, the moon patch, Black or White, or the extra-small and extra-large sizes.</li>' +
      '<li><b>Pick ' + esc(s240.name) + '</b> when you need more colours or one flat price across sizes. See the <a href="/p/Dropshoulders.html">240 GSM guide</a>.</li></ul>\n' : '') +
    '<h2>All our oversized T-shirts</h2>\n' +
    '<p>Bulk prices are per piece for ' + moq + '+ pieces, before 5% GST.</p>\n' +
    compareTable(list, p.slug) +
    '<ul>' +
    (light ? '<li><b>' + esc(light.name) + '</b>: lightest and lowest price (' + esc(priceLine(light)) + '), good for summer and budget orders.</li>' : '') +
    (mid ? '<li><b>' + esc(mid.name) + '</b>: a step heavier (' + esc(priceLine(mid)) + ').</li>' : '') +
    (s240 ? '<li><b>' + esc(s240.name) + '</b>: heavyweight with the most colours (' + s240.colors.length + ').</li>' : '') +
    (acid ? '<li><b>' + esc(acid.name) + '</b>: the washed, faded look (<a href="/p/AcidWashTshirt.html">acid wash guide</a>).</li>' : '') +
    '<li><b>' + esc(p.name) + '</b>: the heaviest, with a moon patch, in ' + esc(joinAnd(p.colors)) + '.</li>' +
    '</ul>\n' +
    '<h2>Terry loopknit and bio-wash: what you are buying</h2>\n' +
    '<p>Our catalogue lists it as: ' + esc(p.description) + '. Terry, also called loopknit, is knitted with small loops on the inside and a smooth face on the outside. ' +
    'The loops give the T-shirt its weight and body without making it stiff, and the smooth outside gives your print a clean, even surface.</p>\n' +
    '<p>Bio-wash is an enzyme wash done after dyeing. It takes off the loose fibres on the surface, so the T-shirt feels soft from the first wear and stays smoother after washing.</p>\n' +
    '<h2>Printing on ' + gsm + ' GSM</h2>\n<ul>' +
    '<li><b>DTF</b>: works on 100% cotton, on Black and White alike, because the transfer carries its own white base. We print DTF sheets too: <a href="https://dtf.bulkplaintshirt.com/">order DTF prints</a>. They come as a separate parcel from the T-shirts.</li>' +
    '<li><b>Screen printing</b>: the thick, stable fabric gives a smooth base. On Black, plan a white under-base, which adds one screen.</li>' +
    '<li><b>DTG</b>: brightest on White. Black needs a pre-treatment first.</li>' +
    '<li><b>Embroidery and puff print</b>: heavy fabric holds stitches and raised prints better than a thin T-shirt.</li>' +
    '</ul>\n<p class="note">Always test your print on one sample piece before a bulk run.</p>\n' +
    '<h2>Who buys ' + gsm + ' GSM oversized T-shirts</h2>\n<ul>' +
    '<li><b>Streetwear and clothing brands</b> that want a heavy, premium blank under their own name.</li>' +
    '<li><b>Printing businesses</b> doing DTF, screen print, DTG or embroidery for their customers.</li>' +
    '<li><b>Companies, colleges and events</b> that want merchandise that feels expensive.</li>' +
    '<li><b>Online sellers and resellers</b> on their own website, Instagram or marketplaces. We also ship <a href="/p/dropshipping.html">drop-shipping orders</a> straight to your customer.</li>' +
    '</ul>\n' +
    '<h2>How to check a ' + gsm + ' GSM blank before a bulk order</h2>\n<ul>' +
    '<li>Order one sample piece first: it costs ' + esc(sample) + ' + GST.</li>' +
    '<li>Feel both sides: smooth outside, small loops inside.</li>' +
    '<li>Turn it inside out and look at the moon patch and the neck seam.</li>' +
    '<li>Stretch the neck rib and let go: it should spring back flat.</li>' +
    '<li>Wash it once, then measure the chest and length against the size chart above.</li>' +
    '<li>Print your real design on it before you print the whole run.</li>' +
    '</ul>\n' +
    '<h2>Mistakes to avoid</h2>\n<ul>' +
    '<li><b>Judging by GSM alone.</b> Two T-shirts of the same GSM can feel different: terry (loopknit) and single jersey drape differently. Ask what the fabric is.</li>' +
    '<li><b>Forgetting that the price changes by size.</b> Check the price table above when you plan an order with many XL, XXL or XXXL pieces.</li>' +
    '<li><b>Skipping the sample.</b> One piece tells you more about fabric, fit and print than any photo.</li>' +
    '<li><b>Promising sizes before checking stock.</b> Check the <a href="/delhi-stock.html">live stock</a> for every colour and size before you take your customer\'s order.</li>' +
    '</ul>\n' +
    '<h2>Care tips for your customers</h2>\n<ul>' +
    '<li>Wash inside out in cold water.</li>' +
    '<li>Dry in shade, not in a hot dryer.</li>' +
    '<li>Iron inside out, and never iron directly on the print.</li>' +
    '<li>Wash Black and White apart for the first few washes.</li>' +
    '</ul>\n' +
    '<h2>How to order</h2>\n<ol>' +
    '<li>Open the <a href="' + shop + '">' + esc(p.name) + ' table on our website</a> (bulkplaintshirt.com, same as sale91.com) and type the pieces for each colour and size.</li>' +
    '<li>Reach ' + moq + ' pieces in total: you can mix products, colours and sizes. For one piece, choose the sample.</li>' +
    '<li>Enter your pincode: the website shows the delivery options and the delivery date for it.</li>' +
    '<li>Pay at checkout. Every order gets a GST bill.</li>' +
    '</ol>\n' +
    deliveryHtml() +
    '<h2>Questions buyers ask</h2>\n' + faqHtml + '\n' +
    '<h2>More guides</h2>\n<ul>' + related + '<li><a href="/catalog/">Full catalogue with live rates</a></li></ul>\n' +
    '</main>\n' +
    footerHtml();
}

function sizePriceWords(p) {
  var gr = p.tiers[0].priceGroups;
  return gr.map(function (x) { return rs(x.price) + ' (sizes ' + x.label + ')'; }).join(' and ');
}

function biowashFaqs(g, p, q, bySlug, chart, gsm, fuzz) {
  var moq = p.moq || 10;
  var non = bySlug['non-bio-round-neck'], sub = bySlug['sublimation-t-shirt'], kids = bySlug['kids-round-neck'];
  var chest = chartSpan(chart, /^chest$/i), len = chartSpan(chart, /^length$/i);
  var diffs = p.sizes.map(function (sz, i) { return p.tiers[0].bulkPrices[i] - q.tiers[0].bulkPrices[q.sizes.indexOf(sz)]; });
  var flat = diffs.every(function (d) { return d === diffs[0] && d > 0; });
  return [
    ['What is a bio wash T-shirt?',
     'A cotton T-shirt whose fabric has had an enzyme wash, called bio wash or bio-polishing. The wash takes the loose, fuzzy fibre ends off the surface, so the T-shirt feels smoother and softer and shows less fuzz after washing.'],
    ['What is the wholesale price of bio wash T-shirts?',
     'Our ' + p.name + ' is ' + sizePriceWords(p) + ' and our ' + q.name + ' is ' + sizePriceWords(q) + ', per piece for ' + moq + ' pieces or more. GST 5% is extra and you get a GST bill.'],
    ['What is the minimum order?',
     moq + ' pieces. You can mix any products, colours and sizes to reach it.'],
    ['Can I buy one piece as a sample first?',
     'Yes. One sample piece costs ' + rs(p.samplePrice) + ' in ' + p.name + ' and ' + rs(q.samplePrice) + ' in ' + q.name + ', plus GST. Order one of each to feel the difference before a bulk order.'],
    ['What is the difference between True Biowash and Biowash?',
     'Both are ' + gsm + ' GSM, 100% cotton, regular fit round necks with a bio wash. ' + p.name + ' is supercombed cotton and comes in ' + p.colors.length + ' colours. ' + q.name + ' comes in ' + q.colors.length + ' colours' +
     (flat ? ' and costs ' + rs(diffs[0]) + ' less per piece' : '') + '. ' + fuzz],
    non ? ['What is the difference between bio wash and non bio wash T-shirts?',
     'A non bio T-shirt has not had the enzyme wash, so more fuzz comes up on the surface. Our ' + non.name + ' is also a different fabric (' + fabricOf(non) + ') and is the lowest price at ' + priceLine(non) + '. Our two bio wash round necks are 100% cotton.'] : null,
    ['Are bio wash T-shirts 100% cotton?',
     'Ours are: ' + p.name + ' and ' + q.name + ' are both 100% cotton. Bio wash is a finish, not a fibre, so always ask a seller for the fabric composition too.'],
    ['Which GSM are your bio wash round necks?',
     gsm + ' GSM single jersey, the usual weight for a regular fit T-shirt. GSM means grams per square metre of fabric.'],
    ['Which colours are available?',
     p.name + ' has ' + p.colors.length + ' colours: ' + p.colors.join(', ') + '. ' + q.name + ' has ' + q.colors.length + ': ' + q.colors.join(', ') + '. The website shows which colours and sizes are in stock right now.'],
    ['Which sizes do you have?',
     'Sizes ' + p.sizes.join(', ') + '. The size is the chest in inches.' + (chest && len ? ' Length goes from ' + len.lo + ' to ' + len.hi + ' inches. See the size chart on this page.' : '')],
    ['Can I print on bio wash T-shirts?',
     'Yes. They are 100% cotton, so DTF, screen printing, DTG and embroidery all work. The smooth bio-washed surface gives a print a clean base. ' +
     (sub ? 'Sublimation needs polyester, so for that use our ' + sub.name + ' (' + priceLine(sub) + ').' : 'Sublimation needs polyester, not cotton.')],
    kids ? ['Do you have bio wash T-shirts for kids?',
     'Yes. Our ' + kids.name + ' is the same True Biowash fabric in sizes ' + sizeSpan(kids.sizes) + ', at ' + priceLine(kids) + '.'] : null,
    ['Is there a discount for full cartons?',
     'Yes. A carton of round neck T-shirts is ' + g.carton + ' pieces. When every size of a colour in your order is a multiple of ' + g.carton + ', the website takes a per-piece discount off by itself at checkout.'],
    ['How do you deliver?', DELIVERY_FAQ],
    ['Can I visit the godown?', GODOWN_FAQ]
  ].filter(Boolean);
}

function renderBiowash(g, p, list, bySlug, sizeCharts) {
  var q = bySlug[g.second];
  if (!q) throw new Error('guides.js: second product ' + g.second + ' missing from catalog data');
  var url = HOST + '/' + g.out;
  var moq = p.moq || 10;
  var chart = sizeCharts[p.sizeChart];
  var gsm = gsmOf(p) || 180;
  var non = bySlug['non-bio-round-neck'], sub = bySlug['sublimation-t-shirt'], kids = bySlug['kids-round-neck'];
  var shop = '/?tab=' + encodeURIComponent(g.tab), shop2 = '/?tab=' + encodeURIComponent(g.tab2);
  var lo = Math.min(p.rate, q.rate), hi = Math.max(p.rateMax, q.rateMax);
  var price = range(lo, hi) + '/pc';
  var sample = range(Math.min(p.samplePrice, q.samplePrice), Math.max(p.samplePriceMax, q.samplePriceMax));
  var fuzz = 'How we explain it to buyers: on a non-bio T-shirt fuzz comes up on the surface, on Biowash it is much less, and on True Biowash it does not come.';

  var title = 'Bio Wash T-Shirts Wholesale India: ' + price + ', ' + gsm + ' GSM Cotton Round Neck | BulkPlainTshirt.com';
  var desc = 'Blank bio wash T-shirts wholesale: ' + gsm + ' GSM 100% cotton regular fit round necks in True Biowash (' + p.colors.length + ' colours) and Biowash (' + q.colors.length +
    ' colours), sizes ' + sizeSpan(p.sizes) + '. ' + price + ' + GST for ' + moq + '+ pcs, sample ' + sample + '. Ships from our Delhi godown.';
  var photos = g.photos.filter(function (ph) {
    var owner = bySlug[ph[0]];
    return owner && owner.colors.indexOf(ph[2].split(',')[0].trim()) >= 0;
  });
  if (!photos.length) throw new Error('guides.js: no photo of a listed colour for ' + g.out);
  var images = photos.map(function (ph) { return HOST + '/catalog/images/' + ph[0] + '/' + ph[1] + '.webp'; });
  var faqs = biowashFaqs(g, p, q, bySlug, chart, gsm, fuzz);
  var waText = encodeURIComponent(g.wa);

  var ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product',
      name: 'Bio Wash Round Neck T-Shirts (blank): ' + p.name + ' and ' + q.name, sku: p.nickname || p.slug,
      description: p.description, material: '100% Cotton',
      brand: { '@type': 'Brand', name: 'Sale91' },
      image: images,
      offers: {
        '@type': 'AggregateOffer', url: url, priceCurrency: 'INR',
        lowPrice: lo.toFixed(2), highPrice: hi.toFixed(2), offerCount: (p.colors.length + q.colors.length) * p.sizes.length,
        itemCondition: 'https://schema.org/NewCondition',
        eligibleQuantity: { '@type': 'QuantitativeValue', minValue: moq, unitCode: 'C62' },
        seller: { '@id': HOST + '/#business' }
      }
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(function (x) { return { '@type': 'Question', name: x[0], acceptedAnswer: { '@type': 'Answer', text: x[1] } }; })
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HOST + '/' },
        { '@type': 'ListItem', position: 2, name: 'Buyer guides', item: HOST + '/p/index.html' },
        { '@type': 'ListItem', position: 3, name: g.crumb, item: url }
      ]
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url: url, name: title, description: desc,
      dateModified: g.updated, isPartOf: { '@id': HOST + '/#website' }, about: { '@id': HOST + '/#business' }
    }
  ];

  var chestRow = chart && chart.rows.filter(function (r) { return /^chest$/i.test(r.label); })[0];
  var lenRow = chart && chart.rows.filter(function (r) { return /^length$/i.test(r.label); })[0];
  var nonCol = non && non.sizes.join() === p.sizes.join();
  var sizeRows = p.sizes.map(function (sz, i) {
    return '<tr><th>' + esc(sz) + '</th><td>' + rs(p.tiers[0].bulkPrices[i]) + '</td><td>' + rs(q.tiers[0].bulkPrices[q.sizes.indexOf(sz)]) + '</td>' +
      (nonCol ? '<td>' + rs(non.tiers[0].bulkPrices[i]) + '</td>' : '') +
      (chestRow ? '<td>' + chestRow.values[i] + '"</td>' : '') + (lenRow ? '<td>' + lenRow.values[i] + '"</td>' : '') + '</tr>';
  }).join('');
  var priceTable = '<div class="tbl"><table><tr><th>Size</th><th>' + esc(p.name) + '</th><th>' + esc(q.name) + '</th>' + (nonCol ? '<th>' + esc(non.name) + '</th>' : '') +
    (chestRow ? '<th>Chest</th>' : '') + (lenRow ? '<th>Length</th>' : '') + '</tr>' + sizeRows + '</table></div>';
  var costRows = [10, 50, 100, 500].map(function (n) {
    return '<tr><td>' + n + ' pcs</td><td>' + inr(p.rate * n * 1.05) + '</td><td>' + inr(q.rate * n * 1.05) + '</td></tr>';
  }).join('');
  var baseLabel = p.tiers[0].priceGroups[0].label;

  function swatches(x) {
    return x.colors.map(function (c, i) {
      return '<li><span class="sw" style="background:' + esc(x.colorCodes[i] || '#ccc') + '"></span>' + esc(c) + '</li>';
    }).join('');
  }
  var gallery = photos.map(function (ph, i) {
    return '<figure><img src="/catalog/images/' + ph[0] + '/' + ph[1] + '.webp" width="600" height="600" alt="' + esc('Blank bio wash round neck T-shirt: ' + ph[2]) + '"' +
      (i < 2 ? '' : ' loading="lazy"') + ' decoding="async"><figcaption>' + esc(ph[2]) + '</figcaption></figure>';
  }).join('');
  var faqHtml = faqs.map(function (x) { return '<details><summary>' + esc(x[0]) + '</summary><p>' + esc(x[1]) + '</p></details>'; }).join('');
  var related = g.related.map(function (r) { return '<li><a href="' + r[0] + '">' + esc(r[1]) + '</a></li>'; }).join('');
  var alsoBio = Object.keys(bySlug).map(function (s) { return bySlug[s]; }).filter(function (x) {
    return !x.hidden && /bio\s*-?\s*wash/i.test(x.description) && x.slug !== p.slug && x.slug !== q.slug && !(kids && x.slug === kids.slug);
  });

  return headHtml(title, desc, url, images[0], ld) +
    topHeader(waText) +
    '<main class="wrap">\n' +
    '<p class="crumbs"><a href="/">Home</a> › <a href="/p/index.html">Buyer guides</a> › ' + esc(g.crumb) + '</p>\n' +
    '<h1>Bio Wash T-Shirts Wholesale in India</h1>\n' +
    '<p class="lede">Blank bio wash round neck T-shirts in ' + gsm + ' GSM, 100% cotton, regular fit, in two grades: ' + esc(p.name) + ' (' + p.colors.length + ' colours) and ' + esc(q.name) + ' (' + q.colors.length +
    ' colours). Shipped from our Delhi godown. Buy from ' + moq + ' pieces, or one sample piece first; the website shows live stock.</p>\n' +
    '<div class="price"><div class="pill"><b>' + esc(priceLine(p)) + '</b><span>' + esc(p.name) + ' · ' + moq + '+ pcs · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(priceLine(q)) + '</b><span>' + esc(q.name) + ' · ' + moq + '+ pcs · GST 5% extra</span></div>' +
    '<div class="pill"><b>' + esc(sample) + '</b><span>one sample piece</span></div></div>\n' +
    '<div class="cta"><a class="btn main" href="' + shop + '">Order True Biowash</a><a class="btn main" href="' + shop2 + '">Order Biowash</a>' +
    '<a class="btn alt" href="/delhi-stock.html">See live stock</a><a class="btn alt" href="' + WA + waText + '">WhatsApp ' + PHONE_DISPLAY + '</a></div>\n' +
    '<p class="note">Prices, colours and sizes on this page come from our live catalogue. Guide updated ' + prettyDate(g.updated) + '.</p>\n' +
    '<div class="gal">' + gallery + '</div>\n' +
    '<h2>What is bio wash?</h2>\n' +
    '<p>Bio wash is an enzyme wash for cotton fabric, also called bio-polishing. Cotton yarn has tiny loose fibre ends that stand up from the surface of the fabric. ' +
    'In a bio wash, enzymes take those loose ends off. The fabric itself stays cotton: bio wash is a finish, not a different fibre.</p>\n' +
    '<p>What you get is a T-shirt with a cleaner, smoother surface that feels soft from the first wear and shows less fuzz after washing. ' +
    'That is why brands and printers ask for bio wash blanks: the surface stays cleaner after washing, and a print sits on a smooth base.</p>\n' +
    '<h2>Our bio wash round necks: the two grades</h2>\n<div class="tbl"><table class="cmp">' +
    '<tr><th></th><th>' + esc(p.name) + ' (' + esc(p.nickname || '') + ')</th><th>' + esc(q.name) + ' (' + esc(q.nickname || '') + ')</th></tr>' +
    '<tr><th>Fabric</th><td>' + esc(p.description) + '</td><td>' + esc(q.description) + '</td></tr>' +
    '<tr><th>Weight</th><td>' + gsm + ' GSM</td><td>' + (gsmOf(q) || gsm) + ' GSM</td></tr>' +
    '<tr><th>Fit</th><td>' + esc(fitOf(p)) + '</td><td>' + esc(fitOf(q)) + '</td></tr>' +
    '<tr><th>Colours</th><td>' + p.colors.length + '</td><td>' + q.colors.length + '</td></tr>' +
    '<tr><th>Sizes</th><td>' + esc(p.sizes.join(', ')) + '</td><td>' + esc(q.sizes.join(', ')) + '</td></tr>' +
    '<tr><th>Bulk price</th><td>' + esc(sizePriceWords(p)) + '</td><td>' + esc(sizePriceWords(q)) + '</td></tr>' +
    '<tr><th>Sample</th><td>1 piece for ' + esc(rs(p.samplePrice)) + ' + GST</td><td>1 piece for ' + esc(rs(q.samplePrice)) + ' + GST</td></tr>' +
    '<tr><th>Minimum order</th><td colspan="2">' + moq + ' pieces · mix any products, colours and sizes</td></tr>' +
    '<tr><th>Ships from</th><td colspan="2">Our godown in Khanpur, New Delhi · GST bill with every order</td></tr>' +
    '</table></div>\n' +
    '<p>' + fuzz + '</p>\n' +
    (g.video ? '<p>' + esc(g.video.label) + ' on video:</p><video controls preload="none" playsinline poster="' + g.video.poster + '"><source src="' + g.video.src + '" type="video/mp4"></video>\n' : '') +
    '<h2>Price by size</h2>\n' +
    '<p>Per piece for ' + moq + ' pieces or more, before 5% GST. The size is the chest in inches.</p>\n' + priceTable +
    '<h3>What an order costs, with GST</h3>\n' +
    '<div class="tbl"><table><tr><th>Order (sizes ' + esc(baseLabel) + ')</th><th>' + esc(p.name) + '</th><th>' + esc(q.name) + '</th></tr>' + costRows + '</table></div>\n' +
    '<p class="note">Before delivery and before the full-carton discount: when every size of a colour is a multiple of ' + g.carton + ' pieces, the website takes a per-piece discount off by itself. Checkout shows your exact total.</p>\n' +
    '<h2>Colours</h2>\n<h3>' + esc(p.name) + ': ' + p.colors.length + ' colours</h3>\n<ul class="colors">' + swatches(p) + '</ul>\n' +
    '<h3>' + esc(q.name) + ': ' + q.colors.length + ' colours</h3>\n<ul class="colors">' + swatches(q) + '</ul>\n' +
    '<p>The website shows which colours and sizes are in stock right now: <a href="/delhi-stock.html">live stock</a>.</p>\n' +
    '<h2>Size chart</h2>\n' + sizeChartTable(chart, ': ') +
    '<p class="note">Regular fit. The size number is the chest in inches. Measure a T-shirt you like and compare it with this chart.</p>\n' +
    '<h2>Bio wash vs non bio wash</h2>\n' +
    '<p>Our regular fit round necks in one table. Bulk prices are per piece for ' + moq + '+ pieces, before 5% GST.</p>\n' +
    compareTableRegular(list, p.slug) +
    '<ul>' +
    '<li><b>' + esc(p.name) + '</b>: supercombed 100% cotton with a bio wash, ' + p.colors.length + ' colours, ' + esc(priceLine(p)) + '. The pick when the T-shirt carries your own brand.</li>' +
    '<li><b>' + esc(q.name) + '</b>: 100% cotton with a bio wash, ' + q.colors.length + ' colours, ' + esc(priceLine(q)) + '.</li>' +
    (non ? '<li><b>' + esc(non.name) + '</b>: ' + esc(fabricOf(non)) + ', no bio wash, ' + non.colors.length + ' colours, the lowest price at ' + esc(priceLine(non)) + '. The pick for budget and one-time orders.</li>' : '') +
    (sub ? '<li><b>' + esc(sub.name) + '</b>: polyester, made for sublimation printing (<a href="/p/sublimation-t-shirts-wholesale.html">sublimation guide</a>).</li>' : '') +
    '</ul>\n' +
    '<h2>What ' + gsm + ' GSM means</h2>\n' +
    '<p>GSM is the weight of the fabric in grams per square metre. ' + gsm + ' GSM single jersey is the usual weight for a regular fit T-shirt: light enough for the whole year, heavy enough to take a print. ' +
    'For a heavier, oversized T-shirt see our <a href="/p/Dropshoulders.html">240 GSM guide</a>.</p>\n' +
    '<h2>Printing on bio wash T-shirts</h2>\n<ul>' +
    '<li><b>DTF</b>: works on 100% cotton in every colour, because the transfer carries its own white base. We print DTF sheets too: <a href="https://dtf.bulkplaintshirt.com/">order DTF prints</a>. They come as a separate parcel from the T-shirts.</li>' +
    '<li><b>Screen printing</b>: the smooth surface gives a clean base. On dark colours, plan a white under-base, which adds one screen.</li>' +
    '<li><b>DTG</b>: brightest on White and light colours. Dark colours need a pre-treatment first.</li>' +
    '<li><b>Embroidery</b>: works for small chest logos; use a backing on ' + gsm + ' GSM fabric.</li>' +
    '<li><b>Sublimation</b>: not for cotton. It needs polyester' + (sub ? ', so use our ' + esc(sub.name) + ' for that' : '') + '.</li>' +
    '</ul>\n<p class="note">Always test your print on one sample piece before a bulk run.</p>\n' +
    '<h2>Who buys bio wash T-shirts</h2>\n<ul>' +
    '<li><b>Printing businesses</b> doing DTF, screen print or DTG for their customers.</li>' +
    '<li><b>Clothing brands</b> that sell regular fit T-shirts under their own name.</li>' +
    '<li><b>Companies, schools, colleges and events</b> that need the same T-shirt in many sizes and colours.</li>' +
    '<li><b>Online sellers and resellers</b> on their own website, Instagram or marketplaces. We also ship <a href="/p/dropshipping.html">drop-shipping orders</a> straight to your customer.</li>' +
    '</ul>\n' +
    '<h2>How to check a bio wash blank before a bulk order</h2>\n<ul>' +
    '<li>Order one sample piece of each grade first: ' + esc(rs(p.samplePrice)) + ' and ' + esc(rs(q.samplePrice)) + ' + GST.</li>' +
    '<li>Hold the fabric against the light and look across the surface: a bio-washed fabric looks clean, with very little fuzz.</li>' +
    '<li>Feel it: it should be smooth and soft, not rough.</li>' +
    '<li>Stretch the neck rib and let go: it should spring back flat.</li>' +
    '<li>Wash it once, look at the surface again, then measure the chest and length against the size chart above.</li>' +
    '<li>Print your real design on it before you print the whole run.</li>' +
    '</ul>\n' +
    '<h2>Mistakes to avoid</h2>\n<ul>' +
    '<li><b>Buying on price alone.</b> ' + (non ? 'Our ' + esc(non.name) + ' costs less, but it is a different fabric (' + esc(fabricOf(non)) + ') with no bio wash. ' : '') + 'Compare the same fabric and finish.</li>' +
    '<li><b>Taking "bio wash" as the whole answer.</b> It is a finish. Ask for the fabric composition and the GSM too.</li>' +
    '<li><b>Skipping the sample.</b> One piece of each grade tells you more than any photo.</li>' +
    '<li><b>Promising colours before checking stock.</b> Check the <a href="/delhi-stock.html">live stock</a> for every colour and size before you take your customer\'s order.</li>' +
    '</ul>\n' +
    '<h2>Care tips for your customers</h2>\n<ul>' +
    '<li>Wash inside out in cold water.</li>' +
    '<li>Dry in shade, not in a hot dryer.</li>' +
    '<li>Iron inside out, and never iron directly on the print.</li>' +
    '<li>Wash dark and light colours apart for the first few washes.</li>' +
    '</ul>\n' +
    ((kids || alsoBio.length) ? '<h2>Other bio wash blanks we sell</h2>\n<ul>' +
      (kids ? '<li><a href="/catalog/p/' + kids.slug + '/">' + esc(kids.name) + '</a>: the same True Biowash fabric for children, sizes ' + esc(sizeSpan(kids.sizes)) + ', ' + esc(priceLine(kids)) + '.</li>' : '') +
      alsoBio.map(function (x) {
        return '<li><a href="/catalog/p/' + x.slug + '/">' + esc(x.name) + '</a>: ' + esc(x.description) + ', ' + esc(priceLine(x)) + '.</li>';
      }).join('') + '</ul>\n' : '') +
    '<h2>How to order</h2>\n<ol>' +
    '<li>Open <a href="' + shop + '">' + esc(p.name) + '</a> or <a href="' + shop2 + '">' + esc(q.name) + '</a> on our website (bulkplaintshirt.com, same as sale91.com) and type the pieces for each colour and size.</li>' +
    '<li>Reach ' + moq + ' pieces in total: you can mix products, colours and sizes. For one piece, choose the sample.</li>' +
    '<li>Enter your pincode: the website shows the delivery options and the delivery date for it.</li>' +
    '<li>Pay at checkout. Every order gets a GST bill.</li>' +
    '</ol>\n' +
    deliveryHtml() +
    '<h2>Questions buyers ask</h2>\n' + faqHtml + '\n' +
    '<h2>More guides</h2>\n<ul>' + related + '<li><a href="/catalog/">Full catalogue with live rates</a></li></ul>\n' +
    '</main>\n' +
    footerHtml();
}

function generateGuides(ctx) {
  var bySlug = {};
  ctx.products.forEach(function (p) { bySlug[p.slug] = p; });
  GUIDES.forEach(function (g) {
    var p = bySlug[g.main];
    if (!p) throw new Error('guides.js: product ' + g.main + ' missing from catalog data');
    var list = g.compare.map(function (s) {
      if (!bySlug[s]) throw new Error('guides.js: compare product ' + s + ' missing from catalog data');
      return bySlug[s];
    }).filter(function (q) { return !q.hidden; });
    g.photos.forEach(function (ph) {
      var f = ph.length === 3 ? path.join(__dirname, 'images', ph[0], ph[1] + '.webp') : path.join(__dirname, 'images', p.slug, ph[0] + '.webp');
      if (!fs.existsSync(f)) throw new Error('guides.js: photo missing ' + f);
    });
    if (g.kind === 'hoodie' || g.kind === 'kidshoodie') {
      g._photos = g.photos.filter(function (ph) { return p.colors.indexOf(ph[2].split(',')[0].trim()) >= 0; });
      if (!g._photos.length) throw new Error('guides.js: no photo of a listed colour for ' + g.out);
    }
    var html = (g.kind === 'sublimation' ? renderSublimation : g.kind === 'hoodie' ? renderHoodie : g.kind === 'kidshoodie' ? renderKidsHoodie : g.kind === 'acid' ? renderAcid : g.kind === 'os260' ? renderOs260 : g.kind === 'biowash' ? renderBiowash : render)(g, p, list, bySlug, ctx.sizeCharts);
    var out = path.join(__dirname, 'guides', g.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
    console.log('Generated guide: guides/' + g.out);
  });
}

module.exports = { generateGuides: generateGuides, GUIDES: GUIDES };
