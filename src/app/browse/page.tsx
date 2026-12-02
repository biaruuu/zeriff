import { Suspense } from 'react';
import BrowseClient from './BrowseClient';

export const metadata = { title: 'Browse' };

export default function BrowsePage() {
  return (
    <Suspense fallback={null}>
      <BrowseClient />
    </Suspense>
  );
}
