import { useState } from 'react'
import './Appointment.css'

function Appointment() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    date: '',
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
    console.log('Appointment submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: ''
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="appointment-page">
      <div className="appointment-hero">
        <div className="container">
          <h1>Book Your Appointment</h1>
          <p>Schedule your plumbing service online</p>
        </div>
      </div>

      <section className="appointment-section">
        <div className="container">
          <div className="appointment-wrapper">
            <div className="appointment-info">
              <h2>Online Booking For Appointments</h2>
              <p>Reserve your appointment with us quickly and easily. Our expert technicians are ready to help.</p>
              
              <div className="info-card">
                <h3>🕐 Quick Booking</h3>
                <p>Get an appointment within 24 hours</p>
              </div>
              
              <div className="info-card">
                <h3>💼 Professional Service</h3>
                <p>Licensed and experienced technicians</p>
              </div>
              
              <div className="info-card">
                <h3>✅ Confirmation</h3>
                <p>Instant booking confirmation via email</p>
              </div>
            </div>

            <div className="appointment-form-wrapper">
              {submitted && (
                <div className="success-message">
                  ✓ Appointment booked successfully! We'll contact you shortly.
                </div>
              )}
              <form onSubmit={handleSubmit} className="appointment-form">
                <div className="form-group">
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Full name here*"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Email here*"
                  />
                </div>

                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Contact number*"
                  />
                </div>

                <div className="form-group">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select service*</option>
                    <option value="kitchen">Kitchen Plumbing</option>
                    <option value="gas">Gas Line Services</option>
                    <option value="water">Water Line Repair</option>
                    <option value="bathroom">Bathroom Plumbing</option>
                    <option value="basement">Basement Plumbing</option>
                    <option value="remodeling">Remodeling Service</option>
                  </select>
                </div>

                <div className="form-group">
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Additional details (optional)"
                    rows="3"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">GET AN APPOINTMENT</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Appointment
