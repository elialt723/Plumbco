import './ServiceDropdown.css'

function ServiceDropdown() {
  const services = [
    { name: 'Kitchen Plumbing', icon: '🍽️' },
    { name: 'Gas Line Services', icon: '⚙️' },
    { name: 'Water Line Repair', icon: '💧' },
    { name: 'Bathroom Plumbing', icon: '🚿' },
    { name: 'Basement Plumbing', icon: '🏢' },
    { name: 'Remodeling Service', icon: '🔨' }
  ]

  return (
    <>
      {/* Style 1: Horizontal Grid with Hover Cards */}
      <div className="dropdown-style-1">
        <h3>Style 1: Horizontal Grid</h3>
        <div className="services-dropdown-1">
          {services.map((service, index) => (
            <div key={index} className="service-item-1">
              <span className="service-icon-1">{service.icon}</span>
              <span className="service-name-1">{service.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Style 2: Two Column List with Background */}
      <div className="dropdown-style-2">
        <h3>Style 2: Two Column List</h3>
        <div className="services-dropdown-2">
          <div className="dropdown-column-2">
            <h4>Residential</h4>
            <ul>
              {services.slice(0, 3).map((service, index) => (
                <li key={index}>
                  <span className="icon-2">{service.icon}</span>
                  <a href="#">{service.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="dropdown-column-2">
            <h4>Commercial</h4>
            <ul>
              {services.slice(3, 6).map((service, index) => (
                <li key={index}>
                  <span className="icon-2">{service.icon}</span>
                  <a href="#">{service.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Style 3: Vertical List with Divider */}
      <div className="dropdown-style-3">
        <h3>Style 3: Vertical List</h3>
        <div className="services-dropdown-3">
          {services.map((service, index) => (
            <div key={index} className="service-item-3">
              <span className="service-icon-3">{service.icon}</span>
              <span className="service-name-3">{service.name}</span>
              <span className="service-arrow-3">→</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default ServiceDropdown
