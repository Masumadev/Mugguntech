"use client";
import React, { useState } from 'react'
import StartConversation from '@/components/startConversation'
import Link from 'next/link';
import workData from '../db/ourwork';
import Image from 'next/image';

const Page = () => {

    const tags = ["All", ...new Set(workData.flatMap((item) => item.tag))];
    const [activeTag, setActiveTag] = useState("All");
    const [visibleCount, setVisibleCount] = useState(4);
    const filteredData = activeTag === "All"
      ? workData
      : workData.filter((item) => item.tag.includes(activeTag));
    const handleLoadMore = () => {
      setVisibleCount((prev) => prev + 4);
    };


  return (
    <>
    <section className='pt-40 sm:pt-45 pb-15 text-center'>
        <div className='mb-5 sm:mb-8 afterline flex items-center pl-4'>
            <h1 className='text-black font-bold grow-1 text-right'>Our <span className='text-[var(--theme-color)]'>Work</span></h1>
            <div className="linedrow"></div>
        </div>
        <div className='max-w-[1000px] mx-auto p-4'>
          <h5 className='font-semibold text-[20px] mb-5'>Our Expertise in Action</h5>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
        </div>
    </section>
    <section className='py-6 rounded-[15px] bg-white shadow-[0_0_10px_1px_rgba(204,204,204,0.5)]'>
        <div className="max-w-7xl mx-auto px-4">
           <h2 className='text-[23px] text-center lg:text-[25px] text-black font-bold'>How can we <span className='text-[var(--theme-color)]'>transform</span> your business?</h2>
        </div>
    </section>
    <section className='pt-14 pb-12 sm:pt-16 sm:pb-20'>
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex max-w-[1000px] mx-auto flex-wrap gap-4 sm:gap-8 mb-10 justify-center pb-6 sm:pb-10">
                {tags.map((tag) => (
                <button
                    key={tag}
                    onClick={() => { setActiveTag(tag); setVisibleCount(4); }}
                    className={`px-5 sm:px-8 py-3 cursor-pointer min-w-[100px] text-center rounded-full text-[16px] font-semibold shadow-md ${
                    activeTag === tag ? "bg-black text-white" : "bg-white text-black"
                    }`}
                    >
                    {tag}
                </button>
                ))}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 sm:gap-x-10 md:gap-x-20 lg:gap-x-40 justify-between">
                {filteredData.slice(0, visibleCount).map((item, index) => (
                <div  key={item.id} className={`group rounded-[15px] self-start shadow-sm max-w-[600px] w-[100%] overflow-hidden bg-[var(--theme-color)] ${index % 2 === 0 ? 'mt-0' : 'mt-0 sm:mt-20'}`}>
                    <Link href={`/ourwork/${item.slug}`} className='block'>
                        <Image src={item.image} alt={item.title} height="300" width="600" />
                    </Link>
                    <Link href={`/ourwork/${item.slug}`} className='block pt-4 pb-6 px-5 bg-[#F8F9FA] rounded-tr-[70px] relative'>
                        <h3 className="text-[20px] font-semibold mb-2">{item.title}</h3>
                        <p>{item.text}</p>
                        <span className='flex justify-center items-center top-full absolute group-hover:top-0 transition-all duration-500 left-0 right-0 bottom-0 bg-[var(--theme-color)] text-center text-[20px] text-[#ffffff]'>Read More</span>
                    </Link>
                </div>
                ))}
            </div>

            {/* Load More */}
            {visibleCount < filteredData.length && (
                <div className="mt-20 text-center">
                <button
                    onClick={handleLoadMore}
                    className="ctadefault solid large"
                >
                    <span>Load More</span>
                </button>
                </div>
            )}
        </div>
    </section>

    <StartConversation />
    </>
  )
}

export default Page