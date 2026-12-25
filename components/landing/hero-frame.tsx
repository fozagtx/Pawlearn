import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

/** Headline, one button, then a picture of the app. */
export function HeroFrame({ title, lede, children }: { title: [string, string]; lede: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-[1360px] px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] font-semibold tracking-[-0.035em]">
          <span className="block">{title[0]}</span> <span className="block">{title[1]}</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-normal text-muted sm:text-2xl">{lede}</p>
        <Link href="/app" className={buttonVariants({ size: "lg", className: "mt-8" })}>
          Try a question
        </Link>
      </div>
      <div className="mt-12">{children}</div>
    </section>
  )
}
