'use client';
import Image from 'next/image';
import React, { useState, useRef} from 'react'

const Faq = () => {

const data = [
    {
        title: 'How do you ensure project transparency?',
        content: 'We use agile practices with regular check-ins, demo sessions, and dedicated project tracking tools.'
    },
    {
        title: 'Can I be involved in the development process?',
        content: 'Yes, collaboration is part of our DNA — we actively involve clients in every major decision.'
    },
    {
        title: 'How long does a typical project take?',
        content: 'Timelines depend on complexity. Most projects range from 4 to 16 weeks with clear sprints.'
    },
    {
        title: 'Do you provide post-launch support?',
        content: 'Yes, we offer maintenance, updates, and scaling support post-deployment.'
    },
    {
        title: 'What industries do you specialize in?',
        content: 'We’ve built solutions for e-commerce, finance, healthcare, education, logistics, and more.'
    },
    {
        title: 'How do you handle security and data protection?',
        content: 'Security is baked into our process — from secure coding standards to data encryption and compliance with regulations like GDPR.'
    }
    ];

    const [openIndex, setOpenIndex] = useState(null);
    const contentRefs = useRef([]);
    const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
    };

  return (
    <section className='py-12'>
       <div className="max-w-[1000px] mx-auto px-4">
            <div className='pb-15'>
                <h2 className='text-black font-bold mb-3 text-center'>Frequently Asked Questions</h2>
            </div>
            <ul className='space-y-3'>
            {data.map((item, index) => (
                <li key={index} className='rounded-[15px] overflow-hidden'>
                    <h4 onClick={() => toggle(index)} className={`flex justify-between items-center text-[18px] font-semibold relative cursor-pointer p-4 ${openIndex === index ? 'bg-[#f3f3f3]' : 'bg-[var(--light-bg)]'}`}>{item.title} <Image src="/downarrow.png" height="28" width="28" alt="arrow" className={`ml-5 ${openIndex === index ? 'rotate-180' : ''}`} /></h4>
                    {openIndex === index && (
                    <div className='px-4 py-4 bg-[var(--light-bg)]'>
                    <p className='font-semibold text-[#333333]'>{item.content}</p>
                    </div>
                    )}
                </li>
                ))}
            </ul>
        </div>
    </section>
  )
}

export default Faq