import Link from "next/link"

import { Dog } from "@/components/dog"
import { buttonVariants } from "@/components/ui/button"

export function Closing({ title }: { title: string }) {
  return (
    <section className="mx-auto w-full max-w-[1360px] px-4 pb-16 sm:px-6">
      <div className="flex flex-col items-center gap-10 rounded-[28px] bg-main p-6 text-center sm:p-10 lg:flex-row lg:justify-between lg:gap-16 lg:p-14 lg:text-left">
        <div className="flex flex-col items-center pt-8 lg:items-start lg:pt-0">
          <h2 className="max-w-3xl text-5xl leading-[0.95] font-semibold text-balance sm:text-7xl">{title}</h2>
          <Link href="/app" className={buttonVariants({ size: "lg", className: "mt-8" })}>
            Try a question
          </Link>
        </div>
        <div className="flex w-full max-w-sm shrink-0 justify-center rounded-[28px] bg-white p-8">
          <Dog mood="happy" className="w-full max-w-60" />
        </div>
      </div>
    </section>
  )
}
