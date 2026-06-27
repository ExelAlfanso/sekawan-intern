export function ReviewsSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          className="h-32 w-full animate-pulse bg-gray-100"
          key={`review-skeleton-${i.toString()}`}
        />
      ))}
    </div>
  );
}
