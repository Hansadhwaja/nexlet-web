
import {
  UserPlus,
  Compass,
  Users,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react"

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Sign up and tell us about your interests, skills, and what you'd love to learn.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Discover Your Circle",
    description:
      "Explore learning circles that match your interests and connect with like-minded students.",
  },
  {
    number: "03",
    icon: Users,
    title: "Learn Together",
    description:
      "Join your circle, exchange ideas, ask questions, and learn through peer discussions.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Keep Growing",
    description:
      "Stay consistent, build meaningful connections, and make progress with your peers.",
  },
]

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-muted/30 py-24"
    >
      {/* Background accent */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 size-96 rounded-full bg-primary/[0.06] blur-3xl" />

      <div className="max-container">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-background/80 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="size-4" />
            Simple by design
          </div>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            From finding your people
            <br />
            to <span className="text-primary">growing together.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
            Getting started is simple. Find students who share your curiosity
            and turn learning into a shared experience.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-12 hidden h-px bg-gradient-to-r from-primary/10 via-primary/40 to-primary/10 lg:block" />

          {steps.map((step) => {
            const Icon = step.icon

            return (
              <div key={step.number} className="group relative">
                <div className="relative h-full rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/[0.05] sm:p-7">
                  {/* Step icon */}
                  <div className="relative z-10 mb-8 flex items-center justify-between">
                    <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/10 bg-background text-primary shadow-sm transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-6" />
                    </div>

                    <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground/50">
                      STEP {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground/60">
                      {step.number} / 04
                    </span>

                    <ArrowRight className="size-4 text-muted-foreground/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Closing message */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Better learning starts with the right people.
            <span className="ml-1 font-medium text-primary">
              Find your circle with NexLet.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
