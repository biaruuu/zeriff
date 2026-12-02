'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { fetchFeed } from '@/lib/feeds';
import { useAsync } from '@/lib/useAsync';
import { animeHref } from '@/types/anime';
import { InfoIcon, PlayIcon, StarIcon } from './Icons';

const fade = keyframes`from { opacity: 0; scale: 1.04; } to { opacity: 1; scale: 1; }`;

const Wrap = styled.section`
  position: relative;
  min-height: clamp(380px, 56vh, 620px);
  margin-top: calc(var(--nav-h) * -1);
  display: flex;
  align-items: flex-end;
  padding: calc(var(--nav-h) + 40px) var(--page-pad) 56px;
  overflow: hidden;
  isolation: isolate;
`;

const Banner = styled.img`
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: ${fade} 0.9s var(--fx-out);
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(to top, rgb(0 0 0 / 1) 2%, rgb(0 0 0 / .55) 40%, rgb(0 0 0 / .2) 100%),
    linear-gradient(to right, rgb(0 0 0 / .72), transparent 65%);
`;

const Body = styled.div`
  max-width: 640px;
  animation: ${fade} 0.7s var(--fx-out);
`;

const Eyebrow = styled.span`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--fx-fg-3);
`;

const H1 = styled.h1`
  margin: 10px 0 14px;
  font-size: clamp(2.25rem, 1.45rem + 3.4vw, 4.5rem);
  line-height: 1.04;
  font-weight: 700;
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
`;

const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px 18px;
  margin: 0 0 14px;
  padding: 0;
  list-style: none;
  font-size: 15px;
  font-weight: 500;
  color: var(--fx-fg-2);
  li { display: inline-flex; align-items: center; gap: 6px; }
  .star { color: var(--fx-star); font-weight: 650; }
  svg { width: 16px; height: 16px; }
`;

const Lede = styled.p`
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin: 0 0 22px;
  max-width: 42rem;
  font-size: clamp(0.9375rem, 0.88rem + 0.3vw, 1.0625rem);
  line-height: 1.55;
  color: var(--fx-fg-2);
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

export const Btn = styled(Link)<{ $lit?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 22px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $lit }) => ($lit ? 'var(--fx-lit-ink)' : 'var(--fx-fg)')};
  background: ${({ $lit }) => ($lit ? 'var(--fx-lit)' : 'var(--fx-fill-2)')};
  box-shadow: ${({ $lit }) => ($lit ? 'none' : 'inset 0 0 0 1px var(--fx-ring)')};
  transition: background-color 0.2s ease, filter 0.2s ease, scale 0.35s var(--fx-quart);
  svg { width: 18px; height: 18px; }
  &:active { scale: 0.96; }
  @media (hover: hover) { &:hover { filter: brightness(${({ $lit }) => ($lit ? 1.08 : 1.25)}); } }
`;

const Dots = styled.div`
  position: absolute;
  right: var(--page-pad);
  bottom: 28px;
  display: flex;
  gap: 8px;
`;

const Dot = styled.button<{ $on: boolean }>`
  width: ${({ $on }) => ($on ? '26px' : '8px')};
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: ${({ $on }) => ($on ? 'var(--fx-lit)' : 'var(--fx-fill-3)')};
  transition: width 0.5s var(--fx-spring), background-color 0.2s ease;
`;

export default function Hero() {
  const { data } = useAsync(() => fetchFeed({ kind: 'tv', source: 'anilist', period: 'weekly', perPage: 12 }), []);
  const slides = (data?.items ?? []).filter((a) => a.banner).slice(0, 5);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 8000);
    return () => clearInterval(t);
  }, [slides.length]);

  const a = slides[i];
  if (!a) return <Wrap aria-hidden />;

  return (
    <Wrap>
      <Banner key={a.key} src={a.banner!} alt="" />
      <Scrim />
      <Body key={a.key + 'b'}>
        <Eyebrow>Trending this week</Eyebrow>
        <H1>{a.title}</H1>
        <Facts>
          {!!a.score && (
            <li className="star">
              <StarIcon />
              {a.score.toFixed(1)}
            </li>
          )}
          {a.format && <li>{a.format}</li>}
          {a.year && <li>{a.year}</li>}
          {a.genres.slice(0, 3).map((g) => (
            <li key={g}>{g}</li>
          ))}
        </Facts>
        {a.description && <Lede>{a.description}</Lede>}
        <Actions>
          <Btn $lit href={`/watch/${a.anilistId}?ep=1`}>
            <PlayIcon /> Watch now
          </Btn>
          <Btn href={animeHref(a)}>
            <InfoIcon /> Details
          </Btn>
        </Actions>
      </Body>
      {slides.length > 1 && (
        <Dots>
          {slides.map((s, n) => (
            <Dot key={s.key} $on={n === i} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} />
          ))}
        </Dots>
      )}
    </Wrap>
  );
}
