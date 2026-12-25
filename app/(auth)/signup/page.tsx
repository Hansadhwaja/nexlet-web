import Link from "next/link"
import SignupSection from "@/components/auth/signup/SignupSection"

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-3 text-center">
          <h1 className="text-3xl font-bold tracking-tight">
            Create your account
          </h1>

          <p className="text-sm text-muted-foreground">
            Join NextLet and start learning with your community.
          </p>
        </div>

        <SignupSection />

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-primary transition-colors hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}
