// 'use client';
// import React, { useRef } from 'react'
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay, Navigation, Pagination} from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';
// import Link from 'next/link';
// import Image from 'next/image';

// const OurExpertise = () => {
// const prevRef = useRef(null);
// const nextRef = useRef(null);
// const data = [
//         {
//             icon: '/ecommerce-1.png',
//             title: 'E-Commerce Development',
//             url: `/services/shopify-woocommerce-magento-development`,
//             content: 'Build secure, conversion-focused online stores using Shopify, Magento, and bespoke solutions that grow with your business'
//         },
//         {
//             icon: '/datascience.png',
//             title: 'Data Science & Analytics',
//             url: `/technology/data-analytics`,
//             content: 'Unlock actionable insights with predictive analytics, business intelligence dashboards, and data-led strategies.'
//         },
//         {
//             icon: '/web_1.png',
//             title: 'Web Development',
//             url: `/services/web-application-development`,
//             content: 'Scalable, high-performance websites using React, Next.js, and modern frameworks.'
//         },
//         {
//             icon: '/intelligent-person.png',
//             title: 'AI & ML Solutions',
//             url: `/technology/ai-ml`,
//             content: 'Develop smarter systems with automation, real-time decision making, and AI-driven innovation tailored to your use case.'
//         },
//         {
//             icon: '/back-developer.png',
//             title: 'Custom Software Development',
//             url: `/services/custom-software-development`,
//             content: 'End-to-end tailored software solutions designed around your workflows and business goals.'
//         },
//         {
//             icon: '/appstor_1.png',
//             title: 'Mobile App Development',
//             url: `/services/mobile-app-development-ios-and-android`,
//             content: 'Fast, user-friendly apps built with React Native and cross-platform technologies to ensure top-tier performance and reach.'
//         },
//     ];

//         const chunkedData = [];
//         for (let i = 0; i < data.length; i += 2) {
//           chunkedData.push(data.slice(i, i + 2));
//         }
        
//   return (
    
//     <section className='pt-3 sm:pt-4 pb-4 sm:pb-5'>
//         <div className="max-w-7xl mx-auto px-4 flex flex-col">
//             <div className='mb-4'>
//                 <h3 className='text-black font-bold mb-6'>Our Expertise – Tailored <span className="text-[var(--theme-color)]">Digital Solutions</span> for You</h3>
//                 <p>We specialize in building intelligent, adaptable, and result-driven digital products:</p>
//             </div>
//             <div className='flex justify-end mt-[-10px] order-4'>
//                 <button ref={prevRef} className="px-0 py-0 bg-[transparent] rounded mr-3 cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50 hover:text-[var(--theme-color)]">
//                     <svg width="35" height="35" viewBox="-3 0 32 32" version="1.1">
//                         <path d="M13.114 2.887c-7.243 0-13.114 5.871-13.114 13.113s5.871 13.113 13.114 13.113c7.242 0 13.112-5.871 13.112-13.113s-5.87-13.113-13.112-13.113zM13.114 28.064c-6.653 0-12.065-5.412-12.065-12.064s5.412-12.063 12.065-12.063c6.652 0 12.063 5.412 12.063 12.063s-5.411 12.064-12.063 12.064z" fill="currentColor"></path>
//                         <path d="M12.318 10.363l-0.742-0.742-6.379 6.379 6.379 6.379 0.742-0.742-5.113-5.113h12.726v-1.049h-12.726z" fill="currentColor"></path>
//                     </svg>
//                 </button>
//                 <button ref={nextRef} className="px-0 py-0 bg-[transparent] rounded cursor-pointer disabled:cursor-default opacity-100 disabled:opacity-50 swiper-button-disabled:opacity-50 hover:text-[var(--theme-color)]">
//                     <svg width="35" height="35" viewBox="-3 0 32 32" version="1.1">
//                         <path d="M13.11 29.113c7.243 0 13.113-5.871 13.113-13.113s-5.87-13.113-13.113-13.113c-7.242 0-13.113 5.871-13.113 13.113s5.871 13.113 13.113 13.113zM13.11 3.936c6.652 0 12.064 5.412 12.064 12.064s-5.412 12.064-12.064 12.064c-6.653 0-12.064-5.412-12.064-12.064s5.411-12.064 12.064-12.064z" fill="currentColor"></path>
//                         <path d="M13.906 21.637l0.742 0.742 6.378-6.379-6.378-6.379-0.742 0.742 5.112 5.112h-12.727v1.049h12.727z" fill="currentColor"></path>
//                     </svg>
//                 </button>
//             </div>
//             <div className='pt-9'>
//                 <Swiper
//                 modules={[Navigation, Pagination, Autoplay]}
//                 pagination={false}
//                 autoplay={{ delay: 9000 }}
//                 loop={true}
//                 spaceBetween={20}
//                 slidesPerView={3}
//                 onInit={(swiper) => {
//                 swiper.params.navigation.prevEl = prevRef.current;
//                 swiper.params.navigation.nextEl = nextRef.current;
//                 swiper.navigation.init();
//                 swiper.navigation.update();
//                 }}
//                 breakpoints={{
//                 0: { slidesPerView: 1 },
//                 768: { slidesPerView: 2 },
//                 1024: { slidesPerView: 3 },
//                 }}
//                 >
//                 {chunkedData.map((group, slideIndex) => (
//                     <SwiperSlide key={slideIndex} className="!h-auto flex">
//                     <div className="flex flex-col h-full">
//                         {group.map((item, itemIndex) => {
//                         const actualIndex = slideIndex * 2 + itemIndex;
//                         return (
//                             <div key={actualIndex} className="rounded-[15px] rounded-br-[50px] h-full mb-7 flex bg-[#fefefe] border border-[var(--border-light)] overflow-hidden">
//                                 <div className='flex items-center justify-between p-2 w-[70px] bg-[#F8F9FA]'>
//                                     <Image src={item.icon} height="50" width="50" alt={item.title} className='min-h-[50px] min-w-[50px]' />
//                                 </div>
//                                 <div className="pl-3 pr-6 py-4 flex flex-col">
//                                     <h4 className="text-[20px] font-semibold mb-2">{item.title}</h4>
//                                     <p className='text-[14px] mb-2'>{item.content}</p>
//                                     <div className='text-right mt-auto'>
//                                     <Link href={item.url} className='text-[14px] text-[#0b21b8]'>Read More -</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         );
//                         })}
//                     </div>
//                     </SwiperSlide>
//                 ))}
//                 </Swiper>
//             </div>
            
//         </div>
//     </section>
//   )
// }

// export default OurExpertise





'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const OurExpertise = ({
  title = "",
  subtitle = "",
  gridType= 3,
  data = [],
}) => {
  const [showAll, setShowAll] = useState(false);
  const gridId = useId();
  const loadMoreVisibility = data.length > 8 ? '' : data.length > 4 ? 'lg:hidden' : 'sm:hidden';

  return (
   <section className="pt-6 pb-10 sm:pt-8 sm:pb-12">
  <div className="max-w-7xl mx-auto px-4">

    {/* Title & Subtitle */}
    <div className="mb-8">
      {title && (
        <h3
          className="text-black font-bold mb-4"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      )}

      {subtitle && (
        <p
          className="text-gray-600"
          dangerouslySetInnerHTML={{ __html: subtitle }}
        />
      )}
    </div>

    {/* Expertise Cards */}
    {data.length > 0 && (
      <div id={gridId} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {(showAll ? data : data.slice(0, 8)).map((item, index) => (
          <Link
            key={index}
            href={item.url}
            className={`group relative min-h-[190px] overflow-hidden rounded-[14px]
              border border-gray-100 bg-white p-5
              shadow-[0_2px_15px_rgba(0,0,0,0.02)]
              transition-all duration-500 ease-in-out
              hover:-translate-y-1
              hover:shadow-[0_10px_30px_rgba(232,93,4,0.18)]
              hover:bg-gradient-to-br
              hover:from-[#FF8A3D]
              hover:to-[#E85D04]
              ${!showAll && index >= 2 ? index < 4 ? 'hidden sm:block' : 'hidden lg:block' : ''}`}
          >

            {/* Icon */}
            <div
              className="mb-5 flex h-14 w-14 items-center justify-center
                rounded-[14px] bg-[#F0F4FF]
                transition-all duration-500
                group-hover:bg-white/20"
            >
              <Image
                src={item.icon}
                height={35}
                width={35}
                alt={item.title}
                className="h-[35px] w-[35px] object-contain
                  transition-all duration-500"
              />
            </div>

            {/* Title */}
            <h4
              className="mb-3 text-[18px] font-semibold leading-snug
                text-[#172033]
                transition-colors duration-500
                group-hover:text-white"
            >
              {item.title}
            </h4>

            {/* Description */}
            <p
              className="mb-5 text-[14px] leading-[1.7] text-gray-600
                transition-colors duration-500
                group-hover:text-white/90"
            >
              {item.content}
            </p>

            {/* Bottom Content */}
            <div className="flex items-center justify-between mt-auto">

              {/* Learn More */}
              <span
                className="text-[14px] font-medium text-[var(--theme-color)]
                  transition-colors duration-500
                  group-hover:text-white"
              >
                Learn More
              </span>

              {/* Number */}
              <span
                className="absolute bottom-4 right-5
                  text-[28px] font-bold text-gray-200
                  transition-all duration-500
                  group-hover:text-white/30"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

            </div>

          </Link>
        ))}

      </div>
    )}
    {!showAll && data.length > 2 && (
      <div className={`mt-8 text-center ${loadMoreVisibility}`}>
        <button
          type="button"
          aria-controls={gridId}
          aria-expanded={showAll}
          onClick={() => setShowAll(true)}
          className="cursor-pointer rounded-lg bg-[var(--theme-color)] px-6 py-3 font-semibold
            text-white hover:bg-[#b74501] focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-[var(--theme-color)]"
        >
          Load more services
        </button>
      </div>
    )}
  </div>
</section>
  );
};

export default OurExpertise;
