import { useTheme } from '../context/ThemeContext'
import styles from './ToggleButton.module.css'

export default function ToggleButton() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button className={styles.btn} onClick={toggleTheme}>
      {theme === 'light' ? '◑ Switch to Dark' : '◐ Switch to Light'}
    </button>
  )
}
