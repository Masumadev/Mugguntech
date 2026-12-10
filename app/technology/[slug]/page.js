import React from 'react'
import technologyData from '@/app/db/technology';
import Image from 'next/image';
import ButtonCTA from '@/components/buttonCTA';
import Link from 'next/link';
import ContactInfo from '@/components/contactInfo';
import SliderComponent from '@/components/swipperSlider';
import Accordion from '@/components/accordion';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const service = technologyData.find((b) => b.slug === slug);
    if (!service) {
      return {
        title: "Service Not Found | Muggun Technologies",
        description: "The requested service could not be found.",
      };
    }
    return {
      title: `${service.title} | Muggun Technologies`,
      description: service.description,
      keywords: ["nextjs", "seo", "web development", slug],
      authors: [
        { name: "Muggun Technologies", url: "https://muggun-technologies.vercel.app/" },
      ],
      creator: "Muggun Technologies",
      publisher: "Muggun Technologies",
      openGraph: {
        type: "website",
        url: `https://muggun-technologies.vercel.app/technology/${slug}`,
        title: `${service.title} | Muggun Technologies`,
        description: service.description,
        siteName: "Muggun Technologies",
        images: [
          {
            url: `https://muggun-technologies.vercel.app${service.image}`,
            width: 1200,
            height: 630,
            alt: service.title,
          },
        ],
        locale: "en_US",
      },
      twitter: {
        card: "summary_large_image",
        title: `${service.title} | Muggun Technologies`,
        description: service.description,
        creator: "@yourtwitterhandle", // 🔹 put your Twitter handle here
        images: [`https://muggun-technologies.vercel.app${service.image}`],
      },
      alternates: {
        canonical: `https://muggun-technologies.vercel.app/technology/${slug}`,
      },
      metadataBase: new URL("https://muggun-technologies.vercel.app"),
    };
  } catch (error) {
    console.log("Error", error);
  }
}

const ServiceDetails = async ({ params }) => {
   const { slug } = await params;
   const service = technologyData.find((b) => b.slug === slug);
    if (!service) return <section className='pb-14 pt-30 sm:pt-40'>
        <div className="col-lg-6 wow fadeInUp">
            <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
                <i className="far fa-frown-open display-1 text-primary mb-4"></i>
                <h1 className='text-[50px] md:text-[60px] text-black font-bold mb-8'>404</h1>
                <h2 className='text-[33px] md:text-[35px] text-black font-bold mb-10'>Page Not Found</h2>
                <p className='max-w-[767] mx-auto'>We’re sorry, the page you have looked for does not exist in our website! Maybe go to our home page or try to use a search?</p>
                <Link className='ctadefault primary mt-9' href="/"><span>Go Back To Home</span></Link>
            </div>
        </div>
    </section>;
    const validSlides = service.slider.filter(slide => slide.slide !== '');
    const data = service.results.seo.filter(faq => faq.namedata !== '');
    
  return (
    <>
    <section className='pb-10 pt-30 sm:pt-40'>
        <div className="max-w-7xl mx-auto px-4 mb-10">
            <div className='w-[100%] md:w-[calc(100%-320px)]'>
                {/* {service.tag && (<label className='block mb-6 font-semibold'>{service.tag}</label>)} */}
                {service.title && (<h1 className='text-[36px] md:text-[42px] text-black font-bold mb-10'>{service.title}</h1>)}
                {service.summary && (<div className='max-w-[900px]'><p>{service.summary}</p></div>)}
                {service.cta && service.ctatext && ( <Link href={service.cta} className='ctadefault primary mt-9'><span>{service.ctatext}</span></Link> )}
            </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-wrap px-4">
            <div className='w-[100%]'>
                {service.featureImg && (<div className='mb-10'>
                <Image src={service.featureImg} alt={service.title} height="500" width="900" className='rounded-[15px] max-w-[1000px] w-[100%]' />
                </div>
                )}
                {service.content && (<div className='servicecontent max-w-[800px]' dangerouslySetInnerHTML={{ __html: service.content }} /> )}
                {validSlides.length > 0 && (
                <div className='pb-15 pt-6'>
                    <SliderComponent slides={validSlides} />
                </div>
                )}
                {service.contentlast && (<div className='servicecontent max-w-[800px]' dangerouslySetInnerHTML={{ __html: service.contentlast }} />)}
                {service.pagescreen && (<div className='py-8 sm:py-16'>
                   <Image src={service.pagescreen} alt={service.title} height="500" width="900" className='rounded-[15px] max-w-[1000px] w-[100%]' />
                </div>
                )}
            </div>
            
        </div>
    </section>
        <section className='py-12'>
           <div className="max-w-[1000px] mx-auto px-4">
                <div className='pb-15'>
                    {service.results.title && (<h2 className='text-black font-bold mb-3 text-center'>{service.results.title}</h2>)}
                    {service.results.text && (<p className='text-black mb-3 text-center'>{service.results.text}</p>)}
                </div>
                {data.length > 0 && (
                <ul className='space-y-3'>
                   <Accordion data={data} />
                </ul>)}
            </div>
        </section>
        <ContactInfo />
        <section className='py-20 sm:py-30 relative' style={{ backgroundImage: "url('/start-a-conversation.webp')", backgroundPosition: "center",backgroundRepeat: "no-repeat",backgroundSize: "cover"}}>
            <div className="absolute inset-0 bg-[var(--light-bg)]/50 bg-opacity-50"></div> 
            <div className="max-w-5xl mx-auto px-4 relative z-1 block sm:flex md:flex lg:flex items-center justify-between">
            <div className='pr-0 sm:pr-4 mb-10 sm:mb-0 md:mb-0 lg:mb-0'>
                <h2 className='text-black font-bold mb-7' dangerouslySetInnerHTML={{ __html: service.letstart }} />
                <p className='text-[22px] font-semibold'>{service.letsdsc}</p>
            </div>
            <ButtonCTA text={`<span>${service.letsText}</span>`} link={service.letsLink} styletype="secondry large mt-[0px] sm:mt-[-100px] md:mt-[-100px] lg:mt-[-100px]" />
            </div>
        </section>
    </>
  )
}

export default ServiceDetails