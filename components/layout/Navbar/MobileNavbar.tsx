"use client"

import Link from "next/link"
import { ArrowRight, Menu } from "lucide-react"

import AnimatedBrandLogo from "@/components/common/Logo/AnimatedBrandLogo"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { companyConfig } from "@/config/company"

const navLinks = [
  {
    label: "Explore meals",
    href: companyConfig.routes.chefs,
  },
  {
    label: "How it works",
    href: `${companyConfig.routes.home}#how-it-works`,
  },
  {
    label: "Our story",
    href: `${companyConfig.routes.home}#our-story`,
  },
]

export default function MobileNavbar() {
  const { company, routes } = companyConfig

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>

      <SheetContent
        side="top"
        className="max-h-[85dvh] overflow-y-auto rounded-b-3xl px-5 pt-4 pb-8"
      >
        <SheetHeader className="border-b border-border pb-5 text-left">
          <SheetTitle>
            <AnimatedBrandLogo />
          </SheetTitle>

          <SheetDescription>{company.tagline}</SheetDescription>
        </SheetHeader>

        <nav
          aria-label="Mobile navigation"
          className="mt-5 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <SheetClose
              key={link.href}
              nativeButton={false}
              render={<Link href={link.href} />}
            >
              <span className="flex items-center justify-between rounded-xl px-3 py-3.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                {link.label}
                <ArrowRight className="size-4" />
              </span>
            </SheetClose>
          ))}
        </nav>

        <SheetClose
          nativeButton={false}
          render={
            <Link
              href={routes.joinWaitlist}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            />
          }
        >
          Join the waitlist
          <ArrowRight className="size-4" />
        </SheetClose>
      </SheetContent>
    </Sheet>
  )
}
