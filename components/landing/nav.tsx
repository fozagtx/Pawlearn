import Link from "next/link"

import { Logo } from "@/components/art/logo"
import { buttonVariants } from "@/components/ui/button"

export function Nav() {
  return (
    <header className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-3 px-4 py-4 sm:px-6">
      <Link href="/" aria-label="Pawlearn home" className="flex min-h-11 items-center">
        <Logo className="h-6 w-auto sm:h-9" />
      </Link>
      <div className="flex items-center gap-3 sm:gap-8">
        <nav aria-label="Sections" className="max-[359px]:hidden">
          <Link href="#how" className="flex min-h-11 items-center text-sm whitespace-nowrap text-muted hover:text-ink sm:text-[15px]">
            How it works
          </Link>
        </nav>
        <Link href="/app" className={buttonVariants({ className: "max-sm:px-3 max-sm:text-sm" })}>
          Try a question
        </Link>
      </div>
    </header>
  )
}
