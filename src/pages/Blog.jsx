import Hero from '../components/Hero'
import { Link } from 'react-router-dom'
import './Blog.css'

function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Making this the first true ones the uses a dictionary.",
      author: "Loura Sweety",
      date: "25 Sep 2022",
      comments: 35,
      category: "Plumbing Tips",
      excerpt: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      image: "📝"
    },
    {
      id: 2,
      title: "A Behind the scenes look of your plumbing company",
      author: "David Luis",
      date: "23 Sep 2022",
      comments: 80,
      category: "Company News",
      excerpt: "Electronic typesetting remains essentially unchanged was popularised.",
      image: "🔧"
    },
    {
      id: 3,
      title: "Now grab your tool belt and get to work!",
      author: "Jenefer Willy",
      date: "21 Sep 2022",
      comments: 95,
      category: "Maintenance",
      excerpt: "Management Plumbing includes a broad range of activities and practices.",
      image: "🛠️"
    }
  ]

  return (
    <div className="blog-page">
      <Hero 
        title="Latest News & Blog"
        subtitle="Tips, updates, and insights from our plumbing experts"
      />

      <section className="blog-section">
        <div className="container">
          <h2 className="section-title">Latest News & Blog</h2>
          <p className="section-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <Link key={post.id} to={`/blog-single/${post.id}`} className="blog-card-link">
                <article className="blog-card">
                  <div className="blog-image">{post.image}</div>
                  <div className="blog-content">
                    <p className="blog-meta">{post.date}</p>
                    <h3>{post.title}</h3>
                    <p className="blog-excerpt">{post.excerpt}</p>
                    <div className="blog-footer">
                      <span className="blog-author">by {post.author}</span>
                      <span className="blog-comments">💬 {post.comments} Comments</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
