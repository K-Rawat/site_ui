import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="container">
          <div className="hero-text">
            <h1 className="hero-title fade-in-up">
              Complete 100% </h1>
            <h1 className="hero-title fade-in-up">plant-powered </h1>
            <h1 className="hero-title fade-in-up">goodness</h1>
            <div className="hero-actions fade-in-up">
              <a href="#collections" className="btn btn-primary">Shop Now</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
