import React from 'react'
import ScrollFadeIn from './ScrollFadeIn'
import ButtonCTA from './buttonCTA'

const GlobalExpertise = () => {
  return (
    <section className='py-20 sm:py-30 relative overflow-hidden' style={{ backgroundImage: "url('/footer.png')", backgroundPosition: "center",backgroundRepeat: "no-repeat",backgroundSize: "cover"}}>
        <div className="absolute inset-0 bg-[var(--light-bg)]/50 bg-opacity-50"></div> 
        <div className="max-w-7xl mx-auto px-4 relative z-1">
          <div className='flex flex-wrap items-center justify-between'>
            <ScrollFadeIn as="div" direction="right" delay={0.2} className='pr-4 w-[calc(100%-0px)] sm:w-[calc(100%-200px)]'>
                <h2 className='text-black font-bold mb-8'>A Focused or 
<span className='text-[var(--theme-color)] text-transform: capitalize;'>Integrated </span> Engagement</h2>
                <p className='text-[18px] font-semibold max-w-lg'>Start with one priority - such as a website, a workflow, a cloud migration or a brand refresh. Where it makes
sense, connect that work to the wider technology and growth plan.</p>
            </ScrollFadeIn>
            <ScrollFadeIn as="div" direction="left" delay={0.6} className='w-[100%] sm:w-[200px] text-left sm:text-right mt-7 sm:mt-0'>
              <ButtonCTA text="<span>Let’s Talk</span>" link="/contact#ContactID" styletype="growstyle" /> 
            </ScrollFadeIn>
          </div>
        </div>
    </section>
  )
}

export default GlobalExpertise