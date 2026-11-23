import './ProductCard.css'

export default function ProductCard({ name, price, category, image, variant = 'normal' }) {
  return (
    <article className={`card ${variant}`}>
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{category}</p>
      <strong>{price} €</strong>
    </article>
  )
}
