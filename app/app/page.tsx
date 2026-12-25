import type { Metadata } from "next";
import { Suspense } from "react";

import { Tutor } from "@/components/app/tutor";

export const metadata: Metadata = { title: "Try a question" };

export default function Page() {
  // The address can name an example, which is only known in the browser.
  return (
    <Suspense>
      <Tutor />
    </Suspense>
  );
}
