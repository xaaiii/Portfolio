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

export const isPlaceholder = (s: string) => /\[ADD:[^\]]*\]/.test(s);
