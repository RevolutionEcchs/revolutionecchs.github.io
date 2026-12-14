(function(){
if (document.getElementById('revx-global-webring-nav')) return;

const isSubdir = /\/assets\//i.test(window.location.pathname);
const p = isSubdir ? '../' : './';

const navBar = document.createElement('nav');
navBar.id = 'revx-global-webring-nav';
navBar.style.cssText = [
  'width:100%;box-sizing:border-box;padding:6px 12px;',
  'background:#090b12;color:#eae2d3;border-bottom:2px solid #ffb000;',
  'font-family:"Courier New",monospace;font-size:11px;',
  'display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;z-index:9999;'
].join('');

const links = [
  ['GATEWAY', p + 'index.html'],
  ['THE WIRE', p + 'live_node/index.html'],
  ['VAULT & ROSTER', p + 'assets/gallery.html'],
  ['SNL ZINE', p + 'starship_no_limits_bible.html'],
  ['2.5D ARCADE', p + 'assets/bratpokalips_arcade.html'],
  ['RING-PET HABITAT', p + 'assets/bratpokalips_ring_pet_prototype.html'],
  ['SIGIL MAKER', p + 'revolution_ecchs_logo_generator.html'],
  ['FEED BOARD', p + 'assets/feed_transcription_board.html']
];

const linkHtml = links.map(([label, href]) =>
  `<a href="${href}" style="color:#39ff14;text-decoration:none;padding:2px 6px;border:1px solid #2b354f;font-weight:bold;">${label}</a>`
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

document.body.insertAdjacentElement('afterbegin', navBar);

// Wire WebRing traversal using webring.json + local ring nodes
const fallbackRing = [
  'https://revolutionecchs.com',
  'https://revolutionecchs.com',
  'https://revolutionecchs.com',
  'https://revolutionecchs.com',
  'https://revolutionecchs.com',
  'https://revolutionecchs.com'
];

async function jumpRing(dir) {
  let nodes = fallbackRing.slice();
  try {
    const res = await fetch(p + 'webring.json');
    if (res.ok) {
      const data = await res.json();
      const urls = (data.members || data.nodes || data.sites || [])
        .map(m => typeof m === 'string' ? m : (m.url || m.href))
        .filter(Boolean);
      if (urls.length) nodes = Array.from(new Set(nodes.concat(urls)));
    }
  } catch (_) {}
  const cur = window.location.href.replace(/\/index\.html$/, '/');
  let idx = nodes.findIndex(u => cur.startsWith(u.replace(/\/index\.html$/, '/')));
  if (idx < 0) idx = 0;
  if (dir === 'rand') {
    const next = nodes[Math.floor(Math.random() * nodes.length)];
    window.location.href = next;
  } else {
    const nextIdx = (idx + dir + nodes.length) % nodes.length;
    window.location.href = nodes[nextIdx];
  }
}

document.getElementById('wrPrev').onclick = () => jumpRing(-1);
document.getElementById('wrNext').onclick = () => jumpRing(1);
document.getElementById('wrRand').onclick = () => jumpRing('rand');
})();