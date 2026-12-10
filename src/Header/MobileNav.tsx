"use client"

import Image from "next/image"
import Link from "next/link"
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Menu01Icon } from "@hugeicons/core-free-icons"

import { ArrowPillLink } from "@/components/arrow-pill-link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

type MobileNavLink = { label: string; href: string; newTab?: boolean | null }

type MobileNavLogo = { url?: string | null; width?: number | null; height?: number | null }

type MobileNavProps = {
  brand: string
  logo?: MobileNavLogo | null
  items: MobileNavLink[]
  cta: MobileNavLink | null
}

/** Mobile (<md) navigation: a Sheet that closes itself when a link is tapped. */
function MobileNav({ brand, logo, items, cta }: MobileNavProps) {
  const [open, setOpen] = React.useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="outline" size="icon" aria-label="Open menu" className="md:hidden" />}
      >
        <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader className="pr-14">
          <SheetTitle className="flex items-center gap-2 font-heading text-lg leading-none font-bold tracking-tight">
            {logo?.url ? (
              <Image
                src={logo.url}
                alt=""
                width={logo.width ?? 401}
                height={logo.height ?? 401}
                sizes="40px"
                className="size-10 shrink-0 object-contain"
              />
            ) : null}
            {brand}
          </SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-6">
          <Separator />
          <ul>
            {items.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  target={item.newTab ? "_blank" : undefined}
                  rel={item.newTab ? "noopener noreferrer" : undefined}
                  onClick={close}
                  className="flex items-center justify-between rounded-lg py-3.5 text-base font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {item.label}
                  <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} className="text-muted-foreground" aria-hidden="true" />
                </Link>
                <Separator />
              </li>
            ))}
          </ul>
        </nav>
        {cta ? (
          <SheetFooter>
            <ArrowPillLink href={cta.href} newTab={cta.newTab} onClick={close} className="w-full justify-between">
              {cta.label}
            </ArrowPillLink>
          </SheetFooter>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}

export { MobileNav }
export type { MobileNavLink }
