import './TestimonialCard.css'

function TestimonialCard({ name, role, text, rating, avatar }) {
  return (
    <div className="testimonial-card">
      {avatar && <div className="testimonial-avatar"><img src={avatar} alt={name} /></div>}
      <div className="rating">
        {'⭐'.repeat(rating)}
      </div>
      <p className="testimonial-text">"{text}"</p>
      <p className="testimonial-author">— {name}</p>
      <p className="testimonial-role">{role}</p>
    </div>
  )
}

export default TestimonialCard
