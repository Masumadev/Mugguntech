import React from 'react'
import ButtonCTA from './buttonCTA'

const OurJourney = () => {
  return (
    <section className='py-15 relative' style={{ backgroundImage: "url('/rectanglebg.png')", backgroundPosition: "center",backgroundRepeat: "no-repeat",backgroundSize: "cover"}}>
        <div className="absolute inset-0 bg-[#1E824C]/20 bg-opacity-50 backdrop-blur-[3px]"></div> 
        <div className="max-w-7xl mx-auto px-4 relative z-1">
            <div className='mb-10'>
                <h2 className='text-black font-bold mb-8'>Be a Part of Our Journey</h2>
                <p className='text-[18px] font-semibold'>Looking to grow in a fast-moving, innovative tech environment? We’re hiring passionate minds to help us build the future.</p>
            </div>
            <div className='text-left sm:text-right pt-0 sm:pt-4'>
              <ButtonCTA text="<span>View Open Positions</span>" link="/contact#ContactID" styletype="solid large" target="" /> 
            </div>
        </div>
    </section>
  )
}

export default OurJourney