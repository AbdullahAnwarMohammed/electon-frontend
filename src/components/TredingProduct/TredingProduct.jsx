import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";


import image1 from "../../assets/TredingProduct/home1-pro-9.jpg";
import image2 from "../../assets/TredingProduct/home1-pro-7.jpg";
import image3 from "../../assets/TredingProduct/home1-pro-13.jpg";
import image4 from "../../assets/TredingProduct/home1-pro-11.jpg";
import ProductCard from "../Public/ProductCard";
const products = [
    {
        image: image1,
        hoverImage: image2,
        category: "Wireless device",
        name: "Bluetooth earbuds",
        oldPrice: "$48.00",
        newPrice: "$44.00",
        sale: "22%",
    },
    {
        image: image2,
        hoverImage: image1,

        category: "Rotation camera",
        name: "Wifro camera",
        oldPrice: "$39.00",
        newPrice: "$32.00",
        sale: "14%",
    },
    {
        image: image3,
        hoverImage: image2,

        category: "Softness music",
        name: "Verse earphones",
        oldPrice: "$10.00",
        newPrice: "$08.00",
        sale: "20%",
    },
    {
        image: image4,
        hoverImage: image2,

        category: "Waterproof watch",
        name: "Smart watch",
        oldPrice: "$38.00",
        newPrice: "$32.00",
        sale: "30%",
    },
];

const TredingProduct = () => {
    return (
        <section className="product-card">
            <div className="container">
                <header className='text-center'>
                    <h5>تصفح المجموعة</h5>
                    <h1>الاكثر انتشاراً</h1>
                </header>
                <Swiper
                    modules={[Navigation]}
                    spaceBetween={30}
                    slidesPerView={4}
                    loop={true}

                    breakpoints={{
                        320: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 4 },
                    }}
                >
                    {products.map((product, index) => (
                        <SwiperSlide key={index}>
                            <ProductCard {...product} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="text-center mt-5">
                    <button className="view-more  fw-semibold">
                        عرض المزيد
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TredingProduct;
