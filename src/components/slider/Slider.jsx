
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./slider.scss";

const slides = [
  {
    title: "Give Every Animal a Loving Home",
    description: "Discover animals waiting for care, love, and a forever home.",
    image: "img/img7.jpg",
    // button: "Explore Animals",
  },
  {
    title: "Be a Voice for Animals in Need",
    description: "Help rescue, protect, and support animals in your community.",
    image: "img/img2.jpg",
    // button: "Help an Animal",
  },
  {
    title: "Protect Life Beneath the Water",
    description: "Promote healthy aquatic environments and responsible fish care.",
    image: "img/img4.jpg",
    // button: "Learn Animal Care",
  },
  {
    title: "Let Birds Spread Their Wings",
    description: "Protect bird habitats and help our feathered friends thrive.",
    image: "img/img5.jpg",
    // button: "Learn Animal Care",
  },
];

export default function HeroSlider() {  
  return (
    <Swiper
      modules={[Autoplay, Pagination, Navigation]}
      slidesPerView={1} 
      loop={true}
      navigation
      pagination={{ clickable: true }}
      autoplay={{
        delay: 4500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      className="hero-slider"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.title}>
          <div
            className="hero-slide"
            style={{ backgroundImage: `url("${slide.image}")` }}
          >
            <div className="hero-overlay">
              <div className="hero-content">
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                {/* <button type="button">
                  {slide.button} →
                </button> */}
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
