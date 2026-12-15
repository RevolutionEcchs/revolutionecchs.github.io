(function(){
if (document.getElementById('revx-global-webring-nav')) return;

// Compute exact relative prefix to site root regardless of folder depth (root, /assets/, or /assets/sub/)
const path = window.location.pathname;
const assetsMatch = path.match(/\/assets\/(.*)$/i);
let p = './';
if (assetsMatch) {
  const subParts = assetsMatch[1].split('/').filter(Boolean);
  // 1 part (e.g. gallery.html) -> '../' ; 2 parts (e.g. starship_no_limits/bible.html) -> '../../'
  p = '../'.repeat(Math.max(1, subParts.length));
} else if (/\/live_node\//i.test(path)) {
  p = '../';
}

const navBar = document.createElement('nav');
navBar.id = 'revx-global-webring-nav';
navBar.style.cssText = [
  'width:100%;box-sizing:border-box;padding:6px 12px;',
  'background:#090b12;color:#eae2d3;border-bottom:2px solid #ffb000;',
  'font-family:"Courier New",monospace;font-size:11px;',
  'display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;z-index:9999;'
].join('');

const links = [
  ['GATEWAY', 'index.html'],
  ['RING HUB', 'ring_hub.html'],
  ['CORE CORPS', 'core_corps_page.html'],
  ['THE WIRE', 'assets/feed_transcription_board.html'],
  ['2.5D ARCADE', 'assets/bratpokalips_arcade.html'],
  ['SNL ZINE', 'assets/starship_no_limits/starship_no_limits_bible.html'],
  ['VAULT & ROSTER', 'assets/gallery.html'],
  ['SIGIL MAKER', 'revolution_ecchs_logo_generator.html']
];

const linkHtml = links.map(([label, rel]) =>
  `<a href="${p + rel}" style="color:#39ff14;text-decoration:none;padding:2px 6px;border:1px solid #2b354f;font-weight:bold;">${label}</a>`
).join('');

navBar.innerHTML = `
  <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;">
    <strong style="color:#ffb000;margin-right:4px;">REVX RING:</strong>
    ${linkHtml}
  </div>
  <div style="display:flex;gap:4px;align-items:center;">
    <button type="button" id="wrPrev" style="cursor:pointer;background:#161b2e;color:#00f0ff;border:1px solid #00f0ff;padding:2px 6px;font-family:inherit;font-weight:bold;">&lt; PREV NODE</button>
    <button type="button" id="wrRand" style="cursor:pointer;background:#9e1b24;color:#fff700;border:1px solid #ffb000;padding:2px 6px;font-family:inherit;font-weight:bold;">WEBRING JUMP</button>
    <button type="button" id="wrNext" style="cursor:pointer;background:#161b2e;color:#00f0ff;border:1px solid #00f0ff;padding:2px 6px;font-family:inherit;font-weight:bold;">NEXT NODE &gt;</button>
  </div>
`;

// Hide older duplicate static top nav bars so REVX RING is the single clean header
document.querySelectorAll('nav, header, div').forEach(el => {
  if (el.id !== 'revx-global-webring-nav' && /NODE\s+\d+\/\d+/i.test(el.textContent || '')) {
    el.style.display = 'none';
  }
});
document.body.insertAdjacentElement('afterbegin', navBar);

function jumpRing(dir) {
  const cleanPath = window.location.pathname.replace(/^\//, '').toLowerCase();
  let idx = links.findIndex(([, rel]) => cleanPath.endsWith(rel.toLowerCase()));
  if (idx < 0 && (cleanPath === '' || cleanPath.endsWith('/'))) idx = 0;
  if (idx < 0) idx = 0;

  let nextIdx;
  if (dir === 'rand') {
    nextIdx = Math.floor(Math.random() * links.length);
    if (nextIdx === idx && links.length > 1) nextIdx = (idx + 1) % links.length;
  } else {
    nextIdx = (idx + dir + links.length) % links.length;
  }
  window.location.href = p + links[nextIdx][1];
}

document.getElementById('wrPrev').onclick = () => jumpRing(-1);
document.getElementById('wrNext').onclick = () => jumpRing(1);
document.getElementById('wrRand').onclick = () => jumpRing('rand');
})();



