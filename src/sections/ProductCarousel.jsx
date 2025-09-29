import { useState } from 'react'
import './ProductCarousel.css'

import kale from '../assets/carouselImages/kale.png'
import beet from '../assets/carouselImages/beet.png'
import banana from '../assets/carouselImages/banana.png'
import mango from '../assets/carouselImages/mango.png'
import raspberry from '../assets/carouselImages/raspberry.png'
import spinach from '../assets/carouselImages/spinach.png'

const ProductCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const products = [
    {
      id: 1,
      name: "Kale & Blueberry",
      price: "$299.00",
      originalPrice: "$399.00",
      image: kale,
      badge: "Best Seller",
      rating: 4.5,
      reviewCount: 128
    },
    {
      id: 2,
      name: "Strawberry & Banana",
      price: "$599.00",
      originalPrice: null,
      image: banana,
      badge: "Preorder",
      rating: 5,
      reviewCount: 89
    },
    {
      id: 3,
      name: "Avacado & Mango",
      price: "$199.00",
      originalPrice: null,
      image: mango,
      badge: "Sale",
      rating: 4.8,
      reviewCount: 256
    },
    {
      id: 4,
      name: "Beet & Berry",
      price: "$89.00",
      originalPrice: null,
      image: beet,
      badge: null,
      rating: 4.2,
      reviewCount: 67
    },
    {
      id: 5,
      name: "Raspberry & Pineapple",
      price: "$39.00",
      originalPrice: null,
      image: raspberry,
      badge: "Sale",
      rating: 4.6,
      reviewCount: 143
    },
    {
      id: 6,
      name: "Spinach & Pineapple",
      price: "$79.00",
      originalPrice: null,
      image: spinach,
      badge: null,
      rating: 4.9,
      reviewCount: 92
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(products.length / 3))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(products.length / 3)) % Math.ceil(products.length / 3))
  }

  // const goToSlide = (index) => {
  //   setCurrentSlide(index)
  // }

  const getVisibleProducts = () => {
    const startIndex = currentSlide * 3
    return products.slice(startIndex, startIndex + 3)
  }

  return (
    <section className="product-carousel">
      <div className="container">
        
        <div className="carousel-container">
          <button className="carousel-btn prev-btn" onClick={prevSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          
          <div className="carousel-track">
            <div className="carousel-slide">
              {getVisibleProducts().map((product) => (
                <div key={product.id} className="carousel-product-card">
                  <div className="product-image-container">
                    <img src={product.image} alt={product.name} className="product-image" />
                    {product.badge && (
                      <span className={`product-badge ${product.badge.toLowerCase().replace(' ', '-')}`}>
                        {product.badge}
                      </span>
                    )}
                    {/* <div className="product-overlay">
                      <button className="quick-view-btn">Quick View</button>
                    </div> */}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-rating">
                      {/* <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <span 
                            key={i} 
                            className={`star ${i < Math.floor(product.rating) ? 'filled' : ''} ${i === Math.floor(product.rating) && product.rating % 1 !== 0 ? 'half' : ''}`}
                          >
                            ★
                          </span>
                        ))}
                      </div> */}
                      <span className="rating-text">({product.rating}) {product.reviewCount} reviews</span>
                    </div>
                    <div className="product-pricing">
                      <span className="current-price">{product.price}</span>
                      {product.originalPrice && (
                        <span className="original-price">{product.originalPrice}</span>
                      )}
                    </div>
                    <button className="add-to-cart-btn">Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="carousel-btn next-btn" onClick={nextSlide}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9,18 15,12 9,6"></polyline>
            </svg>
          </button>
        </div>
        
        {/* <div className="carousel-dots">
          {Array.from({ length: Math.ceil(products.length / 3) }).map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div> */}
      </div>
    </section>
  )
}

export default ProductCarousel
