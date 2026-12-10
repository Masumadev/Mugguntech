import Image from 'next/image'
import React from 'react'

const TransformingBusinesses = () => {
  return (
    <section className='pt-12 pb-3 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='mb-15'>
                <h2 className='text-black mb-6 font-bold text-center'>Transforming Businesses Across Industries</h2>
                <p className='text-center'>We serve clients from diverse domains:</p>
            </div>
            <div className='flex flex-wrap items-center justify-around sm:justify-around md:justify-between'>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] rounded-[10px] w-[100px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                       <Image src="/e-commerce.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className='text-[14px] md:text-[15px] lg:text-[16px] mt-7 font-semibold'>E-<br/>Commerce</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] rounded-[10px] w-[100px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/healthcare.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className='text-[14px] md:text-[15px] lg:text-[16px] mt-7 font-semibold'>Health <br/>care</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] rounded-[10px] w-[100px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/finance-banking.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className='text-[14px] md:text-[15px] lg:text-[16px] mt-7 font-semibold'>Finance <br/>& Banking</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] rounded-[10px] w-[100px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/retail-fmcg.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className="text-[14px] md:text-[15px] lg:text-[16px] mt-7 font-semibold">Retail <br/>& FMCG</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] rounded-[10px] w-[100px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/supply-chain.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className="text-[14px] md:text-[15px] lg:text-[16px] mt-7 font-semibold">Logistics & Supply <br/>Chain</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] rounded-[10px] w-[100px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/e-learning.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className="text-[14px] md:text-[15px] lg:text-[16px] mt-7 font-semibold">EdTech <br/>& eLearning</h5>
                </div>
                <div className='w-[50%] sm:w-[auto] max-w-[50%] sm:max-w-[25%] text-center sm:px-1 sm:py-3 md:py-1 md:px-1 mb-9 sm:mb-0'>
                    <div className='flex items-center justify-center mx-auto p-3 h-[100px] rounded-[10px] w-[100px] bg-[linear-gradient(to_bottom,_#ffffff,_#F1F1F1)]'>
                    <Image src="/manufacturing.svg" className='mx-auto' height="65" width="65" alt="partner" />
                    </div>
                    <h5 className="text-[14px] md:text-[15px] lg:text-[16px] mt-7 font-semibold">Manufacturing <br/>& Automation</h5>
                </div>
            </div>
        </div>
    </section>
  )
}

export default TransformingBusinesses