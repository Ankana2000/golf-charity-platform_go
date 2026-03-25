"use client"
import { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"

export default function UserBar() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    location.reload()
  }

  if (!user) return null

  return (
    <div className="flex justify-between items-center bg-gray-800 p-3 rounded-xl mb-6">
      <span className="text-sm">👤 {user.email}</span>
      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  )
}