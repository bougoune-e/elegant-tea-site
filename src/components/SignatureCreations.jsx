// src/components/SignatureCreations.jsx
import React from 'react'

const creations = [
  {
    emoji: '🧋',
    name: 'Litchi Rose',
    description: 'Thé glacé au litchi & sirop de rose 🌹',
  },
  {
    emoji: '🥭',
    name: 'Mango Paradise',
    description: 'Smoothie mangue-passion & perles 🥭',
  },
  {
    emoji: '🍓',
    name: 'Fraise Sakura',
    description: 'Lait fraise, sirop cerise & bubble tea 🍓',
  },
  {
    emoji: '🍫',
    name: 'Choco Boba',
    description: 'Chocolat au lait & perles de tapioca 🍫',
  },
]

const SignatureCreations = () => {
  return (
    <section className="signature-creations py-16 bg-white text-center">
      <h2 className="text-3xl font-bold mb-8">Nos Créations Signatures ✨</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-6">
        {creations.map((item, index) => (
          <div key={index} className="bg-pink-100 p-6 rounded-2xl shadow hover:scale-105 transition">
            <div className="text-5xl mb-4">{item.emoji}</div>
            <h3 className="text-xl font-semibold">{item.name}</h3>
            <p className="text-gray-700 mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SignatureCreations
