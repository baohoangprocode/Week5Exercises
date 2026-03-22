import { ThemeProvider } from './context/ThemeContext'
import Layout from './layouts/Layout'
import Page from './pages/Page'

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Page />
      </Layout>
    </ThemeProvider>
  )
}
