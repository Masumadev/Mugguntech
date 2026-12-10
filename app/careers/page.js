import React from 'react'
import StartConversation from '@/components/startConversation'
import Link from 'next/link';
import careerData from '../db/career';

const Page = () => {


  return (
    <>
    <section className='pt-35 sm:pt-45 pb-15 text-center'>
        <div className='mb-5 sm:mb-8 afterline flex items-center pl-4'>
            <h1 className='text-black font-bold grow-1 text-right'>Careers</h1>
            <div className="linedrow"></div>
        </div>
        <div className='max-w-[1000px] mx-auto p-4'>
          <h5 className='font-semibold text-[20px] mb-5'>Join Our Team and Shape the Future</h5>
          <p>At Muggun Technologies, we're building more than just products—we're building a culture of innovation, collaboration, and growth. We're always on the lookout for passionate, driven individuals who want to make an impact. Whether you're a creative thinker, a tech wizard, or a strategic mind, there's a place for you here.</p>
        </div>
    </section>
    <section className='pt-10 pb-12 sm:pt-16 sm:pb-20'>
        <div className="max-w-7xl mx-auto px-4 pb-8">
            <div className='max-w-[767px]'>
                <h4 className='font-bold mb-6'>Find Your Dream Job</h4>
                <input type="text" name="name" placeholder="Full Name" className="px-4 py-3 mb-6 w-full border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none"/>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4">
            <h4 className='font-bold mb-9'>50 Jobs</h4>
            <ul className='space-y-6 max-w-[767px]'>
                {careerData && careerData.map((item, index) => (
                <li key={index} className='bg-[#F8F9FA] p-4 rounded-[10px]'>
                    <Link href={`/careers/${item.slug}`}>
                        <label className='text-[#21212180] block mb-3'>{item.Skill}</label>
                        <h5 className='font-bold mb-3'>{item.title} ({item.Skill})</h5>
                        <p className='mb-1'><strong>Skills:</strong> {item.Skills}</p>
                        <div className='addfaterspan' dangerouslySetInnerHTML={{ __html: `<strong>Locations:</strong> ${item.Locations}` }} />
                    </Link>
                </li>
                ))}
            </ul>
        </div>
    </section>

    <StartConversation />
    </>
  )
}

export default Page