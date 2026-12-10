'use client';
import React, { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';

const OurClients = () => {

const data = [
        {
            image: '/client1.png',
            name: 'How do you ensure project success?',
            designation: 'CEO, Amazo',
            content: `Muggun Technologies's process is built around transparency, accountability, and delivering beyond expectations.`
        },
        {
            image: '/client2.png',
            name: 'Can I be involved?',
            designation: 'CEO, Flipkart',
            content: `Absolutely. From strategy to final delivery, we work as an extension of your team.`
        },
        {
            image: '/client3.png',
            name: 'How long does a typical project take?',
            designation: 'CEO, Flipkart',
            content: `Every project is different, but Muggun Technologies sets clear milestones, fast iterations, and never compromises on quality.`
        },
        ];
        
  return (
    
    <section className='pt-10 sm:pt-12 pb-2'>
        <div className="max-w-7xl mx-auto px-4">
            <h2 className='text-black font-bold mb-6 sm:mb-9 text-center'>What Our Clients Say About Us</h2>
            <div className='pt-9'>
                <Swiper
                modules={[Navigation, Pagination]}
                pagination={{ clickable: true }} 
                autoplay={{ delay: 9000 }}
                loop={false}
                spaceBetween={30}
                slidesPerView={3}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    600: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                className='acqsliderclient'
                >
                {data.map((group, slideIndex) => (
                    <SwiperSlide key={slideIndex} className="!h-auto flex">
                        <div className="flex h-full flex-col p-4 rounded-[15px] bg-[linear-gradient(to_bottom,_#fbfbfb,_#F8F9FA)] relative overflow-hidden">
                            <span className="absolute z-0 top-[-20] left-[-20] md:w-[80px] lg:w-[90px] md:h-[80px] lg:h-[90px] border-t-0 border-l-0 rounded-full z-1 bg-[#ffffff]"></span>
                            <span className="absolute z-0 top-[-20] right-[-20] md:w-[80px] lg:w-[90px] md:h-[80px] lg:h-[90px] border-t-0 border-r-0 left-[auto] rounded-full z-1 bg-[#ffffff]"></span>
                            <div className='mb-5 flex justify-center'>
                                <Image src={group.image} alt={group.name} height="100" width="100" className='rounded-[100%]' />
                            </div>
                            <h5 className='text-[20px] mb-3 font-bold'>{group.name}</h5>
                            <h6 className='text-[17px] mb-2 font-semibold'>{group.designation}</h6>
                            <p className="flex-grow">{group.content}</p>
                        </div>
                    </SwiperSlide>
                ))}
                </Swiper>
            </div>
        </div>
    </section>
  )
}

export default OurClients