'use client';
import { useParams } from 'next/navigation';
import careerData from '../../db/career';
import Link from 'next/link';
import Image from 'next/image';

const CareerDetails = () => {
  const { slug } = useParams();
  const careers = careerData.find((b) => b.slug === slug);
  if (!careers) return <p>careers not found</p>;
  return (
    <>
    <section className='pt-35 sm:pt-45'>
       <div className="max-w-7xl mx-auto mb-14 flex flex-wrap px-4">
            <div className='w-[100%] sm:w-[calc(100%-280px)] md:w-[calc(100%-320px)] pr-4 sm:pr-5 md:pr-20'>
                <div className='w-[100%] md:w-[calc(100%-320px)]'>
                    <h1 className='text-[34px] md:text-[42px] text-black font-bold mb-10'>{careers.title}</h1>
                    <p className='text-[22px] text-[#21212180] font-semibold'>({careers.Skill})</p>
                </div>
                <div className='text-left mt-8'>
                    <button onClick={() => { const el = document.getElementById('applynow'); if (el) { el.scrollIntoView({ behavior: 'smooth' }); } }} className='ctadefault primary large'><span>Apply for this job</span></button>
                </div>
                <div className='contentwrap mt-10' dangerouslySetInnerHTML={{ __html: careers.content }} />
                <div className='pt-5' id="applynow">
                   <h4 className='font-bold text-[25px]'>Application</h4>
                   <div className='flex flex-wrap pt-5 mr-[-10px] ml-[-10px]'>
                    <div className='pb-2 mb-9 w-full px-3 '>
                       <h5 className='border-b border-[#212121]/50 pb-2 text-[22px] text-[#212121]/50'>Personal information</h5>
                    </div>
                    <div className='w-[100%] md:w-[50%] px-4'>
                      <label className='block mb-3 font-semibold'>First Name</label>
                      <input type="text" name="fname" placeholder="Enter First Name" className="px-4 py-3 mb-6 w-full border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none"/>
                    </div>
                    <div className='w-[100%] md:w-[50%] px-4'>
                      <label className='block mb-3 font-semibold'>Last Name</label>
                      <input type="text" name="lname" placeholder="Enter Last Name" className="px-4 py-3 mb-6 w-full border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none"/>
                    </div>
                    <div className='w-[100%] md:w-[50%] px-4'>
                      <label className='block mb-3 font-semibold'>Email address</label>
                      <input type="text" name="email" placeholder="Enter Email address" className="px-4 py-3 mb-6 w-full border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none"/>
                    </div>
                    <div className='w-[100%] md:w-[50%] px-4'>
                      <label className='block mb-3 font-semibold'>Phone</label>
                      <input type="text" name="number" placeholder="Enter Your Phone" className="px-4 py-3 mb-6 w-full border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none"/>
                    </div>
                    <div className='w-full px-3 mb-4 mt-9'>
                       <h4 className='font-bold text-[25px]'>Office location(s)</h4>
                    </div>
                    <div className='pb-2 mb-2 w-full px-3'>
                       <h5 className='border-b border-[#212121]/50 pb-2 text-[22px] text-[#212121]/50'>You can apply for this position at more than one location</h5>
                    </div>
                    <ul className='space-y-2 px-4 mb-9'>
                        <li className='flex'><input name="df" type="checkbox" className='mr-3' /> Kanpur</li>
                        <li className='flex'><input name="dg" type="checkbox" className='mr-3' /> Meerut</li>
                        <li className='flex'><input name="dh" type="checkbox" className='mr-3' /> Delhi</li>
                    </ul>
                    <div className='pb-2 mb-2 w-full px-3'>
                       <h5 className='font-bold border-b border-[#212121]/50 pb-2 text-[22px] text-[#333333]'>Resume</h5>
                    </div>
                    <div className=''></div>
                    <div className='pb-2 mb-4 w-full px-3 mt-6'>
                       <h5 className='border-b border-[#212121]/50 pb-2 text-[22px] text-[#333333] font-bold'>Cover letter, diploma, certificates, etc. <span className='text-[#212121]/50'>(optional)</span></h5>
                    </div>
                    <div className='mb-2 w-full px-3 mb-6'>
                      <textarea className='w-[100%] min-h-[100px] px-4 py-3 mb-6 border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none resize-none'></textarea>
                    </div>
                    <div className='pb-2 mb-4 w-full px-3 mt-6'>
                       <h5 className='border-b border-[#212121]/50 pb-2 text-[22px] text-[#333333] font-bold'>Links <span className='text-[#212121]/50'>(optional)</span></h5>
                    </div>
                    <div className='w-[100%] px-4'>
                      <input type="text" name="lname" placeholder="" className="px-4 py-3 mb-6 w-full border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none"/>
                    </div>
                    <div className='pb-2 mb-4 w-full px-3 mt-6'>
                       <h5 className='pb-2 text-[22px] text-[#333333] font-bold'>GitHub, Stack Overflow, personal website etc.</h5>
                    </div>
                    <div className='mb-2 w-full px-3 mb-6'>
                      <textarea className='w-[100%] min-h-[100px] px-4 py-3 mb-6 border border-[#cccccc] bg-[#ffffff] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none resize-none'></textarea>
                    </div>
                    <div className='mb-2 w-full px-3 mb-10'>
                      <p>By submitting my resume, I acknowledge that JetBrains Group, consisting of companies specified in the Recruitment Privacy Notice, will act as joint controllers to process my identification, contact details, work performance data, and results of the evaluation of job suitability for the recruitment process. Further information on this processing, including your rights, such as the right of access, can be found in the Recruitment Privacy Notice.</p>
                    </div>
                    <div className='mb-2 w-full px-3 mb-6 flex items-start'>
                      <input name="dh" type="checkbox" className='mr-3 mt-2 h-[20px] w-[20px] min-w-[25px]' /><p>By submitting my resume, I acknowledge that JetBrains Group, consisting of companies specified in the Recruitment Privacy Notice, will act as joint controllers to process my identification, contact details, work performance data, and results of the evaluation of job suitability for the recruitment process. Further information on this processing, including your rights, such as the right of access, can be found in the Recruitment Privacy Notice.</p>
                    </div>
                    <div className='mb-2 px-3 mt-7'>
                    <button className='ctadefault solid'><span>Submit application</span></button>
                    </div>
                   </div>
                </div>
            </div>
            <div className='w-[100%] mt-10 sm:mt-0 sm:w-[280] md:w-[320px]'>
                <div className='sm:sticky sm:top-3'>
                    <h5 className='mb-6 text-[20px] flex text-[#333333] font-semibold'><Image src="/staff.svg" alt="team" height="25" width="25" className='mr-2' /> Team</h5>
                    <p className='text-[16px] font-semibold text-[#212121]/50 mb-14'>{careers.Skill}</p>
                    <h5 className='mb-6 text-[20px] flex text-[#333333] font-semibold'><Image src="/location.svg" alt="location" height="25" width="25" className='mr-2' /> Locations</h5>
                    <p className='text-[16px] text-[#212121]/50 flex flex-col space-y-1 mb-14' dangerouslySetInnerHTML={{ __html:  careers.Locations} } />
                    <h5 className='mb-6 text-[20px] flex text-[#333333] font-semibold'>Share this job</h5>
                    <ul className='flex space-x-3'>
                      <li><Link href="https://twitter.com/intent/tweet?text=Check%20out%20our%20Contact%20section&url=https%3A%2F%2Fyourdomain.com%2Fcontact%23sectionID" target="_blank" rel="noopener noreferrer"><Image src="/x-twitter-black.svg" height="25" width="25" alt="X-twiter" /></Link></li>
                      <li><Link href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fyourdomain.com%2Fcontact%23sectionID" target="_blank" rel="noopener noreferrer"><Image src="/facebook-black.svg" height="25" width="25" alt="Facebook" /></Link></li>
                      <li><Link href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fyourdomain.com%2Fcontact%23sectionID" target="_blank" rel="noopener noreferrer"><Image src="/linkedIn-black.svg" height="25" width="25" alt="Linkedin" /></Link></li>
                    </ul>
                </div>
            </div>
       </div>
    </section>
    </>
  )
}

export default CareerDetails