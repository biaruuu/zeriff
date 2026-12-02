import { Suspense } from 'react';
import DetailClient from './DetailClient';

export default function AnimePage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={null}>
      <DetailClient id={Number(params.id)} />
    </Suspense>
  );
}
