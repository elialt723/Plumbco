import { Link } from 'react-router-dom'
import './BlogCard.css'

function BlogCard({ id, date, title, excerpt, link, image }) {
  return (
    <Link to={link || `/blog-single/${id}`} className="blog-card-link">
      <div className="blog-card">
        {image && <img src={image} alt={title} className="blog-image" />}
        <div className="blog-date">{date}</div>
        <div className="blog-content">
          <h3>{title}</h3>
          <p>{excerpt}</p>
          <span className="read-more">Read More →</span>
        </div>
      </div>
    </Link>
  )
}

export default BlogCard
