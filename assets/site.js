// サイト共通の設定と、ヘッダー・フッター・公演一覧の描画。
const SITE = {
  ticketLine: 'https://miniapp.line.me/2012819156-H7mHfqdW',   // OPEN TICKET（LINEミニアプリ）
  ticketWeb: 'https://open-ticket.app/find',                    // LINEを使わない方向け
  lineFriend: 'https://lin.ee/xz6iAaq',
  x: 'https://x.com/ApacArts'
};
const ARTISTS = [
  ['thomas-leleu.html', 'leleu.jpg', 'Thomas Leleu', 'Tuba'],
  ['rexrichardson.html', 'rex.jpg', 'Rex Richardson', 'Trumpet'],
  ['yoshiaki-ito.html', 'ito.jpg', '伊藤 慶亮 Yoshiaki Ito', 'Conductor'],
  ['takaya-hattori.html', 'hattori.jpg', '服部 孝也', 'Trumpet'],
  ['mio-morioka.html', 'morioka.jpg', '守岡 未央', 'Trumpet']
];
const NAV = [['about-aap.html', 'About'], ['artists.html', 'Artists'], ['concert.html', 'Concert']];
const ENS = [['symphonic-winds-tokyo.html', 'Symphonic Winds Tokyo'], ['tokyo-fanfare-orchestra.html', 'Tokyo Fanfare Orchestra'], ['the-orchestra-of-tokyo.html', 'The Orchestra of Tokyo']];
const here = location.pathname.split('/').pop() || 'index.html';
const cur = f => (f === here ? ' aria-current="page"' : '');
const $ = s => document.querySelector(s);

$('#site-header').innerHTML = `<div class="hd">
  <a class="logo" href="index.html"><img src="assets/img/logo.png" alt="APAC ARTS PROMOTION" width="392" height="41"></a>
  <button class="menu-btn" aria-expanded="false" aria-controls="nav">メニュー</button>
  <nav id="nav" aria-label="メイン">
    ${NAV.map(([f, t]) => `<a href="${f}"${cur(f)}>${t}</a>`).join('')}
    <div class="sub-menu"><button aria-expanded="false">Orchestras</button>
      <ul>${ENS.map(([f, t]) => `<li><a href="${f}"${cur(f)}>${t}</a></li>`).join('')}</ul></div>
    <a href="contact.html"${cur('contact.html')}>Contact</a>
    <a class="btn" href="buy-tickets.html">チケット</a>
  </nav></div>`;
$('#site-footer').innerHTML = `<div class="ft">
  <div><img src="assets/img/logo.png" alt="APAC ARTS PROMOTION"><p>東京都渋谷区代々木3-33-5<br>info@apacarts.com</p></div>
  <ul>${[...NAV, ...ENS, ['contact.html', 'Contact'], ['buy-tickets.html', 'Buy Tickets']].map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('')}</ul>
  <ul><li><a href="${SITE.lineFriend}">公式LINE</a></li><li><a href="${SITE.x}">X @ApacArts</a></li>
    <li><a href="privacy.html">個人情報の取り扱い</a></li><li><a href="tokushoho.html">特定商取引法に基づく表記</a></li>
    <li><p>© APAC ARTS PROMOTION</p></li></ul></div>`;

const mb = $('.menu-btn'), nav = $('#nav');
mb.addEventListener('click', () => mb.setAttribute('aria-expanded', nav.classList.toggle('open')));
const sm = $('.sub-menu'), sb = sm.querySelector('button');
sb.addEventListener('click', e => { e.stopPropagation(); sb.setAttribute('aria-expanded', sm.classList.toggle('open')); });
document.addEventListener('click', () => { sm.classList.remove('open'); sb.setAttribute('aria-expanded', false); });

document.querySelectorAll('[data-ticket="line"]').forEach(a => a.href = SITE.ticketLine);
document.querySelectorAll('[data-ticket="web"]').forEach(a => a.href = SITE.ticketWeb);
document.querySelectorAll('[data-line-friend]').forEach(a => a.href = SITE.lineFriend);
document.querySelectorAll('[data-artists]').forEach(el => el.innerHTML = ARTISTS.map(([f, i, n, r]) =>
  `<a href="${f}"><img src="assets/img/${i}" alt="" loading="lazy"><strong>${n}</strong><small>${r}</small></a>`).join(''));

// ---- 公演
const WD = '日月火水木金土';
const today = new Date(); today.setHours(0, 0, 0, 0);
const d = c => new Date(c.date + 'T00:00:00');
const all = (window.CONCERTS || []).slice().sort((a, b) => d(a) - d(b));
const upcoming = all.filter(c => d(c) >= today), past = all.filter(c => d(c) < today).reverse();
function card(c, isPast) {
  const dt = d(c);
  const prog = c.program ? `<ul>${c.program.map(p => `<li>${p[0]}${p[1] ? `<small lang="en">${p[1]}</small>` : ''}</li>`).join('')}</ul>` : '';
  const body = `${c.cast ? `<p class="cast">${c.cast.join('<br>')}</p>` : ''}${prog}${c.note ? `<p class="note">${c.note}</p>` : ''}`;
  return `<article class="concert">
    <div class="flyer">${c.flyer ? `<img src="${c.flyer}" alt="${c.title}のチラシ" loading="lazy">` : ''}</div>
    <div><div class="date">${dt.getFullYear()}.${dt.getMonth() + 1}.${dt.getDate()}<small>${WD[dt.getDay()]}曜${c.time ? ` ${c.time}開演` : ''}${c.open && !isPast ? `（${c.open}開場）` : ''}</small></div>
    <h3>${c.title}</h3>${c.tag ? `<p class="tag">${c.tag}</p>` : ''}
    <p class="meta">${c.venue || ''}</p>
    ${isPast && (c.program || c.note) ? `<details><summary>出演者とプログラム</summary>${body}</details>` : body}
    ${!isPast && c.price ? `<p>${c.price}</p>` : ''}
    ${!isPast && c.onSale ? `<p class="btns"><a class="btn" href="${SITE.ticketLine}">LINEでチケットを購入</a><a class="btn ghost" href="${SITE.ticketWeb}">LINEをお持ちでない方</a></p>` : ''}
    </div></article>`;
}
const EMPTY = `<div class="empty"><p>次回公演は準備中です。決まり次第、このページと公式LINEでお知らせします。</p><p><a href="${SITE.lineFriend}">公式LINEを友だちに追加する</a></p></div>`;
const up = $('#upcoming'); if (up) up.innerHTML = upcoming.length ? upcoming.map(c => card(c, false)).join('') : EMPTY;
const ar = $('#archive');
if (ar) { let y = 0, h = ''; past.forEach(c => { const yy = d(c).getFullYear(); if (yy !== y) { h += `<h3>${yy}</h3>`; y = yy; } h += card(c, true); }); ar.innerHTML = h; }
document.querySelectorAll('[data-ens]').forEach(el => {
  const list = all.filter(c => c.ens === el.dataset.ens).reverse();
  el.innerHTML = list.length ? list.map(c => card(c, d(c) < today)).join('') : EMPTY;
});
