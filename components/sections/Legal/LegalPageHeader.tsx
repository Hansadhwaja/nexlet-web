import { ShieldCheck, Scale } from "lucide-react"

interface LegalPageHeaderProps {
  eyebrow: string
  title: string
  description: string
  type: "privacy" | "terms"
}

const LegalPageHeader = ({
  eyebrow,
  title,
  description,
  type,
}: LegalPageHeaderProps) => {
  const Icon = type === "privacy" ? ShieldCheck : Scale

  return (
    <section className="border-b border-border/60 bg-secondary/40 px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-20">
      <div className="max-container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="size-6" />
          </div>

          <p className="mt-5 text-sm font-semibold tracking-wide text-primary">
            {eyebrow}
          </p>

          <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}

export default LegalPageHeader
