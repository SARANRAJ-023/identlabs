"use client"

type Item = { id: string; name: string }

export default function CategoryCarousel({ items }: { items: Item[] }) {
  return (
    <div className="mt-4 flex gap-4 overflow-x-auto pb-1">
      {items.map((it) => (
        <div key={it.id} className="flex min-w-20 flex-col items-center gap-2">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border">
            <img
              src={`/.jpg?height=128&width=128&query=${encodeURIComponent(it.name)}`}
              alt={it.name}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="w-20 truncate text-center text-xs text-muted-foreground">{it.name}</span>
        </div>
      ))}
    </div>
  )
}
