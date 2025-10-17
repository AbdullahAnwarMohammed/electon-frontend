
import './App.css'


import Banners from './components/Banners/Banners'
import Categories from './components/Categories/Categories'
import Header from "./components/Header/Header"
import Slider from './components/Slider/Slider'
import OurService from './components/OurService/OurService'
import TredingProduct from './components/TredingProduct/TredingProduct'
import DealOfTheDay from './components/DealOfTheDay/DealOfTheDay'
import Reviews from './components/Reviews/Reviews'
import WeeklyBestSeller from './components/WeeklyBestSeller/WeeklyBestSeller'
import BrandSlider from './components/BrandSlider/BrandSlider'
import Footer from './components/Footer/Footer'


function App() {

  return (
    <>
      <Header />
      <Slider />
      <Categories />
      <Banners />
      <OurService />
      <TredingProduct />
      <DealOfTheDay />
      <Reviews />
      <WeeklyBestSeller />
      <BrandSlider />
      <Footer />
    </>
  )
}

export default App
