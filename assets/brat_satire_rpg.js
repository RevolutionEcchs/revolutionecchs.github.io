(function(){
if (document.getElementById('brat-satire-rpg-deck')) return;

const SATIRE_MOBS = [
  { name: 'VENTURE-BRO BASILISK', hp: 42, weak: 'ROAST', line: '"Have you considered pivoting your digipet to B2B SaaS?"', drop: 'B44:V3NTUR3-B4S1L1SK-01' },
  { name: 'ALGORITHM SLIME', hp: 36, weak: 'SMACK', line: '"Engagement is down 4%! Rage-bait protocol initiated!"', drop: 'B44:ALG0-SL1M3-99' },
  { name: 'HOA GARGOYLE', hp: 50, weak: 'SPARE', line: '"Your 2-bit terrarium grass exceeds 1.5 inches!"', drop: 'B44:H0A-G4RG0YL3-77' },
  { name: 'SUBSCRIPTION LICH', hp: 46, weak: 'ROAST', line: '"Pay $14.99/mo to unlock your own inventory slots!"', drop: 'B44:SUB-L1CH-404' },
  { name: 'CRYSTAL-HEALING POSER', hp: 34, weak: 'SPARE', line: '"Mercury is in microwave, give me your lunch tokens!"', drop: 'B44:CRYS-P0S3R-11' }
];

let mob = SATIRE_MOBS[0];
let mobHp = mob.hp;
let playerHp = 50;
let timingPos = 0;
let timingDir = 1;

const deck = document.createElement('section');
deck.id = 'brat-satire-rpg-deck';
deck.style.cssText = 'max-width:980px;margin:10px auto;padding:12px 14px;border:2px solid #00f0ff;background:#0c101d;color:#eae2d3;font-family:"Courier New",monospace;font-size:12px;';
deck.innerHTML = `
  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px dashed #ffb000;padding-bottom:6px;">
    <strong style="color:#ffb000;">2.5D SATIRE ENCOUNTER // SMRPG TIMED-HIT + DELTARUNE MERCY</strong>
    <span id="rpgStats" style="color:#39ff14;font-weight:bold;">ANTHR0-PC HP: 50/50 | FOE: ${mob.name} (${mobHp}/${mob.hp} HP)</span>
  </div>
  <div id="rpgDialogue" style="margin:8px 0;color:#fff700;">${mob.name}: ${mob.line}</div>
  <div style="margin:6px 0;">
    <div style="font-size:10px;color:#00f0ff;margin-bottom:2px;">TIMED ACTION BAR (HIT WHEN MARKER ENTERS THE GREEN SWEET SPOT!):</div>
    <div style="position:relative;height:14px;background:#1a2238;border:1px solid #00f0ff;">
      <div style="position:absolute;left:42%;width:16%;height:100%;background:rgba(57,255,20,0.45);border-left:1px solid #39ff14;border-right:1px solid #39ff14;"></div>
      <div id="rpgCursor" style="position:absolute;left:0%;width:4px;height:100%;background:#ff2a85;"></div>
    </div>
  </div>
  <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
    <button type="button" id="actSmack" style="cursor:pointer;padding:5px 10px;background:#9e1b24;color:#fff700;border:1px solid #ffb000;font-weight:bold;">[1] TIMED SMACK (SMRPG)</button>
    <button type="button" id="actRoast" style="cursor:pointer;padding:5px 10px;background:#4c1d95;color:#00f0ff;border:1px solid #00f0ff;font-weight:bold;">[2] SATIRE ROAST (PARODY)</button>
    <button type="button" id="actSpare" style="cursor:pointer;padding:5px 10px;background:#065f46;color:#39ff14;border:1px solid #39ff14;font-weight:bold;">[3] SPARE / RECRUIT PET</button>
    <button type="button" id="actNextMob" style="cursor:pointer;padding:5px 10px;background:#1e293b;color:#eae2d3;border:1px solid #94a3b8;">NEXT ENCOUNTER &gt;</button>
  </div>
`;

const anchor = document.getElementById('habitat-skirmish-dock') || document.querySelector('canvas');
if (anchor) anchor.insertAdjacentElement('afterend', deck);
else document.body.appendChild(deck);

setInterval(() => {
  timingPos += timingDir * 3.2;
  if (timingPos >= 98) { timingPos = 98; timingDir = -1; }
  if (timingPos <= 0)  { timingPos = 0;  timingDir = 1; }
  const cur = document.getElementById('rpgCursor');
  if (cur) cur.style.left = timingPos + '%';
}, 35);

function isSweetSpot() { return timingPos >= 40 && timingPos <= 60; }

function updateHud(msg) {
  document.getElementById('rpgDialogue').textContent = msg;
  document.getElementById('rpgStats').textContent =
    `ANTHR0-PC HP: ${playerHp}/50 | FOE: ${mob.name} (${Math.max(0, mobHp)}/${mob.hp} HP)`;
}

function spawnNext() {
  mob = SATIRE_MOBS[Math.floor(Math.random() * SATIRE_MOBS.length)];
  mobHp = mob.hp;
  playerHp = Math.min(50, playerHp + 10);
  updateHud(`A wild ${mob.name} blocks the webring bridge! ${mob.line}`);
}

document.getElementById('actSmack').onclick = () => {
  const crit = isSweetSpot();
  const dmg = crit ? 24 : 10;
  mobHp -= dmg;
  if (mobHp <= 0) {
    updateHud(`${crit ? 'ACTION COMMAND CRUSH!!' : 'Hit!'} Dealt ${dmg} DMG! ${mob.name} dissolved into static wafers!`);
  } else {
    playerHp = Math.max(5, playerHp - 6);
    updateHud(`${crit ? 'TIMED ACTION HIT!!' : 'Glancing blow.'} Dealt ${dmg} DMG! ${mob.name} counter-tweets for 6 DMG!`);
  }
};

document.getElementById('actRoast').onclick = () => {
  const crit = isSweetSpot();
  const dmg = (mob.weak === 'ROAST' ? 22 : 12) + (crit ? 10 : 0);
  mobHp -= dmg;
  if (mobHp <= 0) {
    updateHud(`CRITICAL SATIRE! You exposed ${mob.name}'s pitch deck for ${dmg} DMG! Enemy defeated!`);
  } else {
    updateHud(`You deployed a biting parody (${dmg} DMG)! ${mob.name}'s morale is crumbling!`);
  }
};

document.getElementById('actSpare').onclick = () => {
  if (mobHp <= mob.hp * 0.5 || isSweetSpot()) {
    updateHud(`MERCY RECRUIT SUCCESS! ${mob.name} joined your Ring-Pet Habitat! Seed: ${mob.drop}`);
    const strInput = Array.from(document.querySelectorAll('input[type="text"]')).find(i => /url|seed|string|hatch/i.test(i.placeholder || ''));
    if (strInput) {
      strInput.value = mob.drop;
      strInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  } else {
    updateHud(`${mob.name} isn't weakened yet—land a Timed Smack or hit the green sweet spot to Spare!`);
  }
};

document.getElementById('actNextMob').onclick = spawnNext;
})();