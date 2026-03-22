import { PRODUCTS } from '../data/products'
import ProductCard from './ProductCard'
import styles from './ProductsArea.module.css'

export default function ProductsArea() {
  return (
    <div className={styles.area}>
      <p className={styles.sectionTitle}>Danh sách sản phẩm — Context + Reducer</p>
      <div className={styles.grid}>
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
