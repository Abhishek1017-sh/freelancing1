import { Outlet } from 'react-router-dom'
import { breakingNews } from '../data/newsData'
import BreakingTicker from './BreakingTicker'
import Header from './Header'

function Layout() {
  return (
    <div className="min-h-screen bg-white text-[#111]">
      <Header />
      <BreakingTicker items={breakingNews} />
      <main className="container-x py-6">
        <Outlet />
      </main>
      <footer className="mt-10 border-t border-[#ececec] bg-[#111] py-8 text-sm text-white">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-center md:flex-row md:text-left">
          <p>PROTOTYPE 24 - Prototype UI Demo</p>
          <p>Categories | Live TV | Videos | Admin Simulation</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
