'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Dropdown from '@/components/Dropdown';
import PosterGrid, { MoreButton, Notice, Page, PageTitle } from '@/components/PosterGrid';
import SourceSwitch from '@/components/SourceSwitch';
import { fetchFeed, GENRES, PERIODS } from '@/lib/feeds';
import type { Anime, Kind, Period, Source } from '@/types/anime';

export default function BrowseClient() {
  const sp = useSearchParams();
  const [kind] = useState<Kind>(sp.get('kind') === 'movie' ? 'movie' : 'tv');
  const [source, setSource] = useState<Source>(sp.get('source') === 'mal' ? 'mal' : 'anilist');
  const [period, setPeriod] = useState<Period>((sp.get('period') as Period) || 'weekly');
  const [genre, setGenre] = useState(sp.get('genre') || 'all');

  const [items, setItems] = useState<Anime[]>([]);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(false);
    fetchFeed({ kind, source, period, genre: genre === 'all' ? undefined : genre, page, perPage: 24 })
      .then((f) => {
        if (!alive) return;
        setItems((prev) => {
          const seen = new Set(prev.map((a) => a.key));
          return page === 1 ? f.items : [...prev, ...f.items.filter((a) => !seen.has(a.key))];
        });
        setHasNext(f.hasNext);
      })
      .catch(() => alive && setError(true))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [kind, source, period, genre, page]);

  const reset = <T,>(set: (v: T) => void) => (v: T) => {
    setItems([]);
    setPage(1);
    set(v);
  };

  return (
    <Page>
      <PageTitle>
        <span>Top</span>
        <Dropdown value={period} options={PERIODS} onChange={reset(setPeriod)} />
        <span>{kind === 'movie' ? 'Movies' : 'Animes'}</span>
        <Dropdown
          value={genre}
          options={[{ value: 'all', label: 'All genres' }, ...GENRES.map((g) => ({ value: g.name, label: g.name }))]}
          onChange={reset(setGenre)}
        />
        <SourceSwitch value={source} onChange={reset(setSource)} />
      </PageTitle>
      <PosterGrid items={items} loading={loading} />
      {error && <Notice>Couldn&apos;t load results. Try another source.</Notice>}
      {!loading && !error && items.length === 0 && <Notice>Nothing found.</Notice>}
      {hasNext && !loading && <MoreButton onClick={() => setPage((p) => p + 1)}>Load more</MoreButton>}
    </Page>
  );
}
