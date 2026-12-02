'use client';
import styled from 'styled-components';
import type { Anime } from '@/types/anime';
import AnimeCard, { SkeletonCard } from './AnimeCard';

export const Page = styled.main`
  padding: clamp(20px, 3vw, 40px) var(--page-pad) 80px;
`;

export const PageTitle = styled.h1`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  margin: 0 0 22px;
  font-size: clamp(1.5rem, 1.25rem + 1.1vw, 2.125rem);
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -0.025em;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(clamp(130px, 14vw, 200px), 1fr));
  gap: 16px;
`;

export const Notice = styled.p`
  margin: 40px 0;
  text-align: center;
  color: var(--fx-fg-3);
`;

export const MoreButton = styled.button`
  display: block;
  height: 46px;
  margin: 34px auto 0;
  padding: 0 26px;
  border: 0;
  border-radius: 999px;
  font-weight: 600;
  background: var(--fx-fill-2);
  box-shadow: inset 0 0 0 1px var(--fx-ring);
  transition: background-color 0.2s ease, scale 0.35s var(--fx-quart);
  &:active { scale: 0.96; }
  &:disabled { opacity: 0.5; pointer-events: none; }
  @media (hover: hover) { &:hover { background: var(--fx-fill-3); } }
`;

export default function PosterGrid({ items, loading, skeletons = 12 }: { items: Anime[]; loading?: boolean; skeletons?: number }) {
  return (
    <Grid>
      {items.map((a) => (
        <AnimeCard key={a.key} anime={a} />
      ))}
      {loading && Array.from({ length: skeletons }, (_, i) => <SkeletonCard key={`s${i}`} />)}
    </Grid>
  );
}
