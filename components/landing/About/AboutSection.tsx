
import {
  Heart,
  Lightbulb,
  Users,
  GraduationCap,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  MessageCircle,
} from "lucide-react"
import Link from "next/link"
import { companyConfig } from "@/config/company"

const values = [
  {
    icon: Users,
    title: "Community Comes First",
    description:
      "Learning feels different when you have people who share your curiosity and support your progress.",
  },
  {
    icon: Lightbulb,
    title: "Everyone Has Something to Share",
    description:
      "You don't need to know everything to contribute. Every perspective can help someone learn.",
  },
  {
    icon: Heart,
    title: "Growth Is Better Together",
    description:
      "We believe in building a culture where students encourage one another to keep moving forward.",
  },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24"
    >
      <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 size-96 rounded-full bg-primary/[0.05] blur-3xl" />

      <div className="max-container">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Story */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/[0.06] px-4 py-2 text-sm font-medium text-primary">
              <GraduationCap className="size-4" />
              Our story
            </div>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              You don&apos;t have to
              <br />
              figure it all out
              <br />
              <span className="text-primary">on your own.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Learning often happens in isolation. You have questions, ideas,
              and ambitions, but finding people to share that journey with
              isn&apos;t always easy.
            </p>

            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              NexLet is being built to change that. It&apos;s a student-driven
              community where you can find like-minded learners, form small
              learning circles, exchange knowledge, and grow through shared
              experiences.
            </p>

            <Link
              href={companyConfig.routes.signup}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/20"
            >
              Be part of the journey
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Values panel */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/[0.10] via-violet-400/[0.05] to-transparent blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-6 shadow-xl shadow-primary/[0.04] sm:p-8">
              {/* Panel heading */}
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    What we believe in
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                    The NexLet mindset.
                  </h3>
                </div>

                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/[0.08] text-primary">
                  <Sparkles className="size-6" />
                </div>
              </div>

              {/* Values */}
              <div className="space-y-3">
                {values.map((value, index) => {
                  const Icon = value.icon

                  return (
                    <div
                      key={value.title}
                      className="group flex gap-4 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-border/70 hover:bg-muted/40"
                    >
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/[0.08] text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-5" />
                      </div>

                      <div>
                        <h4 className="font-semibold tracking-tight">
                          {value.title}
                        </h4>

                        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Bottom message */}
              <div className="mt-7 rounded-2xl bg-gradient-to-br from-primary/[0.09] to-violet-400/[0.06] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="flex size-9 items-center justify-center rounded-full border-2 border-card bg-violet-100 text-violet-700">
                      <BookOpen className="size-4" />
                    </div>
                    <div className="flex size-9 items-center justify-center rounded-full border-2 border-card bg-blue-100 text-blue-700">
                      <Users className="size-4" />
                    </div>
                    <div className="flex size-9 items-center justify-center rounded-full border-2 border-card bg-orange-100 text-orange-700">
                      <MessageCircle className="size-4" />
                    </div>
                  </div>

                  <p className="text-sm font-medium text-foreground">
                    Different minds. Shared ambitions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
