import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

function Header() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-sm border-b border-solid border-b-gray-200/80">
      <div className="mx-auto flex max-w-[960px] items-center justify-between whitespace-nowrap px-3 sm:px-4 py-2 sm:py-3">
        <Link to="/" className="flex items-center gap-2 sm:gap-4 text-primary">
          <div className="flex items-center justify-center">
            <img 
              src="/ca-india-logo.jpg" 
              alt="CA India Logo" 
              className="h-12 sm:h-16 md:h-20 w-auto object-contain"
            />
          </div>
          <h2 className="text-primary text-sm sm:text-base md:text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">
            Nitin Dalvi and Company
          </h2>
        </Link>
        
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            <Link
              to="/"
              className={`text-sm font-medium leading-normal transition-colors ${
                isActive('/') ? 'text-primary' : 'text-dark-text hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium leading-normal transition-colors ${
                isActive('/about') ? 'text-primary' : 'text-dark-text hover:text-primary'
              }`}
            >
              About Us
            </Link>
            <Link
              to="/services"
              className={`text-sm font-medium leading-normal transition-colors ${
                isActive('/services') ? 'text-primary' : 'text-dark-text hover:text-primary'
              }`}
            >
              Services
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium leading-normal transition-colors ${
                isActive('/contact') ? 'text-primary' : 'text-dark-text hover:text-primary'
              }`}
            >
              Contact
            </Link>
          </div>
          <Link
            to="/contact"
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity"
          >
            <span className="truncate">Schedule a Consultation</span>
          </Link>
        </div>
        
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-3xl text-primary">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-background-light">
          <div className="flex flex-col px-4 py-4 gap-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium py-2 ${
                isActive('/') ? 'text-primary' : 'text-dark-text'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium py-2 ${
                isActive('/about') ? 'text-primary' : 'text-dark-text'
              }`}
            >
              About Us
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium py-2 ${
                isActive('/services') ? 'text-primary' : 'text-dark-text'
              }`}
            >
              Services
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium py-2 ${
                isActive('/contact') ? 'text-primary' : 'text-dark-text'
              }`}
            >
              Contact
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity mt-2"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header

