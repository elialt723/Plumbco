import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>About Plumbco</h3>
            <p>Professional plumbing services for residential and commercial properties. Quality work guaranteed.</p>
            <div className="social-links">
              <a href="#" title="Facebook">f</a>
              <a href="#" title="Twitter">𝕏</a>
              <a href="#" title="Instagram">📷</a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/projects">Projects</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li><a href="/services">Emergency Repairs</a></li>
              <li><a href="/services">Drain Cleaning</a></li>
              <li><a href="/services">Water Heaters</a></li>
              <li><a href="/services">Inspections</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <p>📞 (123) 456-7890</p>
            <p>📧 info@plumbco.com</p>
            <p>📍 123 Main Street<br/>City, State 12345</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Plumbco. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
