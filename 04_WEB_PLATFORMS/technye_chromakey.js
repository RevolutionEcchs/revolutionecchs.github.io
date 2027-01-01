(function(){
  window.TechnyeChromaKey = {
    PRESETS: {
      none: null,
      black: { r: 0, g: 0, b: 0, tol: 55, feather: 25 },
      white: { r: 255, g: 255, b: 255, tol: 50, feather: 25 },
      green: { r: 0, g: 255, b: 0, tol: 115, feather: 35 },
      blue:  { r: 0, g: 71, b: 187, tol: 110, feather: 35 },
      magenta: { r: 255, g: 0, b: 255, tol: 105, feather: 30 }
    },
    hexToRgb(hex) {
      const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || "#000000");
      return m ? { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) } : { r: 0, g: 0, b: 0 };
    },
    keyImageData(imgData, targetRgb, tol = 60, feather = 25) {
      const d = imgData.data, t2 = tol * tol, f2 = (tol + feather) * (tol + feather);
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] === 0) continue;
        const dr = d[i] - targetRgb.r, dg = d[i + 1] - targetRgb.g, db = d[i + 2] - targetRgb.b;
        const dist2 = dr * dr + dg * dg + db * db;
        if (dist2 <= t2) d[i + 3] = 0;
        else if (dist2 < f2) d[i + 3] = Math.round(d[i + 3] * ((Math.sqrt(dist2) - tol) / Math.max(1, feather)));
      }
      return imgData;
    },
    keyDataUrl(dataUrl, opts = {}) {
      return new Promise((resolve) => {
        if (!dataUrl || opts.mode === "none") return resolve(dataUrl);
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = img.naturalWidth || img.width || 256;
          c.height = img.naturalHeight || img.height || 256;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, c.width, c.height);
          const preset = this.PRESETS[opts.mode];
          const rgb = opts.color ? this.hexToRgb(opts.color) : (preset || { r: 0, g: 0, b: 0 });
          const tol = Number(opts.tol ?? preset?.tol ?? 60);
          const feather = Number(opts.feather ?? preset?.feather ?? 25);
          const id = ctx.getImageData(0, 0, c.width, c.height);
          ctx.putImageData(this.keyImageData(id, rgb, tol, feather), 0, 0);
          resolve(c.toDataURL("image/png"));
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
      });
    }
  };
})();
