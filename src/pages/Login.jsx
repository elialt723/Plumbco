import Hero from '../components/Hero'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login attempt:', { email, password })
  }

  return (
    <div className="login-page">
      <Hero 
        title="Login"
        subtitle="Access your Plumbco account"
      />

      <section className="login-section">
        <div className="container">
          <div className="login-container">
            <div className="login-box">
              <h2>Sign In</h2>
              <p className="login-subtitle">Enter your credentials to continue</p>

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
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

                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" />
                    Remember me
                  </label>
                  <Link to="#" className="forgot-password">Forgot password?</Link>
                </div>

                <button type="submit" className="btn btn-primary login-btn">Sign In</button>
              </form>

              <div className="login-divider">
                <span>or</span>
              </div>

              <div className="social-login">
                <button className="social-btn google">
                  <span>🔍</span> Sign in with Google
                </button>
                <button className="social-btn facebook">
                  <span>📘</span> Sign in with Facebook
                </button>
              </div>

              <div className="login-footer">
                <p>Don't have an account? <Link to="/register">Sign up here</Link></p>
              </div>
            </div>

            <div className="login-info">
              <h3>Welcome Back!</h3>
              <p>Access your service history, schedule appointments, and manage your account with Plumbco.</p>
              <ul className="benefits">
                <li>✓ View service history</li>
                <li>✓ Schedule appointments</li>
                <li>✓ Manage billing</li>
                <li>✓ Get priority support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Login
