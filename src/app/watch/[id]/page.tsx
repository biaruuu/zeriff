import { Suspense } from 'react';
import WatchClient from './WatchClient';

export default function WatchPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={null}>
      <WatchClient id={Number(params.id)} />
    </Suspense>
  );
}
