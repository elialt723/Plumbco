import Hero from '../components/Hero'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Register.css'

function Register() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    agreeTerms: false
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Registration attempt:', formData)
  }

  return (
    <div className="register-page">
      <Hero 
        title="Create Account"
        subtitle="Join Plumbco for easy service management"
      />

      <section className="register-section">
        <div className="container">
          <div className="register-container">
            <div className="register-box">
              <h2>Sign Up</h2>
              <p className="register-subtitle">Create your Plumbco account in minutes</p>

              <form onSubmit={handleSubmit} className="register-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Smith"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter password (min. 8 characters)"
                      required
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      required
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                <label className="checkbox-group">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    required
                  />
                  <span>I agree to the <Link to="/terms">Terms & Conditions</Link></span>
                </label>

                <button type="submit" className="btn btn-primary register-btn">Create Account</button>
              </form>

              <div className="register-divider">
                <span>or</span>
              </div>

              <div className="social-register">
                <button className="social-btn google">
                  <span>🔍</span> Sign up with Google
                </button>
                <button className="social-btn facebook">
                  <span>📘</span> Sign up with Facebook
                </button>
              </div>

              <div className="register-footer">
                <p>Already have an account? <Link to="/login">Sign in here</Link></p>
              </div>
            </div>

            <div className="register-info">
              <h3>Why Join Plumbco?</h3>
              <ul className="benefits">
                <li>✓ Easy appointment scheduling</li>
                <li>✓ Service history and records</li>
                <li>✓ Exclusive member discounts</li>
                <li>✓ Priority customer support</li>
                <li>✓ Maintenance reminders</li>
                <li>✓ Digital invoices and receipts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Register
