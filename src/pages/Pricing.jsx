import Hero from '../components/Hero'
import { Link } from 'react-router-dom'
import './Pricing.css'

function Pricing() {
  const plans = [
    {
      id: 1,
      name: "Basic Service",
      price: "$99",
      period: "per service call",
      features: [
        "Single repair/service",
        "Emergency response",
        "Expert diagnosis",
        "Parts warranty (30 days)",
        "Basic consultation"
      ],
      highlighted: false,
      icon: "🔧"
    },
    {
      id: 2,
      name: "Premium Package",
      price: "$199",
      period: "per month",
      features: [
        "Unlimited service calls",
        "24/7 emergency support",
        "Priority scheduling",
        "Parts warranty (1 year)",
        "Free annual inspection",
        "10% parts discount",
        "Dedicated technician"
      ],
      highlighted: true,
      icon: "⭐"
    },
    {
      id: 3,
      name: "Enterprise Plan",
      price: "Custom",
      period: "per year",
      features: [
        "Commercial buildings",
        "Preventive maintenance",
        "24/7 on-site support",
        "Full parts warranty",
        "Monthly inspections",
        "15% parts discount",
        "Multiple dedicated teams"
      ],
      highlighted: false,
      icon: "🏢"
    }
  ]

  return (
    <div className="pricing-page">
      <Hero 
        title="Pricing Plans"
        subtitle="Transparent pricing for all your plumbing needs"
      />

      <section className="pricing-section">
        <div className="container">
          <h2 className="section-title">Our Pricing Plans</h2>
          <p className="section-subtitle">Choose the plan that works best for you</p>
          
          <div className="pricing-grid">
            {plans.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}>
                <div className="pricing-icon">{plan.icon}</div>
                <h3>{plan.name}</h3>
                <div className="pricing-amount">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
                
                <ul className="features-list">
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <span className="checkmark">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link to="/appointment" className="btn btn-primary">Get Started</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I cancel anytime?</h4>
              <p>Yes, our monthly plans can be canceled anytime with no penalties.</p>
            </div>
            <div className="faq-item">
              <h4>What's included in the warranty?</h4>
              <p>All parts and labor are covered under our warranty. See plan details for duration.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer discounts?</h4>
              <p>Yes! Premium and Enterprise plans include parts discounts.</p>
            </div>
            <div className="faq-item">
              <h4>Are emergency calls extra?</h4>
              <p>Premium and Enterprise plans include 24/7 emergency support at no extra cost.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-cta">
        <div className="container">
          <h2>Ready to get started?</h2>
          <p>Contact us today for a free consultation</p>
          <Link to="/contact" className="btn btn-primary">Contact Us Now</Link>
        </div>
      </section>
    </div>
  )
}

export default Pricing
