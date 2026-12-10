import Link from 'next/link'
import React from 'react'
import ButtonCTA from './buttonCTA'

const StartConversation = () => {
  return (
    <section className='py-20 sm:py-30 relative' style={{ backgroundImage: "url('/start-a-conversation.webp')", backgroundPosition: "center",backgroundRepeat: "no-repeat",backgroundSize: "cover"}}>
        <div className="absolute inset-0 bg-[var(--light-bg)]/50 bg-opacity-50"></div> 
        <div className="max-w-5xl mx-auto px-4 relative z-1 block sm:flex md:flex lg:flex items-center justify-between">
          <div className='pr-0 sm:pr-4 mb-10 sm:mb-0 md:mb-0 lg:mb-0'>
             <h2 className='text-black font-bold mb-7'>Let’s Start a <br/><span className='text-[var(--theme-color)]'>Conversation</span></h2>
             <p className='text-[22px] font-semibold'>Ready to begin your digital transformation journey? We’d love to hear your goals and explore how Muggun Technologies can support your success.</p>
          </div>
          <ButtonCTA text="<span>Let’s Talk</span>" link="/contact#ContactID" styletype="growstyle large mt-[0px] sm:mt-[-100px] md:mt-[-100px] lg:mt-[-100px]" />
        </div>
    </section>
  )
}

export default StartConversation