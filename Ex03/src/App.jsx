import Header from './components/Header'
import ProductList from './components/ProductList'
import Footer from './components/Footer'
import products from './products'

export default function App() {
  return (
    <>
      <Header />
      <ProductList products={products} />
      <Footer />
    </>
  )
}
