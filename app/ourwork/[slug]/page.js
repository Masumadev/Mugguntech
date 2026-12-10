'use client';
import { useParams } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import workData from '../../db/ourwork';
import StartConversation from '@/components/startConversation';
import Image from 'next/image';

const WorkDetails = () => {
  const { slug } = useParams();
  const workfetch = workData.find((b) => b.slug === slug);
  if (!workfetch) return <p>workfetch not found</p>;
  return (
    <>
    <section className='pb-14 pt-33 sm:pt-45'>
        <div className="max-w-7xl mx-auto px-4 mb-14">
            <div className='w-[100%] md:w-[calc(100%-320px)]'>
                <label className='block mb-6 font-semibold'>{workfetch.tag}</label>
                <h1 className='text-[36px] md:text-[42px] text-black font-bold mb-10'>{workfetch.title}</h1>
                <div className='max-w-[680px]'>
                <p>{workfetch.summary}</p>
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-wrap px-4">
            <div className='w-[100%]'>
                <div className='mb-10'>
                <Image src={workfetch.featureImg} alt={workfetch.title} height="500" width="900" className='rounded-[15px] max-w-[1000px] w-[100%]' />
                </div>
                <div className='contentwrap max-w-[800px]' dangerouslySetInnerHTML={{ __html: workfetch.content }} />
                <div className='pb-15 pt-6'>
                    <Swiper
                        modules={[Navigation, Pagination]}
                        pagination={{ clickable: true }} 
                        autoplay={false}                
                        loop={false}                   
                        slidesPerView={1}
                        className='acqsliderdt'
                        >
                        {workfetch.slider.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div className='flex py-5 flex-wrap items-center justify-between'>
                                <div className='w-[100%] relative mb-10 sm:mb-0'>
                                    <Image src={slide.slide} height="647" width="586" alt={`slide-${index}`} className='w-full rounded-[15px]' />
                                </div>
                            </div>
                        </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className='contentwrap max-w-[800px]' dangerouslySetInnerHTML={{ __html: workfetch.contentsec }} />
                <div className='py-10'>
                    <Image src={workfetch.image} alt={workfetch.title} height="500" width="900" className='rounded-[15px] max-w-[1000px] w-[100%]' />
                </div>
                <div className="py-9">
                    <h4 className='text-black text-center font-bold mb-5'>{workfetch.results.title}</h4>
                    <p className='text-center'>{workfetch.results.text}</p>
                    <div className='flex flex-wrap items-center justify-around mt-15'>
                        {workfetch.results.seo.map((slide, index) => (
                            <div key={index} className='w-[50%] sm:w-[25%] text-center px-2 py-4'>
                                <h5 className='text-[25px] flex justify-center items-center bg-[linear-gradient(to_bottom,_#F1F1F1,_#ffffff)] rounded-[10px] font-semibold sm:font-bold h-[120px] w-[120px] mx-auto'>{slide.count} +</h5>
                                <h6 className="text-[15px] md:text-[18px] mb-2 mt-3 sm:mt-4 font-semibold">{slide.namedata}</h6>
                                <p className='text-[#212121]/50'>{slide.detail}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='py-8 sm:py-16'>
                   <Image src={workfetch.pagescreen} alt={workfetch.title} height="500" width="900" className='rounded-[15px] max-w-[1000px] w-[100%]' />
                </div>
            </div>
        </div>
    </section>
    <StartConversation />
    </>
  )
}

export default WorkDetails