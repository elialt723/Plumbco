import Hero from '../components/Hero'
import TeamCard from '../components/TeamCard'
import { coreValues, teamMembers, certifications, stats } from '../data'
import './About.css'

function About() {
  return (
    <div className="about-page">
      <Hero 
        title="About Plumbco"
        subtitle="Your trusted plumbing partner since 2004"
      />

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Plumbco was founded in 2004 with a simple mission: to provide honest, reliable, and high-quality plumbing services to our community. What started as a small family business has grown into one of the most trusted plumbing companies in the region.
              </p>
              <p>
                Over the past 20 years, we've built our reputation on integrity, expertise, and customer satisfaction. We've proudly served thousands of satisfied customers in homes and businesses throughout the area.
              </p>
              <p>
                Today, our team of licensed and insured plumbers continues to deliver exceptional service, using state-of-the-art equipment and proven techniques to solve any plumbing challenge.
              </p>
            </div>
            <div className="story-image">
              <div className="image-placeholder">📸</div>
              <p>Professional team at work</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="our-values">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            {coreValues.map((value) => (
              <div key={value.id} className="value-card">
                <h3>{value.icon} {value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="our-team">
        <div className="container">
          <h2 className="section-title">Our Team</h2>
          <p className="section-subtitle">Meet the experts behind Plumbco</p>
          
          <div className="team-grid">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.id}
                id={member.id}
                icon={member.icon}
                name={member.name}
                role={member.role}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="certifications">
        <div className="container">
          <h2 className="section-title">Certifications & Awards</h2>
          <div className="certifications-grid">
            {certifications.map((cert) => (
              <div key={cert.id} className="cert-item">
                <div className="cert-icon">{cert.icon}</div>
                <h4>{cert.title}</h4>
                <p>{cert.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.id} className="stat">
                <div className="stat-number">{stat.number}</div>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Experience the Plumbco Difference?</h2>
          <p>Contact us today for professional, reliable plumbing service</p>
          <div className="cta-buttons">
            <a href="tel:+1234567890" className="btn btn-primary">Call: (123) 456-7890</a>
            <a href="/contact" className="btn btn-secondary">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
