import Link from "next/link"
import type { VariantProps } from "class-variance-authority"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { LinkField } from "@/payload-types"
import { getLinkHref } from "@/utilities/getLinkHref"

type CMSLinkProps = {
  link: LinkField
  size?: VariantProps<typeof buttonVariants>["size"]
  /** Overrides the variant derived from `link.appearance` (e.g. `secondary` on a dark surface). */
  variant?: VariantProps<typeof buttonVariants>["variant"]
  className?: string
}

/** Renders a Payload `link` field as a button-styled link (`buttonVariants` on a Next `Link`). */
function CMSLink({ link, size = "default", variant, className }: CMSLinkProps) {
  const href = getLinkHref(link)
  if (!href) return null

  return (
    <Link
      href={href}
      target={link.newTab ? "_blank" : undefined}
      rel={link.newTab ? "noopener noreferrer" : undefined}
      className={cn(buttonVariants({ variant: variant ?? (link.appearance === "outline" ? "outline" : "default"), size }), className)}
    >
      {link.label}
    </Link>
  )
}

export { CMSLink }
