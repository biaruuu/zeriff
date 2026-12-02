'use client';
import Link from 'next/link';
import styled, { keyframes } from 'styled-components';
import { Anime, animeHref } from '@/types/anime';
import { CcIcon, StarIcon } from './Icons';

const Card = styled(Link)<{ $tint?: string | null }>`
  position: relative;
  display: block;
  aspect-ratio: 2 / 3;
  border-radius: 18px;
  overflow: hidden;
  isolation: isolate;
  background: ${({ $tint }) => $tint || 'var(--fx-raised)'};
  box-shadow: inset 0 0 0 1px var(--fx-ring), 0 10px 28px -14px rgb(0 0 0 / .8);
  transition: transform 0.55s var(--fx-spring), box-shadow 0.3s ease;

  &:active { transform: scale(0.97); }

  @media (hover: hover) {
    &:hover { transform: translateY(-4px) scale(1.025); box-shadow: inset 0 0 0 1px var(--fx-ring-2), 0 22px 40px -16px rgb(0 0 0 / .9); }
    &:hover img { transform: scale(1.06); }
  }
`;

const Poster = styled.img`
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--fx-out);
`;

const Shade = styled.span`
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(to top, rgb(0 0 0 / .88) 0%, rgb(0 0 0 / .5) 26%, rgb(0 0 0 / 0) 54%);
`;

const Info = styled.span`
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: 11px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  text-align: center;
`;

const Title = styled.span`
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13.5px;
  line-height: 1.2;
  font-weight: 650;
  letter-spacing: -0.005em;
  color: #fff;
`;

const Meta = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 11.5px;
  line-height: 1;
  font-weight: 500;
  color: rgb(255 255 255 / .66);
  white-space: nowrap;

  span { display: inline-flex; align-items: center; gap: 4px; }
  svg { width: 12px; height: 12px; }
  .score { color: var(--fx-star); font-weight: 650; }
`;

export default function AnimeCard({ anime }: { anime: Anime }) {
  return (
    <Card href={animeHref(anime)} $tint={anime.color} title={anime.title}>
      {anime.image && <Poster src={anime.image} alt={anime.title} loading="lazy" draggable={false} />}
      <Shade />
      <Info>
        <Title>{anime.title}</Title>
        <Meta>
          {anime.genres[0] && <span>{anime.genres[0]}</span>}
          {!!anime.episodes && (
            <span>
              <CcIcon />
              {anime.episodes}
            </span>
          )}
          {!!anime.score && (
            <span className="score">
              {anime.score.toFixed(1)}
              <StarIcon />
            </span>
          )}
        </Meta>
      </Info>
    </Card>
  );
}

const shimmer = keyframes`
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
`;

export const SkeletonCard = styled.div`
  aspect-ratio: 2 / 3;
  border-radius: 18px;
  background: linear-gradient(100deg, var(--fx-fill) 30%, var(--fx-fill-2) 50%, var(--fx-fill) 70%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.8s linear infinite;
  box-shadow: inset 0 0 0 1px var(--fx-ring);
`;
