import { Link } from 'react-router-dom'
import './TeamCard.css'

function TeamCard({ id, icon, name, role, link, image }) {
  return (
    <Link to={link || `/team-single/${id}`} className="team-card-link">
      <div className="team-card">
        {image ? (
          <img src={image} alt={name} className="team-avatar-image" />
        ) : (
          <div className="team-avatar">{icon}</div>
        )}
        <h3>{name}</h3>
        <p className="team-role">{role}</p>
      </div>
    </Link>
  )
}

export default TeamCard
