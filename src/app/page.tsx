import Hero from '@/components/Hero';
import SectionRow from '@/components/SectionRow';

export default function Home() {
  return (
    <main style={{ paddingBottom: 80 }}>
      <Hero />
      <SectionRow kind="tv" mode="period" initialPeriod="weekly" />
      <SectionRow kind="movie" mode="period" initialPeriod="weekly" />
      <SectionRow kind="tv" mode="genre" initialGenre="Romance" />
      <SectionRow kind="tv" mode="genre" initialGenre="Action" />
      <SectionRow kind="tv" mode="genre" initialGenre="Comedy" />
    </main>
  );
}
