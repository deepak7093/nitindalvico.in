import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12">
          <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-2">
              <img 
                src="/ca-india-logo.jpg" 
                alt="CA India Logo" 
                className="h-12 sm:h-16 md:h-20 w-auto object-contain"
              />
              <h3 className="text-base sm:text-lg font-bold">Nitin Dalvi and Company</h3>
            </div>
            <p className="mt-2 text-sm text-gray-300">
              Your trusted partner in financial excellence and strategic growth.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold">Contact Us</h3>
            <ul className="mt-2 space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">location_on</span>
                <span>123 Finance Street, Mumbai, India</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">call</span>
                <span>+91 123 456 7890</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base">mail</span>
                <span>contact@nitindalvi.com</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold">Quick Links</h3>
            <ul className="mt-2 space-y-1 text-sm text-gray-300">
              <li>
                <Link to="/" className="hover:underline">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:underline">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:underline">Services</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200/30 pt-8 text-center text-sm text-gray-300">
          <p>© 2024 Nitin Dalvi and Company. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

