"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Receipt, Wrench, WifiOff, Smartphone, type LucideIcon } from "lucide-react"

type Feature = { icon: LucideIcon; title: string; body: string }

const features: Feature[] = [
  {
    icon: Receipt,
    title: "Quote before we buy",
    body: "You see what goes where and what it costs before anything is ordered. Change the plan as many times as you like.",
  },
  {
    icon: Wrench,
    title: "Installed by us",
    body: "We mount, wire and connect every device ourselves, then test each one before we leave.",
  },
  {
    icon: WifiOff,
    title: "Works when the internet drops",
    body: "Core routines like lights, locks and scenes keep running locally, so your home does not stop thinking.",
  },
  {
    icon: Smartphone,
    title: "Walkthrough for the whole family",
    body: "We show you the app, the scenes and the voice commands so everyone at home can use it, not just you.",
  },
]

export function FeatureCarousel() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  const onScroll = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const children = Array.from(el.children) as HTMLElement[]
    const left = el.scrollLeft
    let closest = 0
    let min = Infinity
    children.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - el.offsetLeft - left)
      if (d < min) {
        min = d
        closest = i
      }
    })
    // Snap to the last dot when scrolled to the very end
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) closest = children.length - 1
    setActive(closest)
  }, [])

  useEffect(() => {
    onScroll()
  }, [onScroll])

  const goTo = (i: number) => {
    const el = trackRef.current
    if (!el) return
    const child = el.children[i] as HTMLElement | undefined
    if (!child) return
    el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: "smooth" })
  }

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {features.map((f) => (
          <li
            key={f.title}
            className="min-w-[78%] shrink-0 snap-start rounded-2xl border bg-background p-8 sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(25%-0.75rem)] lg:p-9"
          >
            <f.icon className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-10 text-balance text-2xl leading-tight sm:text-[1.7rem]">{f.title}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{f.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center justify-center gap-3 lg:hidden" role="tablist" aria-label="Feature slides">
        {features.map((f, i) => (
          <button
            key={f.title}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`Go to ${f.title}`}
            onClick={() => goTo(i)}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              active === i ? "bg-foreground" : "bg-foreground/25"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
