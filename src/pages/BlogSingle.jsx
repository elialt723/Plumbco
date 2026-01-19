import { useParams, Link } from 'react-router-dom'
import Hero from '../components/Hero'
import './BlogSingle.css'

function BlogSingle() {
  const { id } = useParams()

  const blogs = {
    1: {
      title: "Making this the first true ones the uses a dictionary.",
      author: "Loura Sweety",
      date: "25 Sep 2022",
      comments: 35,
      shares: 26,
      image: "📝",
      category: "Tips",
      content: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 

This comprehensive guide covers everything you need to know about modern plumbing practices. From preventative maintenance to emergency repairs, we'll walk you through the process step by step.

Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.

Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Understanding the basics of your home's plumbing system can help you identify problems early and prevent costly repairs.

Key takeaways from this article include proper maintenance schedules, common warning signs, and when to call a professional.`,
      excerpt: "Electronic typesetting rema essentially unchanged was popularised."
    },
    2: {
      title: "A Behind the scenes look of your plumbing company",
      author: "David Luis",
      date: "23 Sep 2022",
      comments: 80,
      shares: 45,
      image: "🔧",
      category: "Company News",
      content: `Get an exclusive behind-the-scenes look at how our plumbing company operates. We pride ourselves on providing exceptional service to our customers.

Our team of certified plumbers undergoes continuous training to stay up-to-date with the latest techniques and technologies. Each member is carefully selected for their expertise, professionalism, and commitment to customer satisfaction.

From morning briefings to dispatching our mobile units, every aspect of our operation is designed with efficiency and quality in mind. Our state-of-the-art equipment and vehicles ensure we can respond quickly to any plumbing emergency.

We believe in transparency and communication. When we arrive at your home, you'll know exactly what work needs to be done and the cost involved before we begin.

Our company has served thousands of satisfied customers over the years, and we're committed to maintaining that standard of excellence for years to come.`,
      excerpt: "Electronic typesetting rema essentially unchanged was popularised."
    },
    3: {
      title: "Now grab your tool belt and get to work!",
      author: "Jenefer Willy",
      date: "21 Sep 2022",
      comments: 95,
      shares: 58,
      image: "🛠️",
      category: "DIY",
      content: `Ready to tackle some basic plumbing maintenance yourself? Here are some essential tips to get you started.

While we always recommend calling a professional for complex issues, there are several simple maintenance tasks you can do yourself to keep your plumbing system running smoothly.

Regular drain cleaning is one of the easiest preventative measures. Simply pour hot water down your drains weekly to help prevent buildup. For more stubborn clogs, a plunger or drain snake can often do the trick.

Checking for leaks is another important task. Look under sinks, around toilets, and near water heaters for any signs of moisture or water stains.

Finally, know where your main water shut-off valve is located. In an emergency, being able to quickly shut off the water can prevent extensive damage to your home.

Remember, if you're ever unsure about a repair, it's always better to call a professional. Your safety and the integrity of your plumbing system are worth the investment.`,
      excerpt: "Electronic typesetting rema essentially unchanged was popularised."
    }
  }

  const blog = blogs[id] || blogs[1]

  return (
    <div className="blog-single-page">
      <Hero 
        title={blog.title}
        subtitle={blog.category}
      />

      <section className="blog-detail-section">
        <div className="container">
          <div className="blog-detail-grid">
            <div className="blog-detail-left">
              <article className="blog-article">
                <div className="blog-header">
                  <h1>{blog.title}</h1>
                  <div className="blog-meta">
                    <span className="author">By {blog.author}</span>
                    <span className="date">{blog.date}</span>
                    <span className="category">{blog.category}</span>
                  </div>
                </div>

                <div className="blog-featured-image">
                  {blog.image}
                </div>

                <div className="blog-content">
                  {blog.content.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="blog-footer">
                  <div className="blog-engagement">
                    <span className="comments">💬 {blog.comments} Comments</span>
                    <span className="shares">👍 {blog.shares} Shares</span>
                  </div>
                </div>
              </article>

              <div className="blog-navigation">
                <Link to="/blog" className="btn btn-secondary">← Back to Blog</Link>
              </div>
            </div>

            <div className="blog-detail-right">
              <div className="blog-sidebar">
                <h3>Recent Articles</h3>
                <div className="blog-list">
                  {Object.entries(blogs).map(([key, blg]) => (
                    <Link 
                      key={key}
                      to={`/blog-single/${key}`}
                      className={`blog-link ${id === key ? 'active' : ''}`}
                    >
                      <span className="icon">{blg.image}</span>
                      <div className="blog-info">
                        <span className="title">{blg.title}</span>
                        <span className="date">{blg.date}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="blog-categories">
                <h3>Categories</h3>
                <ul>
                  <li><Link to="/blog">Tips</Link></li>
                  <li><Link to="/blog">Company News</Link></li>
                  <li><Link to="/blog">DIY</Link></li>
                  <li><Link to="/blog">Industry Updates</Link></li>
                </ul>
              </div>

              <div className="blog-cta">
                <h3>Need Help?</h3>
                <p>Ready to get your plumbing issues fixed?</p>
                <Link to="/appointment" className="btn btn-primary">Book Service Now</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogSingle
