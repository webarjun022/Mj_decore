'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from './ui/skeleton';

// Dynamically import BookingForm with SSR disabled
const BookingForm = dynamic(
  () => import('./BookingForm'),
  { 
    ssr: false,
    loading: () => (
      <div className="container mx-auto px-4 py-20">
        <Skeleton className="h-12 w-full max-w-2xl mx-auto mb-8" />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    )
  }
);

const BookingFormWrapper = () => {
  return <BookingForm />;
};

export default BookingFormWrapper;
