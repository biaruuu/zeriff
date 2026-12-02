'use client';
import Link from 'next/link';
import styled from 'styled-components';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
  gap: 8px;
`;

const Ep = styled(Link)<{ $on?: boolean }>`
  display: grid;
  place-items: center;
  height: 44px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: ${({ $on }) => ($on ? 'var(--fx-lit-ink)' : 'var(--fx-fg-2)')};
  background: ${({ $on }) => ($on ? 'var(--fx-lit)' : 'var(--fx-fill)')};
  box-shadow: ${({ $on }) => ($on ? 'none' : 'inset 0 0 0 1px var(--fx-ring)')};
  transition: background-color 0.2s ease, scale 0.35s var(--fx-quart);
  &:active { scale: 0.94; }
  @media (hover: hover) { &:hover { background: ${({ $on }) => ($on ? 'var(--fx-lit)' : 'var(--fx-fill-3)')}; } }
`;

export default function EpisodeList({ id, total, current }: { id: number; total: number; current?: number }) {
  return (
    <Grid>
      {Array.from({ length: Math.max(total, 1) }, (_, i) => i + 1).map((n) => (
        <Ep key={n} href={`/watch/${id}?ep=${n}`} $on={n === current} scroll={false}>
          {n}
        </Ep>
      ))}
    </Grid>
  );
}

export const availableEpisodes = (d: { episodes?: number | null; nextEpisode?: number | null }) =>
  d.nextEpisode ? Math.max(d.nextEpisode - 1, 1) : d.episodes ?? 1;
