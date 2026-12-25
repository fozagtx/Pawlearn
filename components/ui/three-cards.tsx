"use client"

// From Punnet (github.com/fozagtx/punnet), which adapted it from VengeanceUI's pricing-section (MIT, github.com/Ashutoshx7/VengeanceUI).
// Same cards, with a picture in place of the icon and the list.
import { motion } from "motion/react"

export type Card = { name: string; description: string; image: React.ReactNode; featured?: boolean }

const DOTS = {
  backgroundImage: "radial-gradient(circle, rgb(17 17 16 / 0.09) 0.7px, transparent 1.1px)",
  backgroundSize: "3px 3px",
  maskImage: "radial-gradient(55% 32% at 0% 0%, #000, transparent 80%)",
}

export function ThreeCards({ cards }: { cards: Card[] }) {
  return (
    <ol className="grid gap-4 lg:grid-cols-3">
      {cards.map((card, i) => (
        <motion.li
          key={card.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.06 * i }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty("--spot-x", `${e.clientX - r.left}px`)
            e.currentTarget.style.setProperty("--spot-y", `${e.clientY - r.top}px`)
          }}
          className="group relative isolate flex flex-col overflow-hidden rounded-[28px] border border-border bg-white p-5 sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ background: `radial-gradient(90% 170px at 16% 0%, rgb(255 200 30 / ${card.featured ? 0.85 : 0.4}) 0%, rgb(255 200 30 / ${card.featured ? 0.3 : 0.12}) 50%, transparent 100%)` }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={DOTS} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: "radial-gradient(260px circle at var(--spot-x, 50%) var(--spot-y, 0%), rgb(255 200 30 / 0.22), transparent 70%)" }}
          />
          {card.image}
          <h3 className="mt-7 font-display text-3xl font-semibold tracking-tight">{card.name}</h3>
          <p className="mt-3 text-[17px] text-muted">{card.description}</p>
        </motion.li>
      ))}
    </ol>
  )
}
