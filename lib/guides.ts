import 'server-only';

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { GuideSchema, type Guide } from './schema';
import { getSupabase } from './supabase';

// Fetch all static guides from the local JSON library.
export function getAllGuides(): Guide[] {
  const dir = path.join(process.cwd(), 'data', 'guides');

  return readdirSync(dir)
    .filter(file => file.endsWith('.json'))
    .sort()
    .map(file => {
      const guide = GuideSchema.parse(
        JSON.parse(
          readFileSync(path.join(dir, file), 'utf8')
        )
      );

      if (file !== `${guide.slug}.json`) {
        throw new Error(`Slug mismatch: ${file}`);
      }

      return guide;
    });
}

// Fetch a static guide by slug.
export function getGuideBySlug(
  slug: string
): Guide | undefined {
  return getAllGuides().find(guide => guide.slug === slug);
}

// Search the static guide library.
export function searchGuides(query: string): Guide[] {
  const q = query.trim().toLowerCase();

  return getAllGuides().filter(guide =>
    [
      guide.app_name,
      guide.slug,
      guide.category,
      guide.auth_type
    ].some(value => value.toLowerCase().includes(q))
  );
}

// Fetch a dynamically generated guide from Supabase.
export async function getGeneratedGuide(
  slug: string
): Promise<Guide | undefined> {

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return undefined;
  }

  const supabase = getSupabase();

  const { data, error } = await supabase
    .from('generated_guides')
    .select('guide')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error(
      '[Supabase] Guide retrieval failed:',
      error.message
    );

    throw new Error('Failed to retrieve generated guide.');
  }

  if (!data) {
    return undefined;
  }

  const result = GuideSchema.safeParse(data.guide);

  if (!result.success) {
    console.error(
      '[Supabase] Invalid guide schema:',
      result.error.flatten()
    );

    throw new Error('Stored guide has an invalid format.');
  }

  return result.data;
}