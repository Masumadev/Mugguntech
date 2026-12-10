import Image from 'next/image'
import React from 'react'
import ButtonCTA from './buttonCTA'

const HeroSectionAboutPage = () => {
  return (
    <section className='pt-35 pb-9 sm:pt-36 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex flex-wrap items-center justify-between'>
                <div className='w-[100%] md:w-[55%] lg:w-[50%] pr-0 md:pr-4 pb-10 md:pb-0'>
                    <div className='max-w-[600px] mb-12'>
                        <h1 className='text-black font-bold mb-10'><span className='text-[var(--theme-color)]'>A technology  </span>partner focused on
practical <span className='text-[var(--theme-color)]'>outcomes</span></h1>
                        <p className='text-[18px]'>Muggun Technologies brings digital, operational and growth capabilities together around the needs of
each business.</p>
                    </div>
                    <ButtonCTA text="<span>Get Started</span>" link="/contact#ContactID" styletype="primary" target="" /> 
                </div>
                <div className='w-[100%] md:w-[45%] lg:w-[50%] flex justify-center md:justify-end'>
                    <div className='pb-1 w-[100%]'>
                        <Image src="/aboutus.JPG" height="910" width="600" alt="Insights" className='rounded-[15px] relative z-1 max-w-[100%] md:max-w-[588px] w-[100%]' />
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default HeroSectionAboutPage