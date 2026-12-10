import Image from 'next/image'
import React from 'react'
import ButtonCTA from './buttonCTA'

const HeroServicePage = () => {
  return (
    <section className='pt-34 pb-9 sm:pt-35 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex flex-wrap items-center justify-between'>
                <div className='w-[100%] md:w-[55%] lg:w-[50%] pr-0 md:pr-4 pb-10 md:pb-0'>
                    <div className='max-w-[600px] mb-12'>
                        <h1 className='text-black font-bold mb-10'><span className='text-[var(--theme-color)]'>Comprehensive</span> Digital<br/> Solutions Tailored <br/>for Your <span className='text-[var(--theme-color)]'>Business </span></h1>
                        <p className='text-[18px]'>From intuitive mobile apps to enterprise-grade web platforms and cutting-edge AI system, Muggun Technologies empowers your business with scalable, high-performance digital solutions that fuel growth and innovation.</p>
                    </div>
                    <ButtonCTA text="<span>Get a <em>Free</em> Consultation</span>" link="/contact#ContactID" styletype="growstyle" target="" />
                </div>
                <div className='w-[100%] md:w-[45%] lg:w-[50%] flex justify-center md:justify-end'>
                    <div className='pb-1 w-[100%] text-right'>
                        <Image src="/services-banner.svg" height="910" width="588" alt="Insights" className='rounded-[15px] relative z-1 max-w-[100%] md:max-w-[500px] w-[100%] mr-0 ml-auto' />
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default HeroServicePage

