"use client"

import { useEffect, useRef } from "react"

import { useBurst } from "@/components/fx/burst"

/** Throws confetti once, when it appears: a burst from where it is placed, then two waves from the bottom corners. */
export function Cheer() {
  const ref = useRef<HTMLSpanElement>(null)
  const burst = useBurst()
  useEffect(() => {
    burst(ref.current, "epic")
    const waves = [120, 650].map((wait) => setTimeout(() => burst(ref.current, "party"), wait))
    return () => waves.forEach(clearTimeout)
  }, [burst])
  return <span ref={ref} aria-hidden="true" className="mx-auto block size-0" />
}
