"use client"

import Link from "next/link"

const items = [
  { href: "/", label: "Home" },
  { href: "/images", label: "Grid" },
  { href: "/videos", label: "Play" },
  { href: "#", label: "Likes" },
]

export default function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-4 z-50 flex justify-center">
      <div className="mx-auto flex w-[92%] max-w-screen-sm items-center justify-around rounded-full border border-border bg-card/90 px-6 py-3 backdrop-blur">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="text-sm text-muted-foreground hover:text-foreground">
            {it.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
