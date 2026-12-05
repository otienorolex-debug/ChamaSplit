import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import BottomNav from './components/BottomNav.jsx'
import Home from './pages/Home.jsx'
import Connect from './pages/Connect.jsx'
import Post from './pages/Post.jsx'
import Opportunities from './pages/Opportunities.jsx'
import Me from './pages/Me.jsx'

export default function App() {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-white shadow-sm">
      <Header />
      <main className="px-4 pb-24 pt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/post" element={<Post />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/me" element={<Me />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}