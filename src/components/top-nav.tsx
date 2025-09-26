"use client"

import { cn } from "@/lib/utils"

export default function TopNav({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-screen-sm items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <img src="/public/placeholder-logo.svg" alt="" className="hidden" />
          <div className="h-8 w-8 rounded-full border border-border bg-card" aria-hidden />
          <span className="sr-only">Logo</span>
        </div>
        <h1 className={cn("text-lg font-semibold")}>{title}</h1>
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full border border-border" aria-hidden />
          <div className="h-8 w-8 rounded-full border border-border" aria-hidden />
        </div>
      </div>
    </header>
  )
}
