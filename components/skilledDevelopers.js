import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import ButtonCTA from './buttonCTA';

const SkilledDevelopers = () => {
  return (
    <section className='py-12'>
        <div className='pb-4 pt-4 sm:pb-1 sm:pt-2 bg-[var(--light-bg)]'>
            <div className="max-w-7xl mx-auto px-4">
                <div className='flex flex-wrap justify-between'>
                   
                    <div className='w-[calc(100%-0px)] sm:w-[calc(100%-300px)] md:w-[calc(100%-400px)] lg:w-[calc(100%-480px)] text-center sm:text-right  pt-0 sm:pt-1 md:pt-4 lg:pt-8 flex flex-col'>
                        <h3 className='text-black font-bold text-center sm:text-left mb-4'>Build Your Dream Team <span className='text-[var(--theme-color)]'>Without the Hassle</span></h3>
                        <p className='text-left mb-3'>Whether you need a single developer or a full-fledged team, we provide top-tier tech talent ready to join your project. Scale quickly, reduce hiring overhead, and get started with experts who understand your business needs.</p>
                       
                    </div>
                     <div className='w-[100%] sm:w-[300px] md:w-[400px] lg:w-[480px]'>
                        {/* <Image src="/people.png" height="200" width="500" alt="skilled developer" /> */}
                         <div className='mt-5 sm:mt-2 md:mt-auto lg:mt-auto mb-0 sm:mb-0 md:mb-2 lg:mb-9'><ButtonCTA text="<span>Request Developers</span>" link="/hire-developer" styletype="solid large" /></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default SkilledDevelopers;