"use client";
import Image from 'next/image';
import React from 'react'

const AboutDetails = () => {
  return (
        <section className='pt-6 sm:pt-6 pb-6 sm:pb-16'>
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-wrap items-center">
                    <div className="w-[100%] sm:w-[45%] py-2 pr-0 sm:pr-5 lg:pr-8 mb-5 sm:mb-0">
                        <div className='mb-10'>
                            <h3 className='text-black font-bold mb-10'>Who we 
 <span className="text-[var(--theme-color)]"> are</span></h3>
                            <p className='max-w-[480px] mb-6'>Muggun Technologies is a Noida-based technology company working with startups, small businesses and
growing organisations. We help clients make informed technology decisions and turn business
requirements into practical digital solutions.</p>

<p>Our work spans the full journey: understanding a requirement, shaping the user experience, developing
websites and applications, connecting business systems, supporting cloud and security needs, enabling
Microsoft tools, and strengthening brand and digital presence. Clients can engage us for a focused assignment
or combine capabilities into a broader programme.</p>
                        </div>
                    </div>
                    <div className="w-[100%] sm:w-[55%]">
                        
                        <div className=''>
                            <h3 className='text-black font-bold mb-10'>Our Mission and Vision
</h3>
                            <ul className='space-y-6'>
                                <li className='flex'><Image src="/Collect.png" className='mr-2 h-[30px] w-[38px]' height="32" width="38" alt="icon" /><p><strong>OUR MISSION – </strong>Help businesses work smarter and build lasting value
through useful, well-considered technology.
systems and the challenge to be solved.</p></li>
                    
                                <li className='flex'><Image src="/Collect.png" className='mr-2 h-[30px] w-[38px]' height="32" width="38" alt="icon" /><p><strong>OUR VISION – </strong>Become a trusted technology partner recognised for
practical ideas, quality work and a focus on customer
success.
</p></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutDetails;