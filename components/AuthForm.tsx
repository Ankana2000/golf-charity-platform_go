"use client"
import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function AuthForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

const handleLogin = async () => {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    alert(error.message)
  } else {
    alert("Logged in")
    window.location.reload()   // 👈 THIS FIXES YOUR ISSUE
  }
}
const handleSignup = async () => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    alert(error.message)
    return
  }
  if (data.user) {
    await supabase.from("profiles").upsert({
      id: data.user.id,
      full_name: email.split("@")[0], // auto name from email
    })
  }

  alert("Signup successful")
  window.location.reload()
}

  return (
    <div className="flex gap-2">
      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        className="bg-black border border-gray-600 text-white p-2 rounded"
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        className="bg-black border border-gray-600 text-white p-2 rounded"
      />
      <button
        onClick={handleLogin}
        className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
      >
        Login
      </button>
      <button
        onClick={handleSignup}
        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
      >
        Signup
      </button>
    </div>
  )
}