'use client';
import React, { useRef, useState } from 'react'

const OurProcess = () => {

    const data = [
        {
            title: `Discovery & Consultation`,
            content: `We start with a conversation — to understand your business goals, challenges, and the problem you’re trying to solve. This helps us align on expectations from day one.`
        },
        {
            title: `Planning & Proposal`,
            content: `Based on your needs, we outline a tailored plan: project scope, timeline, team structure, and cost estimates — no surprises later.`
        },
        {
            title: `Design & Prototyping`,
            content: `Our design team creates wireframes and interactive prototypes so you can visualize the user experience before we start building.`
        },
        {
            title: `Development (Agile Approach)`,
            content: `We break the project into sprints and build incrementally. You get regular updates, working demos, and full visibility into progress.`
        },
        {
            title: `Testing & QA`,
            content: `We run thorough testing at every stage — from unit tests to real-world scenarios — ensuring your product is stable, secure, and performs as expected.`
        },
        {
            title: `Launch & Deployment`,
            content: `Once everything’s polished, we help you go live — whether it's deploying to cloud, app stores, or your internal environment.`
        },
        {
            title: `Post-Launch Support`,
            content: `Our job doesn’t end at launch. We stay available for updates, bug fixes, and scaling — whatever you need to keep moving forward.`
        }
      ];
    
      const [openIndex, setOpenIndex] = useState(null);
      const contentRefs = useRef([]);
    
      const toggle = (index) => {
        //setOpenIndex(index === openIndex ? null : index);
        setOpenIndex(prev => (prev === index ? null : index));
      };

  return (
    <section className='py-6'>
       <div className="max-w-7xl mx-auto px-4">
        <div className="bg-[var(--light-bg)] px-6 pt-7 pb-15">
            <div className='mb-9'>
                <h2 className='text-black font-bold mb-3'>Our <span className='text-[var(--theme-color)]'>Process</span></h2>
                <p className='text-[19px] font-semibold'>We believe great software comes from great collaboration. Here's how we typically work with our <br className='hidden sm:block' /> clients — clear, step-by-step, and designed to keep you in the loop</p>
            </div>
            <ul className='space-y-5'>
            {data.map((item, index) => {
                const isOpen = openIndex === index;
                return(
                <li key={index}>
                    <h4 onClick={() => toggle(index)} className='text-[18px] font-semibold relative px-10 bakimg-arrow cursor-pointer hover:text-[var(--theme-color)]' data-type={openIndex === index ? 'active' : 'hide'}>{item.title}</h4>
                    <div className='transition-max-height overflow-hidden' ref={el => contentRefs.current[index] = el} style={{ maxHeight: isOpen ? `${contentRefs.current[index]?.scrollHeight}px` : '0px', }}>
                        <div className='px-10 pt-4 pb-2 '>
                            <p className='font-semibold text-[#6e6e6e]'>{item.content}</p>
                        </div>
                    </div>
                </li>
                )}
                )}
            </ul>
        </div>
        </div>
    </section>
  )
}

export default OurProcess