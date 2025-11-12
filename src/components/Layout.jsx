import Header from './Header'
import Footer from './Footer'
import { useLocation } from 'react-router-dom'

function Layout({ children }) {
  const location = useLocation()
  const isFullWidthPage = location.pathname === '/services' || location.pathname === '/contact' || location.pathname === '/about'

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden font-display bg-background-light text-dark-text">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        {isFullWidthPage ? (
          <>{children}</>
        ) : (
          <main className="flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              {children}
            </div>
          </main>
        )}
        <Footer />
      </div>
    </div>
  )
}

export default Layout

