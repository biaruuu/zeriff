# Zeriff

An anime discovery and streaming front-end built with **Next.js (App Router) + TypeScript + styled-components**.
The visual language (Geist typeface, near-black canvas, translucent glass fills, hairline rings, spring motion,
pill controls and poster rows with MAL / AniList switches) is modelled on anipm.pk.

## Data

| Source | API | Used for |
| --- | --- | --- |
| AniList | GraphQL (`graphql.anilist.co`) | trending / popular / top lists, search, details, recommendations |
| MyAnimeList | Jikan v4 (`api.jikan.moe`) | the same lists via the **MAL** chip |

Every row on the home page has a **MAL / AniList** switch, a period or genre dropdown and a **View All** page.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Player

`/watch/[id]?ep=N` embeds whatever URL you configure in `NEXT_PUBLIC_PLAYER_URL`
(placeholders `{anilistId}`, `{malId}`, `{ep}`). Without it the page falls back to the title's official trailer.
Only connect sources you have the rights to stream.

## Structure

```
src/app          routes: /, /browse, /search, /anime/[id], /watch/[id]
src/components   Header, Hero, SectionRow, AnimeCard, Scroller, Dropdown, SourceSwitch…
src/lib          anilist.ts, jikan.ts, feeds.ts, styled-components registry
src/styles       GlobalStyle (design tokens)
```
