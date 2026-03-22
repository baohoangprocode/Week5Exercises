import ThemeBadge from '../components/ThemeBadge'
import ToggleButton from '../components/ToggleButton'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  return (
    <div>
      <header className={styles.header}>
        <div>
          <h1 className={styles.brand}>
            Theme<span className={styles.brandAccent}>Manager</span>
          </h1>
          <p className={styles.brandSub}>Context API — 3 component levels</p>
        </div>
        <div className={styles.headerRight}>
          <ThemeBadge />
          <ToggleButton />
        </div>
      </header>
      {children}
    </div>
  )
}
