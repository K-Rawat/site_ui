import './TwoCardSection.css'
import card1Image from '../assets/twoCards/card1.png';
import card2Image from '../assets/twoCards/card2.png';

const TwoCardSection = () => {
  const cards = [
    {
      id: 1,
      title: "Bright. Light. Fruity.",
      description: "Super Detox Smoothies",
      image: card1Image,
    },
    {
      id: 2,
      title: "Cleansing. Refreshing. Flavourful.",
      description: "Energy Boosting Smoothies",
      image: card2Image,
    }
  ]

  return (
    <section className="two-card-section">
      <div className="container">
        <div className="cards-grid">
          {cards.map((card) => (
            <div key={card.id} className="card-item">
              <div className="card-image-container">
                <img src={card.image} alt={card.title} className="card-image" />
              </div>
              <div className="card-content">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TwoCardSection
