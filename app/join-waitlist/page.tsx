import Link from "next/link"
import { ArrowLeft, CheckCircle2, Heart, UtensilsCrossed } from "lucide-react"
import WaitListForm from "@/components/sections/WaitList/Form/WaitListForm"

const benefits = [
  "Discover home chefs near you",
  "Explore trial meals and meal plans",
  "Be among the first to hear about launch",
]

export default function JoinWaitListPage() {
  return (
    <main className="min-h-[80vh] bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10 lg:py-20">
        {/* Left: Introduction */}
        <div className="flex flex-col justify-center">
          <Link
            href="/"
            className="mb-10 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>

          <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <UtensilsCrossed className="size-7" />
          </div>

          <p className="mt-7 text-sm font-semibold tracking-[0.16em] text-primary uppercase">
            Be part of something homemade
          </p>

          <h1 className="mt-4 max-w-xl font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Your everyday meals,
            <span className="block text-primary">closer to home.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg">
            We&apos;re building GharKa to connect you with local home chefs and
            comforting everyday meals. Join the waitlist and help shape what
            comes next.
          </p>

          <div className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                <span className="text-sm text-foreground sm:text-base">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-border pt-6">
            <Heart className="size-5 text-accent" />
            <p className="text-sm text-muted-foreground">
              Good food should feel a little like home.
            </p>
          </div>
        </div>

        {/* Right: Waitlist form placeholder */}
        <div className="flex items-center">
          <div className="w-full rounded-[2rem] border border-border/70 bg-card p-6 shadow-sm sm:p-9 lg:p-10">
            <div className="mb-8">
              <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
                Get early access
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Tell us a little about yourself. We&apos;ll keep you updated as
                GharKa takes shape.
              </p>
            </div>

            <WaitListForm />

            <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">
              By joining, you agree to receive updates about GharKa. We
              won&apos;t sell your contact information.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
