// 'use client';
// import React, { useRef } from 'react'
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Pagination, Autoplay } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

// const InsightsTrends = () => {
//   const prevRef = useRef(null);
//   const nextRef = useRef(null);
//   const slides = [
//     {
//       image: '/trends1.webp',
//       title: `Global <span class='text-[var(--theme-color)]'>Software</span>`,
//       text: 'Transforming challenges into opportunities, a seasoned software expert explores the evolving landscape of global software development, sharing insights on innovation.',
//     },
//     {
//       image: '/trends1.webp',
//       title: `Global <span class='text-[var(--theme-color)]'>Software</span>`,
//       text: 'Transforming challenges into opportunities, a seasoned software expert explores the evolving landscape of global software development, sharing insights on innovation.',
//     },
//     {
//       image: '/trends1.webp',
//       title: `Global <span class='text-[var(--theme-color)]'>Software</span>`,
//       text: 'Transforming challenges into opportunities, a seasoned software expert explores the evolving landscape of global software development, sharing insights on innovation.',
//     },
//     {
//       image: '/trends1.webp',
//       title: `Global <span class='text-[var(--theme-color)]'>Software</span>`,
//       text: 'Transforming challenges into opportunities, a seasoned software expert explores the evolving landscape of global software development, sharing insights on innovation.',
//     },
//   ];

//   return (
//     <section className='py-12'>
//        <div className="max-w-7xl mx-auto px-4">
//           <div className='flex justify-between items-center mb-9'>
//             <h3 className='text-black font-bold mr-2'>Insights & Trends in <span className='text-[var(--theme-color)]'>Tech</span></h3>
//             <div className='flex mt-1'>
//               <button ref={prevRef} className="px-0 py-0 bg-[transparent] rounded mr-3 cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50"><img src="/circled-right.svg" height="30" width="30" className='transform rotate-180 min-w-[30px] min-h-[30px]' /></button>
//               <button ref={nextRef} className="px-0 py-0 bg-[transparent] rounded cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50"><img src="/circled-right.svg" height="30" width="30" className="min-w-[30px] min-h-[30px]" /></button>
//             </div>
//           </div>
//           <div className='flex items-center justify-between'>
//             <Swiper
//               modules={[Navigation, Pagination, Autoplay]}
//               pagination={false}
//               autoplay={{ delay: 4000 }}
//               loop={false}
//               spaceBetween={30}
//               slidesPerView={3}
//               onInit={(swiper) => {
//                 swiper.params.navigation.prevEl = prevRef.current;
//                 swiper.params.navigation.nextEl = nextRef.current;
//                 swiper.navigation.init();
//                 swiper.navigation.update();
//               }}
//               breakpoints={{
//                 0: { slidesPerView: 1 },
//                 600: { slidesPerView: 2 },
//                 1024: { slidesPerView: 3 },
//               }}
//               >
//               {slides.map((slide, index) => (
//                 <SwiperSlide key={index}>
//                   <div className='relative rounded-tr-[10px] overflow-hidden rounded-tl-[10px]'>
//                     <img src={slide.image} height="300" width="400" alt={slide.title} className="w-full object-cover" />
//                     <div className='backdrop-blur-sm bg-white/30 p-4 absolute bottom-0 left-0 right-0' >
//                       <h4 className='text-black text-[25px] font-bold mb-2' dangerouslySetInnerHTML={{ __html: slide.title }} />
//                       <p>{slide.text}</p>
//                     </div>
//                   </div>
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </div>
//        </div>
//     </section>
//   )
// }

// export default InsightsTrends;


'use client';
import React, { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';
import Image from 'next/image';

const InsightsTrends = ({ slides, title }) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className='py-12'>
      <div className="max-w-7xl mx-auto px-4">
        <div className='flex justify-between items-center mb-9'>
          <h3 className='text-black font-bold mr-2' dangerouslySetInnerHTML={{ __html: title }} />
          <div className='flex mt-1'>
            <button ref={prevRef} className="px-0 py-0 bg-transparent rounded mr-3 cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 hover:text-[var(--theme-color)]">
              <svg width="35" height="35" viewBox="-3 0 32 32" version="1.1">
                <path d="M13.114 2.887c-7.243 0-13.114 5.871-13.114 13.113s5.871 13.113 13.114 13.113c7.242 0 13.112-5.871 13.112-13.113s-5.87-13.113-13.112-13.113zM13.114 28.064c-6.653 0-12.065-5.412-12.065-12.064s5.412-12.063 12.065-12.063c6.652 0 12.063 5.412 12.063 12.063s-5.411 12.064-12.063 12.064z" fill="currentColor"></path>
                <path d="M12.318 10.363l-0.742-0.742-6.379 6.379 6.379 6.379 0.742-0.742-5.113-5.113h12.726v-1.049h-12.726z" fill="currentColor"></path>
              </svg>
            </button>
            <button ref={nextRef} className="px-0 py-0 bg-transparent rounded cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 hover:text-[var(--theme-color)]">
              <svg width="35" height="35" viewBox="-3 0 32 32" version="1.1">
                  <path d="M13.11 29.113c7.243 0 13.113-5.871 13.113-13.113s-5.87-13.113-13.113-13.113c-7.242 0-13.113 5.871-13.113 13.113s5.871 13.113 13.113 13.113zM13.11 3.936c6.652 0 12.064 5.412 12.064 12.064s-5.412 12.064-12.064 12.064c-6.653 0-12.064-5.412-12.064-12.064s5.411-12.064 12.064-12.064z" fill="currentColor"></path>
                  <path d="M13.906 21.637l0.742 0.742 6.378-6.379-6.378-6.379-0.742 0.742 5.112 5.112h-12.727v1.049h12.727z" fill="currentColor"></path>
              </svg>
            </button>
          </div>
        </div>
        <div className='flex items-center justify-between'>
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
              600: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <Link href={`/blog/${slide.slug}`} className='relative rounded-tr-[10px] overflow-hidden rounded-tl-[10px]'>
                  <Image src={slide.image} height="300" width="400" alt="Slide Image" className="w-full object-cover" />
                  <div className='bg-[var(--light-bg)] p-4'>
                    {/* <h4 className='text-black text-[25px] font-bold mb-2' dangerouslySetInnerHTML={{ __html: slide.title }} /> */}
                    <h4 className='text-black text-[25px] font-bold mb-2'>{slide.title}</h4>
                    {/* <p>{slide.title}</p> */}
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default InsightsTrends;
