'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import styled from 'styled-components';
import EpisodeList, { availableEpisodes } from '@/components/EpisodeList';
import { Btn } from '@/components/Hero';
import { Notice } from '@/components/PosterGrid';
import { anilistDetail } from '@/lib/anilist';
import { useAsync } from '@/lib/useAsync';

const Page = styled.main`
  padding: clamp(12px, 2vw, 28px) var(--page-pad) 80px;
`;

const Frame = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 22px;
  background: var(--fx-raised);
  box-shadow: inset 0 0 0 1px var(--fx-ring), 0 30px 70px -30px rgb(0 0 0 / .9);

  iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
`;

const Empty = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  gap: 8px;
  padding: 24px;
  text-align: center;
  color: var(--fx-fg-3);
  strong { color: var(--fx-fg); font-size: 18px; }
`;

const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin: 20px 0 28px;
  h1 { margin: 0; font-size: clamp(1.3125rem, 1.1rem + 0.9vw, 1.6875rem); letter-spacing: -0.02em; }
  h1 a:hover { text-decoration: underline; text-underline-offset: 5px; }
  span { color: var(--fx-fg-3); font-weight: 500; margin-left: 10px; }
`;

const Nav = styled.div`
  display: flex;
  gap: 8px;
`;

const PLAYER = process.env.NEXT_PUBLIC_PLAYER_URL;

export default function WatchClient({ id }: { id: number }) {
  const ep = Math.max(1, Number(useSearchParams().get('ep')) || 1);
  const { data: d, loading, error } = useAsync(() => anilistDetail(id), [id]);

  useEffect(() => {
    if (d) document.title = `${d.title} · Episode ${ep} · Zeriff`;
  }, [d, ep]);

  if (error) return <Notice>Couldn&apos;t load this title.</Notice>;
  if (loading || !d) return <Notice>Loading…</Notice>;

  const total = availableEpisodes(d);
  const src = PLAYER
    ? PLAYER.replace('{anilistId}', String(id)).replace('{malId}', String(d.malId ?? '')).replace('{ep}', String(ep))
    : d.trailerYoutubeId
      ? `https://www.youtube-nocookie.com/embed/${d.trailerYoutubeId}`
      : null;

  return (
    <Page>
      <Frame>
        {src ? (
          <iframe src={src} title={`${d.title} episode ${ep}`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="origin" />
        ) : (
          <Empty>
            <strong>No player connected</strong>
            Set NEXT_PUBLIC_PLAYER_URL to plug in your own episode source.
          </Empty>
        )}
      </Frame>

      <Bar>
        <h1>
          <Link href={`/anime/${id}`}>{d.title}</Link>
          <span>Episode {ep}</span>
        </h1>
        <Nav>
          {ep > 1 && <Btn href={`/watch/${id}?ep=${ep - 1}`}>Previous</Btn>}
          {ep < total && <Btn $lit href={`/watch/${id}?ep=${ep + 1}`}>Next episode</Btn>}
        </Nav>
      </Bar>

      <EpisodeList id={id} total={total} current={ep} />
    </Page>
  );
}
