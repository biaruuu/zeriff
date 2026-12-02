export type Source = 'anilist' | 'mal';
export type Period = 'weekly' | 'monthly' | 'alltime';
export type Kind = 'tv' | 'movie';

export interface Anime {
  key: string;
  anilistId?: number;
  malId?: number;
  title: string;
  image: string;
  color?: string | null;
  banner?: string | null;
  genres: string[];
  episodes?: number | null;
  score?: number | null;
  format?: string | null;
  year?: number | null;
  status?: string | null;
  description?: string;
  trailerYoutubeId?: string | null;
}

export interface AnimeDetail extends Anime {
  studio?: string;
  duration?: number | null;
  season?: string | null;
  nextEpisode?: number | null;
  related: Anime[];
}

export interface Feed {
  items: Anime[];
  hasNext: boolean;
}

export const animeHref = (a: Anime) =>
  a.anilistId ? `/anime/${a.anilistId}` : `/anime/${a.malId}?src=mal`;
