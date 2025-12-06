import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { SignupForm } from "@/components/signup-form"
import { useSession } from "@/lib/auth-client"

export default function Signup() {
  const { data: session, isPending } = useSession()
  const navigate = useNavigate()

  // Redirect if already logged in
  useEffect(() => {
    if (!isPending && session) {
      navigate("/dashboard")
    }
  }, [session, isPending, navigate])

  // Show loading while checking session
  if (isPending) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't render signup form if user is already logged in
  if (session) {
    return null
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <SignupForm />
      </div>
    </div>
  )
}

