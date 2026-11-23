import ProductCard from './components/ProductCard'

export default function App() {
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <ProductCard name="Auriculares" price={59.9} category="Audio" image="/Auriculares.jpg" />
      <ProductCard name="Teclado" price={89} category="Periféricos" image="/Teclado.jpg" variant="destacado" />
      <ProductCard name="Ratón" price={25.5} category="Periféricos" image="/Raton.jpg" variant="compacto" />
    </div>
  )
}
