import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import ProductsArea from './components/ProductsArea'
import CartSidebar from './components/CartSidebar'
import styles from './App.module.css'

export default function App() {
  return (
    <CartProvider>
      <div className={styles.layout}>
        <Header />
        <ProductsArea />
        <CartSidebar />
      </div>
    </CartProvider>
  )
}
