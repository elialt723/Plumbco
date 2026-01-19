import Hero from '../components/Hero'
import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="contact-page">
      <Hero 
        title="Contact Us"
        subtitle="Get in touch for a free quote or emergency service"
      />

      <section className="contact-section">
        <div className="container">
          <div className="contact-content">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Contact Information</h2>
              
              <div className="info-block">
                <h3>📞 Phone</h3>
                <p><a href="tel:+1234567890">(123) 456-7890</a></p>
                <p className="label">Available 24/7 for emergencies</p>
              </div>

              <div className="info-block">
                <h3>📧 Email</h3>
                <p><a href="mailto:info@plumbco.com">info@plumbco.com</a></p>
                <p className="label">We respond within 2 hours</p>
              </div>

              <div className="info-block">
                <h3>📍 Address</h3>
                <p>123 Main Street<br/>City, State 12345</p>
                <p className="label">Visit our office</p>
              </div>

              <div className="info-block">
                <h3>🕐 Business Hours</h3>
                <p>Monday - Friday: 8:00 AM - 6:00 PM<br/>Saturday: 9:00 AM - 4:00 PM<br/>Sunday: Emergency Only</p>
              </div>

              <div className="service-areas-quick">
                <h3>Service Areas</h3>
                <ul>
                  <li>✓ Downtown</li>
                  <li>✓ North Suburbs</li>
                  <li>✓ East Valley</li>
                  <li>✓ West Heights</li>
                  <li>✓ Industrial Park</li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Send us a Message</h2>
              {submitted && (
                <div className="success-message">
                  ✓ Thank you! We'll contact you shortly.
                </div>
              )}
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Type</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service...</option>
                    <option value="emergency">Emergency Repair</option>
                    <option value="drain">Drain Cleaning</option>
                    <option value="water-heater">Water Heater</option>
                    <option value="inspection">Inspection</option>
                    <option value="installation">Installation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your plumbing needs..."
                    rows="5"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="emergency-cta">
        <div className="container">
          <h2>🚨 Emergency Plumbing Issue?</h2>
          <p>We're available 24/7 for urgent repairs</p>
          <a href="tel:+1234567890" className="btn btn-primary">Call Now: (123) 456-7890</a>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Do you offer 24/7 service?</h3>
              <p>Yes! We provide emergency plumbing services 24 hours a day, 7 days a week. Call us anytime for urgent repairs.</p>
            </div>
            <div className="faq-item">
              <h3>What is your response time?</h3>
              <p>Our average response time is 30 minutes in our service area. For emergencies, we prioritize urgent calls.</p>
            </div>
            <div className="faq-item">
              <h3>Do you provide free estimates?</h3>
              <p>Yes, we provide free estimates for all non-emergency services. Emergency repairs are handled immediately with pricing after diagnosis.</p>
            </div>
            <div className="faq-item">
              <h3>Are you licensed and insured?</h3>
              <p>Absolutely. All our technicians are licensed professionals and our work is fully insured for your protection.</p>
            </div>
            <div className="faq-item">
              <h3>What areas do you serve?</h3>
              <p>We serve the greater metro area including downtown, suburbs, and industrial zones. Contact us to confirm your area.</p>
            </div>
            <div className="faq-item">
              <h3>Do you offer warranties?</h3>
              <p>Yes, we guarantee our workmanship and offer warranties on parts. Your satisfaction is guaranteed.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
