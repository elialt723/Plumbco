import { useParams, Link } from 'react-router-dom'
import Hero from '../components/Hero'
import './TeamSingle.css'

function TeamSingle() {
  const { id } = useParams()

  const teamMembers = {
    1: {
      name: "Henry Barton",
      role: "Team Leader",
      image: "👨‍💼",
      bio: "Henry is our lead plumber with over 15 years of experience in residential and commercial plumbing. He leads our team with expertise and dedication to customer satisfaction.",
      experience: "15+ years",
      specialization: "Commercial Plumbing",
      certifications: ["Master Plumber", "Gas Line Specialist", "Water Heater Expert"],
      phone: "+1 (800) 123-4567",
      email: "henry@plumco.com"
    },
    2: {
      name: "Mattie Washington",
      role: "Junior Member",
      image: "👨‍🔧",
      bio: "Mattie is our junior plumber, bringing fresh energy and new techniques to our team. He works under the mentorship of our senior staff to provide excellent service.",
      experience: "3+ years",
      specialization: "Residential Plumbing",
      certifications: ["Certified Plumber", "Drain Specialist"],
      phone: "+1 (800) 123-4568",
      email: "mattie@plumco.com"
    },
    3: {
      name: "Winifred Harmon",
      role: "Team Leader",
      image: "👩‍💼",
      bio: "Winifred is a senior team leader specializing in complex plumbing installations. Her attention to detail and customer service excellence sets the standard for our company.",
      experience: "12+ years",
      specialization: "Installation & Remodeling",
      certifications: ["Master Plumber", "Remodeling Specialist", "Licensed Inspector"],
      phone: "+1 (800) 123-4569",
      email: "winifred@plumco.com"
    },
    4: {
      name: "Shelia Lawrence",
      role: "Senior Member",
      image: "👩‍🔧",
      bio: "Shelia is our senior plumber with expertise in emergency repairs and system diagnostics. She's known for her quick thinking and problem-solving abilities.",
      experience: "18+ years",
      specialization: "Emergency Repairs",
      certifications: ["Master Plumber", "Emergency Specialist", "Water Quality Expert"],
      phone: "+1 (800) 123-4570",
      email: "shelia@plumco.com"
    }
  }

  const member = teamMembers[id] || teamMembers[1]

  return (
    <div className="team-single-page">
      <Hero 
        title={member.name}
        subtitle={member.role}
      />

      <section className="team-detail-section">
        <div className="container">
          <div className="team-detail-grid">
            <div className="team-detail-left">
              <div className="team-member-card">
                <div className="member-image-large">{member.image}</div>
                <h1>{member.name}</h1>
                <p className="member-role">{member.role}</p>
                
                <div className="member-bio">
                  <p>{member.bio}</p>
                </div>

                <div className="member-contact">
                  <h3>Contact Info</h3>
                  <div className="contact-info">
                    <div className="contact-item">
                      <span className="label">Phone:</span>
                      <a href={`tel:${member.phone}`}>{member.phone}</a>
                    </div>
                    <div className="contact-item">
                      <span className="label">Email:</span>
                      <a href={`mailto:${member.email}`}>{member.email}</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="team-detail-right">
              <div className="member-details-box">
                <h3>Professional Details</h3>
                <div className="detail-item">
                  <span className="label">Experience:</span>
                  <span className="value">{member.experience}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Specialization:</span>
                  <span className="value">{member.specialization}</span>
                </div>
              </div>

              <div className="member-certifications">
                <h3>Certifications</h3>
                <ul>
                  {member.certifications.map((cert, index) => (
                    <li key={index}>✓ {cert}</li>
                  ))}
                </ul>
              </div>

              <div className="team-members-nav">
                <h3>Our Team</h3>
                <div className="team-members-list">
                  {Object.entries(teamMembers).map(([key, tmember]) => (
                    <Link 
                      key={key}
                      to={`/team-single/${key}`}
                      className={`team-link ${id === key ? 'active' : ''}`}
                    >
                      <span className="icon">{tmember.image}</span>
                      <div className="member-info">
                        <span className="name">{tmember.name}</span>
                        <span className="role">{tmember.role}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="team-cta">
                <h3>Request This Team Member</h3>
                <p>Book an appointment with {member.name}</p>
                <Link to="/appointment" className="btn btn-primary">Book Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TeamSingle
