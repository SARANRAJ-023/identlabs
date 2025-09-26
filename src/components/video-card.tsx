import { cn } from "@/lib/utils"

export default function VideoCard({
  thumb,
  title,
  meta,
}: {
  thumb: string
  title: string
  meta: string
}) {
  return (
    <article className={cn("flex items-center gap-3 rounded-2xl bg-secondary px-3 py-3")}>
      <img src={thumb || "/placeholder.svg"} alt="" className="h-10 w-10 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-medium">{title}</h4>
        <p className="truncate text-xs text-muted-foreground">{meta}</p>
      </div>
      <div className="ml-2 flex h-8 w-8 items-center justify-center rounded-full border border-border text-xs">▶</div>
    </article>
  )
}
