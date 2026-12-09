import Link from "next/link"
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ArrowPillLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string
  newTab?: boolean | null
}

/**
 * Dark pill link with a trailing arrow inside a light circle.
 *
 * The circle is inset equally from the top, bottom and right edges of the pill:
 * the pill has no fixed height (`h-auto`), its height comes from `py-1` + the
 * circle (`size-8`) + the 1px transparent border, and the right padding is the
 * same `p-1` + border, so the gap is 5px on all three sides and the circle
 * stays concentric with the pill's rounded end.
 */
function ArrowPillLink({ href, newTab, className, children, ...props }: ArrowPillLinkProps) {
  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={cn(buttonVariants(), "h-auto gap-3 py-1 pr-1 pl-5", className)}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-full bg-coral text-foreground transition-transform group-hover/button:translate-x-0.5"
      >
        <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={2} />
      </span>
    </Link>
  )
}

export { ArrowPillLink }
