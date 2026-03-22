import { useTheme } from '../context/ThemeContext'
import styles from './ThemeBadge.module.css'

export default function ThemeBadge() {
  const { theme } = useTheme()

  return (
    <span className={styles.badge}>{theme} mode</span>
  )
}
