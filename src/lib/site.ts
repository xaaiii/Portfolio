// Prefix a root-relative path with the deploy base (needed for GitHub Pages
// project sites). External URLs and anchors pass through untouched.
export function url(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export const categories = {
  robotics: { label: 'Robotics', code: 'ROB' },
  embedded: { label: 'Embedded & Gadgets', code: 'EMB' },
  design: { label: 'Mechanical Design & Analysis', code: 'MDA' },
  fabrication: { label: 'Fabrication & Manufacturing', code: 'FAB' },
} as const;

export type CategoryKey = keyof typeof categories;
export const categoryOrder: CategoryKey[] = ['robotics', 'embedded', 'design', 'fabrication'];

// Visitor analytics (Umami Cloud: no cookies, so no consent banner needed).
// Paste the Website ID from cloud.umami.is between the quotes to switch it on.
// Empty means off: no script is loaded and nothing is tracked.
export const umamiWebsiteId = 'c02c7269-51c7-428a-9dbb-1e63806b6d85';
// Only visits to the live site are counted, never local previews.
export const liveDomain = 'zirel-jed-m-manguiat.vercel.app';

export const isPlaceholder = (s: string) => /\[ADD:[^\]]*\]/.test(s);
