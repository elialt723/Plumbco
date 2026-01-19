import { Link } from 'react-router-dom'
import { useState } from 'react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import TestimonialCard from '../components/TestimonialCard'
import ProjectCard from '../components/ProjectCard'
import BlogCard from '../components/BlogCard'
import TeamCard from '../components/TeamCard'
import { homePageServices } from '../data'
import './Home.css'

function Home() {
  const [showVideoModal, setShowVideoModal] = useState(false)
  const heroImage = "/images/bg.png"

  return (
    <div className="home">
      <section className="hero-section">
        <div className="hero-background">
          <img src={heroImage} alt="Plumber" className="hero-image" />
          <div className="hero-content">
            <div className="hero-buttons">
              <Link to="/appointment" className="btn btn-primary btn-large">BOOK ONLINE</Link>
              <button 
                className="btn-play"
                onClick={() => setShowVideoModal(true)}
                aria-label="Play video"
              >
                <span className="play-icon">▶</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="service-categories-section">
        <div className="container">
          <div className="service-categories-grid">
            <Link to="/services" className="category-card">
              <div className="category-card-content">
                <h3>Commercial Plumbing</h3>
              </div>
            </Link>
            <Link to="/services" className="category-card">
              <div className="category-card-content">
                <h3>Residential Plumbing</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Best Service We Offer</h2>
          <p className="section-subtitle">Complete plumbing solutions for every need</p>
          
          <div className="services-grid">
            {homePageServices.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                description={service.description}
                features={service.features}
                icon={service.icon}
              />
            ))}
          </div>

          <div className="services-cta">
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title">We Are Provide Always Different From Other Services.</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">89K</div>
              <p className="stat-label">Customer Review</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">200</div>
              <p className="stat-label">Running Project</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">85+</div>
              <p className="stat-label">Team Member</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">39K</div>
              <p className="stat-label">Happy Clients</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">45</div>
              <p className="stat-label">Award-winning</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        <div className="container">
          <h2 className="section-title">Our Latest Project</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry. has been the industry's standard dummy text ever since the 1500s.</p>
          
          <div className="projects-grid">
            <ProjectCard id="1" title="Water Line Repair" category="Plumbing" image="https://images.unsplash.com/photo-1584572933382-a0db3814a371?w=400&h=300&fit=crop" />
            <ProjectCard id="2" title="Basement Plumbing" category="Plumbing" image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop" />
            <ProjectCard id="3" title="Remodeling Service" category="Plumbing" image="https://images.unsplash.com/photo-1551955260-72db13bd8ea6?w=400&h=300&fit=crop" />
            <ProjectCard id="4" title="Water Line Repair" category="Plumbing" image="https://images.unsplash.com/photo-1584572933382-a0db3814a371?w=400&h=300&fit=crop" />
            <ProjectCard id="5" title="Kitchen Plumbing" category="Plumbing" image="https://images.unsplash.com/photo-1584622281867-8f270df3c5a5?w=400&h=300&fit=crop" />
            <ProjectCard id="6" title="Gas Line Services" category="Plumbing" image="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop" />
          </div>

          <div className="projects-cta">
            <Link to="/projects" className="btn btn-primary">View All Project</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            <TestimonialCard 
              name="John Smith"
              role="Homeowner"
              text="Plumbco fixed our pipe burst in record time. Professional, courteous, and priced fairly."
              rating={5}
            />
            <TestimonialCard 
              name="Sarah Johnson"
              role="Business Owner"
              text="We rely on Plumbco for all our commercial plumbing needs. Highly recommended!"
              rating={5}
            />
            <TestimonialCard 
              name="Mike Davis"
              role="Property Manager"
              text="Quick response, quality work, and reasonable pricing. They're our go-to plumber."
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Dedicated Member</h2>
          <p className="section-subtitle">Our experienced team of certified plumbers</p>
          <div className="team-grid">
            <TeamCard id="1" name="Henry Barton" role="Team Leader" image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" />
            <TeamCard id="2" name="Mattie Washington" role="Junior Member" image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" />
            <TeamCard id="3" name="Winifred Harmon" role="Team Leader" image="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop" />
            <TeamCard id="4" name="Shelia Lawrence" role="Senior Member" image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta-section">
        <div className="container">
          <h2>Online Booking For Appointments</h2>
          <p>Get a free quote for your plumbing project</p>
          <div className="contact-actions">
            <Link to="/appointment" className="btn btn-primary">GET AN APPOINMENT</Link>
            <Link to="/contact" className="btn btn-secondary">Request Quote</Link>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section">
        <div className="container">
          <h2 className="section-title">Latest News & Blog</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry. has been the industry's standard dummy text ever since the 1500s.</p>
          
          <div className="blog-grid">
            <BlogCard id="1" date="25 Sep 2022" title="Making this the first true ones the uses a dictionary." excerpt="Lorem Ipsum is simply dummy text..." image="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=250&fit=crop" />
            <BlogCard id="2" date="23 Sep 2022" title="A Behind the scenes look of your plumbing company" excerpt="Lorem Ipsum is simply dummy text..." image="https://images.unsplash.com/photo-1584572933382-a0db3814a371?w=400&h=250&fit=crop" />
            <BlogCard id="3" date="21 Sep 2022" title="Now grab your tool belt and get to work!" excerpt="Lorem Ipsum is simply dummy text..." image="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop" />
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="video-modal" onClick={() => setShowVideoModal(false)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close"
              onClick={() => setShowVideoModal(false)}
              aria-label="Close video"
            >
              ✕
            </button>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/jAPsZ7_4bxg?autoplay=1"
              title="Plumbco Services"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullscreen
              style={{
                display: 'block'
              }}
            ></iframe>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
