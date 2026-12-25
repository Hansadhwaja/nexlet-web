import Link from "next/link"
import {
  ArrowRight,
  Sparkles,
  Users,
  GraduationCap,
  BookOpen,
} from "lucide-react"

import { companyConfig } from "@/config/company"

export default function CTASection() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28">
      <div className="max-container">
        <div className="group relative isolate overflow-hidden rounded-[2rem] border border-violet-300/30 bg-gradient-to-br from-violet-800 via-[#49358f] to-indigo-900 px-6 py-20 text-white shadow-2xl shadow-violet-950/10 sm:px-12 lg:px-20 dark:border-white/[0.08] dark:from-[#29213f] dark:via-[#302448] dark:to-[#24243e] dark:shadow-black/20">
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 -right-32 size-[28rem] rounded-full bg-violet-400/20 blur-[100px] dark:bg-violet-400/[0.12]" />
            <div className="absolute -bottom-40 -left-32 size-[28rem] rounded-full bg-indigo-400/20 blur-[100px] dark:bg-indigo-400/[0.10]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)]" />
          </div>

          {/* Decorative elements */}
          <div className="pointer-events-none absolute top-[15%] right-[12%] hidden rotate-12 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md lg:block">
            <BookOpen className="size-7 text-violet-100/80" />
          </div>

          <div className="pointer-events-none absolute bottom-[18%] left-[10%] hidden -rotate-12 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md lg:block">
            <Users className="size-7 text-violet-100/80" />
          </div>

          <div className="relative mx-auto max-w-3xl text-center">
            {/* Label */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-sm font-medium text-violet-100 backdrop-blur-sm">
              <Sparkles className="size-4" />
              Your next chapter starts here
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-6xl lg:leading-[1.12]">
              Great things happen
              <br className="hidden sm:block" /> when we{" "}
              <span className="text-violet-200 dark:text-violet-300">
                grow together.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-violet-100/80 sm:text-lg dark:text-white/65">
              Find people who share your curiosity. Build meaningful
              connections, exchange knowledge, and make your learning journey
              one worth remembering.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href={companyConfig.routes.signup}
                className="group/button inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-violet-800 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-50 hover:shadow-xl"
              >
                Get started with NexLet
                <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-1" />
              </Link>

              <Link
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.06] px-7 text-sm font-medium text-white transition-all duration-300 hover:bg-white/[0.12]"
              >
                See how it works
              </Link>
            </div>

            {/* Footer message */}
            <div className="mt-12 flex items-center justify-center gap-2 text-sm text-violet-100/65 dark:text-white/50">
              <GraduationCap className="size-4" />
              Made for students who want to keep growing.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
