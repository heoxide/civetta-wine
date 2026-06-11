import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import CartDrawer from './CartDrawer'

/**
 * Shared shell: Navbar top, page content via <Outlet />, Footer bottom.
 * CartDrawer is mounted here so it's available on every route.
 */
export default function Layout() {
  return (
    <div className="font-sans antialiased bg-cream text-ink">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
