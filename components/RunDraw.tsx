"use client"
import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function RunDraw() {
  const [result, setResult] = useState<number[] | null>(null)
  const [winners, setWinners] = useState<any[]>([])

  const runDraw = async () => {
    // 1. Generate draw numbers
    const numbers = Array.from({ length: 5 }, () =>
      Math.floor(Math.random() * 45) + 1
    )

    // 2. Save draw
    await supabase.from("draws").insert([{ numbers }])

    setResult(numbers)

    // 3. Fetch all scores
    const { data: scores } = await supabase
      .from("scores")
      .select("user_id, score")

    // 4. Fetch profiles (for names)
    const { data: profiles } = await supabase
      .from("profiles")
      .select("id, full_name")

    const profileMap: any = {}
    profiles?.forEach((p: any) => {
      profileMap[p.id] = p.full_name
    })

    // 5. Group scores per user
    const userScores: any = {}

    scores?.forEach((s: any) => {
      if (!userScores[s.user_id]) {
        userScores[s.user_id] = []
      }
      userScores[s.user_id].push(s.score)
    })

    // 6. Calculate winners
    const resultWinners: any[] = []

    Object.keys(userScores).forEach((userId) => {
      const scoresArr = userScores[userId]

      const matchCount = scoresArr.filter((score: number) =>
        numbers.includes(score)
      ).length

      if (matchCount >= 3) {
        resultWinners.push({
          name: profileMap[userId] || "Unknown",
          matches: matchCount,
        })
      }
    })

    setWinners(resultWinners)
  }

  return (
    <div className="text-center mt-6">
      <button
        onClick={runDraw}
        className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded"
      >
        🎲 Run Draw
      </button>

      {result && (
        <div className="mt-4 text-lg font-semibold">
          Draw: {result.join(" - ")}
        </div>
      )}

      {/* Winners */}
      {winners.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xl font-bold">🏆 Winners</h3>

          {winners.map((w, i) => (
            <div key={i} className="mt-2">
              {w.name} — Matches: {w.matches}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}