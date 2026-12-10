'use client';
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import Image from 'next/image';
import ScrollFadeIn from './ScrollFadeIn';

const PartnerLogo = ({ logos = [], title, titleAlign }) => {
 return (
    <section className='py-12'>
        <ScrollFadeIn as="div" direction="up" delay={0.2} className="max-w-7xl mx-auto px-4">
            {title && (<h2 className={`text-black font-bold mb-13 text-${titleAlign}`}>{title}</h2>)}
            <Swiper
                modules={[Autoplay, FreeMode]}
                spaceBetween={40}
                slidesPerView={'auto'}
                loop={true}
                freeMode={true}
                autoplay={{
                delay: 0,
                disableOnInteraction: false,
                }}
                speed={3000}
                className="w-full swippermarquee"
            >
                {logos.map((logo, index) => (
                <SwiperSlide
                    key={index}
                    className="!w-auto flex items-center justify-center p-3"
                >
                    <Image src={logo} height="64" width="150" alt="partner" />
                </SwiperSlide>
                ))}
            </Swiper>
        </ScrollFadeIn>
    </section>
  )
}

export default PartnerLogo