import React from 'react'

const offerings = [
  {
    icon: '🛵',
    title: 'Livraison rapide',
    description: 'Commandez en ligne, recevez en moins de 30 min !',
  },
  {
    icon: '🧋',
    title: 'Recettes artisanales',
    description: 'Thés & smoothies faits avec amour ❤️',
  },
  {
    icon: '🎁',
    title: 'Offres personnalisées',
    description: 'Cartes cadeaux, éditions limitées & surprises 🎉',
  },
  {
    icon: '♻️',
    title: 'Éco-responsable',
    description: 'Emballages recyclables & ingrédients locaux 🌱',
  },
]

const Offerings = () => {
  return (
    <section className="offerings-section py-12 bg-white text-center">
      <h2 className="text-3xl font-bold mb-8">Nos Offres ⭐</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
        {offerings.map((item, index) => (
          <div key={index} className="p-6 rounded-2xl bg-pink-50 shadow hover:shadow-lg transition duration-300">
            <div className="text-4xl">{item.icon}</div>
            <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
            <p className="text-gray-600 mt-2">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Offerings
