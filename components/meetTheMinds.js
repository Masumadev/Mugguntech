'use client';
import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';
import Image from 'next/image';

const MeetTheMinds = () => {

 const prevRef = useRef(null);
  const nextRef = useRef(null);
  const slides = [
    {
        name: 'Akshay Kumar', 
        degnation: 'CEO',
        nameDeg: 'Akshay Kumar – CEO & Founder',
        image: '/author.png',
        text: `A visionary software engineer and strategic thinker, Akshay Kumar founded Muggun Technologies to break the mold in tech innovation. With years of hands-on experience and a deep understanding of digital transformation, he leads the company with clarity, integrity, and future-focused leadership. Under his guidance, Muggun Technologies continues to build reliable solutions and nurture a passionate tech team.`,
        linkden: 'https://www.linkedin.com/in/akshay-singh-128732360/',
        git: 'https://github.com/akshaymemail',
    }
  ];


  return (
    <section className='py-12 bg-[#1E824C]/2'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex justify-between items-center mb-5 sm:mb-9'>
                <h3 className='text-black font-bold'>Meet the Minds Behind <span className='text-[var(--theme-color)]'>Muggun Technologies</span></h3>
                <div className='flex mt-1'>
                <button ref={prevRef} className="px-0 py-0 bg-[transparent] rounded mr-3 cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50"><Image alt="arrow right" src="/circled-right.svg" height="30" width="30" className='transform rotate-180 min-w-[30px] min-h-[30px]' /></button>
                <button ref={nextRef} className="px-0 py-0 bg-[transparent] rounded cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50"><Image alt="arrow left" src="/circled-right.svg" height="30" width="30" className="min-w-[30px] min-h-[30px]" /></button>
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto">
            <div className='pb-2'>
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    pagination={false}
                    //autoplay={{ delay: 9000 }}
                    loop={false}
                    slidesPerView={1}
                    onInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                    swiper.navigation.init();
                    swiper.navigation.update();
                    }}
                    >
                    {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className='flex py-5 px-4 flex-wrap items-center justify-between'>
                            <div className='w-[100%] sm:w-[40%] lg:w-[50%] relative mb-10 sm:mb-0'>
                                <div className='max-w-[450px] mx-auto sm:ml-0'>
                                    <Image src={slide.image} height="647" width="586" alt={slide.name} className='w-full' />
                                    <div className='p-4 min-h-[100px] bg-[var(--light-bg)] max-w-[300px] w-[100%] absolute right-0 lg:right-[10%] bottom-0 lg:bottom-2 rounded-[15px] shadow-[0_0_12px_6px_rgba(204,204,204,0.5)]'>
                                        <h5 className='text-black text-[20px] font-bold mb-1'>{slide.name}</h5>
                                        <p className='font-semibold'>{slide.degnation}</p>
                                    </div>
                                </div>
                            </div>
                            <div className='w-[100%] sm:w-[60%] lg:w-[50%] pl-0 sm:pl-10 pr-1'>
                                <div className='bg-white rounded-[20px] shadow-[0_0_12px_6px_rgba(204,204,204,0.5)] px-5 md:px-7 py-5 md:py-10'>
                                    <h5 className='text-black font-bold mb-5 sm:mb-2'>🔹{slide.nameDeg}</h5>
                                    <div className='p-0 sm:p-3 max-h-[300px] sm:max-h-[100%] overflow-y-auto sm:overflow-y-initial'>
                                    <p>{slide.text}</p>
                                    </div>
                                    <ul className='flex mt-5 sm:mt-2 space-x-3 px-0 sm:px-3'>
                                        <li><Link href={slide.linkden} target='_blank'><Image src="/linkedIn.svg" height="30" width="30" alt="social" /></Link></li>
                                        <li><Link href={slide.git} target='_blank'><Image src="/GitHub.svg" height="30" width="30" alt="social" /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    </section>
  )
}

export default MeetTheMinds