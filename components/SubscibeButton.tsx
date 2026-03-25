"use client"
import { supabase } from "../lib/supabase"

export default function SubscribeButton() {

  const handleSubscribe = async () => {
    const { data } = await supabase.auth.getUser()
    const user = data.user

    if (!user) {
      alert("Login first")
      return
    }

    await supabase.from("subscriptions").insert([
      {
        user_id: user.id,
        plan: "monthly",
        status: "active"
      }
    ])

    alert("Subscribed successfully")
    window.location.reload()
  }

  return (
    <button
      onClick={handleSubscribe}
      className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded"
    >
      Subscribe Now
    </button>
  )
}