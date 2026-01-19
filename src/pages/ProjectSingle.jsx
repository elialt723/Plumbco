import { useParams, Link } from 'react-router-dom'
import Hero from '../components/Hero'
import './ProjectSingle.css'

function ProjectSingle() {
  const { id } = useParams()

  const projects = {
    1: {
      title: "Water Line Repair",
      category: "Plumbing",
      date: "September 2022",
      description: "Complete water line replacement for residential property",
      fullDescription: "This project involved detecting and repairing a major water leak in the main line. Using advanced detection equipment, we identified the problem location and replaced the damaged section of the water line with modern, durable piping. The project was completed on schedule and the customer now has a fully functioning water system.",
      client: "Smith Family",
      location: "123 Oak Street",
      budget: "$3,500",
      duration: "3 days",
      image: "💧",
      gallery: ["💧", "🔧", "🚰"],
      challenges: "Difficult soil conditions required specialized equipment",
      solution: "Used hydro excavation technique for precise, damage-free digging"
    },
    2: {
      title: "Basement Plumbing",
      category: "Plumbing",
      date: "August 2022",
      description: "Complete basement plumbing system installation",
      fullDescription: "Installation of a complete plumbing system for a finished basement including bathroom fixtures, drain lines, and sump pump system. This complex project required careful planning to integrate with existing home systems.",
      client: "Johnson Enterprises",
      location: "456 Elm Avenue",
      budget: "$5,200",
      duration: "5 days",
      image: "🏠",
      gallery: ["🏠", "🚿", "🔧"],
      challenges: "Integration with existing plumbing systems",
      solution: "Carefully mapped existing systems and created seamless connections"
    },
    3: {
      title: "Remodeling Service",
      category: "Plumbing",
      date: "July 2022",
      description: "Kitchen and bathroom remodeling with new plumbing",
      fullDescription: "Full plumbing support for a major home remodeling project. Coordinated closely with the general contractor and other trades to ensure all plumbing work met code requirements and design specifications.",
      client: "Williams Family",
      location: "789 Pine Road",
      budget: "$4,800",
      duration: "7 days",
      image: "🔧",
      gallery: ["🔧", "🍽️", "🚿"],
      challenges: "Coordinating with multiple contractors",
      solution: "Established clear timeline and communication protocol"
    },
    4: {
      title: "Water Line Repair",
      category: "Plumbing",
      date: "June 2022",
      description: "Emergency water main repair and restoration",
      fullDescription: "Emergency response to a burst water main affecting multiple properties. Our team worked around the clock to minimize service disruption and restore full water pressure.",
      client: "City Municipality",
      location: "Downtown District",
      budget: "$6,500",
      duration: "2 days",
      image: "💧",
      gallery: ["💧", "🔧", "⚙️"],
      challenges: "Emergency timeline and public safety concerns",
      solution: "Rapid response team and advanced repair techniques"
    },
    5: {
      title: "Kitchen Plumbing",
      category: "Plumbing",
      date: "May 2022",
      description: "Kitchen sink and faucet installation and repair",
      fullDescription: "Comprehensive kitchen plumbing upgrade including new sink installation, faucet replacement, and under-cabinet modifications for better functionality.",
      client: "Brown Industries",
      location: "321 Maple Drive",
      budget: "$2,100",
      duration: "2 days",
      image: "🍽️",
      gallery: ["🍽️", "🔧", "💧"],
      challenges: "Custom sink dimensions",
      solution: "Created custom mounting and drainage solution"
    },
    6: {
      title: "Gas Line Services",
      category: "Plumbing",
      date: "April 2022",
      description: "New gas line installation for commercial building",
      fullDescription: "Installation of new gas lines for a commercial kitchen facility. Project included pressure testing, safety inspections, and code compliance verification.",
      client: "Restaurant Group",
      location: "99 Commerce Street",
      budget: "$7,200",
      duration: "4 days",
      image: "⚙️",
      gallery: ["⚙️", "🔧", "📋"],
      challenges: "Strict building codes and safety requirements",
      solution: "Professional team with commercial experience"
    }
  }

  const project = projects[id] || projects[1]

  return (
    <div className="project-single-page">
      <Hero 
        title={project.title}
        subtitle={project.category}
      />

      <section className="project-detail-section">
        <div className="container">
          <div className="project-detail-grid">
            <div className="project-detail-left">
              <div className="project-icon-large">{project.image}</div>
              <h1>{project.title}</h1>
              <p className="project-date">{project.date}</p>
              
              <div className="project-description">
                <p>{project.fullDescription}</p>
              </div>

              <div className="project-gallery">
                <h3>Project Gallery</h3>
                <div className="gallery-items">
                  {project.gallery.map((item, index) => (
                    <div key={index} className="gallery-item">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-details-box">
                <h3>Project Details</h3>
                <div className="details-grid">
                  <div className="detail-item">
                    <span className="label">Challenge:</span>
                    <span className="value">{project.challenges}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Solution:</span>
                    <span className="value">{project.solution}</span>
                  </div>
                </div>
              </div>

              <div className="project-cta">
                <Link to="/appointment" className="btn btn-primary">BOOK YOUR PROJECT</Link>
              </div>
            </div>

            <div className="project-detail-right">
              <div className="project-info-box">
                <h3>Project Info</h3>
                <div className="info-item">
                  <span className="label">Client:</span>
                  <span className="value">{project.client}</span>
                </div>
                <div className="info-item">
                  <span className="label">Location:</span>
                  <span className="value">{project.location}</span>
                </div>
                <div className="info-item">
                  <span className="label">Budget:</span>
                  <span className="value">{project.budget}</span>
                </div>
                <div className="info-item">
                  <span className="label">Duration:</span>
                  <span className="value">{project.duration}</span>
                </div>
              </div>

              <div className="project-nav">
                <h3>Other Projects</h3>
                <div className="projects-list">
                  {Object.entries(projects).map(([key, proj]) => (
                    <Link 
                      key={key}
                      to={`/project-single/${key}`}
                      className={`project-link ${id === key ? 'active' : ''}`}
                    >
                      <span className="icon">{proj.image}</span>
                      <span className="name">{proj.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectSingle
