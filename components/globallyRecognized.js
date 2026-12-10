import Image from 'next/image'
import React from 'react'

const GloballyRecognized = () => {
  return (
    <section className='py-12'>
        <div className="max-w-7xl mx-auto px-4">
           <h2 className='text-black font-bold mb-13'>Globally <span className='text-[var(--theme-color)]'>Recognized</span>,<br/> Award-Winning Expertise</h2>
           <div className='flex items-center justify-between'>
                <div className='p-3'>
                    <Image src="/clutch.png" height="57" width="135" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/gartner.png" height="57" width="135" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/ace.png" height="57" width="135" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/inc.png" height="57" width="135" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/it.png" height="57" width="135" alt="partner" />
                </div>
           </div>
        </div>
    </section>
  )
}

export default GloballyRecognized