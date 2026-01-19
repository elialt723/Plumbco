import { useParams, Link } from 'react-router-dom'
import Hero from '../components/Hero'
import './ServiceSingle.css'

function ServiceSingle() {
  const { id } = useParams()

  const services = {
    1: {
      title: "Kitchen Plumbing",
      category: "Residential",
      description: "Professional kitchen plumbing services for all your needs",
      fullDescription: "Our expert team specializes in kitchen plumbing services including sink installation, faucet repair and replacement, dishwasher connections, and under-sink plumbing. We handle everything from simple repairs to complete kitchen remodeling projects.",
      features: ["Sink Installation", "Faucet Repair", "Dishwasher Connection", "Leak Detection", "Pipe Replacement"],
      image: "🍽️"
    },
    2: {
      title: "Gas Line Services",
      category: "Residential",
      description: "Safe and reliable gas line installation and maintenance",
      fullDescription: "We provide comprehensive gas line services including installation, inspection, repair, and maintenance. Our certified technicians ensure all work meets safety codes and regulations. Whether you need a new gas line or repair to existing infrastructure, we've got you covered.",
      features: ["Line Installation", "Safety Inspection", "Leak Detection", "Repair Services", "Code Compliance"],
      image: "⚙️"
    },
    3: {
      title: "Water Line Repair",
      category: "Residential",
      description: "Expert water line repair and replacement services",
      fullDescription: "From pinhole leaks to complete line replacement, we handle all water line issues. Our team uses modern detection equipment to identify problems quickly and minimizes disruption to your property during repairs.",
      features: ["Leak Detection", "Line Repair", "Replacement Services", "Pressure Testing", "Quick Service"],
      image: "💧"
    },
    4: {
      title: "Bathroom Plumbing",
      category: "Residential",
      description: "Complete bathroom plumbing solutions",
      fullDescription: "Transform your bathroom with our comprehensive plumbing services. We handle toilet repair and installation, shower and tub plumbing, drain work, and full bathroom renovations. Our work is backed by our satisfaction guarantee.",
      features: ["Toilet Repair", "Shower Installation", "Drain Service", "Leak Repair", "Renovation Support"],
      image: "🚿"
    },
    5: {
      title: "Basement Plumbing",
      category: "Residential",
      description: "Specialized basement plumbing and waterproofing",
      fullDescription: "Protect your basement with proper plumbing and drainage solutions. We install sump pumps, repair foundation leaks, and ensure proper grading and drainage around your property to keep water out.",
      features: ["Sump Pump Installation", "Drain Installation", "Leak Repair", "Waterproofing", "Maintenance Plans"],
      image: "🏠"
    },
    6: {
      title: "Remodeling Service",
      category: "Residential",
      description: "Full-service plumbing remodeling expertise",
      fullDescription: "Whether you're updating a single room or remodeling your entire home, our plumbers work seamlessly with your contractor to provide plumbing expertise. We handle all aspects of plumbing in remodeling projects with precision and care.",
      features: ["Kitchen Remodeling", "Bathroom Remodeling", "Fixture Selection", "Code Compliance", "Project Management"],
      image: "🔧"
    }
  }

  const service = services[id] || services[1]

  return (
    <div className="service-single-page">
      <Hero 
        title={service.title}
        subtitle={service.category}
      />

      <section className="service-detail-section">
        <div className="container">
          <div className="service-detail-grid">
            <div className="service-detail-left">
              <div className="service-icon-large">{service.image}</div>
              <h1>{service.title}</h1>
              <p className="service-category">{service.category} Service</p>
              
              <div className="service-description">
                <p>{service.fullDescription}</p>
              </div>

              <div className="service-features">
                <h3>Service Includes:</h3>
                <ul>
                  {service.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
              </div>

              <div className="service-cta">
                <Link to="/appointment" className="btn btn-primary">BOOK SERVICE NOW</Link>
                <Link to="/contact" className="btn btn-secondary">GET MORE INFO</Link>
              </div>
            </div>

            <div className="service-detail-right">
              <div className="service-sidebar">
                <h3>Other Services</h3>
                <div className="services-list">
                  {Object.entries(services).map(([key, svc]) => (
                    <Link 
                      key={key}
                      to={`/service-single/${key}`}
                      className={`service-link ${id === key ? 'active' : ''}`}
                    >
                      <span className="icon">{svc.image}</span>
                      <span className="name">{svc.title}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="service-contact-box">
                <h3>Need Service?</h3>
                <p>Call us for immediate assistance</p>
                <a href="tel:+18001234567" className="phone-large">+1 (800) 123-4567</a>
                <p className="hours">Available 24/7 for emergencies</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiceSingle
