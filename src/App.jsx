import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AdminPage from './pages/AdminPage'
import ArticlePage from './pages/ArticlePage'
import HomePage from './pages/HomePage'
import LivePage from './pages/LivePage'
import VideosPage from './pages/VideosPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="article/:id" element={<ArticlePage />} />
        <Route path="videos" element={<VideosPage />} />
        <Route path="live-tv" element={<LivePage />} />
        <Route path="admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
