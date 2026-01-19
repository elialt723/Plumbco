import './TopBar.css'
import { useState } from 'react'

function TopBar() {
  const [selectedCountry, setSelectedCountry] = useState('English')
  const [showDropdown, setShowDropdown] = useState(false)

  const countries = ['English', 'Spain', 'France', 'Italy']

  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-content">
          <div className="top-bar-left">
            <span className="top-bar-item">
              Sun - Fri || 8:00 - 7:00
            </span>
          </div>
          <div className="top-bar-right">
            <a href="tel:+18001234567" className="top-bar-item">
              <span className="phone-icon">☎</span>
              +1 800 123 456 789
            </a>
            
            <div className="language-selector">
              <button 
                className="language-btn"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {selectedCountry} ▼
              </button>
              {showDropdown && (
                <div className="language-dropdown">
                  {countries.map(country => (
                    <div 
                      key={country}
                      className="language-option"
                      onClick={() => {
                        setSelectedCountry(country)
                        setShowDropdown(false)
                      }}
                    >
                      {country}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopBar
