import { Link } from 'react-router-dom'
import './Header.css'
import { useState } from 'react'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANsAAABCCAYAAADe6qPLAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4RpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDo2ZWJkOWRhMy03ZGQyLTdiNGEtODJjNi1mZjg3YmUzOWQ2YWMiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6NjEwNUUwNzczM0MyMTFFQ0E4MDhGRTA0Q0MzMzU0QjUiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6NjEwNUUwNzYzM0MyMTFFQ0E4MDhGRTA0Q0MzMzU0QjUiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKFdpbmRvd3MpIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MzhjNTRhYTItZjk5Yy1lYTQ4LWI2YWYtOGM0ZmVkYTVhN2RlIiBzdFJlZjpkb2N1bWVudElEPSJhZG9iZTpkb2NpZDpwaG90b3Nob3A6YTk5YmQxNTQtMmViNC0xMWU4LTgwZTEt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" alt="Plumbco Logo" className="logo-img" />
          </Link>
          
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>

          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <div className="nav-item dropdown">
              <Link to="/" className="dropdown-toggle">Home</Link>
              <div className="dropdown-menu">
                <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/" onClick={() => setIsMenuOpen(false)}>Home Style 2</Link>
                <Link to="/" onClick={() => setIsMenuOpen(false)}>Home Style 3</Link>
              </div>
            </div>
            
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>

            <div className="nav-item dropdown">
              <Link to="/services" className="dropdown-toggle">Services</Link>
              <div className="dropdown-menu">
                <Link to="/services" onClick={() => setIsMenuOpen(false)}>Service</Link>
                <Link to="/services" onClick={() => setIsMenuOpen(false)}>Service Style 2</Link>
                <Link to="/service-single/1" onClick={() => setIsMenuOpen(false)}>Service Single</Link>
              </div>
            </div>

            <div className="nav-item dropdown">
              <Link to="/services" className="dropdown-toggle">Shop</Link>
              <div className="dropdown-menu">
                <Link to="/services" onClick={() => setIsMenuOpen(false)}>Shop Page</Link>
                <Link to="/service-single/1" onClick={() => setIsMenuOpen(false)}>Shop Single</Link>
                <Link to="/services" onClick={() => setIsMenuOpen(false)}>Cart</Link>
                <Link to="/services" onClick={() => setIsMenuOpen(false)}>Checkout</Link>
              </div>
            </div>

            <div className="nav-item dropdown">
              <Link to="/projects" className="dropdown-toggle">Pages</Link>
              <div className="dropdown-menu">
                <Link to="/projects" onClick={() => setIsMenuOpen(false)}>Project</Link>
                <Link to="/project-single/1" onClick={() => setIsMenuOpen(false)}>Project Single</Link>
                <Link to="/team-single/1" onClick={() => setIsMenuOpen(false)}>Team Single</Link>
                <Link to="/appointment" onClick={() => setIsMenuOpen(false)}>Appointment</Link>
                <Link to="/terms" onClick={() => setIsMenuOpen(false)}>Terms & Conditions</Link>
                <Link to="/testimonials" onClick={() => setIsMenuOpen(false)}>Testimonial</Link>
                <Link to="/pricing" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
                <Link to="/error-404" onClick={() => setIsMenuOpen(false)}>Error 404</Link>
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)}>Register</Link>
              </div>
            </div>

            <div className="nav-item dropdown">
              <Link to="/blog" className="dropdown-toggle">Blog</Link>
              <div className="dropdown-menu">
                <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog Right Sidebar</Link>
                <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog Left Sidebar</Link>
                <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog Fullwidth</Link>
                <div className="nav-item dropdown nested-dropdown">
                  <span className="dropdown-toggle nested-toggle">
                    Blog Details
                  </span>
                  <div className="dropdown-menu nested-menu">
                    <Link to="/blog-single/1" onClick={() => setIsMenuOpen(false)}>Blog Details Right Sidebar</Link>
                    <Link to="/blog-single/1" onClick={() => setIsMenuOpen(false)}>Blog Details Left Sidebar</Link>
                    <Link to="/blog-single/1" onClick={() => setIsMenuOpen(false)}>Blog Details Fullwidth</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item dropdown">
              <Link to="/contact" className="dropdown-toggle">Contact</Link>
              <div className="dropdown-menu">
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Style 2</Link>
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <a href="tel:+1234567890" className="phone-link">📞 (123) 456-7890</a>
            <Link to="/appointment" className="btn btn-primary">GET FREE QUOTE</Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
