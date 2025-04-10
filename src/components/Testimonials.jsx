import React from 'react'

const testimonials = [
  {
    name: 'Sophie',
    comment: "Un vrai délice ! Le meilleur bubble tea que j’ai goûté 😍",
    image: '/assets/sophie.jpg'
  },
  {
    name: 'Lucas',
    comment: "Livraison rapide et service au top. Je recommande à 100% !",
    image: '/assets/lucas.jpg'
  },
  {
    name: 'Amélie',
    comment: "Les smoothies sont incroyables, super frais et fruités 🍓",
    image: '/assets/amelie.jpg'
  }
]

function Testimonials() {
  return (
    <section className="testimonials" id="avis">
      <h2 className="testimonials-title">Ce que disent nos clients</h2>
      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <img src={item.image} alt={item.name} />
            <p>"{item.comment}"</p>
            <h4>- {item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
