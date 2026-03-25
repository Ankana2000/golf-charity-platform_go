"use client"
import React, { useState } from "react"
import { Charity } from "../types"
import DonateModal from "./DonateModal"

interface Props {
  charity: Charity
  onDonationSuccess: () => void
}

const CharityCard: React.FC<Props> = ({ charity, onDonationSuccess }) => {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="font-bold text-lg">{charity.name}</h2>
      <p>Total Donations: ₹{charity.total_donation}</p>
      <button
        className="mt-2 bg-green-500 text-white px-4 py-2 rounded"
        onClick={() => setShowModal(true)}
      >
        Donate
      </button>

      {showModal && (
        <DonateModal
          charity={charity}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            onDonationSuccess()
            setShowModal(false)
          }}
        />
      )}
    </div>
  )
}

export default CharityCard