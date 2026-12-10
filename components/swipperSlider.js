"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SliderComponent = ({ slides }) => {
  const validSlides = slides?.filter((s) => s.slide) || [];

  return (
    <Swiper
      modules={[Navigation, Pagination]}
      pagination={{ clickable: true }}
      autoplay={false}
      loop={false}
      slidesPerView={1}
      className="acqsliderdt max-h-[760px]"
    >
      {validSlides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="flex py-5 flex-wrap items-center justify-between">
            <div className="w-[100%] relative mb-10 sm:mb-0">
              <Image
                src={slide.slide}
                height={647}
                width={586}
                alt={`slide-${index}`}
                className="w-full rounded-[15px]"
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SliderComponent;
