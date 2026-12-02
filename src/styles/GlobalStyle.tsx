'use client';
import { createGlobalStyle } from 'styled-components';

/**
 * Design tokens mirrored from anipm.pk: near-black canvas, translucent "fx" fills,
 * hairline rings, spring easing and the Geist typeface.
 */
const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: dark;
    --c-text: 241 241 241;
    --c-bg: 0 0 0;
    --c-bg2: 20 20 20;

    --fx-spring: linear(0, .034, .119, .234, .362, .49, .611, .718, .81, .885, .944, .988, 1.018, 1.038, 1.049, 1.054, 1.054, 1.05, 1.044, 1.037, 1.03, 1.024, 1.017, 1.012, 1.008, 1.004, 1.002, 1, 1);
    --fx-out: cubic-bezier(.16, 1, .3, 1);
    --fx-quart: cubic-bezier(.25, 1, .5, 1);

    --fx-fg: rgb(var(--c-text));
    --fx-fg-2: rgb(var(--c-text) / .8);
    --fx-fg-3: rgb(var(--c-text) / .62);
    --fx-fg-4: rgb(var(--c-text) / .5);
    --fx-fill: rgb(var(--c-text) / .06);
    --fx-fill-2: rgb(var(--c-text) / .1);
    --fx-fill-3: rgb(var(--c-text) / .16);
    --fx-ring: rgb(var(--c-text) / .1);
    --fx-ring-2: rgb(var(--c-text) / .16);
    --fx-hair: rgb(var(--c-text) / .09);
    --fx-lit: rgb(var(--c-text));
    --fx-lit-ink: rgb(var(--c-bg));
    --fx-raised: rgb(var(--c-bg2));
    --fx-panel: rgb(28 28 30 / .72);
    --fx-panel-shadow: 0 28px 64px -18px rgb(0 0 0 / .78), 0 8px 20px -12px rgb(0 0 0 / .6);
    --fx-star: #f5c451;

    --page-pad: clamp(16px, 4.4vw, 84px);
    --nav-h: 72px;
  }

  *, *::before, *::after { box-sizing: border-box; }

  html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }

  body {
    margin: 0;
    min-height: 100dvh;
    font-family: var(--font-geist-sans), 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 15px;
    line-height: 1.5;
    color: var(--fx-fg);
    background:
      radial-gradient(120% 46% at 50% 0%, rgb(74 56 22 / .55), rgb(34 24 8 / .22) 55%, transparent 80%),
      rgb(var(--c-bg));
    background-repeat: no-repeat;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  a { color: inherit; text-decoration: none; }
  button, input { font: inherit; color: inherit; }
  button { cursor: pointer; }
  img { display: block; max-width: 100%; }
  ::selection { background: rgb(var(--c-text) / .24); }

  :focus-visible { outline: 2px solid var(--fx-fg); outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; scroll-behavior: auto !important; }
  }
`;

export default GlobalStyle;
