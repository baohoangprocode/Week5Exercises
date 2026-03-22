import { useCart } from '../context/CartContext'
import { INCREMENT, DECREMENT } from '../cartReducer'
import { formatVND } from '../utils/formatVND'
import styles from './CartItem.module.css'

export default function CartItem({ item }) {
  const { dispatch } = useCart()

  return (
    <div className={styles.item}>
      <span className={styles.emoji}>{item.emoji}</span>
      <div className={styles.info}>
        <div className={styles.name}>{item.name}</div>
        <div className={styles.price}>{formatVND(item.price * item.qty)}</div>
      </div>
      <div className={styles.controls}>
        <button
          className={styles.qtyBtn}
          onClick={() => dispatch({ type: INCREMENT, payload: item.id })}
        >
          +
        </button>
        <span className={styles.qty}>{item.qty}</span>
        <button
          className={`${styles.qtyBtn} ${item.qty === 1 ? styles.remove : ''}`}
          onClick={() => dispatch({ type: DECREMENT, payload: item.id })}
        >
          −
        </button>
      </div>
    </div>
  )
}
