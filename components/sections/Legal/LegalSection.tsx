import type { ReactNode } from "react"

interface LegalSectionProps {
  id: string
  title: string
  children: ReactNode
}

const LegalSection = ({ id, title, children }: LegalSectionProps) => {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h2>

      <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
        {children}
      </div>
    </section>
  )
}

export default LegalSection