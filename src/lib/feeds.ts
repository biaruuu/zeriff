import type { Feed, Kind, Period, Source } from '@/types/anime';
import { anilistList } from './anilist';
import { jikanSearch, jikanTop } from './jikan';

export const GENRES = [
  { name: 'Action', mal: 1 },
  { name: 'Adventure', mal: 2 },
  { name: 'Comedy', mal: 4 },
  { name: 'Drama', mal: 8 },
  { name: 'Fantasy', mal: 10 },
  { name: 'Horror', mal: 14 },
  { name: 'Mystery', mal: 7 },
  { name: 'Romance', mal: 22 },
  { name: 'Sci-Fi', mal: 24 },
  { name: 'Slice of Life', mal: 36 },
  { name: 'Sports', mal: 30 },
  { name: 'Supernatural', mal: 37 },
];

export const PERIODS: { value: Period; label: string }[] = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'alltime', label: 'All Time' },
];

export interface FeedOpts {
  kind: Kind;
  source: Source;
  period: Period;
  genre?: string;
  page?: number;
  perPage?: number;
}

const AL_SORT: Record<Period, string> = {
  weekly: 'TRENDING_DESC',
  monthly: 'POPULARITY_DESC',
  alltime: 'SCORE_DESC',
};

const MAL_FILTER: Record<Kind, Record<Period, string | undefined>> = {
  tv: { weekly: 'airing', monthly: 'bypopularity', alltime: undefined },
  movie: { weekly: 'bypopularity', monthly: 'favorite', alltime: undefined },
};

export function fetchFeed(o: FeedOpts): Promise<Feed> {
  const genre = GENRES.find((g) => g.name === o.genre);
  if (o.source === 'mal') {
    return jikanTop({
      type: o.kind,
      filter: MAL_FILTER[o.kind][o.period],
      genre: genre?.mal,
      orderBy: o.period === 'alltime' ? 'score' : 'members',
      page: o.page,
      limit: o.perPage,
    });
  }
  return anilistList({
    sort: AL_SORT[o.period],
    formats: o.kind === 'movie' ? ['MOVIE'] : ['TV', 'ONA'],
    genre: o.genre,
    page: o.page,
    perPage: o.perPage,
  });
}

export function searchAnime(query: string, source: Source, page = 1): Promise<Feed> {
  if (source === 'mal') return jikanSearch(query, page);
  return anilistList({ sort: 'SEARCH_MATCH', search: query, page, perPage: 24 });
}
