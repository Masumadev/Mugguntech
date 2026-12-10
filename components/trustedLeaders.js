import Image from 'next/image';
import React from 'react'

const RrustedLeaders = () => {
  return (
    <section className='py-12 bg-[var(--theme-color)]'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='mb-12'>
                <h3 className='text-white font-bold mb-2'>Trusted by Industry Leaders</h3>
                <p className="text-white">Our track record speaks for itself. We’ve built lasting partnerships with top companies, delivering outstanding results<br/> that drive success. Their trust is a testament to our commitment to excellence, innovation, and reliability.</p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-5 sm:gap-10 lg:gap-10'>
                <div className='relative'>
                    <span className="absolute top-0 right-0 w-[20px] h-[20px] bg-white rounded-full"></span>
                    <div className='bg-white px-6 py-5 min-h-[200px] sm:min-h-[300px] rounded-[10px] rounded-tr-[90px]'>
                        <div className='mb-5'>
                            <Image src="/amazon.png" alt="serv" height="51" width="120" />
                        </div>
                        <p>Our clients’ success is the best measure of our expertise. Over the years, we’ve built a reputation for delivering exceptional results and fostering long-term partnerships with industry -leading companies.</p>
                    </div>
                </div>
                <div className='relative'>
                    <span className="absolute top-0 right-0 w-[20px] h-[20px] bg-white rounded-full"></span>
                    <div className='bg-white px-6 py-5 min-h-[200px] sm:min-h-[300px] rounded-[10px] rounded-tr-[90px]'>
                        <div className='mb-5'>
                            <Image src="/netflix.png" alt="serv" height="51" width="120"  />
                        </div>
                        <p>Our clients’ success is the best measure of our expertise. Over the years, we’ve built a reputation for delivering exceptional results and fostering long-term partnerships with industry -leading companies.</p>
                    </div>
                </div>
                <div className='relative'>
                    <span className="absolute top-0 right-0 w-[20px] h-[20px] bg-white rounded-full"></span>
                    <div className='bg-white px-6 py-5 min-h-[200px] sm:min-h-[300px] rounded-[10px] rounded-tr-[90px]'>
                        <div className='mb-5'>
                            <Image src="/spacex.png" alt="serv" height="51" width="120" />
                        </div>
                        <p>Our clients’ success is the best measure of our expertise. Over the years, we’ve built a reputation for delivering exceptional results and fostering long-term partnerships with industry -leading companies.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default RrustedLeaders;