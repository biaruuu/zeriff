'use client';
import Link from 'next/link';
import { useState } from 'react';
import styled from 'styled-components';
import { fetchFeed, GENRES, PERIODS } from '@/lib/feeds';
import { useAsync } from '@/lib/useAsync';
import type { Kind, Period, Source } from '@/types/anime';
import AnimeCard, { SkeletonCard } from './AnimeCard';
import Dropdown from './Dropdown';
import { ChevronRight } from './Icons';
import Scroller from './Scroller';
import SourceSwitch from './SourceSwitch';

const Section = styled.section`
  padding: 0 var(--page-pad);
  margin-top: clamp(28px, 4vw, 52px);
`;

const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
`;

const Title = styled.h2`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin: 0;
  font-size: clamp(1.375rem, 1.1rem + 1vw, 1.9rem);
  line-height: 1.2;
  font-weight: 500;
  letter-spacing: -0.02em;

  .dim { color: var(--fx-fg-2); }
  .strong { font-weight: 700; }
`;

const ViewAll = styled(Link)`
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
  font-size: 14px;
  font-weight: 600;
  color: var(--fx-fg-2);
  transition: color 0.2s ease;
  svg { width: 14px; height: 14px; }
  @media (hover: hover) { &:hover { color: var(--fx-fg); } }
`;

const ErrorBox = styled.p`
  margin: 0;
  padding: 28px;
  border-radius: 18px;
  text-align: center;
  color: var(--fx-fg-3);
  background: var(--fx-fill);
  box-shadow: inset 0 0 0 1px var(--fx-ring);
`;

interface Props {
  kind: Kind;
  mode: 'period' | 'genre';
  initialPeriod?: Period;
  initialGenre?: string;
}

export default function SectionRow({ kind, mode, initialPeriod = 'weekly', initialGenre = 'Romance' }: Props) {
  const [source, setSource] = useState<Source>('anilist');
  const [period, setPeriod] = useState<Period>(mode === 'genre' ? 'monthly' : initialPeriod);
  const [genre, setGenre] = useState(initialGenre);

  const g = mode === 'genre' ? genre : undefined;
  const { data, loading, error } = useAsync(
    () => fetchFeed({ kind, source, period, genre: g, perPage: 16 }),
    [kind, source, period, g],
  );

  const qs = new URLSearchParams({ kind, source, period, ...(g ? { genre: g } : {}) });

  return (
    <Section>
      <Head>
        <Title>
          <span className="dim">Top</span>
          {mode === 'period' ? (
            <Dropdown value={period} options={PERIODS} onChange={setPeriod} />
          ) : (
            <Dropdown value={genre} options={GENRES.map((x) => ({ value: x.name, label: x.name }))} onChange={setGenre} />
          )}
          <span className="dim">{kind === 'movie' ? 'Movies' : 'Animes'}</span>
          <SourceSwitch value={source} onChange={setSource} />
        </Title>
        <ViewAll href={`/browse?${qs}`}>
          View All <ChevronRight />
        </ViewAll>
      </Head>

      {error ? (
        <ErrorBox>Couldn&apos;t load this list right now. Try switching the source.</ErrorBox>
      ) : (
        <Scroller>
          {loading || !data
            ? Array.from({ length: 10 }, (_, i) => <SkeletonCard key={i} />)
            : data.items.map((a) => <AnimeCard key={a.key} anime={a} />)}
        </Scroller>
      )}
    </Section>
  );
}
