import Image from 'next/image'
import React from 'react'

const ContactInfo = () => {
  return (
    <div className='pt-7 pb-14'>
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-wrap p-[16px] md:p-[32px] px-[6px] md:px-[30px] rounded-[20px] shadow-[0px_0px_15px_-10px_#000000]">
                <div className="w-[100%] md:w-[50%] lg:w-[33.333%] p-3 flex items-center">
                    <div className="bg-[var(--theme-color)] rounded-[10px] p-[10px] h-[50px] md:h-[70px] w-[50px] md:w-[70px] flex items-center justify-center">
                        <Image className='max-w-full w-[30px] h-[30px] invert' src="/phone-call.png" height="50" width="50" alt="Phone Number" />
                    </div>
                    <div className="w-[calc(100%-70px)] pl-[16px]">
                        <h3 className='text-[18px] md:text-[22px] font-bold mb-[5px]'>Call / WhatsApp</h3>
                        <p className='m-0 leading-[1.4] text-[15px]'>+91-XXXXXXXXXX</p>
                    </div>
                </div>
                <div className="w-[100%] md:w-[50%] lg:w-[33.333%] p-3 flex items-center">
                    <div className="bg-[var(--theme-color)] rounded-[10px] p-[10px] h-[50px] md:h-[70px] w-[50px] md:w-[70px] flex items-center justify-center">
                        <Image className='max-w-full w-[30px] h-[30px] invert' src="/plane.png" height="50" width="50" alt="Email Address" />
                    </div>
                    <div className="w-[calc(100%-70px)] pl-[16px]">
                        <h3 className='text-[18px] md:text-[22px] font-bold mb-[5px]'>Email us at</h3>
                        <p className='m-0 leading-[1.4] text-[15px]'>contact@mugguntech.com</p>
                    </div>
                </div>
                <div className="w-[100%] md:w-[50%] lg:w-[33.333%] p-3 flex items-center">
                    <div className="bg-[var(--theme-color)] rounded-[10px] p-[10px] h-[50px] md:h-[70px] w-[50px] md:w-[70px] flex items-center justify-center">
                        <Image className='max-w-full w-[30px] h-[30px] invert' src="/map-placeholder.png" height="50" width="50" alt="phone number" />
                    </div>
                    <div className="w-[calc(100%-70px)] pl-[16px]">
                        <h3 className='text-[18px] md:text-[22px] font-bold mb-[5px]'>Address</h3>
                        <p className='m-0 leading-[1.4] text-[15px]'>D-25, D Block, Sector 7, Noida, Uttar Pradesh 201301</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ContactInfo