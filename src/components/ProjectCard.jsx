import { Link } from 'react-router-dom'
import './ProjectCard.css'

function ProjectCard({ id, icon, title, category, link, image }) {
  return (
    <Link to={link || `/project-single/${id}`} className="project-card-link">
      <div className="project-card">
        {image ? (
          <img src={image} alt={title} className="project-image-full" />
        ) : (
          <div className="project-image">{icon}</div>
        )}
        <h3>{title}</h3>
        <p>{category}</p>
      </div>
    </Link>
  )
}

export default ProjectCard
