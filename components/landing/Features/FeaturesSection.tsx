
import {
  BookOpen,
  Users,
  Code2,
  Target,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
} from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Learning Circles",
    description:
      "Find a small circle of students who share your interests, exchange ideas, and stay motivated as you learn.",
    className: "lg:col-span-2",
    featured: true,
  },
  {
    icon: BookOpen,
    title: "Learn from Peers",
    description:
      "Understand concepts better by learning with students who are figuring things out alongside you.",
    className: "",
  },
  {
    icon: Code2,
    title: "Build Together",
    description:
      "Turn ideas into projects, collaborate with peers, and learn by creating something real.",
    className: "",
  },
  {
    icon: Target,
    title: "Grow Your Skills",
    description:
      "Set learning goals, stay consistent, and make progress through shared effort.",
    className: "",
  },
  {
    icon: MessageCircle,
    title: "Share Knowledge",
    description:
      "Ask questions, exchange perspectives, and make your knowledge valuable to others.",
    className: "",
  },
  {
    icon: Sparkles,
    title: "Find Your People",
    description:
      "Connect with like-minded learners who challenge, encourage, and inspire you.",
    className: "lg:col-span-2",
    featured: true,
  },
]

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden py-24"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 size-72 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="absolute bottom-0 right-0 size-80 rounded-full bg-violet-400/[0.06] blur-3xl" />
      </div>

      <div className="max-container">
        {/* Section heading */}
        <div className="mb-14 flex flex-col gap-6 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/[0.06] px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="size-4" />
              The NexLet experience
            </div>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              More than learning.
              <br />
              <span className="text-primary">Growing together.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-muted-foreground sm:text-lg">
            Your growth doesn&apos;t have to happen alone. Find your circle,
            exchange knowledge, and make every learning experience count.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className={`group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/[0.05] sm:p-7 ${
                  feature.className
                }`}
              >
                {feature.featured && (
                  <div className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-primary/[0.04] blur-2xl transition-colors duration-300 group-hover:bg-primary/[0.10]" />
                )}

                <div className="relative flex h-full flex-col">
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-primary/[0.08] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" />
                    </div>

                    <span className="text-xs font-medium tracking-widest text-muted-foreground/50">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-auto">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-end">
                    <ArrowUpRight className="size-4 text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
