import { useCart } from '../context/CartContext'
import styles from './Header.module.css'

export default function Header() {
  const { totalItems } = useCart()

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        STORE<span>CART</span>
      </div>
      <div className={styles.right}>
        <span className={styles.tech}>Context + useReducer + localStorage</span>
        <div className={styles.cartIcon}>
          🛒
          {totalItems > 0 && (
            <span className={styles.badge}>{totalItems}</span>
          )}
        </div>
      </div>
    </header>
  )
}
