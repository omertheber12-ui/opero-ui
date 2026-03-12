import { cn } from "@/lib/utils"

function Skeleton({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse rounded-xl bg-muted", className)} />
  )
}

export function CardSkeleton() {
  return (
    <div className="space-y-3 rounded-2xl border p-5">
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
    </div>
  )
}

export function ChatSkeleton() {
  return (
    <div className="flex flex-col gap-4 p-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={cn("flex gap-3", i % 2 === 0 ? "self-start" : "self-end flex-row-reverse")}>
          <Skeleton className="size-8 shrink-0 rounded-full" />
          <div className="space-y-2">
            <Skeleton className={cn("h-4", i % 2 === 0 ? "w-48" : "w-64")} />
            <Skeleton className={cn("h-4", i % 2 === 0 ? "w-32" : "w-40")} />
          </div>
        </div>
      ))}
    </div>
  )
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  )
}

export { Skeleton }
