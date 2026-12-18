import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'
import TopLinks from './TopLinks'
import Player from './Player'

export default function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-col">
        <MobileNav />
        <main className="main-content">
          <TopLinks />
          <Outlet />
        </main>
      </div>
      <Player />
    </div>
  )
}
