import React from 'react'
import './SipCards.css'
import sipImg1 from '../assets/twoCards/sipImg1.png';
import sipImg2 from '../assets/twoCards/sipImg2.png';

const cardDetails = [
    {id:1,
        title:"Up to 15% off Detox smoothies",
        image:sipImg1,
    },
    {id:1,
        title:"Up to 30% off Energy Boosting smoothies",
        image:sipImg2,
    }
]
function SipCards() {
  return (
    <div className='container'>
    {cardDetails.map((item)=>(
        <div key={item.id} className='product-card'>
            <img src={item.image} alt="product image" className="product-image" />
            <div product-title>{item.title}</div>
        </div>
    ))}
    </div>
  )
}

export default SipCards