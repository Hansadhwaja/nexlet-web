import LoginSection from "@/components/auth/login/LoginSection"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-3 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <span className="font-heading text-xl font-bold">N</span>
          </div>

          <h1 className="font-heading text-3xl font-bold tracking-tight">
            Welcome back
          </h1>

          <p className="text-muted-foreground">
            Sign in to continue your learning journey.
          </p>
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
          <LoginSection />
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <a
            href="/signup"
            className="font-medium text-primary hover:underline"
          >
            Create account
          </a>
        </p>
      </div>
    </div>
  )
}
