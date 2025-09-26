export default function ImageCard({
  src,
  title,
  tag,
}: {
  src: string
  title: string
  tag: string
}) {
  return (
    <div className="flex flex-col">
      <div className="overflow-hidden rounded-2xl">
        <img src={src || "/placeholder.svg"} alt={title} className="aspect-square w-full object-cover" />
      </div>
      <div className="mt-2">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{tag}</p>
      </div>
    </div>
  )
}
