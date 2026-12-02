'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { ChevronLeft, ChevronRight } from './Icons';

const Wrap = styled.div`
  position: relative;
`;

const Track = styled.div`
  --gap: 14px;
  --n: 2.4;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - var(--gap) * (var(--n) - 1)) / var(--n));
  gap: var(--gap);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  padding: 6px 0 14px;
  margin: -6px 0 -14px;

  &::-webkit-scrollbar { display: none; }
  & > * { scroll-snap-align: start; }

  @media (min-width: 560px) { --n: 3.4; }
  @media (min-width: 768px) { --n: 4.4; }
  @media (min-width: 1024px) { --n: 6; --gap: 16px; }
  @media (min-width: 1400px) { --n: 8; --gap: 18px; }
`;

const Arrow = styled.button<{ $side: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  ${({ $side }) => ($side === 'left' ? 'left: -10px;' : 'right: -10px;')}
  z-index: 3;
  display: none;
  place-items: center;
  width: 38px;
  height: 38px;
  margin-top: -19px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  color: var(--fx-fg);
  background: var(--fx-panel);
  box-shadow: inset 0 0 0 1px var(--fx-ring-2), var(--fx-panel-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(1.5);
  backdrop-filter: blur(18px) saturate(1.5);
  transition: scale 0.35s var(--fx-quart), background-color 0.2s ease;

  svg { width: 18px; height: 18px; }
  &:active { scale: 0.92; }
  @media (hover: hover) {
    display: grid;
    &:hover { background: rgb(60 60 64 / .8); }
  }
`;

export default function Scroller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update, children]);

  const go = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: 'smooth' });

  return (
    <Wrap>
      {!edge.start && (
        <Arrow $side="left" aria-label="Scroll left" onClick={() => go(-1)}>
          <ChevronLeft />
        </Arrow>
      )}
      <Track ref={ref} onScroll={update}>
        {children}
      </Track>
      {!edge.end && (
        <Arrow $side="right" aria-label="Scroll right" onClick={() => go(1)}>
          <ChevronRight />
        </Arrow>
      )}
    </Wrap>
  );
}
