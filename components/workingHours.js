"use client";
import React, { useState } from 'react'
import dynamic from 'next/dynamic';
import ScrollFadeIn from './ScrollFadeIn';

const AnalogClock = dynamic(() => import('./analogClockWidget'), {
  ssr: false,
});

const WorkingHours = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timezones = [
    { 
      label: 'USA',
      content: [
        {
          clc: <AnalogClock city="India" timezone="Asia/Kolkata" />,
        },
        {
          clc: <AnalogClock city="USA" timezone="America/Chicago"  />,
        },
      ]
    },
    {
      label: "New York",
      content: [
        {
          clc: <AnalogClock city="India" timezone="Asia/Kolkata" />,
        },
        {
          clc: <AnalogClock city="New York" timezone="America/New_York" />,
        },
      ]
    },
    {
      label: "China",
      content: [
        {
          clc: <AnalogClock city="India" timezone="Asia/Kolkata" />,
        },
        {
          clc: <AnalogClock city="China" timezone="Asia/Shanghai" />,
        },
      ]
    },
    {
      label: "Los Angeles",
      content: [
        {
          clc: <AnalogClock city="India" timezone="Asia/Kolkata" />,
        },
        {
          clc: <AnalogClock city="Los Angeles" timezone="America/Los_Angeles" />,
        },
      ]
    },
    {
      label: "London",
      content: [
        {
          clc: <AnalogClock city="India" timezone="Asia/Kolkata" />,
        },
        {
          clc: <AnalogClock city="London" timezone="Europe/London" />,
        },
      ]
    }
  ];

  return (
        <section className='pt-6 sm:pt-12 pb-6 sm:pb-12 overflow-hidden relative'>
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-wrap items-center">
                    <ScrollFadeIn as="div" direction="right" delay={0.2} className="w-[100%] sm:w-[35%] py-2 pr-0 sm:pr-5 lg:pr-8 mb-5 sm:mb-0">
                        <h3 className='text-black font-bold mb-2'>Aligned with Your <span className='text-[var(--theme-color)]'>Time Zone</span></h3>
                        <p><b>We operate across time zones to stay in sync with our clients worldwide. From North America to Asia-Pacific, our team is always accessible when you need us.</b> If you have a question or need support, we’re just a message away either its day or night.</p>
                    </ScrollFadeIn>
                    <ScrollFadeIn as="div" direction="left" delay={0.2} className="w-[100%] sm:w-[65%] pl-0 sm:pl-2 md:pl-10 lg:pl-40">
                        <div className='scroll-hideover mb-4 '>
                            <div className='flex justify-between bg-[var(--light-bg)] rounded-[20px] px-3 sm:px-2 overflow-x-scroll whitespace-nowrap [&::-webkit-scrollbar]:hidden -ms-overflow-style:none scrollbar-width:none'>
                              {timezones.map((zone, index) => (
                                <button
                                  key={index}
                                  onClick={() => setActiveIndex(index)}
                                  className={`py-3 text-[15px] md:text-[16px] lg:text-[17px] px-2 md:px-2 lg:px-4 font-semibold cursor-pointer whitespace-nowrap ${activeIndex === index ? "text-[var(--theme-color)]" : "text-[#212121CC]"}`}
                                >
                                  {zone.label}
                                </button>
                              ))}
                            </div>
                        </div>
                        <div className='flex bg-[var(--light-bg)] rounded-[10px] py-4'>
                        {timezones && timezones[activeIndex].content.map((item, idx) => (
                          <div key={idx} className="w-[50%] p-3" ins={idx} >
                              <div className="text-center mx-auto">
                                  {item.clc}
                              </div>
                          </div>
                        ))}
                        </div>
                    </ScrollFadeIn>
                </div>
            </div>
        </section>
    )
}

export default WorkingHours;