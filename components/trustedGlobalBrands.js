import Image from 'next/image'
import React from 'react'

const TrustedGlobalBrands = () => {
  return (
    <section className='py-12'>
        <div className="max-w-7xl mx-auto px-4">
           <h2 className='text-black text-center font-bold mb-13'>Trusted by <span className='text-[var(--theme-color)]'>Global</span> Brands</h2>
           <div className='flex flex-wrap items-center'>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/microsoft.png" height="64" width="150" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/adobe.png" height="64" width="150" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/sofify.png" height="64" width="150" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/contentful.png" height="64" width="150" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/bigcommerce.png" height="64" width="150" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/clutch.png" height="57" width="135" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/gartner.png" height="57" width="135" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/ace.png" height="57" width="135" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/inc.png" height="57" width="135" alt="partner" className="mx-auto" />
                </div>
                <div className='px-3 py-5 w-[33.333%] sm:w-[25%] md:w-[20%]'>
                    <Image src="/it.png" height="57" width="135" alt="partner" className="mx-auto" />
                </div>
           </div>
        </div>
    </section>
  )
}

export default TrustedGlobalBrands