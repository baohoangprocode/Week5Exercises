import { useCart } from '../context/CartContext'
import { CLEAR_CART } from '../cartReducer'
import { formatVND } from '../utils/formatVND'
import CartItem from './CartItem'
import styles from './CartSidebar.module.css'

export default function CartSidebar() {
  const { items, totalItems, totalPrice, dispatch } = useCart()

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span className={styles.title}>Giỏ hàng</span>
        <span className={styles.count}>{totalItems} sản phẩm</span>
      </div>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>🛒</span>
          <span className={styles.emptyText}>Chưa có sản phẩm</span>
        </div>
      ) : (
        <div className={styles.items}>
          {items.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      )}

      <div className={styles.footer}>
        <div className={styles.subtotalRow}>
          <span>Số lượng</span>
          <span>{totalItems} items</span>
        </div>
        <div className={styles.totalRow}>
          <span>Tổng cộng</span>
          <span className={styles.totalPrice}>{formatVND(totalPrice)}</span>
        </div>
        <button className={styles.checkoutBtn} disabled={items.length === 0}>
          Thanh toán
        </button>
        {items.length > 0 && (
          <button
            className={styles.clearBtn}
            onClick={() => dispatch({ type: CLEAR_CART })}
          >
            Xóa tất cả
          </button>
        )}
        <div className={styles.persistBadge}>💾 localStorage persisted</div>
      </div>
    </aside>
  )
}
