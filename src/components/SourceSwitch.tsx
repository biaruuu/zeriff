'use client';
import styled from 'styled-components';
import type { Source } from '@/types/anime';

const Group = styled.span`
  display: inline-flex;
  gap: 8px;
`;

const Chip = styled.button<{ $on: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 14px 0 7px;
  border: 0;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0;
  color: ${({ $on }) => ($on ? 'var(--fx-fg)' : 'var(--fx-fg-3)')};
  background: ${({ $on }) => ($on ? 'var(--fx-fill-3)' : 'var(--fx-fill)')};
  box-shadow: inset 0 0 0 1px ${({ $on }) => ($on ? 'var(--fx-ring-2)' : 'var(--fx-ring)')};
  transition: background-color 0.2s ease, color 0.2s ease, scale 0.35s var(--fx-quart);
  &:active { scale: 0.95; }
  @media (hover: hover) { &:hover { background: var(--fx-fill-3); color: var(--fx-fg); } }
`;

const Badge = styled.span<{ $bg: string }>`
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 7px;
  background: ${({ $bg }) => $bg};
  color: #fff;
  font-size: 8px;
  font-weight: 800;
  letter-spacing: -0.02em;
`;

export default function SourceSwitch({ value, onChange }: { value: Source; onChange: (s: Source) => void }) {
  return (
    <Group role="group" aria-label="Data source">
      <Chip type="button" $on={value === 'mal'} aria-pressed={value === 'mal'} onClick={() => onChange('mal')}>
        <Badge $bg="#2e51a2">MAL</Badge>MAL
      </Chip>
      <Chip type="button" $on={value === 'anilist'} aria-pressed={value === 'anilist'} onClick={() => onChange('anilist')}>
        <Badge $bg="#02a9ff">A</Badge>AniList
      </Chip>
    </Group>
  );
}
