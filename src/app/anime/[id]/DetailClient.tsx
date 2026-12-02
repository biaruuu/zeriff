'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import styled from 'styled-components';
import AnimeCard from '@/components/AnimeCard';
import EpisodeList, { availableEpisodes } from '@/components/EpisodeList';
import { Btn } from '@/components/Hero';
import { PlayIcon, StarIcon } from '@/components/Icons';
import { Notice } from '@/components/PosterGrid';
import Scroller from '@/components/Scroller';
import { anilistDetail } from '@/lib/anilist';
import { useAsync } from '@/lib/useAsync';

const Hero = styled.section`
  position: relative;
  margin-top: calc(var(--nav-h) * -1);
  padding: calc(var(--nav-h) + clamp(24px, 6vw, 80px)) var(--page-pad) 36px;
  isolation: isolate;
  overflow: hidden;
`;

const Banner = styled.div<{ $src?: string | null }>`
  position: absolute;
  inset: 0;
  z-index: -2;
  background: ${({ $src }) => ($src ? `url(${$src}) center / cover` : 'transparent')};
  opacity: 0.55;
  &::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, #000 4%, rgb(0 0 0 / .4) 70%, rgb(0 0 0 / .6)); }
`;

const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  @media (min-width: 760px) { flex-direction: row; align-items: flex-end; gap: 36px; }
`;

const Poster = styled.img`
  width: clamp(150px, 22vw, 260px);
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 22px;
  box-shadow: inset 0 0 0 1px var(--fx-ring), 0 30px 60px -20px rgb(0 0 0 / .9);
`;

const Info = styled.div`
  min-width: 0;
  max-width: 760px;
  h1 { margin: 0 0 14px; font-size: clamp(1.875rem, 1.35rem + 2.2vw, 3.25rem); line-height: 1.08; font-weight: 700; letter-spacing: -0.03em; text-wrap: balance; }
  p { margin: 0 0 22px; line-height: 1.6; color: var(--fx-fg-2); max-width: 46rem; }
`;

const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 7px 18px;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
  font-weight: 500;
  color: var(--fx-fg-2);
  li { display: inline-flex; align-items: center; gap: 6px; }
  .star { color: var(--fx-star); font-weight: 650; }
  svg { width: 16px; height: 16px; }
`;

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
  span { height: 30px; padding: 0 12px; display: inline-flex; align-items: center; border-radius: 999px; font-size: 13px; font-weight: 520; color: var(--fx-fg-2); background: var(--fx-fill); box-shadow: inset 0 0 0 1px var(--fx-ring); }
`;

const Block = styled.section`
  padding: 0 var(--page-pad);
  margin-top: 36px;
  h2 { margin: 0 0 16px; font-size: clamp(1.3125rem, 1.1rem + 0.9vw, 1.6875rem); font-weight: 700; letter-spacing: -0.02em; }
`;

export default function DetailClient({ id }: { id: number }) {
  const byMal = useSearchParams().get('src') === 'mal';
  const { data: d, loading, error } = useAsync(() => anilistDetail(id, byMal), [id, byMal]);

  useEffect(() => {
    if (d) document.title = `${d.title} · Zeriff`;
  }, [d]);

  if (error) return <Notice>Couldn&apos;t load this title.</Notice>;
  if (loading || !d) return <Notice>Loading…</Notice>;

  const total = availableEpisodes(d);

  return (
    <main style={{ paddingBottom: 80 }}>
      <Hero>
        <Banner $src={d.banner} />
        <Row>
          <Poster src={d.image} alt={d.title} />
          <Info>
            <h1>{d.title}</h1>
            <Facts>
              {!!d.score && <li className="star"><StarIcon />{d.score.toFixed(1)}</li>}
              {d.format && <li>{d.format}</li>}
              {d.year && <li>{d.year}</li>}
              {!!d.episodes && <li>{d.episodes} episodes</li>}
              {!!d.duration && <li>{d.duration} min</li>}
              {d.studio && <li>{d.studio}</li>}
            </Facts>
            <Chips>{d.genres.map((g) => <span key={g}>{g}</span>)}</Chips>
            {d.description && <p>{d.description}</p>}
            <Btn $lit href={`/watch/${d.anilistId}?ep=1`}><PlayIcon /> Watch episode 1</Btn>
          </Info>
        </Row>
      </Hero>

      <Block>
        <h2>Episodes</h2>
        <EpisodeList id={d.anilistId!} total={total} />
      </Block>

      {d.related.length > 0 && (
        <Block>
          <h2>More like this</h2>
          <Scroller>{d.related.map((a) => <AnimeCard key={a.key} anime={a} />)}</Scroller>
        </Block>
      )}
    </main>
  );
}
