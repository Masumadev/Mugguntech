import Image from 'next/image'
import React from 'react'

const DrivingPartners = () => {
  return (
    <section className='py-12'>
        <div className="max-w-7xl mx-auto px-4">
           <h2 className='text-black font-bold mb-13'>Driving Innovation with <br className='hidden sm:block'/>Leading <span className='text-[var(--theme-color)]'>Technology</span> Partners</h2>
           <div className='flex items-center justify-between'>
                <div className='p-3'>
                    <Image src="/microsoft.png" height="64" width="150" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/adobe.png" height="64" width="150" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/sofify.png" height="64" width="150" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/contentful.png" height="64" width="150" alt="partner" />
                </div>
                <div className='p-3'>
                    <Image src="/bigcommerce.png" height="64" width="150" alt="partner" />
                </div>
           </div>
        </div>
    </section>
  )
}

export default DrivingPartners