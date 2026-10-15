import Link from "next/link"
import { ArrowUpRight, Heart, UtensilsCrossed } from "lucide-react"

const footerLinks = {
  explore: [
    { label: "Explore home chefs", href: "/chefs" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Join the waitlist", href: "/join-waitlist" },
  ],
  company: [
    { label: "Our story", href: "/#our-story" },
    { label: "Contact us", href: "mailto:hello@gharka.in" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="max-container">
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-16">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="GharKa home"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <UtensilsCrossed className="size-5" />
              </span>

              <span className="font-heading text-2xl font-bold tracking-tight">
                GharKa<span className="text-accent">.</span>
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Bringing you closer to the comfort of home-cooked food. Discover
              local home chefs and find meals that fit your everyday life.
            </p>

            <Link
              href="/join-waitlist"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Be part of our journey
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-heading text-sm font-semibold">Explore</h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="font-heading text-sm font-semibold">Company</h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="font-heading text-sm font-semibold">Legal</h2>

            <ul className="mt-5 space-y-3.5">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center gap-3">
              {/* <Link
                href="/join-waitlist"
                aria-label="Join the GharKa waitlist"
                className="flex size-10 items-center justify-center rounded-full border border-border bg-background transition-colors hover:border-primary/30 hover:text-primary"
              >
                <Instagram className="size-4" />
              </Link> */}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GharKa. All rights reserved.</p>

          <p className="flex items-center gap-1.5">
            Made with <Heart className="size-3.5 fill-accent text-accent" /> for
            the love of home-cooked food.
          </p>
        </div>
      </div>
    </footer>
  )
}
