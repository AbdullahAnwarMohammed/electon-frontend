// Reviews.jsx
import "./Reviews.css";
import ReviewCard from "./ReviewCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// استيراد CSS الخاص بالمكتبة
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import image from "../../assets/Reviews/test-3.jpg";

const Reviews = () => {
    const reviews = [
        {
            image: image,
            name: "Lynne Gwistic",
            comment:
                "It has survived not only five centuries, but also the leap into electronic typesetting...",
            rating: 4,
        },
        {
            image: image,
            name: "Karen Onnabit",
            comment:
                "If you are going to use a passage of you need to be sure there isn't anything embarrassing...",
            rating: 4,
        },
        {
            image: image,
            name: "John Doe",
            comment:
                "A great experience! The service was excellent and delivery was fast.",
            rating: 5,
        },
    ];

    return (
        <div className="section-reviews">
            <div className="container">
                <header className="text-center mb-10">
                    <h6>أكثر من 1300 تقييمًا للعملاء</h6>
                    <h1>حب عملائنا</h1>
                </header>

                <div className="reviws">
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={30}
                        slidesPerView={2}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000 }}
                        loop={true}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                        }}
                    >
                        {reviews.map((review, index) => (
                            <SwiperSlide key={index}>
                                <ReviewCard {...review} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </div>
    );
};

export default Reviews;
