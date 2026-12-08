// Resize a logo to at most LOGO_MAX_PX on its longest side (keeps transparency).
// Falls back to the original if the browser can't decode it.
export const LOGO_MAX_PX = 256;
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
      const small = canvas.toDataURL('image/png');
      resolve(small.length < dataUrl.length ? small : dataUrl);
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });

// Logos larger than this (as a data URL) get shrunk automatically after load
export const LOGO_SHRINK_THRESHOLD = 150_000;
