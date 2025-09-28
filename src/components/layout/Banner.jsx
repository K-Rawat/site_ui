import './Banner.css'

const Banner = () => {
  return (
    <section className="banner">
      <div className="container">
        <div className="banner-content">
          {/* <div className="banner-image">
            <div className="banner-image-container">
              <img 
                src="https://images.unsplash.com/photo-1553530666-ba11a7ef3c23?w=500&h=400&fit=crop" 
                alt="Fresh smoothie" 
                className="banner-main-image"
              />
              <div className="banner-badge">
                <span className="badge-text">New</span>
              </div>
            </div>
          </div> */}
          <div className="banner-text">
            <h2 className="banner-title">7 days. 7 smoothies.</h2>
            <p className="banner-description">
              Order a smoothie for every day of the week and we will give you the weekend smoothies for free!
            </p>
            <div className="banner-actions">
              <a href="#smoothie" className="btn btn-primary">Shop Now</a>
              {/* <a href="#menu" className="btn btn-secondary">View Menu</a> */}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}

export default Banner
