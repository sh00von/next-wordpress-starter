import { Skeleton } from '@/components/ui/skeleton';

export function PagesLoadingSkeleton() {
  return (
    <div className="space-y-6">
      {/* Search Skeleton */}
      <div className="max-w-md">
        <Skeleton className="h-10 w-full" />
      </div>

      {/* Results Count Skeleton */}
      <Skeleton className="h-4 w-48" />

      {/* Pages List Skeleton */}
      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="border rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Skeleton className="w-4 h-4" />
                  <Skeleton className="h-6 w-1/2" />
                </div>
                <Skeleton className="h-4 w-full mb-1" />
                <Skeleton className="h-4 w-3/4 mb-3" />
                <div className="flex items-center gap-4">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
