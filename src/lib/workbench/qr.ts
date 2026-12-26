import qrCode from 'qrcode-generator';
import { setup, el } from './ui';
export function qr() {
  const { panel, t, preview, select, clear, download, reset, live, fail } = setup();
  const field = el('textarea', el('label', panel, t.content));
  field.defaultValue = 'https://xnian.app/';
  field.maxLength = 2953;
  const levels = ['M', 'L', 'Q', 'H'] as const,
    level = select(t.level, [...levels]);
  const canvas = el('canvas', preview),
    ctx = canvas.getContext('2d')!;
  let version = 0;
  function update() {
    const id = ++version;
    clear();
    canvas.hidden = true;
    try {
      if (!field.value.trim()) return fail();
      const code = qrCode(0, levels[level.selectedIndex]);
      qrCode.stringToBytes = (s) => Array.from(new TextEncoder().encode(s));
      code.addData(field.value);
      code.make();
      const n = code.getModuleCount(),
        scale = Math.ceil(768 / (n + 8));
      canvas.width = canvas.height = (n + 8) * scale;
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'black';
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++)
          if (code.isDark(y, x)) ctx.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
      canvas.hidden = false;
      download(new Blob([code.createSvgTag(scale, scale * 4)], { type: 'image/svg+xml' }), 'qr.svg');
      canvas.toBlob((blob) => {
        if (blob && id === version) download(blob, 'qr.png');
      });
    } catch {
      fail();
    }
  }
  reset(update);
  live(update);
}
