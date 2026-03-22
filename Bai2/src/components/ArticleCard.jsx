import styles from './ArticleCard.module.css'

export default function ArticleCard({ title, excerpt }) {
  return (
    <div className={styles.card}>
      <p className={styles.tag}>Featured</p>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.excerpt}>{excerpt}</p>
    </div>
  )
}
