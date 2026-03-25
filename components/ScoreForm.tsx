"use client"
import React, { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"

interface Props {
  onScoreSubmit: () => void
}

const ScoreForm: React.FC<Props> = ({ onScoreSubmit }) => {
  const [score, setScore] = useState<number>(0)
  const [userId, setUserId] = useState<string | null>(null)

 useEffect(() => {
  const getUser = async () => {
    const { data } = await supabase.auth.getUser()
    console.log("GET USER:", data.user)   // 👈 DEBUG HERE
    setUserId(data.user?.id || null)
  }

  getUser()

  const { data: listener } = supabase.auth.onAuthStateChange(
    (event, session) => {
      console.log("AUTH EVENT:", event)          // 👈 DEBUG HERE
      console.log("SESSION USER:", session?.user) // 👈 DEBUG HERE
      setUserId(session?.user?.id || null)
    }
  )

  return () => {
    listener.subscription.unsubscribe()
  }
}, [])
const handleSubmit = async () => {
  console.log("User ID:", userId)
  console.log("Score:", score)

  if (!userId) {
    alert("Login first")
    return
  }

  if (!score || score <= 0) {
    alert("Enter valid score")
    return
  }
  if (score < 1 || score > 45) {
  alert("Score must be between 1 and 45")
  return
}

  // 🔥 STEP 1 — check subscription
const { data: sub } = await supabase
  .from("subscriptions")
  .select("*")
  .eq("user_id", userId)
  .eq("status", "active")
  .single()

if (!sub) {
  alert("Please subscribe to submit score")
  return
}

// 🔥 STEP 2 — fetch existing scores
const { data: existing } = await supabase
  .from("scores")
  .select("*")
  .eq("user_id", userId)
  .order("created_at", { ascending: true })

// 🔥 STEP 3 — keep only last 5
if (existing && existing.length >= 5) {
  await supabase
    .from("scores")
    .delete()
    .eq("id", existing[0].id)
}

// 🔥 STEP 4 — insert new score
const { error } = await supabase
  .from("scores")
  .insert([{ user_id: userId, score }])

  alert("Score submitted successfully")

  setScore(0)
  onScoreSubmit()
}

  return (
    <div className="flex gap-2">
      <input
        type="number"
        value={score}
        onChange={(e) => setScore(Number(e.target.value))}
        className="bg-black border border-gray-600 text-white p-2 rounded w-full"
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
      >
        Submit
      </button>
    </div>
  )
}

export default ScoreForm