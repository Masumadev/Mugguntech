import Image from 'next/image';
import React from 'react'
import ScrollFadeIn from './ScrollFadeIn';

const DigitalInnovation = () => {
  return (
    <section className='pt-12 pb-0 sm:pt-12 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <ScrollFadeIn as="h2" direction="up" delay={0.2} className='text-black font-bold mb-9 sm:mb-13 text-center'>Our Expertise in <span className='text-[var(--theme-color)]'>Digital Innovation</span></ScrollFadeIn>
            <div className='flex flex-wrap justify-between'>
                <ScrollFadeIn as="div" direction="up" delay={0.4} className='text-center relative p-3 pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/website.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>Web <br/>App</h5>
                    </div>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={0.6} className='text-center relative p-3 pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/app-store.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>Mobile <br/>App</h5>
                    </div>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={0.8} className='text-center relative p-3 pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/learning.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>AI/ML <br/>Development</h5>
                    </div>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={1.0} className='text-center relative p-3 pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/data-backup.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>Data <br/>Science <br/>Solutions</h5>
                    </div>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={1.2} className='text-center relative p-3 pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/laptop-settings.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>Custom <br/>Software <br/>Development</h5>
                    </div>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={1.4} className='text-center relative p-3 pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/automation.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>RPA <br/>(Robotic <br/>Process Automation)</h5>
                    </div>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={1.6} className='text-center p-3 relative pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%] ml-[auto]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/browse-page.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>UI/UX <br/>Design</h5>
                    </div>
                </ScrollFadeIn>
                <ScrollFadeIn as="div" direction="up" delay={1.8} className='text-center p-3 relative pt-5 w-[49%] sm:w-[32%] md:w-[30%] lg:w-[28%] mr-[auto] ml-[2%] sm:ml-[3%]  md:ml-[6%] lg:ml-[8%]'>
                    <span className='absolute bg-[var(--light-bg)] top-0 h-[85%] left-0 w-[90%] rounded-[10px] z-0'></span>
                    <div className='h-[100%] sm:h-[auto] bg-white relative z-1 border-2 px-4 py-5 sm:py-9 border-[#CCCCCC] rounded-[10px] rounded-br-[40px]'>
                        <Image src="/cms.svg" className='mx-auto h-[50]' height="65" width="65" alt="partner" />
                        <h5 className='text-[13px] sm:text-[14] md:text-[16px] lg:text-[18px] mt-3 font-semibold lg:font-bold'>CMS <br/>Development</h5>
                    </div>
                </ScrollFadeIn>
            </div>
        </div>
    </section>
  )
}

export default DigitalInnovation;