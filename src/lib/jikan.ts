import type { Anime, Feed } from '@/types/anime';

const BASE = 'https://api.jikan.moe/v4';

// Jikan (the unofficial MyAnimeList API) allows ~3 requests/second.
let last = 0;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function request<T>(path: string, retry = 2): Promise<T> {
  const wait = Math.max(0, last + 400 - Date.now());
  last = Date.now() + wait;
  if (wait) await sleep(wait);
  const res = await fetch(`${BASE}${path}`);
  if (res.status === 429 && retry > 0) {
    await sleep(1200);
    return request<T>(path, retry - 1);
  }
  if (!res.ok) throw new Error(`MyAnimeList (Jikan) responded ${res.status}`);
  return (await res.json()) as T;
}

interface JikanAnime {
  mal_id: number;
  title: string;
  title_english: string | null;
  images: { webp?: { large_image_url?: string }; jpg?: { large_image_url?: string } };
  genres: { name: string }[];
  episodes: number | null;
  score: number | null;
  type: string | null;
  year: number | null;
  status: string | null;
  synopsis: string | null;
  trailer?: { youtube_id: string | null };
}

function normalize(a: JikanAnime): Anime {
  return {
    key: `mal-${a.mal_id}`,
    malId: a.mal_id,
    title: a.title_english || a.title,
    image: a.images.webp?.large_image_url || a.images.jpg?.large_image_url || '',
    genres: a.genres?.map((g) => g.name) ?? [],
    episodes: a.episodes,
    score: a.score,
    format: a.type,
    year: a.year,
    status: a.status,
    description: a.synopsis ?? '',
    trailerYoutubeId: a.trailer?.youtube_id ?? null,
  };
}

interface JikanPage {
  data: JikanAnime[];
  pagination?: { has_next_page: boolean };
}

function toFeed(json: JikanPage): Feed {
  const seen = new Set<number>();
  const items = json.data
    .filter((a) => (seen.has(a.mal_id) ? false : (seen.add(a.mal_id), true)))
    .map(normalize);
  return { items, hasNext: !!json.pagination?.has_next_page };
}

export async function jikanTop(o: {
  type: 'tv' | 'movie';
  filter?: string;
  genre?: number;
  orderBy?: 'score' | 'members';
  page?: number;
  limit?: number;
}): Promise<Feed> {
  const q = new URLSearchParams({
    type: o.type,
    sfw: 'true',
    page: String(o.page ?? 1),
    limit: String(o.limit ?? 16),
  });
  if (o.genre) {
    q.set('genres', String(o.genre));
    q.set('order_by', o.orderBy ?? 'members');
    q.set('sort', 'desc');
    return toFeed(await request<JikanPage>(`/anime?${q}`));
  }
  if (o.filter) q.set('filter', o.filter);
  return toFeed(await request<JikanPage>(`/top/anime?${q}`));
}

export async function jikanSearch(query: string, page = 1, limit = 24): Promise<Feed> {
  const q = new URLSearchParams({ q: query, sfw: 'true', page: String(page), limit: String(limit) });
  return toFeed(await request<JikanPage>(`/anime?${q}`));
}
