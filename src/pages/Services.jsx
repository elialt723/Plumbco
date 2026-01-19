import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allServices } from '../data'
import './Services.css'

function Services() {
  const [activeTab, setActiveTab] = useState('all')

  const filteredServices = activeTab === 'all' 
    ? allServices 
    : allServices.filter(service => service.category === activeTab)

  return (
    <div className="services-page">
      <Hero 
        title="Our Plumbing Services"
        subtitle="Expert solutions for all your plumbing needs"
      />

      <section className="services-list">
        <div className="container">
          <h2 className="section-title">Complete Plumbing Solutions</h2>
          <p className="section-subtitle">From emergency repairs to complete system installations</p>
          
          {/* Service Tabs */}
          <div className="service-tabs">
            <button 
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Services
            </button>
            <button 
              className={`tab ${activeTab === 'residential' ? 'active' : ''}`}
              onClick={() => setActiveTab('residential')}
            >
              Residential
            </button>
          </div>
          
          <div className="services-grid">
            {filteredServices.map((service) => (
              <Link key={service.id} to={`/service-single/${service.id}`} className="service-card-link">
                <ServiceCard 
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  image={service.image}
                  icon={service.icon}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="service-process">
        <div className="container">
          <h2 className="section-title">Our Service Process</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Schedule</h3>
              <p>Call or book online for a convenient appointment time</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Diagnose</h3>
              <p>Our technician inspects and identifies the problem</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Quote</h3>
              <p>We provide an upfront, transparent estimate</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Repair</h3>
              <p>Professional repair with quality workmanship</p>
            </div>
            <div className="step">
              <div className="step-number">5</div>
              <h3>Guarantee</h3>
              <p>Your satisfaction is backed by our warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="service-areas">
        <div className="container">
          <h2 className="section-title">Service Areas</h2>
          <p className="section-subtitle">We serve the following locations</p>
          <div className="areas-list">
            <div className="area-column">
              <h4>Downtown</h4>
              <ul>
                <li>✓ Central District</li>
                <li>✓ Business District</li>
                <li>✓ Harbor Area</li>
              </ul>
            </div>
            <div className="area-column">
              <h4>Residential</h4>
              <ul>
                <li>✓ North Suburbs</li>
                <li>✓ East Valley</li>
                <li>✓ West Heights</li>
              </ul>
            </div>
            <div className="area-column">
              <h4>Industrial</h4>
              <ul>
                <li>✓ Industrial Park</li>
                <li>✓ Warehouse District</li>
                <li>✓ Commercial Corridor</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="container">
          <h2>Need Plumbing Service?</h2>
          <p>Contact us for a free quote or emergency service</p>
          <div className="cta-buttons">
            <a href="tel:+1234567890" className="btn btn-primary">📞 Call Now</a>
            <a href="/contact" className="btn btn-secondary">Request Quote</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
