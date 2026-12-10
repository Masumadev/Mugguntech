"use client";
import React, { useEffect } from "react";
import Image from 'next/image'
import counterUp from "counterup2";
import ScrollFadeIn from "./ScrollFadeIn";

const TrustedExcellence = () => {
    useEffect(() => {
        const elements = document.querySelectorAll("[data-toggle='counter-up']");
        elements.forEach((el) => {
        counterUp(el, {
            duration: 5000,
            delay: 5,
        });
        });
    }, []);

  return (
    <section className='py-12'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex flex-wrap items-center justify-between'>
                <ScrollFadeIn as="div" direction="up" delay={0.2} className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center p-3 flex flex-col items-center justify-center'>
                    <div className="w-14 h-14 rounded-xl bg-[var(--light-bg)] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Image src="/group-of-projects.png" className='mx-auto' height="40" width="40" alt="partner" />
                    </div>
                    <h5 className='text-[20px] sm:text-[30px] mt-3 font-bold'><em className="not-italic" data-toggle="counter-up">120</em>+</h5>
                    <h6 className="text-[17px] sm:text-[15px] mt-3 sm:mt-4 font-semibold">Projects <br/>Completed Excellence</h6>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={0.4} className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center p-3 flex flex-col items-center justify-center'>
                    <div className="w-14 h-14 rounded-xl bg-[var(--light-bg)] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Image src="/employee.png" className='mx-auto' height="40" width="40" alt="partner" />
                    </div>
                    <h5 className='text-[20px] sm:text-[30px] mt-3 font-bold'><em className="not-italic" data-toggle="counter-up">40</em>+</h5>
                    <h6 className="text-[17px] sm:text-[15px] mt-3 sm:mt-4 font-semibold">Trusted <br/>Clients Globally</h6>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={0.6} className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center p-3 flex flex-col items-center justify-center'>
                    <div className="w-14 h-14 rounded-xl bg-[var(--light-bg)] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Image src="/group.png" className='mx-auto' height="40" width="40" alt="partner" />
                    </div>
                    <h5 className='text-[20px] sm:text-[30px] mt-3 font-bold'><em className="not-italic" data-toggle="counter-up">180</em>+</h5>
                    <h6 className="text-[17px] sm:text-[15px] mt-3 sm:mt-4 font-semibold">Glowing <br/>5-Star Reviews</h6>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={0.8} className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center p-3 flex flex-col items-center justify-center'>
                    <div className="w-14 h-14 rounded-xl bg-[var(--light-bg)] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Image src="/rating.png" className='mx-auto' height="40" width="40" alt="partner" />
                    </div>
                    <h5 className='text-[20px] sm:text-[30px] mt-3 font-bold'><em className="not-italic" data-toggle="counter-up">15</em>+</h5>
                    <h6 className="text-[17px] sm:text-[15px] mt-3 sm:mt-4 font-semibold">Serving <br/>Businesses Countries</h6>
                </ScrollFadeIn>
            </div>
        </div>
    </section>
  )
}

export default TrustedExcellence