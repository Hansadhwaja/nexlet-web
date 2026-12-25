import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  GraduationCap,
  Sparkles,
  Users,
  Brain,
  Palette,
  CheckCircle2,
} from "lucide-react"

import { companyConfig } from "@/config/company"

const learningCircles = [
  {
    icon: Code2,
    name: "Web Development",
    description: "React · Next.js · TypeScript",
    members: ["A", "R", "S"],
    color: "blue",
  },
  {
    icon: Brain,
    name: "AI & Machine Learning",
    description: "Python · AI · Deep Learning",
    members: ["K", "M", "P"],
    color: "violet",
  },
  {
    icon: Palette,
    name: "UI/UX Design",
    description: "Design · Figma · Creativity",
    members: ["D", "N", "V"],
    color: "orange",
  },
]

const colorStyles = {
  blue: {
    icon: "bg-blue-500/10 text-blue-600",
    avatar: "bg-blue-100 text-blue-700",
  },
  violet: {
    icon: "bg-violet-500/10 text-violet-600",
    avatar: "bg-violet-100 text-violet-700",
  },
  orange: {
    icon: "bg-orange-500/10 text-orange-600",
    avatar: "bg-orange-100 text-orange-700",
  },
}

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 -left-40 size-[500px] rounded-full bg-primary/[0.08] blur-[130px]" />
        <div className="absolute top-32 -right-40 size-[450px] rounded-full bg-violet-400/[0.10] blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 size-[350px] rounded-full bg-indigo-400/[0.06] blur-[120px]" />
      </div>

      <div className="max-container grid items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 py-24">
        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-2xl lg:mx-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="size-4" />A community built around learning
          </div>

          <div className="mt-8 space-y-6">
            <h1 className="text-5xl leading-[1.08] font-bold tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
              Find your people.
              <br />
              <span className="bg-gradient-to-r from-primary via-violet-500 to-indigo-500 bg-clip-text text-transparent">
                Unlock your potential.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Learning doesn&apos;t have to be a solo journey. Connect with
              like-minded students, exchange knowledge, and turn shared
              curiosity into something meaningful.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={companyConfig.routes.signup}
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-primary/30"
            >
              Find your circle
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#how-it-works"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-border/80 bg-background/70 px-7 text-sm font-semibold backdrop-blur transition-colors hover:border-primary/30 hover:bg-muted"
            >
              Discover how it works
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Value proposition */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-7">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="size-4 text-primary" />
              Learn from peers
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="size-4 text-primary" />
              Share what you know
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="size-4 text-primary" />
              Build together
            </div>
          </div>
        </div>

        {/* Product visualization */}
        <div className="relative mx-auto w-full max-w-150 lg:ml-auto">
          <div className="absolute inset-8 rounded-[3rem] bg-primary/10 blur-3xl" />

          <div className="relative rounded-[1.75rem] border border-border/70 bg-card/95 p-3 shadow-2xl shadow-primary/[0.10] backdrop-blur-xl sm:rounded-[2rem] sm:p-5">
            {/* Window header */}
            <div className="flex items-center justify-between border-b border-border/60 px-2 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="size-5" />
                </div>

                <div>
                  <p className="text-sm font-bold tracking-tight">
                    Your learning space
                  </p>
                  <p className="text-xs text-muted-foreground">
                    A little progress, every day.
                  </p>
                </div>
              </div>

              <div className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Sparkles className="size-4" />
              </div>
            </div>

            {/* Welcome card */}
            <div className="relative mt-4 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-violet-700 p-5 text-white sm:p-6">
              <div className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full border-[30px] border-white/[0.08]" />
              <div className="pointer-events-none absolute right-20 -bottom-20 size-40 rounded-full bg-white/[0.08] blur-2xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium">
                  <Sparkles className="size-3.5" />
                  Your journey starts here
                </div>

                <h3 className="mt-5 max-w-sm text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
                  Great things happen when we learn together.
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
                  Find people who share your curiosity and grow alongside them.
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {["A", "R", "S", "K"].map((initial, index) => (
                      <div
                        key={initial}
                        className={`flex size-8 items-center justify-center rounded-full border-2 border-violet-600 text-xs font-bold text-violet-950 ${
                          index % 2 === 0 ? "bg-white" : "bg-violet-200"
                        }`}
                      >
                        {initial}
                      </div>
                    ))}
                  </div>

                  <span className="text-xs font-medium text-white/80">
                    Better learning starts with connection.
                  </span>
                </div>
              </div>
            </div>

            {/* Learning circles */}
            <div className="mt-6">
              <div className="mb-4 flex items-center justify-between px-1">
                <div>
                  <h3 className="font-bold tracking-tight">
                    Discover your interests
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Find a circle that feels like you.
                  </p>
                </div>

                <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Users className="size-4" />
                </div>
              </div>

              <div className="space-y-3">
                {learningCircles.map((circle) => {
                  const Icon = circle.icon
                  const styles =
                    colorStyles[circle.color as keyof typeof colorStyles]

                  return (
                    <div
                      key={circle.name}
                      className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/[0.04] sm:gap-4 sm:p-4"
                    >
                      <div
                        className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
                      >
                        <Icon className="size-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {circle.name}
                        </p>

                        <p className="mt-1 truncate text-xs text-muted-foreground">
                          {circle.description}
                        </p>
                      </div>

                      <div className="hidden -space-x-2 sm:flex">
                        {circle.members.map((member) => (
                          <div
                            key={member}
                            className={`flex size-7 items-center justify-center rounded-full border-2 border-background text-[10px] font-bold ${styles.avatar}`}
                          >
                            {member}
                          </div>
                        ))}
                      </div>

                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Bottom note */}
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-muted/60 px-4 py-3">
              <BookOpen className="size-4 text-primary" />
              <p className="text-xs font-medium text-muted-foreground">
                Every student has something to learn and something to share.
              </p>
            </div>
          </div>

          {/* Floating cards */}
          <div className="animate-nexlet-float absolute top-24 -right-5 hidden items-center gap-3 rounded-2xl border border-border/70 bg-card p-3.5 shadow-xl sm:flex lg:-right-12">
            <div className="flex size-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600">
              <Users className="size-5" />
            </div>

            <div>
              <p className="text-xs font-bold">Find your people</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Learn beyond the classroom
              </p>
            </div>
          </div>

          <div className="animate-nexlet-float-slow absolute -left-4 -bottom-12 hidden items-center gap-3 rounded-2xl border border-border/70 bg-card p-3.5 shadow-xl sm:flex lg:-left-8">
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <Sparkles className="size-5" />
            </div>

            <div>
              <p className="text-xs font-bold">Grow together</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                One shared journey
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
