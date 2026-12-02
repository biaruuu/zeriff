import type { Anime, AnimeDetail, Feed } from '@/types/anime';

const ENDPOINT = 'https://graphql.anilist.co';

const CARD = `id idMal title{romaji english} coverImage{extraLarge large color} bannerImage genres episodes averageScore status format seasonYear description(asHtml:false) trailer{id site}`;

interface Media {
  id: number;
  idMal: number | null;
  title: { romaji: string | null; english: string | null };
  coverImage: { extraLarge: string | null; large: string | null; color: string | null };
  bannerImage: string | null;
  genres: string[];
  episodes: number | null;
  averageScore: number | null;
  status: string | null;
  format: string | null;
  seasonYear: number | null;
  description: string | null;
  trailer: { id: string; site: string } | null;
}

async function gql<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`AniList responded ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0]?.message ?? 'AniList error');
  return json.data as T;
}

const FORMAT_LABEL: Record<string, string> = {
  TV: 'TV',
  TV_SHORT: 'TV Short',
  MOVIE: 'Movie',
  SPECIAL: 'Special',
  OVA: 'OVA',
  ONA: 'ONA',
  MUSIC: 'Music',
};

export function normalizeMedia(m: Media): Anime {
  return {
    key: `al-${m.id}`,
    anilistId: m.id,
    malId: m.idMal ?? undefined,
    title: m.title.english || m.title.romaji || 'Untitled',
    image: m.coverImage.extraLarge || m.coverImage.large || '',
    color: m.coverImage.color,
    banner: m.bannerImage,
    genres: m.genres ?? [],
    episodes: m.episodes,
    score: m.averageScore ? m.averageScore / 10 : null,
    format: m.format ? FORMAT_LABEL[m.format] ?? m.format : null,
    year: m.seasonYear,
    status: m.status,
    description: (m.description ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
    trailerYoutubeId: m.trailer?.site === 'youtube' ? m.trailer.id : null,
  };
}

export async function anilistList(o: {
  sort: string;
  formats?: string[];
  genre?: string;
  search?: string;
  page?: number;
  perPage?: number;
}): Promise<Feed> {
  const data = await gql<{ Page: { pageInfo: { hasNextPage: boolean }; media: Media[] } }>(
    `query($page:Int,$perPage:Int,$sort:[MediaSort],$formats:[MediaFormat],$genre:String,$search:String){
      Page(page:$page,perPage:$perPage){
        pageInfo{hasNextPage}
        media(type:ANIME,sort:$sort,format_in:$formats,genre:$genre,search:$search,isAdult:false){${CARD}}
      }
    }`,
    {
      page: o.page ?? 1,
      perPage: o.perPage ?? 16,
      sort: [o.sort],
      formats: o.formats ?? null,
      genre: o.genre ?? null,
      search: o.search ?? null,
    },
  );
  return { items: data.Page.media.map(normalizeMedia), hasNext: data.Page.pageInfo.hasNextPage };
}

export async function anilistDetail(id: number, byMal = false): Promise<AnimeDetail> {
  const arg = byMal ? 'idMal' : 'id';
  const data = await gql<{
    Media: Media & {
      duration: number | null;
      season: string | null;
      studios: { nodes: { name: string }[] };
      nextAiringEpisode: { episode: number } | null;
      recommendations: { nodes: { mediaRecommendation: Media | null }[] };
    };
  }>(
    `query($id:Int){
      Media(${arg}:$id,type:ANIME){
        ${CARD}
        duration season
        studios(isMain:true){nodes{name}}
        nextAiringEpisode{episode}
        recommendations(perPage:12,sort:RATING_DESC){nodes{mediaRecommendation{${CARD}}}}
      }
    }`,
    { id },
  );
  const m = data.Media;
  return {
    ...normalizeMedia(m),
    studio: m.studios.nodes[0]?.name,
    duration: m.duration,
    season: m.season,
    nextEpisode: m.nextAiringEpisode?.episode ?? null,
    related: m.recommendations.nodes
      .map((n) => n.mediaRecommendation)
      .filter((x): x is Media => !!x)
      .map(normalizeMedia),
  };
}
