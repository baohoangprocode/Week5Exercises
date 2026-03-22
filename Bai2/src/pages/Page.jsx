import { useTheme } from '../context/ThemeContext'
import ArticleCard from '../components/ArticleCard'
import ThemeBadge from '../components/ThemeBadge'
import ToggleButton from '../components/ToggleButton'
import styles from './Page.module.css'

export default function Page() {
  const { theme } = useTheme()

  return (
    <main className={styles.page}>
      <ArticleCard
        title="Context API và Global State"
        excerpt="Chia sẻ state giữa các component mà không cần truyền props qua nhiều tầng — đây là sức mạnh của Context."
      />
      <ArticleCard
        title="useContext Hook"
        excerpt="Truy cập context value ở bất kỳ component nào trong cây, dù nó nằm sâu đến đâu trong component tree."
      />
      <ArticleCard
        title="ThemeContext Pattern"
        excerpt="Đặt theme logic vào một provider duy nhất, mọi component con đều có thể đọc và thay đổi theme tự do."
      />
      <div className={styles.themeCard}>
        <p className={styles.themeCardLabel}>Current theme</p>
        <div className={styles.themeIcon}>{theme === 'light' ? '☀️' : '🌙'}</div>
        <ThemeBadge />
        <ToggleButton />
      </div>
    </main>
  )
}
