import { QAPractice } from '@/components/dashboard/qa-practice';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

function QAPracticeFallback() {
  return (
    <div className="space-y-4">
       <Skeleton className="h-10 w-1/3" />
       <Skeleton className="h-8 w-2/3" />
      <div className="space-y-2">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
       <Skeleton className="h-10 w-32" />
    </div>
  )
}


export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <Suspense fallback={<QAPracticeFallback />}>
        <QAPractice />
      </Suspense>
    </div>
  );
}
