'use client';
import React, { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination} from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import ScrollFadeIn from './ScrollFadeIn';

const CompleteDigitalSolutions = () => {

const data = [
        {
            title: `Have Questions? We’ve Got Answers.`,
            content: `Here are a few things our clients often ask. If you don’t see what you’re looking for, feel free to reach out directly.`
        },
        {
            title: `How do you ensure project success?`,
            content: `We follow a proven, agile-driven approach backed by clear communication, transparent timelines, and rigorous quality checks—every step of the way.`
        },
        {
            title: `Can I be involved in the process?`,
            content: `Absolutely! We believe in collaboration. You'll have full visibility and involvement throughout the project—from planning to deployment.`
        },
        {
            title: `What industries do you serve?`,
            content: `We work with startups, SMBs, and enterprises across industries like fintech, healthcare, education, e-commerce, logistics, and more.`
        },
        {
            title: `What technologies do you use?`,
            content: `We specialize in modern tech stacks like React, Node.js, Python, Flutter, AWS, and more—always choosing what's best for your specific use case.`
        },
        ];

        const chunkedData = [];
        for (let i = 0; i < data.length; i += 2) {
          chunkedData.push(data.slice(i, i + 2));
        }

        const [openIndex, setOpenIndex] = useState(null);
  const contentRefs = useRef([]);

  const toggle = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  useEffect(() => {
    // Optional: reset maxHeight on window resize
    const handleResize = () => {
      if (openIndex !== null && contentRefs.current[openIndex]) {
        contentRefs.current[openIndex].style.maxHeight = `${contentRefs.current[openIndex].scrollHeight}px`;
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [openIndex]);

        
  return (
    
    <section className='pt-10 sm:pt-12 pb-6 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <ScrollFadeIn as="h2" direction="up" delay={0.2} className='text-black font-bold mb-6 sm:mb-9'>Complete <span className='text-[var(--theme-color)]'>Digital Solutions</span> That Deliver</ScrollFadeIn>
            <ScrollFadeIn as="p" direction="up" delay={0.4}>From initial concept to final launch—and beyond—we offer full-cycle development tailored to your goals. Our team combines strategy, design, and technology to turn ideas into scalable, high-impact digital products.</ScrollFadeIn>
            <ScrollFadeIn as="div" direction="up" delay={0.6} className='bg-[var(--light-bg)] py-9 sm:pt-14 pb-10 px-5 sm:px-10 rounded-[30px] rounded-tr-[70px] sm:rounded-tr-[100px] rounded-bl-[70px] sm:rounded-bl-[100px] mt-9 sm:mt-15'>
                 <Swiper
      modules={[Navigation, Pagination]}
      pagination={{ clickable: true }}
      autoplay={false}
      loop={false}
      slidesPerView={1}
      className='acqslider'
    >
      {chunkedData.map((group, slideIndex) => (
        <SwiperSlide key={slideIndex}>
          <div className="flex flex-col">
            {group.map((item, itemIndex) => {
              const actualIndex = slideIndex * 2 + itemIndex;
              return (
                <div
                  key={actualIndex}
                  className="bg-white p-5 rounded-[15px] rounded-br-[70px] mb-7 sm:flex-1"
                >
                  <div
                    onClick={() => toggle(actualIndex)}
                    className="flex justify-between mb-4 cursor-pointer"
                    data-type={openIndex === actualIndex ? 'active' : 'hide'}
                  >
                    <h4 className="text-[23px] font-bold w-[calc(100% - 70px)]">
                      {item.title}
                    </h4>
                    <span className="h-[30px] w-[30px] rounded-full ml-5">
                      <Image
                        src="/plus.png"
                        height="30"
                        width="30"
                        alt="arrow"
                        className="min-w-[30px]"
                      />
                    </span>
                  </div>

                  <div
                    ref={el => contentRefs.current[actualIndex] = el}
                    className="max-w-[700px] overflow-hidden transition-max-height"
                    style={{
                      maxHeight: openIndex === actualIndex
                        ? `${contentRefs.current[actualIndex]?.scrollHeight}px`
                        : '0px'
                    }}
                  >
                    <p>{item.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
            </ScrollFadeIn>
        </div>
    </section>
  )
}

export default CompleteDigitalSolutions