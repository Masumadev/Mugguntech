'use client';
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import StartConversation from '@/components/startConversation';
import Image from 'next/image';
import ButtonCTA from '@/components/buttonCTA';
import GlobalExpertise from '@/components/globalExpertise';
import Link from 'next/link';
import Accordion from '@/components/accordion';

const Page = () => {
    const slides = [
        {
            name: 'Akshay kumar singh', 
            degnation: 'CEO',
            text: `Informaze delivered exceptional developers who became true extensions of our team. Their rigorous vetting process saved us months of recruitment headaches`,
        },
      ];

      const data = [ 
                {
                    namedata: 'How long does it take to develop an Android app?',
                    detail: `Depending on complexity, 4 to 12 weeks on average.`,
                },
                {
                    namedata: 'Can you build apps for both phones and tablets?',
                    detail: `Yes, our designs are fully responsive and support multiple screen sizes.`,
                },
                {
                    namedata: 'Will I get app maintenance after launch?',
                    detail: `Absolutely. We offer ongoing support & upgrades.`,
                },
                {
                    namedata: 'Can you improve my existing Android app',
                    detail: `Yes, we provide code audit, redesign, and enhancement services.`,
                },
                {
                    namedata: 'What about app publishing?',
                    detail: `We handle Play Store submission and optimization for you.`,
                }
            ];

  return (
    <>

    
        <section className='pt-50 sm:pt-65 pb-30 sm:pb-40 min-h-[100vh]' style={{ backgroundImage: "url('/how-we-work.png')", backgroundPosition: "center",backgroundRepeat: "no-repeat",backgroundSize: "cover"}}>
           <div className="max-w-7xl mx-auto px-4 text-center">
                <div className='mb-12'>
                    <h1 className='text-[35px] text-black font-bold mb-8'>How <span className='text-[var(--theme-color)]'> We Define  </span> 
Your Project Scope</h1>
                    <p className='text-[19px] max-w-[900px] font-bold mx-auto mb-4'>Clear steps. Shared decisions. A defined
scope.</p>
                    <p className='text-[18px] max-w-[600px] mx-auto'>A collaborative delivery process helps everyone understand what is being built, why it matters and what is
expected at each stage.</p>
                </div>
                <ButtonCTA text="<span>Get in touch</span>" link="/contact#ContactID" styletype="secondry large" target="" /> 
           </div>
        </section>
         <section className='pt-12 pb-9 sm:pt-13 sm:pb-13'>
            <div className="max-w-7xl mx-auto px-4">
                <h2 className='text-black font-bold mb-5 sm:mb-6 text-center'>Our Project Journey</h2>
            </div> 
            <div className="max-w-6xl mx-auto px-4 pt-9">
                <div className="flex flex-wrap mb-10 sm:mb-16 relative">
                    <div className="flex flex-col items-center relative w-[20%] sm:order-2 bg-white pt-2">
                        <div className="text-center">
                        <p className="text-gray-400 text-xs">STEP</p>
                        <p className="text-[20px] sm:text-[30px] font-bold text-[var(--theme-color)]">01</p>
                        </div>
                        <div className="w-[2px] h-full bg-dotted-line absolute top-16 bottom-0"></div>
                    </div>  
                    <div className="w-[80%] sm:w-[40%] sm:text-right sm:order-1">
                        <h3 className="text-[var(--theme-color)] font-bold text-[25px] mb-5">Discover</h3>
                        <p className='sm:text-[20px]'>Discuss your business, customers, current
systems and the challenge to solve.</p>
                        <p className='sm:text-[20px]'>Agree objectives,
scope, priorities and success criteria.
</p>
                    </div>              
                    <div className="w-[40%] sm:order-3"></div> 
                </div>
                <div className="flex flex-wrap mb-10 sm:mb-16 relative">
                    <div className="sm:w-[40%]"></div>
                    <div className="flex flex-col items-center relative w-[20%] bg-white pt-2">
                        <div className="text-center">
                        <p className="text-gray-400 text-xs">STEP</p>
                        <p className="text-[20px] sm:text-[30px] font-bold text-[var(--theme-color)]">02</p>
                        </div>
                        <div className="w-[2px] h-full bg-dotted-line absolute top-16 bottom-0"></div>
                    </div>
                    <div className="w-[80%] sm:w-[40%] text-left">
                        <h2 className="text-[var(--theme-color)] font-bold text-[25px] mb-5">Design</h2>
                        <p className='sm:text-[20px]'>Develop the proposed structure, user flows,
layouts or prototypes. </p>
                        <p className='sm:text-[20px]'> Review the approach and
incorporate feedback before development.</p>
                    </div>
                </div>
                <div className="flex flex-wrap relative">
                    <div className="flex flex-col items-center relative w-[20%] sm:order-2 bg-white pt-2">
                        <div className="text-center">
                        <p className="text-gray-400 text-xs">STEP</p>
                        <p className="text-[20px] sm:text-[30px] font-bold text-[var(--theme-color)]">03</p>
                        </div>
                        <div className="w-[2px] h-[60%] bg-dotted-line absolute top-16 bottom-0"></div>
                    </div> 
                    <div className="w-[80%] sm:w-[40%] sm:text-right sm:order-1">
                        <h2 className="text-[var(--theme-color)] font-bold text-[25px] mb-5">Build</h2>
                        <p className='sm:text-[20px]'>Develop the agreed solution, connect required
services and share progress through planned updates and
demonstrations.
</p>
                    </div>            
                    <div className="w-[40%] sm:order-3"></div>
                </div>
                <div className="flex flex-wrap mb-10 sm:mb-16 relative">
                    <div className="sm:w-[40%]"></div>
                    <div className="flex flex-col items-center relative w-[20%] bg-white pt-2">
                        <div className="text-center">
                        <p className="text-gray-400 text-xs">STEP</p>
                        <p className="text-[20px] sm:text-[30px] font-bold text-[var(--theme-color)]">04</p>
                        </div>
                        <div className="w-[2px] h-full bg-dotted-line absolute top-16 bottom-0"></div>
                    </div>
                    <div className="w-[80%] sm:w-[40%] text-left">
                        <h2 className="text-[var(--theme-color)] font-bold text-[25px] mb-5">Test</h2>
                        <p className='sm:text-[20px]'>Review features, devices, browsers, performance,
security and usability. Provide an opportunity for the client
team to review the product.
</p>
                    </div>
                </div>
                <div className="flex flex-wrap relative">
                    <div className="flex flex-col items-center relative w-[20%] sm:order-2 bg-white pt-2">
                        <div className="text-center">
                        <p className="text-gray-400 text-xs">STEP</p>
                        <p className="text-[20px] sm:text-[30px] font-bold text-[var(--theme-color)]">05</p>
                        </div>
                    </div>
                    <div className="w-[80%] sm:w-[40%] sm:text-right sm:order-1">
                        <h2 className="text-[var(--theme-color)] font-bold text-[25px] mb-5">Launch & improve</h2>
                        <p className='sm:text-[20px]'>Support release and handover, then
agree the monitoring, updates, maintenance and
improvement activities required.</p>
                    </div>
                    <div className="w-[40%] sm:order-3"></div>
                </div>
            </div>
        </section>
        <section className='pt-12 pb-9 sm:pt-13 sm:pb-13'>
            <div className="max-w-7xl mx-auto px-4">
                <h2 className='text-black font-bold mb-5 sm:mb-6 text-center'>Engagement 
 <span className='text-[var(--theme-color)]'> Models </span> </h2>
            </div> 
            <div className="max-w-7xl px-2 sm:px-0 mx-auto">
                <div className='flex flex-wrap justify-center lg:justify-between mt-4'>
                    <Link href="" className='block p-3 md:p-4 lg:p-6 w-[50%] md:w-[33%] lg:w-[25%]'>
                        <div className='border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] text-center h-[100%] bg-[#F8F9FA] hover:shadow-lg px-3 py-3 sm:py-5 md:py-6 rounded-[15px] min-h-[100px]'>
                            <Image src="/p1.png" className='h-[60] w-[60px] mx-auto' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] sm:text-[16px] md:text-[18px] lg:text-[18px] mt-3 font-semibold'>Fixed-scope Project
</h5>
<p className='text-[16px] sm:text-[17px] md:text-[18px] lg:text-[18px] mt-2'>The work, timeline and price are agreed in advance.
Suitable when requirements and deliverables are clear.
Milestones and payments are agreed, and changes are
managed through discussion.</p>
                        </div>
                    </Link>
                    <Link href="" className='block p-3 md:p-4 lg:p-6 w-[50%] md:w-[33%] lg:w-[25%]'>
                        <div className='border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] text-center h-[100%] bg-[#F8F9FA] hover:shadow-lg px-3 py-3 sm:py-5 md:py-6 rounded-[15px] min-h-[100px]'>
                            <Image src="/p2.png" className='h-[60] w-[60px] mx-auto' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] sm:text-[16px] md:text-[18px] lg:text-[18px] mt-3 font-semibold'>TIME & MATERIAL</h5>
                            <p className='text-[16px] sm:text-[17px] md:text-[18px] lg:text-[18px] mt-2'>Payment is based on the time and effort used. Suitable
when priorities may evolve. Progress and time are
reported so priorities can be reviewed regularly.

Suitable for projects with evolving requirements.
Flexible and transparent pricing model.</p>
                        </div>
                    </Link>
                    <Link href="" className='block p-3 md:p-4 lg:p-6 w-[50%] md:w-[33%] lg:w-[25%]'>
                        <div className='border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] text-center h-[100%] bg-[#F8F9FA] hover:shadow-lg px-3 py-3 sm:py-5 md:py-6 rounded-[15px] min-h-[100px]'>
                            <Image src="/p3.png" className='h-[60] w-[60px] mx-auto' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] sm:text-[16px] md:text-[18px] lg:text-[18px] mt-3 font-semibold'>Dedicated Team</h5>
                            <p className='text-[16px] sm:text-[17px] md:text-[18px] lg:text-[18px] mt-2'>A team supports the product or business roadmap over
an agreed period, with communication and team size
planned around the work.
Ideal for long-term collaborations and complex projects.
Guaranteed availability and consistent communication.</p>
                        </div>
                    </Link>
                    <Link href="" className='block p-3 md:p-4 lg:p-6 w-[50%] md:w-[33%] lg:w-[25%]'>
                        <div className='border-1 border-[var(--border-light)] hover:border-[var(--theme-color)] text-center h-[100%] bg-[#F8F9FA] hover:shadow-lg px-3 py-3 sm:py-5 md:py-6 rounded-[15px] min-h-[100px]'>
                            <Image src="/p4.png" className='h-[60] w-[60px] mx-auto' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] sm:text-[16px] md:text-[18px] lg:text-[18px] mt-3 font-semibold'>Support & Maintenance</h5>
                            <p className='text-[16px] sm:text-[17px] md:text-[18px] lg:text-[18px] mt-2'>A recurring arrangement for an existing website, app or
cloud environment. It may include monitoring, updates,
bug fixes, backups and planned improvements.</p>
                        </div>
                    </Link>
                  
                </div>
            </div>
        </section>

        <section className='py-12'>
           <div className="max-w-7xl mx-auto px-4">
                <div className="mb-12"><h1 className="text-[35px] text-black font-bold mb-8">Quality, <span className="text-[var(--theme-color)]"> Security, </span>Ownership & Support</h1>
                <p className="text-[18px]">Testing and review are built into delivery. Secure coding, access controls, HTTPS and dependency updates are considered
where relevant. Privacy, data handling, confidentiality, intellectual-property ownership and handover terms are documented
in the project agreement. After launch, agreed support may cover monitoring, patches, bug fixes, troubleshooting, backups,
recovery planning, new features and performance reporting. Response arrangements and support hours are defined for
each project.</p></div>
            </div>
        </section>
       
        {/* <section className='py-12'>
           <div className="max-w-[1000px] mx-auto px-4">
                {data.length > 0 && (
                <ul className='space-y-3'>
                   <Accordion data={data} />
                </ul>)}
            </div>
        </section> */}
        <GlobalExpertise />
        {/* <StartConversation /> */}
    </>
  )
}

export default Page;
