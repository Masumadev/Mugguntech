import Image from 'next/image'
import React from 'react'
import ButtonCTA from './buttonCTA'

const HeroSectionMain = () => {
  return (
    <section className='pt-33 pb-9 sm:pt-37 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex flex-wrap items-center justify-between'>
                <div className='w-[100%] md:w-[55%] lg:w-[50%] pr-0 md:pr-4 pb-10 md:pb-0'>
                    <div className='max-w-[600px] mb-12'>
                        <h1 className='text-black font-bold mb-10'>Technology  <span className='text-[var(--theme-color)]'>built around </span>the way <span className='text-[var(--theme-color)]'>your business 
</span> works.</h1>
                        <p className='text-[18px]'>We help businesses plan, build and improve digital solutions - from websites and mobile apps to
custom software, cloud, cybersecurity, Microsoft business tools, branding and digital marketing.</p>
                    </div>
                    <ButtonCTA text="<span>Get a Quote</span>" link="/contact#ContactID" styletype="growstyle" target="" /> 
                    {/* <ButtonCTA text="<span>Get <em>a</em> Quote</span>" link="/contact" styletype="secondry large" target="" />
                    <ButtonCTA text="<span>Get <em>a</em> Quote</span>" link="/contact" styletype="solid" target="" />
                    <ButtonCTA text="<span>Get <em>a</em> Quote</span>" link="/contact" styletype="primary" target="" /> */}
                </div>
                <div className='w-[100%] md:w-[45%] lg:w-[50%] flex justify-center md:justify-end'>
                    <div className='relative pr-12 pb-5 min-w-[72%]'>
                        <span className='absolute z-0 top-[auto] rounded-[15px] right-0 w-[80%] h-[88%] bottom-0 left-[auto] z bg-[linear-gradient(to_bottom,_#d75201bf,_#d75201)]'></span>
                        <Image src="/herosection.jpg" height="505" width="400" alt="Insights" className='rounded-[15px] relative z-1 max-w-[100%] md:max-w-[400px] w-[100%]' />
                    </div>
                </div>
            </div>
        </div>
    </section> 
  )
}

export default HeroSectionMain