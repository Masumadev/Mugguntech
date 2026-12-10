'use client';
import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import ScrollFadeIn from './ScrollFadeIn';

const OurWork = () => {

 const prevRef = useRef(null);
  const nextRef = useRef(null);
  const slides = [
    {
      image: '/Bitcoin-online-trading.png',
      title: `Product <span class='text-[var(--theme-color)]'>Development</span>`,
      text: 'Mobile App for Tire Tread Analysis',
    },
    {
      image: '/Abstract.png',
      title: `Product <span class='text-[var(--theme-color)]'>Development</span>`,
      text: 'Mobile App for Tire Tread Analysis',
    },
    {
      image: '/Technology.png',
      title: `Product <span class='text-[var(--theme-color)]'>Development</span>`,
      text: 'Mobile App for Tire Tread Analysis',
    },
    {
      image: '/Bitcoin-online-trading.png',
      title: `Product <span class='text-[var(--theme-color)]'>Development</span>`,
      text: 'Mobile App for Tire Tread Analysis',
    },
  ];


  return (
    <section className='pt-6 sm:pt-12 pb-6 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex justify-between items-center mb-9'>
                <ScrollFadeIn as="h3" direction="up" delay={0.2} className='text-black font-bold'>Our <span className='text-[var(--theme-color)]'>Work</span> Speaks for Itself</ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={0.5} className='flex mt-1'>
                <button ref={prevRef} className="px-0 py-0 bg-[transparent] rounded mr-3 cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50"><Image alt="arrow left" src="/circled-right.svg" height="30" width="30" className='transform rotate-180 min-w-[30px] min-h-[30px]' /></button>
                <button ref={nextRef} className="px-0 py-0 bg-[transparent] rounded cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50"><Image alt="arrow right" src="/circled-right.svg" height="30" width="30" className="min-w-[30px] min-h-[30px]" /></button>
                </ScrollFadeIn>
            </div>
            <ScrollFadeIn as="div" direction="up" delay={0.8} className='flex items-center justify-between mr-[-12px] ml-[-12px]'>
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    pagination={false}
                    autoplay={{ delay: 4000 }}
                    loop={false}
                    spaceBetween={30}
                    slidesPerView={3}
                    onInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                    swiper.navigation.init();
                    swiper.navigation.update();
                    }}
                    breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                    }}
                    >
                    {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className='overflow-hidden p-3'>
                            <div className='relative rounded-[20px] bg-[#CCCCCC80]'>
                                <Image src={slide.image} height="256" width="485" alt={slide.title} className='w-full' />
                                <div className='px-4 pt-3 pb-5 bg-[var(--light-bg)] rounded-bl-[20px] rounded-br-[190px]'>
                                    <h4 className='text-black text-[25px] font-bold mb-1' dangerouslySetInnerHTML={{ __html: slide.title }} />
                                    <p>{slide.text}</p>
                                </div>
                            </div>
                        </div>
                   </SwiperSlide>
                   ))}
                </Swiper>
            </ScrollFadeIn>
        </div>
    </section>
  )
}

export default OurWork