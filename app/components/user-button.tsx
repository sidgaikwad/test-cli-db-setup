"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth } from "@/lib/auth"
import type { User } from "@/lib/auth"

export function UserButton() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    auth.api.getSession({ headers: new Headers() }).then((session) => {
      setUser(session?.user || null)
      setLoading(false)
    })
  }, [])

  async function handleSignOut() {
    await auth.signOut()
    router.push("/")
  }

  if (loading) return <div>Loading...</div>

  if (!user) {
    return (
      <button
        onClick={() => router.push("/sign-in")}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Sign In
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <span>{user.name || user.email}</span>
      <button
        onClick={handleSignOut}
        className="px-4 py-2 border rounded hover:bg-gray-50"
      >
        Sign Out
      </button>
    </div>
  )
}
