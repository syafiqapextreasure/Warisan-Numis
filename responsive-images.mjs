import { recreatedWidths } from './recreated-image-widths.mjs';

export function imageSrcset(path) {
  const file = typeof path === 'string' && path.startsWith('/media/') ? path.slice(7) : '';
  if (!Object.hasOwn(recreatedWidths, file)) return '';
  return `/media/small/${file} 640w, /media/medium/${file} 1024w, ${path} ${recreatedWidths[file]}w`;
}

export function responsiveImageAttributes(path, sizes) {
  const srcset = imageSrcset(path);
  return srcset ? ` srcset="${srcset}" sizes="${sizes}"` : '';
}
