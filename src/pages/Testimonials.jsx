import Hero from '../components/Hero'
import TestimonialCard from '../components/TestimonialCard'
import './Testimonials.css'

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Ken Williamson",
      role: "CEO & Founder",
      rating: 5,
      text: "There are many variations of passages the majority have suffered alteration some form injected humour randomise words which don't look even slightly believable are going use a passage of need to be sure.",
      image: "👨‍💼"
    },
    {
      id: 2,
      name: "David Miller",
      role: "CEO & Founder",
      rating: 5,
      text: "Plumbco's team was incredibly professional and efficient. They resolved our plumbing emergency within hours. Highly recommended for both residential and commercial needs.",
      image: "👨‍💼"
    },
    {
      id: 3,
      name: "Sarah Johnson",
      role: "Business Owner",
      rating: 5,
      text: "Outstanding service from start to finish. The technicians were knowledgeable, friendly, and transparent about pricing. We've been clients for over 2 years now!",
      image: "👩‍💼"
    },
    {
      id: 4,
      name: "Michael Chen",
      role: "Property Manager",
      rating: 5,
      text: "Managing multiple properties, I need reliable plumbing services. Plumbco is always on time, professional, and does exceptional work. My top choice!",
      image: "👨‍💼"
    },
    {
      id: 5,
      name: "Jennifer Davis",
      role: "Homeowner",
      rating: 5,
      text: "Emergency pipe burst in the middle of the night. Plumbco answered immediately and had a technician at my house within 45 minutes. Lifesavers!",
      image: "👩‍💼"
    },
    {
      id: 6,
      name: "Robert Martinez",
      role: "Restaurant Owner",
      rating: 5,
      text: "Commercial kitchen plumbing can be complex, but Plumbco handled everything flawlessly. Professional, efficient, and zero downtime. Exactly what we needed.",
      image: "👨‍💼"
    }
  ]

  return (
    <div className="testimonials-page">
      <Hero 
        title="Customer Testimonials"
        subtitle="What our satisfied clients say about us"
      />

      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What People Say About Us</h2>
          <p className="section-subtitle">Don't just take our word for it - hear from our happy customers</p>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                role={testimonial.role}
                text={testimonial.text}
                rating={testimonial.rating}
                avatar={testimonial.image}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-stats">
        <div className="container">
          <h2 className="section-title">Why Choose Plumbco?</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">5000+</div>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">20+</div>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <p>Emergency Service</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <p>Satisfaction Guaranteed</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials
