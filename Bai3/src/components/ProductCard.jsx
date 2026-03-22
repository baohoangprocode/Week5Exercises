import { useCart } from '../context/CartContext'
import { ADD_TO_CART } from '../cartReducer'
import { formatVND } from '../utils/formatVND'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { items, dispatch } = useCart()
  const cartItem = items.find(i => i.id === product.id)

  return (
    <div className={styles.card}>
      <div className={styles.emoji}>{product.emoji}</div>
      <div className={styles.name}>{product.name}</div>
      <div className={styles.price}>{formatVND(product.price)}</div>
      <button
        className={`${styles.addBtn} ${cartItem ? styles.inCart : ''}`}
        onClick={() => dispatch({ type: ADD_TO_CART, payload: product })}
      >
        {cartItem ? `✓ Trong giỏ (${cartItem.qty})` : '+ Thêm vào giỏ'}
      </button>
    </div>
  )
}
