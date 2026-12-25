"use client"

import { useState } from "react"
import {
  Users,
  Code2,
  BrainCircuit,
  Palette,
  ArrowRight,
  SkipForward,
} from "lucide-react"

import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const suggestedCircles = [
  {
    id: "web-dev",
    name: "Web Development",
    description:
      "Build modern web applications, share projects, and learn frontend and backend development together.",
    category: "Development",
    members: 128,
    icon: Code2,
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    description:
      "Explore artificial intelligence, machine learning concepts, and practical projects with peers.",
    category: "Technology",
    members: 96,
    icon: BrainCircuit,
    tags: ["Python", "ML", "AI"],
  },
  {
    id: "design",
    name: "UI/UX Design",
    description:
      "Discuss design principles, share your designs, and collaborate on creative product experiences.",
    category: "Design",
    members: 74,
    icon: Palette,
    tags: ["Figma", "UI", "UX"],
  },
]

export default function SuggestedCirclesSection() {
  const [joinedCircles, setJoinedCircles] = useState<string[]>([])

  const toggleJoin = (circleId: string) => {
    setJoinedCircles((prev) =>
      prev.includes(circleId)
        ? prev.filter((id) => id !== circleId)
        : [...prev, circleId]
    )
  }

  return (
    <section className="mx-auto w-full max-w-4xl space-y-8">
      <div className="space-y-3 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Users className="size-6" />
        </div>

        <Badge variant="secondary" className="rounded-full">
          You&apos;re almost there
        </Badge>

        <h1 className="text-3xl font-semibold tracking-tight">
          Find your learning circles
        </h1>

        <p className="mx-auto max-w-xl text-muted-foreground">
          Join communities of students who share your interests. Learn together,
          collaborate, and grow with your peers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {suggestedCircles.map((circle) => {
          const Icon = circle.icon
          const isJoined = joinedCircles.includes(circle.id)

          return (
            <div
              key={circle.id}
              className="flex flex-col rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>

                <Badge variant="outline" className="rounded-full">
                  {circle.category}
                </Badge>
              </div>

              <h2 className="font-semibold tracking-tight">{circle.name}</h2>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {circle.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {circle.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="rounded-md text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Users className="size-4" />
                  {circle.members} members
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant={isJoined ? "secondary" : "default"}
                  className="rounded-lg"
                  onClick={() => toggleJoin(circle.id)}
                >
                  {isJoined ? "Joined" : "Join"}
                  <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="space-y-6">
        <p className="text-center text-sm text-muted-foreground">
          You can always discover and join more circles later.
        </p>

        <div className="flex flex-col-reverse gap-3 border-t border-border/60 pt-6 sm:flex-row sm:justify-between">
          <Button
            variant="ghost"
            type="button"
            nativeButton={false}
            render={<Link href="/dashboard" />}
          >
            <SkipForward className="size-4" />
            Skip for now
          </Button>

          <Button
            type="button"
            nativeButton={false}
            render={<Link href="/dashboard" />}
          >
            Continue to Dashboard
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
