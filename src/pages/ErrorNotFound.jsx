import './ErrorNotFound.css'
import { Link } from 'react-router-dom'

function ErrorNotFound() {
  return (
    <div className="error-page">
      <div className="error-container">
        <div className="error-content">
          <h1 className="error-code">404</h1>
          <h2 className="error-title">Page Not Found</h2>
          <p className="error-message">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          
          <div className="error-icon">🔧</div>
          
          <p className="error-suggestion">
            Don't worry, our team can help you find what you need!
          </p>

          <div className="error-actions">
            <Link to="/" className="btn btn-primary">Go to Home</Link>
            <Link to="/services" className="btn btn-secondary">View Services</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>

          <div className="error-suggestions">
            <h4>Popular Pages:</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ErrorNotFound
