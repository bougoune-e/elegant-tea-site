// src/components/Experiences.jsx
import React from 'react'

const experiences = [
  { icon: '🍵', title: '+10 000 thés servis', description: 'Des milliers de thés savourés chaque année.' },
  { icon: '📍', title: '3 adresses en France', description: 'Paris, Lyon, Marseille' },
  { icon: '😊', title: '4.9/5 satisfaction', description: 'Nos clients nous adorent !' },
  { icon: '🚚', title: 'Livraison en 30 min', description: 'Rapide, fraîche, à votre porte.' },
]

const Experiences = () => {
  return (
    <section className="experiences bg-pink-100 py-12 text-center">
      <h2 className="text-3xl font-bold mb-8">Notre Expérience</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
        {experiences.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-md hover:scale-105 transition">
            <div className="text-4xl">{item.icon}</div>
            <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
            <p className="text-gray-600 mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experiences
