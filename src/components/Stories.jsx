// src/components/Stories.jsx
import React from 'react'

const Stories = () => {
  return (
    <section className="stories-section bg-pink-50 py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-10">Nos Histoires 💬</h2>
      
      <div className="max-w-4xl mx-auto space-y-8 text-left">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-2">🧑‍🍳 L'origine de Monsieur Thé</h3>
          <p>Tout a commencé dans une petite rue de Paris où l’amour du thé s’est mêlé à la créativité. Notre fondateur, passionné par la culture asiatique, a voulu offrir une expérience unique de Bubble Tea en France.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-2">👩‍🎓 Témoignage de Léa</h3>
          <p>“Depuis que j’ai goûté au Bubble Tea de Monsieur Thé, j’y retourne chaque semaine avec mes amis. Le goût, l’ambiance, tout est parfait !”</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-2">🎨 L’art de la création</h3>
          <p>Chaque recette est pensée comme une œuvre d’art, en équilibrant textures, goûts et plaisir visuel. Nos baristas créent des boissons qui ravissent autant les yeux que les papilles !</p>
        </div>
      </div>
    </section>
  )
}

export default Stories
