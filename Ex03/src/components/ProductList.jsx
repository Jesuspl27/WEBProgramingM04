import ProductCard from './ProductCard'

export default function ProductList({ products }) {
  return (
    <main style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {products.map((p) => <ProductCard key={p.name} {...p} />)}
    </main>
  )
}
