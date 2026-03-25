"use client"
import React, { useState } from "react"
import { Charity } from "../types"
import { supabase } from "../lib/supabase"

interface Props {
  charity: Charity
  onClose: () => void
  onSuccess: () => void
}

const DonateModal: React.FC<Props> = ({ charity, onClose, onSuccess }) => {
  const [amount, setAmount] = useState<number>(0)
  const [loading, setLoading] = useState(false)

  const handleDonate = async () => {
    if (amount <= 0) return alert("Enter a valid amount!")
    setLoading(true)

    const { error } = await supabase
      .from("charities")
      .update({ total_donation: charity.total_donation + amount })
      .eq("id", charity.id)

    setLoading(false)

    if (error) {
      alert("Donation failed: " + error.message)
    } else {
      onSuccess()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="font-bold mb-4">Donate to {charity.name}</h2>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          placeholder="Enter amount"
          className="border p-2 w-full mb-4"
        />
        <button
          onClick={handleDonate}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
        >
          {loading ? "Processing..." : "Donate"}
        </button>
        <button onClick={onClose} className="px-4 py-2 rounded border">
          Cancel
        </button>
      </div>
    </div>
  )
}

export default DonateModal