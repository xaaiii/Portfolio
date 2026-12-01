import { getCollection, type CollectionEntry } from 'astro:content';
import { categories, categoryOrder, type CategoryKey } from './site';

export type Project = CollectionEntry<'projects'> & { code: string };

// All projects, ordered by category then `order`, each tagged with a
// short index code like "ROB / 02" used on cards and detail pages.
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  const out: Project[] = [];
  for (const cat of categoryOrder) {
    all
      .filter((p) => p.data.category === cat)
      .sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title))
      .forEach((p, i) => out.push({ ...p, code: `${categories[cat].code} / ${String(i + 1).padStart(2, '0')}` }));
  }
  return out;
}

export function groupByCategory(projects: Project[]) {
  return categoryOrder
    .map((key: CategoryKey) => ({
      key,
      label: categories[key].label,
      items: projects.filter((p) => p.data.category === key && !p.data.featured),
    }))
    .filter((g) => g.items.length > 0);
}
