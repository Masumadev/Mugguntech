import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

const BusinessesTrust = () => {
  return (
    <section className='pt-9 pb-9 sm:pt-10 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <h2 className='text-black font-bold mb-4 sm:mb-5 text-center'><span className='inline-block pr-7 border-b border-[#000000] pb-5'>Connected services. 
 <span className='text-[var(--theme-color)]'> One clearer direction.</span></span></h2>
            <p className='max-w-[650px] mx-auto text-center'>Choose the capabilities that solve today’s challenge - and connect them as your business, customers and
technology needs evolve.</p>
        </div> 
        <div className="max-w-7xl px-2 sm:px-1 mx-auto">
            <div className='flex flex-wrap justify-between mt-4'>
                <div className='p-3 sm:p-4 w-[100%] sm:w-[50%] md:w-[25%]'>
                    <Link href="" className='sm:h-[100%] h-[auto] bg-white border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] hover:shadow-lg px-5 py-5 sm:py-7 rounded-[15px] min-h-[250px] block'>
                        <Image src="/client-management.png" className='h-[50] w-[50px]' height="50" width="50" alt="partner" />
                        <h5 className='text-[15px] mb-3 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>DIGITAL EXPERIENCES</h5>
                        <p className='mb-3'>Create useful, easy-to-navigate customer and employee
experiences.
</p>
<ul className='list-disc pl-5'>
    <li>Web design and UI/UX</li>
    <li>Websites, e-commerce and web applications</li>
    <li>Mobile apps for Android and iOS
</li>
</ul>
                       
                    </Link>
                </div>
                <div className='p-3 sm:p-4 w-[100%] sm:w-[50%] md:w-[25%]'>
                    <Link href="" className='sm:h-[100%] h-[auto] bg-white border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] hover:shadow-lg px-5 py-5 sm:py-7 rounded-[15px] min-h-[250px] block'>
                        <Image src="/motherboard.png" className='h-[50] w-[50px]' height="50" width="50" alt="partner" />
                        <h5 className='text-[15px] mb-3 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>BUSINESS SYSTEMS</h5>
                        <p className='mb-3'>Make everyday work more connected, consistent and
manageable.</p>
<ul className='list-disc pl-5'>
    <li>Custom software and enterprise applications</li>
    <li>ERP, CRM and workflow automation</li>
    <li>Microsoft 365, Dynamics 365 & Power Platform</li>
</ul>
                    </Link>
                </div>
                <div className='p-3 sm:p-4 w-[100%] sm:w-[50%] md:w-[25%]'>
                    <Link href="" className='sm:h-[100%] h-[auto] bg-white border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] hover:shadow-lg px-5 py-5 sm:py-7 rounded-[15px] min-h-[250px] block'>
                        <Image src="/solutions.png" className='h-[50] w-[50px]' height="50" width="50" alt="partner" />
                        <h5 className='text-[15px] mb-3 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>TECHNOLOGY FOUNDATION</h5>
                        <p className='mb-3'>Build and maintain the environments that digital services
rely on.</p>
<ul className='list-disc pl-5'>
    <li>Cloud planning, migration and operations</li>
    <li>DevOps, deployment and backup planning</li>
    <li>Cybersecurity reviews and risk reduction</li>
</ul>
                    </Link>
                </div>
                <div className='p-3 sm:p-4 w-[100%] sm:w-[50%] md:w-[25%]'>
                    <Link href="" className='sm:h-[100%] h-[auto] bg-white border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] hover:shadow-lg px-5 py-5 sm:py-7 rounded-[15px] min-h-[250px] block'>
                        <Image src="/expertise.png" className='h-[50] w-[50px]' height="50" width="50" alt="partner" />
                        <h5 className='text-[15px] mb-3 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>BRAND & DIGITAL GROWTH</h5>
                        <p className='mb-3'>Help businesses communicate clearly and reach the right
audience.</p>
                       <ul className='list-disc pl-5'>
                        <li>Brand strategy and visual identity</li>
                        <li>SEO, paid campaigns and social media</li>
                        <li>Content, reputation and performance reporting</li>
                       </ul>
                    </Link>
                </div>
               
            </div>
        </div>
    </section>
  )
}

export default BusinessesTrust;