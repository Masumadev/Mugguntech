import Image from 'next/image'
import React from 'react'

const WhyMuggunTechnologies = () => {
  return (
    <section className='pt-12 pb-3 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <h2 className='text-black font-bold mb-20 text-center'>Why Muggun Technologies for Your Next Digital Project?</h2>
            <div className='flex flex-wrap items-center justify-center sm:justify-between'>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] md:h-[115px] rounded-[10px] w-[100px] md:w-[115px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                       <Image src="/years-of-Industry.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className='text-[15px] md:text-[16px] lg:text-[18px] mt-7 font-semibold'>10+ Years of <br/>Industry<br/> Experience</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] md:h-[115px] rounded-[10px] w-[100px] md:w-[115px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/ai-driven.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className='text-[15px] md:text-[16px] lg:text-[18px] mt-7 font-semibold'>AI-Driven<br/>Development<br/>Approach</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] md:h-[115px] rounded-[10px] w-[100px] md:w-[115px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/custom-tailored.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className='text-[15px] md:text-[16px] lg:text-[18px] mt-7 font-semibold'>Custom-Tailored <br/>&<br/>Scalable Solutions</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] md:h-[115px] rounded-[10px] w-[100px] md:w-[115px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/agile-transparent.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className="text-[15px] md:text-[16px] lg:text-[18px] mt-7 font-semibold">Agile & Transparent <br/>Development<br/>Process</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] md:h-[115px] rounded-[10px] w-[100px] md:w-[115px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/cutting-edge.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className="text-[15px] md:text-[16px] lg:text-[18px] mt-7 font-semibold">Cutting-Edge <br/>Technologies <br/>Innovation</h5>
                </div>
            </div>
        </div>
    </section>
  )
}

export default WhyMuggunTechnologies