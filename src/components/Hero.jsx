import './Hero.css'

function Hero({ title, subtitle, backgroundImage, children }) {
  return (
    <section 
      className="hero"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'linear-gradient(135deg, #0066cc 0%, #004499 100%)'
      }}
    >
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {children}
        </div>
      </div>
    </section>
  )
}

export default Hero
