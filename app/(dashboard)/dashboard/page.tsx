import { Users, BookOpen, Target, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

const stats = [
  {
    label: "Learning Circles",
    value: "0",
    icon: Users,
  },
  {
    label: "Learning Sessions",
    value: "0",
    icon: BookOpen,
  },
  {
    label: "Learning Goals",
    value: "0",
    icon: Target,
  },
]

export default function DashboardPage() {
  return (
    <main className="min-h-screen space-y-8 p-6 md:p-10">
      <section className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome to NextLet 👋
        </h1>

        <p className="text-muted-foreground">
          Your learning journey starts here. Connect with peers, explore
          communities, and grow together.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border/70 bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{stat.label}</p>

                <Icon className="size-5 text-muted-foreground" />
              </div>

              <p className="mt-4 text-3xl font-semibold">{stat.value}</p>
            </div>
          )
        })}
      </section>

      <section className="rounded-2xl border border-border/70 bg-card p-6 md:p-8">
        <div className="max-w-xl space-y-4">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Users className="size-6" />
          </div>

          <h2 className="text-xl font-semibold tracking-tight">
            Find your learning community
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Join learning circles, meet students with similar interests, and
            collaborate on projects together.
          </p>

          <Button type="button">
            Explore Circles
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </section>
    </main>
  )
}
