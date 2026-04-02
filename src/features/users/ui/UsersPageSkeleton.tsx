import { Skeleton } from "#/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "#/components/ui/card"

export function UsersPageSkeleton() {
  return (
    <div className="space-y-8 p-8 font-sans antialiased">
      {/* Header Skeleton */}
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-96" />
        </div>
        <Skeleton className="h-12 w-48 rounded-xl" />
      </div>

      {/* Filter Bar Skeleton inside Card */}
      <Card className="overflow-hidden shadow-xl shadow-slate-200/50">
        <CardHeader className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <Skeleton className="h-10 flex-1 min-w-[240px] rounded-lg" />
            <Skeleton className="h-10 w-[160px] rounded-lg" />
            <Skeleton className="h-10 w-[160px] rounded-lg" />
            <Skeleton className="h-10 w-10 rounded-lg" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Table Skeleton */}
          <div className="w-full">
            {/* Table Header */}
            <div className="border-b bg-slate-50/50 p-5 flex items-center justify-between">
               {[...Array(6)].map((_, i) => (
                 <Skeleton key={i} className="h-4 w-24" />
               ))}
            </div>
            {/* Table Body Rows */}
            <div className="divide-y">
              {[...Array(6)].map((_, rowIndex) => (
                <div key={rowIndex} className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-1">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-6 w-20 rounded-md" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <div className="flex gap-1">
                    <Skeleton className="h-9 w-9 rounded-md" />
                    <Skeleton className="h-9 w-9 rounded-md" />
                    <Skeleton className="h-9 w-9 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
            {/* Table Pagination */}
            <div className="border-t p-5 flex items-center justify-between">
              <Skeleton className="h-4 w-64" />
              <div className="flex gap-2">
                 <Skeleton className="h-9 w-9 rounded-lg" />
                 <Skeleton className="h-9 w-9 rounded-lg" />
                 <Skeleton className="h-9 w-9 rounded-lg" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Card Skeleton */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Skeleton className="h-48 rounded-4xl md:col-span-1" />
      </div>

      <div className="flex items-center gap-2">
        <Skeleton className="h-4 w-4 rounded-full" />
        <Skeleton className="h-4 w-72" />
      </div>
    </div>
  )
}
