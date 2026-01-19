import Hero from '../components/Hero'
import ProjectCard from '../components/ProjectCard'
import { Link } from 'react-router-dom'
import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Water Line Repair",
      category: "Plumbing",
      image: "https://images.unsplash.com/photo-1584572933382-a0db3814a371?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Basement Plumbing",
      category: "Plumbing",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Remodeling Service",
      category: "Plumbing",
      image: "https://images.unsplash.com/photo-1551955260-72db13bd8ea6?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Water Line Repair",
      category: "Plumbing",
      image: "https://images.unsplash.com/photo-1584572933382-a0db3814a371?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      title: "Kitchen Plumbing",
      category: "Plumbing",
      image: "https://images.unsplash.com/photo-1584622281867-8f270df3c5a5?w=400&h=300&fit=crop"
    },
    {
      id: 6,
      title: "Gas Line Services",
      category: "Plumbing",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop"
    }
  ]

  return (
    <div className="projects-page">
      <Hero 
        title="Our Latest Projects"
        subtitle="Showcasing our finest plumbing work"
      />

      <section className="projects-section">
        <div className="container">
          <h2 className="section-title">Our Latest Project</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                category={project.category}
                image={project.image}
              />
            ))}
          </div>

          <div className="projects-cta">
            <Link to="/projects" className="btn btn-primary">View All Project</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Projects
