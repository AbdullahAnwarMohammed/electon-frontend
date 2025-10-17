// BrandsSlider.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "./BrandSlider.css";
import image1 from "../../assets/Brands/home1-brand-logo1.png";
import image2 from "../../assets/Brands/home1-brand-logo2.png";
import image3 from "../../assets/Brands/home1-brand-logo3.png";
import image4 from "../../assets/Brands/home1-brand-logo4.png";
import image5 from "../../assets/Brands/home1-brand-logo5.png";
import image6 from "../../assets/Brands/home1-brand-logo6.png";
// بيانات الشعارات
const brands = [
  { name: "SAMSUNG", logo: image1 },
  { name: "Acer", logo: image2 },
  { name: "Lenovo", logo: image3 },
  { name: "SONY",  logo: image4 },
  { name: "ASUS", logo: image5},
  { name: "logitech",  logo: image6 },
];

const BrandSlider = () => {
  return (
    <section className="brands-section">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={50}
        slidesPerView={5}
        navigation
        loop
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {brands.map((brand, index) => (
          <SwiperSlide key={index}>
            <div className="brand-item">
              <img src={brand.logo} alt="" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default BrandSlider;
