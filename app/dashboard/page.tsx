import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { UserButton } from "@/components/user-button"

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: headers() })

  if (!session) {
    redirect("/sign-in")
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <UserButton />
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Welcome, {session.user.name || session.user.email}!</h2>
          <p className="text-gray-600">You are successfully authenticated.</p>
        </div>
      </div>
    </div>
  )
}
