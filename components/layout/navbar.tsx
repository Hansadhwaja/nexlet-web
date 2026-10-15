"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowRight, Menu, UtensilsCrossed, X } from "lucide-react"

import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Explore meals", href: "/chefs" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Our story", href: "/#our-story" },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <nav className="max-container flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <UtensilsCrossed className="size-5" />
          </span>

          <span className="font-heading text-2xl font-bold tracking-tight">
            GharKa<span className="text-accent">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            onClick={() => {
              window.location.href = "/join-waitlist"
            }}
            className="gap-2 rounded-full px-5"
          >
            Join the waitlist
            <ArrowRight className="size-4" />
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </Button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="max-container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}

            <Button
              className="mt-2 w-full rounded-full"
              onClick={() => {
                setIsMenuOpen(false)
                window.location.href = "/join-waitlist"
              }}
            >
              Join the waitlist
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}