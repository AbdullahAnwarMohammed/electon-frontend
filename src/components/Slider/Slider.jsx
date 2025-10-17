import React, { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import image1 from "../../assets/sliders/slider-01.webp";
import image2 from "../../assets/sliders/slider-02.webp";
import imageMobile1 from "../../assets/sliders/mobile-slider-01.webp";
import imageMobile2 from "../../assets/sliders/mobile-slider-02.webp";
import "./Slider.moudle.css";

const slides = [
    {
        image: image1,
        imageMobile: imageMobile1,
        title: "أفضل الأسعار",
        text: "عروض محدودة الوقت فقط!",
    },
    {
        image: image2,
        imageMobile: imageMobile2,
        title: "خصومات لا تُفوّت",
        text: "سارع قبل انتهاء الكمية!",
    },
];

const Slider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [sliderInstance, setSliderInstance] = useState(null);
    const [activeClass, setActiveClass] = useState("animate-overlay");

    const [sliderRef] = useKeenSlider({
        loop: true,
        slideChanged(s) {
            setCurrentSlide(s.track.details.rel);
            setActiveClass("");
            setTimeout(() => setActiveClass("animate-overlay"), 50);
        },
        created(s) {
            setSliderInstance(s);
        },
        duration: 1000,
    });

    return (
        <div className="hero-slider-wrapper position-relative">
            <div ref={sliderRef} className="keen-slider hero-swiper">
                {slides.map((slide, index) => (
                    <div className="keen-slider__slide app-swiper-slide" key={index}>
                        <img src={slide.image} alt={`slide-${index}`} className="slide-image d-none d-md-block" />
                        <img src={slide.imageMobile} alt={`slide-${index}`} className="slide-image" />
                        {currentSlide === index && (
                            <div className={`overlay ${activeClass}`}>
                                <h1>{slide.title}</h1>
                                <p>{slide.text}</p>
                                <div className="buttons d-flex gap-3 justify-content-center">
                                    <button className="btn btn-warning btn-lg text-white">تسوق الآن</button>
                                    <button className="btn btn-dark btn-lg text-white">عرض المزيد</button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
                {/* النقاط (Indicators) */}
                <div className="slider-dots d-flex justify-content-center mt-3">
                    {sliderInstance?.track?.details?.slides?.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => sliderInstance.moveToIdx(idx)}
                            className={`dot ${currentSlide === idx ? "active" : ""}`}
                        ></button>
                    ))}
                </div>
            </div>


        </div>
    );
};

export default Slider;
