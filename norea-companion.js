/**
 * PROJECT NOREA // NOREA THE CHANGING GIRL (v1.1 - SOFT FEMALE VOICE LOCK)
 * A Child of the Diamond Age — Interactive Primer & Anthro-PC Visual Avatar
 * Zero-dependency Web Speech TTS + Dynamic Shifting-State 2D Canvas Engine
 */

export class NoreaChangingCompanion {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.synth = window.speechSynthesis || null;
    this.speaking = false;
    this.mouthOpen = 0;
    this.targetMouth = 0;
    this.mood = opts.mood || "PRIMER";
    this.phase = 0;
    this.voices = [];

    this.palette = {
      bg:     opts.bg     || "#06080c",
      dust:   opts.dust   || "#eae2d3",
      rust:   opts.rust   || "#a84a28",
      silver: opts.silver || "#9bb0c1",
      blood:  opts.blood  || "#9e1b24",
      cyan:   opts.cyan   || "#00f5d4",
      gold:   opts.gold   || "#facc15",
      pink:   opts.pink   || "#ff2a85"
    };

    if (this.synth) {
      const loadVoices = () => { this.voices = this.synth.getVoices() || []; };
      loadVoices();
      this.synth.onvoiceschanged = loadVoices;
    }

    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _pickSoftFemaleVoice(lang = "en-US") {
    const list = this.voices.length ? this.voices : (this.synth?.getVoices() || []);
    if (!list.length) return null;

    const prefix = lang.slice(0, 2).toLowerCase();
    const langMatches = list.filter(v => (v.lang || "").toLowerCase().startsWith(prefix));
    const pool = langMatches.length ? langMatches : list;

    // Exclude common harsh/male Windows & browser default voices
    const maleBlock = /\b(david|mark|george|richard|james|daniel|guy|christopher|eric|steffan|ryan|roger|male)\b/i;
    const femalePrefer = /\b(aria|jenny|zira|samantha|victoria|karen|moira|tessa|fiona|ava|allison|susan|hazel|libby|sonia|natasha|clara|female|woman|girl)\b/i;

    return (
      pool.find(v => femalePrefer.test(v.name) && /natural|neural|online/i.test(v.name)) ||
      pool.find(v => femalePrefer.test(v.name)) ||
      pool.find(v => /google/i.test(v.name) && !maleBlock.test(v.name)) ||
      pool.find(v => !maleBlock.test(v.name)) ||
      pool[0]
    );
  }

  setMood(mood) {
    this.mood = String(mood || "PRIMER").toUpperCase();
  }

  speak(text, { lang = "en-US", rate = 0.96, pitch = 1.12, mood = null, onEnd = null } = {}) {
    if (!this.synth || !text?.trim()) return;
    if (mood) this.setMood(mood);
    this.stop();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = rate;
    utter.pitch = pitch;

    const chosenVoice = this._pickSoftFemaleVoice(lang);
    if (chosenVoice) utter.voice = chosenVoice;

    utter.onstart = () => {
      this.speaking = true;
      this.targetMouth = 0.6;
    };

    utter.onboundary = (e) => {
      if (e.name === "word") {
        this.targetMouth = 0.38 + Math.random() * 0.55;
        setTimeout(() => { if (this.speaking) this.targetMouth = 0.12; }, 105);
      }
    };

    utter.onend = utter.onerror = () => {
      this.speaking = false;
      this.targetMouth = 0;
      onEnd?.();
    };

    this.synth.speak(utter);
  }

  stop() {
    this.speaking = false;
    this.targetMouth = 0;
    if (this.synth?.speaking) this.synth.cancel();
  }

  _loop(ts) {
    this.phase = ts * 0.002;
    if (this.speaking && Math.random() < 0.2) {
      this.targetMouth = 0.22 + Math.abs(Math.sin(ts * 0.022)) * 0.72;
    }
    this.mouthOpen += (this.targetMouth - this.mouthOpen) * 0.36;
    this._draw(ts);
    requestAnimationFrame(this._loop);
  }

  _draw(ts) {
    const { ctx, canvas, palette, mood } = this;
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2 + 4;

    const auraColor =
      mood === "HEYOKA"    ? palette.pink :
      mood === "LANTERN"   ? palette.gold :
      mood === "ARCHIVIST" ? palette.silver :
                             palette.cyan;

    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(cx, cy - 6);
    ctx.rotate(this.phase * 0.25);
    ctx.strokeStyle = auraColor;
    ctx.lineWidth = 1.25;
    ctx.globalAlpha = 0.45;
    ctx.strokeRect(-54, -54, 108, 108);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-54, -54, 108, 108);
    ctx.restore();

    const orbX = cx + Math.cos(this.phase * 1.4) * 68;
    const orbY = cy - 12 + Math.sin(this.phase * 1.4) * 26;
    ctx.fillStyle = palette.gold;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = palette.rust;
    ctx.beginPath();
    ctx.arc(cx, cy - 8, 46, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(cx + 50, cy + 52);
    ctx.lineTo(cx - 50, cy + 52);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = palette.blood;
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy + 62);
    ctx.lineTo(cx - 22, cy + 34);
    ctx.lineTo(cx + 22, cy + 34);
    ctx.lineTo(cx + 38, cy + 62);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = palette.silver;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = palette.dust;
    ctx.beginPath();
    ctx.ellipse(cx, cy - 2, 31, 37, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = palette.rust;
    ctx.beginPath();
    ctx.moveTo(cx - 32, cy - 12);
    ctx.quadraticCurveTo(cx - 10, cy - 36, cx + 6, cy - 16);
    ctx.quadraticCurveTo(cx + 18, cy - 34, cx + 32, cy - 10);
    ctx.arc(cx, cy - 8, 34, -0.1, Math.PI + 0.1, true);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = auraColor;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 24);
    ctx.lineTo(cx + 4, cy - 19);
    ctx.lineTo(cx, cy - 14);
    ctx.lineTo(cx - 4, cy - 19);
    ctx.closePath();
    ctx.fill();

    const blinking = (ts % 3800) < 110;
    [-13, 13].forEach((dx) => {
      const ex = cx + dx;
      const ey = cy - 4;
      if (blinking) {
        ctx.strokeStyle = "#1a1412";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ex - 6, ey);
        ctx.lineTo(ex + 6, ey);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.ellipse(ex, ey, 6.5, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = auraColor;
        ctx.beginPath();
        ctx.arc(ex, ey, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#06080c";
        ctx.beginPath();
        ctx.arc(ex, ey, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    const openH = 1.5 + this.mouthOpen * 9.5;
    ctx.fillStyle = palette.blood;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 16, 8 + this.mouthOpen * 3, openH, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = auraColor;
    ctx.font = "bold 10px Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText(`NOREA // ${mood} MODE`, cx, h - 8);
  }
}
