import './Banner2.css'

const Banner2 = () => {
  return (
    <section className="Banner2">
      <div className="container">
        <div className="Banner2-content">
          {/* <div className="Banner2-image">
            <div className="Banner2-image-container">
              <img 
                src="https://images.unsplash.com/photo-1553530666-ba11a7ef3c23?w=500&h=400&fit=crop" 
                alt="Fresh smoothie" 
                className="Banner2-main-image"
              />
              <div className="Banner2-badge">
                <span className="badge-text">New</span>
              </div>
            </div>
          </div> */}
          <div className="Banner2-text">
            <h2 className="Banner2-title">Get to know us</h2>
            <p className="Banner2-description">
              Meet the team, discover what goes into our award winning smoothies, hear our origin story (Promise it's a good one!) and have your burning questions answered, such as...
            </p>
            <div className="Banner2-actions">
              <a href="#smoothie" className="btn btn-primary">Read More</a>
              {/* <a href="#menu" className="btn btn-secondary">View Menu</a> */}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}

export default Banner2
