import React from 'react'
import "./OurService.css";
import image1 from "../../assets/OurService/home-ser1.png";
import image2 from "../../assets/OurService/home-ser2.png";
import image3 from "../../assets/OurService/home-ser3.png";
import image4 from "../../assets/OurService/home-ser4.png";
const services = [
  {
    image: image1,
    title: "أفضل قسيمة هدية",
    text: "تم التوليد هناك !",
  },
  {
    image: image2,
    title: "خدمة عملاء مميزة",
    text: "دعم متواصل على مدار الساعة.",
  },
  {
    image: image3,
    title: "شحن سريع وآمن",
    text: "نوصل طلبك في أسرع وقت.",
  },
  {
    image: image4,
    title: "خصومات حصرية",
    text: "استمتع بعروضنا الخاصة.",
  },
];
const OurService = () => {
  return (
    <div className='section-our-services'>
      <div className="container">
        <div className="app-our-service">
          {services.map((service, index) => (
            <div className="item" key={index}>
              <div className="image">
                <img src={service.image} alt={service.title} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OurService