'use client';
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import StartConversation from '@/components/startConversation';
import OurClients from '@/components/ourClients';
import TechStack from '@/components/techStack';
import Image from 'next/image';
import ButtonCTA from '@/components/buttonCTA';

const Page = () => {
    const slides = [
        {
            name: 'Akshay kumar singh', 
            degnation: 'CEO',
            text: `“Infomaze is the best technology partner any business could ask for, they go above and beyond to satisfy my business needs and they will do research and develop anything you need. | will never switch to any other company, may your success be our success! P.S. Gaj is the best. 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. ”`,
        },
        {
            name: 'Siddharth kumar singh', 
            degnation: 'CEO',
            text: `“Infomaze is the best technology partner any business could ask for, they go above and beyond to satisfy my business needs and they will do research and develop anything you need. | will never switch to any other company, may your success be our success! P.S. Gaj is the best. 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. ”`,
        },
        {
            name: 'Umesh kumar singh', 
            degnation: 'CEO',
            text: `“Infomaze is the best technology partner any business could ask for, they go above and beyond to satisfy my business needs and they will do research and develop anything you need. | will never switch to any other company, may your success be our success! P.S. Gaj is the best. 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. ”`,
        },
        {
            name: 'Krishna kumar singh', 
            degnation: 'CEO',
            text: `“Infomaze is the best technology partner any business could ask for, they go above and beyond to satisfy my business needs and they will do research and develop anything you need. | will never switch to any other company, may your success be our success! P.S. Gaj is the best. 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. ”`,
        },
    ];
  return (
    <>

    <section className='pt-34 pb-9 sm:pt-35 sm:pb-12'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex flex-wrap items-center justify-between'>
                <div className='w-[100%] md:w-[60%] pr-0 md:pr-4 pb-10 md:pb-0'>
                    <div className='mb-12'>
                        <h2 className='text-black font-bold mb-10'>The Right <span className='text-[var(--theme-color)]'>Technology</span> for What You Build</h2>
                        <p className='text-[18px]'>Build a web or mobile application, modernize your cloud infrastructure, or bring AI, analytics, and commerce into your product. Muggun Technologies helps you choose a stack that fits your users, integrates with your existing systems, and is practical for your team to maintain.</p>
                    </div>
                    {/* <div className="flex flex-wrap mb-10">
                        <div className="custom-exw w-[auto] px-2 sm:px-3 py-3">
                            <h5 className="text-[20px] font-semibold mb-4">10+</h5>
                            <h6 className="text-[14px] font-semibold text-[#212121]/80">Web <br/>Developers</h6>
                        </div>
                        <div className="custom-exw w-[auto] px-2 py-3">
                            <h5 className="text-[20px] font-semibold mb-4">50+</h5>
                            <h6 className="text-[14px] font-semibold text-[#212121]/80">Fortunes 500<br/> Compnies</h6>
                        </div>
                        <div className="custom-exw w-[auto] px-2 py-3">
                            <h5 className="text-[20px] font-semibold mb-4">100+</h5>
                            <h6 className="text-[14px] font-semibold text-[#212121]/80">Project Completed in<br/> Web Technology</h6>
                        </div>
                        <div className="custom-exw w-[auto] px-2 py-3">
                            <h5 className="text-[20px] font-semibold mb-4">150+</h5>
                            <h6 className="text-[14px] font-semibold text-[#212121]/80">5-Star Clutch<br/> Reviews</h6>
                        </div>
                    </div> */}
                    <ButtonCTA text="<span>Discuss Your Project</span>" link="/contact#ContactID" styletype="solid large" target="" />
                </div>
                <div className='w-[100%] md:w-[40%] flex md:justify-end pl-0 md:pl-4 lg:pl-9'>
                    <Image src="/tech.jpg" height="491" width="450" alt="Insights" className='rounded-[15px] relative z-1 max-w-[500px] w-[100%]' />
                </div>
            </div>
        </div>
    </section>

        {/* <section className='pb-20 pt-30'>
            <div className="max-w-7xl mx-auto px-4">
                <div className='flex flex-wrap justify-between'>
                    <div className='mb-10 sm:mb-0 w-[100%] sm:w-[45%] lg:w-[45%]'>
                        <div className='sm:max-w-[450px] cr-af-circle'>
                            <Image src="/offering.png" height="910" width="588" alt="Insights" className='rounded-[15px] relative z-1 max-w-[100%] w-[100%]' />
                        </div>
                    </div>
                    <div className='w-[100%] sm:w-[55%] lg:w-[55%] sm:px-7'>
                        <div className='sm:mb-12 sm:max-w-[450px]'>
                            <h2 className='text-[30px] sm:text-[25px] lg:text-[33px] font-semibold sm:font-semibold text-black mb-7 lg:mb-10'>Offering React JS Development Services</h2>
                            <p className='text-[17px] md:text-[20px]'>React JS development services from sapphire, a well-known global company, enable developers to create complex, isomorphic apps with lightning -fast rendering. Our team specializing in React de velopment can assist you in creating enterprise-cl ass applications that comply with top coding standards like W3C and ECMAScript. Being a top ReactJS development firm, we support it’s versatilly to build frontends for mobile, web, and server- rend ered applications that are highly scalable, lightweight and user-friendly.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section> */}

        {/* <section className='py-12'>
            <div className="px-4 mb-8 sm:mb-20 relative">
                <h4 className="text-black font-bold text-[30px] sm:text-[24px] sm:text-center before:content-[''] before:absolute before:left-0 before:top-[60%] before:right-0 before:h-[1px] before:border-2 before:z-[-1] before:border-dashed before:border-[#cccccc]/80">Get React Application Developed By Our Experts</h4>
            </div> 
            <div className="max-w-7xl mx-auto">
                <div className='pb-2'>
                    <div className='flex px-4 flex-wrap justify-between'>
                        <div className='w-[100%] sm:w-[30%] lg:w-[40%] relative mb-10 sm:mb-0'>
                            <div className='max-w-[100%] sm:max-w-[450px] mx-auto sm:ml-0'>
                                <Image src="/quotegreen.png" height="180" width="190" alt="Our Happy Customers" className='hidden sm:block' />
                                <div className='sm:p-4 sm:mt-4 flex sm:block justify-between items-center'>
                                    <h5 className='text-black text-[25px] sm:text-[30px] font-bold mb-0 sm:mb-14'>Bring Your Product <br className='hidden sm:block' />Ideas to Life with<br className='hidden sm:block' />React</h5>
                                </div>
                            </div>
                        </div>
                        <div className='w-[100%] sm:w-[70%] lg:w-[60%] pl-0 sm:pl-10 pr-1'>
                            <div className='px-0 sm:px-7  max-w-[600px]'>
                                <p className='text-black  text-[16px] font-semibold sm:text-[18px]'>Harness the power of React to turn your vision into reality. Create stunning, interactive, and high-performance applications that not only delight users but also scale effortlessly as your business grows. Whether you're building an MVP or expanding a full-fledged platform, React provides the flexibility, speed, and efficiency needed to stay ahead.</p>
                                <p className='text-black  text-[15px] font-semibold sm:text-[17px] mt-10'>Take your product to the next level—build, innovate, and scale with confidence! 🚀</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section> */}
        
        <TechStack />
        {/* <section className='py-12'>
            <div className="max-w-7xl mx-auto">
                <div className='pb-2'>
                    <div className='flex px-4 flex-wrap justify-between'>
                        <div className='w-[100%] sm:w-[30%] lg:w-[40%] relative mb-10 sm:mb-0'>
                            <div className='max-w-[100%] sm:max-w-[450px] mx-auto sm:ml-0'>
                                <Image src="/homescreen.png" height="350" width="350" alt="Our Happy Customers" className='hidden sm:block' />
                                <div className='sm:p-4 sm:mt-4 flex sm:block justify-between items-center'>
                                    <h5 className='text-black text-[25px] sm:text-[30px] font-bold mb-0 sm:mb-14'>Our Premium<br/>Services</h5>
                                </div>
                            </div>
                        </div>
                        <div className='w-[100%] sm:w-[70%] lg:w-[60%] pl-0 sm:pl-10 pr-1'>
                            <Swiper
                                modules={[Navigation, Pagination]}
                                pagination={{ clickable: true }} 
                                autoplay={false}                
                                loop={false}  
                                slidesPerView={'auto'}
                                centeredSlides={false}
                                breakpoints={{
                                    0: { 
                                        spaceBetween: 7,
                                        slidesOffsetAfter: 7
                                     },
                                    600: { 
                                        spaceBetween: 10,
                                        slidesOffsetAfter: 10
                                    },
                                    1024: { 
                                        spaceBetween: 30,
                                        slidesOffsetAfter: 30
                                     },
                                  }}
                                className='acqsliderdt leftslide'
                                >
                                {slides.map((slide, index) => (
                                    <SwiperSlide key={index} className='swiperwidth'>
                                        <div className='bg-[#F8F9FA] rounded-[15px] rounded-br-[80px] shadow-[0_0_6px_3px_rgba(204,204,204,0.5)] px-5 md:px-7 py-7 md:py-13'>
                                            <h5 className='text-[var(--theme-color)] font-semibold mb-5 sm:mb-4'>{slide.name}</h5>
                                            <h6 className='text-[#212121]/50 text-[20px] mb-5'>{slide.degnation}</h6>
                                            <p className='text-[#212121]/50 text-[15px] sm:text-[18px]'>{slide.text}</p>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </section> */}
        {/* <section className='pt-12 pb-9 sm:pt-12 sm:pb-12 bg-[#F8F9FA]'>
            <div className="max-w-7xl mx-auto px-4 pb-6">
                <h3 className='text-black font-bold mb-4 sm:mb-5 text-center'>Key Benefits To Choose Reactjs</h3>
                <p className='max-w-[650px] mx-auto text-center'>Here are the reasons that make ReactJS  our preferable Framework</p>
            </div> 
            <div className="max-w-7xl px-2 sm:px-1 mx-auto">
                <div className='flex flex-wrap justify-between mt-4'>
                    <div className='p-3 sm:p-4 pt-3 sm:pt-4 w-[100%] sm:w-[50%] md:w-[33.333%]'>
                        <div className='h-[auto] sm:h-[100%] bg-white px-4 py-5 sm:py-9 rounded-[15px] min-h-[250px]'>
                            <Image src="/square.svg" className='h-[60] w-[60px]' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] mb-5 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>Component-Based Architecture</h5>
                            <p>React follows a modular approach, allowing developers to create reusable UI components, which enhances development efficiency and maintainability.</p>
                        </div>
                    </div>
                    <div className='p-3 sm:p-4 pt-3 sm:pt-4 w-[100%] sm:w-[50%] md:w-[33.333%]'>
                        <div className='h-[auto] sm:h-[100%] bg-white px-4 py-5 sm:py-9 rounded-[15px] min-h-[250px]'>
                            <Image src="/layers.svg" className='h-[60] w-[60px]' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] mb-5 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>Fast Rendering with Virtual DOM</h5>
                            <p>React follows a modular approach, allowing developers to create reusable UI components, which enhances development efficiency and maintainability.</p>
                        </div>
                    </div>
                    <div className='p-3 sm:p-4 pt-3 sm:pt-4 w-[100%] sm:w-[50%] md:w-[33.333%]'>
                        <div className='h-[auto] sm:h-[100%] bg-white px-4 py-5 sm:py-9 rounded-[15px] min-h-[250px]'>
                            <Image src="/seo.svg" className='h-[60] w-[60px]' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] mb-5 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>SEO-Friendly</h5>
                            <p>React’s server-side rendering (SSR) and fast page loads improve SEO rankings and visibility on search engines.</p>
                        </div>
                    </div>
                    <div className='p-3 sm:p-4 pt-3 sm:pt-4 w-[100%] sm:w-[50%] md:w-[33.333%]'>
                        <div className='h-[auto] sm:h-[100%] bg-white px-4 py-5 sm:py-9 rounded-[15px] min-h-[250px]'>
                            <Image src="/users.svg" className='h-[60] w-[60px]' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] mb-5 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>Strong Community & Ecosystem</h5>
                            <p>A vast developer community provides continuous updates, extensive libraries, and third-party integrations.</p>
                        </div>
                    </div>
                    <div className='p-3 sm:p-4 pt-3 sm:pt-4 w-[100%] sm:w-[50%] md:w-[33.333%]'>
                        <div className='h-[auto] sm:h-[100%] bg-white px-4 py-5 sm:py-9 rounded-[15px] min-h-[250px]'>
                            <Image src="/laptop-settings1.svg" className='h-[60] w-[60px]' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] mb-5 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>Cross-Platform Development</h5>
                            <p>With React Native, developers can build iOS and Android apps using the same codebase, saving time and resources.</p>
                        </div>
                    </div>
                    <div className='p-3 sm:p-4 pt-3 sm:pt-4 w-[100%] sm:w-[50%] md:w-[33.333%]'>
                        <div className='h-[auto] sm:h-[100%] bg-white px-4 py-5 sm:py-9 rounded-[15px] min-h-[250px]'>
                            <Image src="/hula.svg" className='h-[60] w-[60px]' height="65" width="65" alt="partner" />
                            <h5 className='text-[15px] mb-5 sm:text-[16] md:text-[18px] lg:text-[20px] mt-3 font-semibold'>Scalability & Flexibility</h5>
                            <p>React is highly scalable and flexible, making it suitable for small startups to enterprise-grade applications.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section> */}
        {/* <OurClients /> */}
        <StartConversation />
    </>
  )
}

export default Page;
