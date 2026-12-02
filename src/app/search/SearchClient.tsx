'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import PosterGrid, { Notice, Page, PageTitle } from '@/components/PosterGrid';
import SourceSwitch from '@/components/SourceSwitch';
import { searchAnime } from '@/lib/feeds';
import { useAsync } from '@/lib/useAsync';
import type { Source } from '@/types/anime';

export default function SearchClient() {
  const q = useSearchParams().get('q')?.trim() ?? '';
  const [source, setSource] = useState<Source>('anilist');
  const { data, loading, error } = useAsync(
    () => (q ? searchAnime(q, source) : Promise.resolve({ items: [], hasNext: false })),
    [q, source],
  );

  return (
    <Page>
      <PageTitle>
        <span>{q ? `Results for “${q}”` : 'Search'}</span>
        <SourceSwitch value={source} onChange={setSource} />
      </PageTitle>
      <PosterGrid items={data?.items ?? []} loading={loading} />
      {error && <Notice>Search failed. Try the other source.</Notice>}
      {!loading && !error && q && data?.items.length === 0 && <Notice>No results.</Notice>}
      {!q && <Notice>Type a title in the search bar above.</Notice>}
    </Page>
  );
}
