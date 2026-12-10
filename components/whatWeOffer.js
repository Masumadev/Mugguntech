"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const WhatWeOffer = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
      { 
        label: "Web Development", 
        content: {
            logo: '/web_1.svg',
            title: 'Web Development',
            subtitle: '',
            text: `SEO-optimized, secure, and scalable websites using <strong>React, Next.js, Node.js, TypeScript, MongoDB.</strong>`,
            stack: ``,
            link: ``,
          }
      },
      { 
        label: "Mobile Development",
        content: {
            logo: '/appstor_1.svg',
            title: 'Mobile Development',
            subtitle: '',
            text: `Native and cross-platform mobile apps designed for speed, engagement, and ROI.`,
            stack: ``,
            link: ``,
          }
      },
      { 
        label: "AI & ML Solutions",
        content: {
            logo: '/intelligent-person.svg',
            title: 'AI & ML Solutions',
            subtitle: '',
            text: `From intelligent automation to generative AI and predictive models — we bring future-forward AI to your business.`,
            stack: ``,
            link: ``,
          }
      },
      { 
        label: "E-commerce",
        content: {
            logo: '/ecommerce-1.svg',
            title: 'E-commerce',
            subtitle: '',
            text: `Fully customized, secure shopping experiences to boost engagement and sales.`,
            stack: ``,
            link: ``,
          }
      },
      { 
        label: "RPA (Robotic Process Automation)",
        content: {
            logo: '/intelligent-person.svg',
            title: 'RPA ( Robotic Process Automation )',
            subtitle: '',
            text: `Streamline repetitive tasks and improve accuracy with tailored RPA workflows.`,
            stack: ``,
            link: ``,
          }
      },
      { 
        label: "CMS Development",
        content: {
            logo: '/datascience.svg',
            title: 'CMS Development',
            subtitle: '',
            text: `Manage content with ease using powerful and intuitive CMS platforms like WordPress, Strapi, and custom-built solutions.`,
            stack: ``,
            link: ``,
          }
      },
    ];
    return (
        <section className='py-12'>
            <div className="max-w-7xl mx-auto px-4">
                <div className='mb-6 sm:mb-12'>
                    <h3 className='text-black font-bold mb-3'>What We Offer – Deep Dive into Our Services</h3>
                    <p className="font-semibold">We deliver reliable, scalable, and innovative solutions:</p>
                </div>
                <div className="flex flex-wrap bg-[ffffff] rounded-[15px] p-2 sm:p-7 shadow-[0_0_17px_4px_rgba(204,204,204,0.5)]">
                    <div className="w-[100%] sm:w-[25%] mb-0 sm:mb-4 scroll-hideover dskhideshadow">
                        <div className="flex sm:block overflow-x-scroll whitespace-nowrap sm:whitespace-normal [&::-webkit-scrollbar]:hidden -ms-overflow-style:none scrollbar-width:none bg-[var(--light-bg)] sm:bg-transparent">
                            {tabs.map((tab, index) => (
                                <div className="mb-1" key={index}>
                                    <button 
                                        onClick={() => setActiveTab(index)}
                                        className={`mr-2 sm:mr-0 ml-2 sm:ml-0 py-2 pr-0 font-semibold cursor-pointer text-left hover:text-[#007BFF] ${activeTab === index ? "text-[#007BFF]" : "text-black"}`}
                                        >
                                        {tab.label}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="w-[100%] sm:w-[75%] pl-0 sm:pl-4 md:pl-20 lg:pl-25 mt-2 sm:mt-0">
                    {[tabs[activeTab].content].map((item, idx) => (
                        <div key={idx} className="bg-[linear-gradient(to_bottom,_#ffffff,_#F8F9FA)] p-3 sm:p-6 md:p-10 rounded-[10px]">
                            <div className="flex flex-wrap mb-5 sm:mb-7 items-center">
                                <Image src={item.logo} alt={item.title} height={200} width={250} className="w-15 sm:w-20 h-15 sm:h-20 object-contain" />
                                <span className="text-[17px] md:text-[20px] ml-3 sm:ml-8 font-semibold">{item.title}</span>
                            </div>
                            <h5 className="text-[17px] md:text-[20px] font-semibold mb-5 sm:mb-9">{item.subtitle}</h5>
                            <p dangerouslySetInnerHTML={{ __html: item.text }} />
                            <div className="mt-5 sm:mt-10" dangerouslySetInnerHTML={{ __html:item.stack}} />
                            <p className="text-right mt-4 sm:mt-0"><Link href={item.link} className="text-[#007BFF]">Explore More →</Link></p>
                        </div>
                    ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhatWeOffer