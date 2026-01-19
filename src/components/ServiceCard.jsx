import './ServiceCard.css'

function ServiceCard({ icon, title, description, features, image }) {
  return (
    <div className="service-card">
      {image ? (
        <img src={image} alt={title} className="service-image" />
      ) : (
        <div className="service-icon">{icon}</div>
      )}
      <h3>{title}</h3>
      <p>{description}</p>
      {features && (
        <ul className="features">
          {features.map((feature, index) => (
            <li key={index}>✓ {feature}</li>
          ))}
        </ul>
      )}
      <button className="btn btn-primary">Learn More</button>
    </div>
  )
}

export default ServiceCard
