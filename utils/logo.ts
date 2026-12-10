// Logos are shown at most 80px wide; 160px keeps them sharp on retina screens.
export const LOGO_MAX_PX = 160;

// Logos larger than this (as a data URL) get shrunk automatically after load
export const LOGO_SHRINK_THRESHOLD = 40_000;

// Resize a logo to at most LOGO_MAX_PX on its longest side, keeping transparency.
// Uses WebP when the browser supports it (much smaller than PNG), otherwise PNG.
// Falls back to the original if the browser can't decode it or the result isn't smaller.
export const shrinkLogo = (dataUrl: string): Promise<string> =>
  new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, LOGO_MAX_PX / Math.max(img.width || 1, img.height || 1));
      const w = Math.max(1, Math.round((img.width || LOGO_MAX_PX) * scale));
      const h = Math.max(1, Math.round((img.height || LOGO_MAX_PX) * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, w, h);
      const webp = canvas.toDataURL('image/webp', 0.85);
      const candidates = [canvas.toDataURL('image/png')];
      if (webp.startsWith('data:image/webp')) candidates.push(webp);
      const best = candidates.reduce((a, b) => (b.length < a.length ? b : a));
      resolve(best.length < dataUrl.length ? best : dataUrl);
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
