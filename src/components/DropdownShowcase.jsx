import './DropdownShowcase.css'

function DropdownShowcase() {
  const services = [
    { name: 'Kitchen Plumbing', icon: '🍽️', category: 'Residential' },
    { name: 'Bathroom Plumbing', icon: '🚿', category: 'Residential' },
    { name: 'Water Heaters', icon: '♨️', category: 'Residential' },
    { name: 'Drain Cleaning', icon: '💨', category: 'Residential' },
    { name: 'Gas Line Services', icon: '⚙️', category: 'Commercial' },
    { name: 'Water Line Repair', icon: '💧', category: 'Commercial' },
    { name: 'Basement Plumbing', icon: '🏢', category: 'Commercial' },
    { name: 'Remodeling Service', icon: '🔨', category: 'Commercial' }
  ]

  const residentialServices = services.filter(s => s.category === 'Residential')
  const commercialServices = services.filter(s => s.category === 'Commercial')

  return (
    <div className="dropdown-showcase">
      {/* Style 1 Demo */}
      <section className="style-showcase">
        <div className="showcase-header">
          <h2>Home Style 1: Grid with Hover Effect</h2>
          <p className="style-description">Colorful grid cards with hover lift effect. Perfect for modern designs.</p>
        </div>
        
        <div className="style-demo">
          <h3 className="style-title">Residential & Commercial Services</h3>
          <div className="services-grid-style-1">
            {services.map((service, index) => (
              <div key={index} className="service-card-style-1">
                <div className="card-icon-1">{service.icon}</div>
                <div className="card-content-1">
                  <h4>{service.name}</h4>
                  <span className="badge">{service.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Style 2 Demo */}
      <section className="style-showcase">
        <div className="showcase-header">
          <h2>Home Style 2: Dual Column Layout</h2>
          <p className="style-description">Two-column organized layout with category headers. Best for organized browsing.</p>
        </div>
        
        <div className="style-demo">
          <div className="services-dual-column-style-2">
            <div className="column-style-2">
              <div className="column-header">
                <h3>🏠 Residential</h3>
              </div>
              <ul className="services-list-2">
                {residentialServices.map((service, index) => (
                  <li key={index} className="service-item-2">
                    <span className="item-icon">{service.icon}</span>
                    <span className="item-name">{service.name}</span>
                    <span className="item-arrow">→</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="column-style-2">
              <div className="column-header">
                <h3>🏢 Commercial</h3>
              </div>
              <ul className="services-list-2">
                {commercialServices.map((service, index) => (
                  <li key={index} className="service-item-2">
                    <span className="item-icon">{service.icon}</span>
                    <span className="item-name">{service.name}</span>
                    <span className="item-arrow">→</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Style 3 Demo */}
      <section className="style-showcase">
        <div className="showcase-header">
          <h2>Home Style 3: Vertical List with Dividers</h2>
          <p className="style-description">Clean vertical list with smooth animations. Great for mobile-friendly design.</p>
        </div>
        
        <div className="style-demo">
          <div className="services-vertical-style-3">
            {services.map((service, index) => (
              <div key={index} className="service-item-style-3">
                <span className="icon-3">{service.icon}</span>
                <div className="content-3">
                  <p className="name-3">{service.name}</p>
                  <span className="cat-3">{service.category}</span>
                </div>
                <span className="arrow-3">»</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default DropdownShowcase
