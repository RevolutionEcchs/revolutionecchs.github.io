class CoreCorpsRingBar extends HTMLElement {
  async connectedCallback() {
    const manifestUrl = this.getAttribute('manifest') || './webring.json';
    const fallbackData = {
      ringName: 'RevolutionEcchs // Core Corps Ring',
      hubUrl: './core_corps_page.html',
      members: [
        { id: 'rev-ecchs-01', name: 'RevolutionEcchs Central Raft', role: 'Hub', url: './core_corps_page.html' },
        { id: 'starship-no-limits', name: 'Starship No Limits Zine', role: 'Zine', url: './starship_no_limits_bible.html' },
        { id: 'bratpokalips-arcade', name: 'Bratpokalips Arcade', role: 'Games', url: './bratpokalips_arcade.html' },
        { id: 'pressroom-sigil', name: 'Pressroom Sigil Maker', role: 'Tools', url: './revolution_ecchs_logo_generator.html' }
      ]
    };

    let data = fallbackData;
    try {
      const res = await fetch(manifestUrl, { cache: 'no-store' });
      if (res.ok) data = await res.json();
    } catch (_) {
      // Offline file:// fallback uses embedded fallbackData automatically
    }

    const members = data.members || [];
    if (!members.length) return;

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const currentAttr = this.getAttribute('node-id');
    let idx = members.findIndex(m =>
      (currentAttr && m.id === currentAttr) ||
      m.url.endsWith(currentPath) ||
      window.location.href.includes(m.url.replace(/^\.\//, ''))
    );
    if (idx === -1) idx = 0;

    const prev = members[(idx - 1 + members.length) % members.length];
    const next = members[(idx + 1) % members.length];
    const current = members[idx];

    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
      <style>
        :host { display: block; margin: 16px 0; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
        .bar {
          border: 2px solid currentColor;
          padding: 10px 14px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          background: rgba(127, 127, 127, 0.08);
        }
        .title { font-weight: 800; font-size: 0.85rem; }
        .sub { font-size: 0.72rem; opacity: 0.8; }
        .nav { display: flex; flex-wrap: wrap; gap: 6px; }
        a, button {
          font-family: inherit;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 5px 9px;
          border: 2px solid currentColor;
          background: transparent;
          color: inherit;
          text-decoration: none;
          cursor: pointer;
        }
        a:hover, button:hover { background: rgba(127, 127, 127, 0.2); }
        .drawer {
          display: none;
          border: 2px solid currentColor;
          border-top: none;
          padding: 10px 14px;
          font-size: 0.8rem;
        }
        .drawer.open { display: block; }
        .member-row {
          display: flex;
          justify-content: space-between;
          padding: 4px 0;
          border-bottom: 1px dashed currentColor;
        }
        .member-row:last-child { border-bottom: none; }
      </style>
      <div class="bar">
        <div>
          <div class="title">◎ ${data.ringName}</div>
          <div class="sub">NODE ${idx + 1}/${members.length}: ${current.name}</div>
        </div>
        <div class="nav">
          <a href="${prev.url}" title="${prev.name}">← PREV</a>
          <a href="${data.hubUrl || members[0].url}">HUB</a>
          <button id="randBtn" type="button">🎲 RANDOM</button>
          <button id="listBtn" type="button">ALL (${members.length})</button>
          <a href="${next.url}" title="${next.name}">NEXT →</a>
        </div>
      </div>
      <div class="drawer" id="drawer">
        ${members.map((m, i) => `
          <div class="member-row">
            <span>${i === idx ? '▶ ' : ''}<a style="border:none;padding:0;text-decoration:underline;" href="${m.url}">${m.name}</a></span>
            <span>${m.role || ''}</span>
          </div>
        `).join('')}
      </div>
    `;

    shadow.getElementById('randBtn').addEventListener('click', () => {
      const pool = members.length > 1 ? members.filter((_, i) => i !== idx) : members;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      window.location.href = pick.url;
    });

    shadow.getElementById('listBtn').addEventListener('click', () => {
      shadow.getElementById('drawer').classList.toggle('open');
    });
  }
}
customElements.define('core-corps-ring', CoreCorpsRingBar);
