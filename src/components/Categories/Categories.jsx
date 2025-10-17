import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { useEffect, useState } from "react";
import { getCategories } from "../../services/api"; // ← هنا بنستدعيه

import "swiper/css";
import "swiper/css/navigation";

import "./Categories.css";




const Categories = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then((data) => console.log(data));
    getCategories().then((data) => setCategories(data));
  }, []);




  return (
    <div className="container-fluid categories-items">
      <div className="category-slider-container">
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={4}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            576: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            992: { slidesPerView: 4 },
          }}
          className="category-swiper"
        >

          {categories.map((cat, i) => (
            <SwiperSlide key={i}>
              <div
                className="category-card"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img src={cat.image} alt={cat.name} />
                <div className="content">
                  <h5>{cat.name}</h5>
                  <a
                    className={`${hoveredIndex === i ? 'btn btn-dark' : 'btn btn-warning text-white'}`}
                  >
                    {hoveredIndex === i ? 'تسوق الان' : cat.products_count}
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Categories;
