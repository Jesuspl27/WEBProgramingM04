import { Link, useParams } from 'react-router-dom'
import products from '../products'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))

  if (!product) return <NotFound />

  return (
    <>
      <h1>{product.name}</h1>
      <p>Precio: {product.price} €</p>
      <Link to="/products">Volver</Link>
    </>
  )
}
