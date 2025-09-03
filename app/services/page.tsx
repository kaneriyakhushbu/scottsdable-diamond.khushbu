'use client'
import { useState } from 'react'

export default function Services() {
  const [services, setServices] = useState([
    { id: 1, name: "Design" },
    { id: 2, name: "Repair" },
    { id: 3, name: "Cleaning" }
  ])

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Services</h1>
      {services.map(s => (
        <div key={s.id} className="flex justify-between p-2 border mb-2">
          <span>{s.name}</span>
          <button 
            onClick={() => setServices(services.filter(x => x.id !== s.id))}
            className="bg-red-500 text-white px-2 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}