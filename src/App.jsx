import './App.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Banner from './components/layout/Banner'
import Banner2 from './components/layout/Banner2'
import Hero from './sections/Hero'
import TwoCardSection from './sections/TwoCardSection'
import ProductCarousel from './sections/ProductCarousel'
import SipCards from './sections/SipCards'

function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <TwoCardSection/>
      <ProductCarousel/>
      <Banner/>
      {/* <SipCards/> */}
      <div className='scrollerTitle'>Best Selling Smoothies</div>
      <ProductCarousel/>
      <Banner2/>
      <Footer/>
    </>
  )
}

export default App
