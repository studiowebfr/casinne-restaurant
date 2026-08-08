import { Routes, Route } from 'react-router-dom'
import { Layout } from './layout/Layout'
import { Home } from './pages/Home'
import { MentionsLegales } from './pages/MentionsLegales'
import { Confidentialite } from './pages/Confidentialite'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
      </Routes>
    </Layout>
  )
}

export default App
