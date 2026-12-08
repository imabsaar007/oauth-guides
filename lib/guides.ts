import 'server-only';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { GuideSchema, type Guide } from './schema';
export function getAllGuides(): Guide[] {
  const dir = path.join(process.cwd(), 'data', 'guides');
  const guides = readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(file => {
    const guide = GuideSchema.parse(JSON.parse(readFileSync(path.join(dir, file), 'utf8')));
    if (file !== `${guide.slug}.json`) throw new Error(`Slug mismatch: ${file}`);
    return guide;
  });
  return guides;
}
export function getGuideBySlug(slug: string): Guide | undefined { return getAllGuides().find(g => g.slug === slug); }
export function searchGuides(query: string): Guide[] {
  const q = query.trim().toLowerCase();
  return getAllGuides().filter(g => [g.app_name,g.slug,g.category,g.auth_type].some(v => v.toLowerCase().includes(q)));
}
export function getGeneratedGuide(slug:string):Guide|undefined {
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))return undefined;
 try{return GuideSchema.parse(JSON.parse(readFileSync(path.join(process.cwd(),'data','generated',`${slug}.json`),'utf8')));}catch{return undefined;}
}
