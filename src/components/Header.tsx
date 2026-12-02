'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import styled from 'styled-components';
import { SearchIcon } from './Icons';

const Bar = styled.header<{ $solid: boolean }>`
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: clamp(12px, 2vw, 28px);
  height: var(--nav-h);
  padding: 0 var(--page-pad);
  background: ${({ $solid }) => ($solid ? 'rgb(0 0 0 / .62)' : 'linear-gradient(to bottom, rgb(0 0 0 / .7), transparent)')};
  -webkit-backdrop-filter: ${({ $solid }) => ($solid ? 'blur(22px) saturate(1.6)' : 'none')};
  backdrop-filter: ${({ $solid }) => ($solid ? 'blur(22px) saturate(1.6)' : 'none')};
  box-shadow: ${({ $solid }) => ($solid ? '0 1px 0 var(--fx-hair)' : 'none')};
  transition: background 0.3s ease, box-shadow 0.3s ease;
`;

const Logo = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.04em;

  i {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 10px;
    font-style: normal;
    font-size: 17px;
    color: var(--fx-lit-ink);
    background: var(--fx-lit);
  }
`;

const Nav = styled.nav`
  display: none;
  align-items: center;
  gap: 2px;
  height: 44px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--fx-fill-2);
  box-shadow: inset 0 0 0 1px var(--fx-ring-2), inset 0 1px #ffffff0f;
  -webkit-backdrop-filter: blur(22px) saturate(1.6);
  backdrop-filter: blur(22px) saturate(1.6);

  @media (min-width: 720px) { display: inline-flex; }
`;

const NavLink = styled(Link)<{ $on: boolean }>`
  display: inline-flex;
  align-items: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.005em;
  color: ${({ $on }) => ($on ? 'var(--fx-lit-ink)' : 'var(--fx-fg-2)')};
  background: ${({ $on }) => ($on ? 'var(--fx-lit)' : 'transparent')};
  transition: background-color 0.2s ease, color 0.2s ease;
  @media (hover: hover) { &:hover { background: ${({ $on }) => ($on ? 'var(--fx-lit)' : 'var(--fx-fill-3)')}; } }
`;

const Search = styled.form`
  position: relative;
  flex: 1;
  max-width: 420px;
  margin-left: auto;

  svg { position: absolute; left: 16px; top: 50%; width: 18px; height: 18px; translate: 0 -50%; color: var(--fx-fg-3); pointer-events: none; }
  input {
    width: 100%;
    height: 44px;
    padding: 0 18px 0 44px;
    border: 0;
    border-radius: 999px;
    outline-offset: 2px;
    background: var(--fx-fill-2);
    box-shadow: inset 0 0 0 1px var(--fx-ring-2);
    transition: background-color 0.2s ease, box-shadow 0.2s ease;
  }
  input::placeholder { color: var(--fx-fg-4); }
  input:focus { background: var(--fx-fill-3); }
`;

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/browse?kind=tv&period=weekly&source=anilist', label: 'Trending', match: '/browse' },
  { href: '/browse?kind=movie&period=alltime&source=anilist', label: 'Movies', match: '/__movies' },
];

export default function Header() {
  const router = useRouter();
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [q, setQ] = useState('');

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <Bar $solid={solid}>
      <Logo href="/" aria-label="Zeriff home">
        <i>Z</i>
        <span>Zeriff</span>
      </Logo>
      <Nav aria-label="Primary">
        {LINKS.map((l) => (
          <NavLink key={l.label} href={l.href} $on={l.href === '/' ? path === '/' : path.startsWith(l.match ?? l.href) && l.label === 'Trending'}>
            {l.label}
          </NavLink>
        ))}
      </Nav>
      <Search onSubmit={submit} role="search">
        <SearchIcon />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search anime…" aria-label="Search anime" />
      </Search>
    </Bar>
  );
}
