"use client"
import React from "react"

const ScoreCard = ({ scores }: any) => {
  const sorted = [...scores].sort((a, b) => b.score - a.score)

  return (
    <ul className="space-y-3">
      {sorted.map((s: any, index: number) => (
        <li
          key={s.id}
          className="flex justify-between items-center bg-gray-700 p-4 rounded-xl shadow-md hover:bg-gray-600 transition"
        >
          <span className="font-medium">
            {index === 0 && "🥇 "}
            {index === 1 && "🥈 "}
            {index === 2 && "🥉 "}
            #{index + 1} {s.full_name}
          </span>
          <span className="font-bold text-green-400 text-lg">
            {s.score}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default ScoreCard