"use client"
import React, { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"
import { Charity } from "../types"
import CharityCard from "../components/CharityCard"
import ScoreCard from "../components/ScoreCard"
import ScoreForm from "../components/ScoreForm"
import AuthForm from "../components/AuthForm"
import UserBar from "../components/UseBar" 
import SubscribeButton from "../components/SubscibeButton" 
import RunDraw from "../components/RunDraw"

interface ScoreWithUser {
  id: string
  score: number
  created_at: string
  full_name: string
}

export default function Home() {
  const [charities, setCharities] = useState<Charity[]>([])
  const [scores, setScores] = useState<ScoreWithUser[]>([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState<"top" | "latest">("top")

  const fetchData = async () => {
    setLoading(true)

    // Charities
    const { data: charitiesData } = await supabase
      .from("charities")
      .select("*")
    setCharities(charitiesData || [])

    // Scores
    const { data: scoresData } = await supabase
      .from("scores")
      .select("id, score, created_at, user_id")

    // Profiles
    const { data: profilesData } = await supabase
      .from("profiles")
      .select("id, full_name")

    // Map profiles
    const profileMap: Record<string, string> = {}
    profilesData?.forEach((p: any) => {
      profileMap[p.id] = p.full_name
    })

    // Merge
    const formattedScores = (scoresData || []).map((s: any) => ({
      id: s.id,
      score: s.score,
      created_at: s.created_at,
      full_name: profileMap[s.user_id] || "User",
    }))

    setScores(formattedScores)
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Sorting
  const sortedScores = [...scores].sort((a, b) => {
    if (sort === "top") return b.score - a.score
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })

  if (loading) {
    return (
      <div className="text-white text-center mt-20">
        Loading data...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b0f1a] via-black to-[#0b0f1a] text-white px-4 py-10">

  <h1 className="text-5xl font-extrabold text-center mb-10 tracking-wide drop-shadow-[0_0_20px_rgba(99,102,241,0.5)]">
    ⛳ Golf Charity Platform
  </h1>

      {/* User Bar */}
      <div className="max-w-5xl mx-auto mb-6">
        <UserBar />
      </div>

      {/* Auth */}
      <div className="bg-gray-800/80 backdrop-blur p-4 rounded-2xl shadow-xl mb-6 flex justify-center max-w-5xl mx-auto">
        <AuthForm />
      </div>

      {/* 🔥 SUBSCRIBE BUTTON (IMPORTANT ADD) */}
      <div className="flex justify-center mb-10">
        <SubscribeButton />
      </div>

      {/* Main Section */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        {/* Score Form */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition">
          <h2 className="text-xl font-semibold mb-4">Submit Your Score</h2>
          <ScoreForm onScoreSubmit={fetchData} />
        </div>

        {/* Leaderboard */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">🏆 Leaderboard</h2>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="bg-black border border-gray-600 p-1 rounded text-sm"
            >
              <option value="top">Top</option>
              <option value="latest">Latest</option>
            </select>
          </div>

          {sortedScores.length === 0 ? (
            <p className="text-gray-400 text-sm">
              No scores yet. Be the first!
            </p>
          ) : (
            <ScoreCard scores={sortedScores} />
          )}
        </div>

      </div>
      {/* 🎲 DRAW SYSTEM */}
<div className="max-w-5xl mx-auto mt-10">
  <RunDraw />
</div>

      {/* Charities */}
      <div className="mt-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Support Charities
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {charities.map((charity) => (
            <CharityCard
              key={charity.id}
              charity={charity}
              onDonationSuccess={fetchData}
            />
          ))}
        </div>
      </div>

    </div>
  )
}