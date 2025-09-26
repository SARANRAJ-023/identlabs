import Link from "next/link"

export default function SectionHeading({
  normal,
  accent,
  href,
}: {
  normal?: string
  accent: string
  href?: string
}) {
  return (
    <div className="flex items-baseline justify-between">
      <h3 className="text-xl font-semibold">
        {normal ? <span>{normal} </span> : null}
        <span className="text-brand">{accent}</span>
      </h3>
      {href ? (
        <Link href={href} className="text-xs text-muted-foreground hover:text-foreground">
          View all
        </Link>
      ) : null}
    </div>
  )
}
