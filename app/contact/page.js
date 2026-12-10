"use client";
import GoogleMap from '@/components/googleMap';
import Image from 'next/image'
import React, { useState } from 'react'
const Page = () => {
  const [formData, setFormData] = useState({ type: 'contact', name: '', conemail: '', number: '', message: '' });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    const { name } = e.target;
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[name]) {
    const updatedErrors = { ...errors };
    delete updatedErrors[name];
    setErrors(updatedErrors);
  }
  };
const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.conemail.trim()) {
      newErrors.conemail = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.conemail)) {
      newErrors.conemail = 'Email is invalid'
    }
    if (!formData.number.trim()) {
      newErrors.number = 'Phone number is required'
    } else if (!/^\d{10}$/.test(formData.number)) {
      newErrors.number = 'Phone must be 10 digits'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
const handleSubmit = async (e) => {
  e.preventDefault();
  setSuccessMessage('');
  setErrorMessage('');
  if (!validate()) return;
  setLoading(true);
  try {
      const res = await fetch('/api/utility/emailar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMessage('✅ Email sent successfully!');
        setFormData({ type: 'contact', name: '', conemail: '', number: '', message: '' });
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setErrorMessage('❌ Failed to send email');
        setTimeout(() => setErrorMessage(''), 3000);
      }
    } catch (error) {
      setErrorMessage('⚠️ Something went wrong!');
      setTimeout(() => setErrorMessage(''), 3000);
    } finally {
      setLoading(false);
    }
};

  return (
    <section className='pt-33 pb-5 sm:pt-35 sm:pb-7'>
        <div className="max-w-7xl mx-auto px-4">
            <div className='flex flex-wrap justify-between'>
               
<div className='w-[100%] sm:w-[55%] lg:w-[50%] pr-0 md:pr-4 pb-10 md:pb-0'>
  <h1 className='text-black font-bold text-[35px] mb-10'>
    <span className='text-[var(--theme-color)]'>Let's Talk</span> About Your Next Project
  </h1>

  <p>
   Whether you’re building a new product, modernizing an existing application, or expanding your engineering team, tell us what you have in mind. Our engineering team will get back to you to discuss next steps.
  </p>

  {/* Office Address */}
  <div className="sm:px-4 md:px-0 mt-10">
    <h5 className="text-black mb-5 font-semibold relative pb-2">
      Office Address
      <span className="absolute bottom-0 left-0 w-[40px] h-[3px] bg-[var(--theme-color)]"></span>
    </h5>

    <ul className="space-y-3 text-sm absolute-arrow">
      <li className="flex items-center space-x-2 break-words whitespace-normal">
        <img
          alt="Location"
          loading="lazy"
          width="20"
          height="20"
          src="/earth-planet.svg"
        />
        <span className="break-words text-black">
          H-221, Suite No. 202, Sector 63, Noida, Uttar Pradesh, India
        </span>
      </li>

      <li className="flex items-center space-x-2 break-words whitespace-normal">
        <img
          alt="Email"
          loading="lazy"
          width="18"
          height="18"
          src="/email.svg"
        />
        <span className="break-words text-black">
          contact@mugguntech.com
        </span>
      </li>

      <li className="flex items-center space-x-2 break-words whitespace-normal">
        <img
          alt="Phone"
          loading="lazy"
          width="25"
          height="25"
          src="/phone-orange.png"
        />
        <span className="break-words text-black">
          +91 7982619156
        </span>
      </li>
    </ul>
  </div>
</div>

                <div className='w-[100%] sm:w-[45%] lg:w-[50%] flex justify-center md:justify-end' id="ContactID">
                    {/* <div className='max-w-[700px] w-[100%] rounded-[13px]'>
                       <div className='pl-0 sm:pl-10 mb-8'><h4 className='text-black font-bold text-[30px]'><span className='text-[var(--theme-color)]'>Let's Talk</span> About Your Next Project</h4></div>
                       <form onSubmit={handleSubmit} className='pl-0 sm:pl-10' style={{ opacity: loading ? '.5' : '1'}}>
                           <label className='block mb-3 font-semibold'>Name <em className='text-red-600 not-italic'>*</em></label>
                           <input type="text" name="name" placeholder="Full Name" className="px-4 py-3 mb-1 w-full border border-[var(--border-color)] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none" onChange={handleChange} value={formData.name} />
                           {errors.name && <p className='text-red-500 text-sm mb-3'>{errors.name}</p>}
                           <label className='block mb-3 mt-4 font-semibold'>Email <em className='text-red-600 not-italic'>*</em></label>
                           <input type="email" name="conemail" placeholder="Email Address" className="px-4 py-3 mb-1 w-full border border-[var(--border-color)] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none" onChange={handleChange} value={formData.conemail} />
                           {errors.conemail && <p className='text-red-500 text-sm mb-3'>{errors.conemail}</p>}
                           <label className='block mb-3 mt-4 font-semibold'>Phone <em className='text-red-600 not-italic'>*</em></label>
                           <input type="number" name="number" placeholder="Phone Number" className="px-4 py-3 mb-1 w-full border border-[var(--border-color)] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none" onChange={handleChange} value={formData.number} />
                           {errors.number && <p className='text-red-500 text-sm mb-3'>{errors.number}</p>}
                           <label className='block mb-3 mt-4 font-semibold'>Message</label>
                           <textarea type="text" name="message" placeholder="Message" className="px-4 py-3 w-full border border-[var(--border-color)] text-[#212121]/80 placeholder-[#CCCCCC] rounded-[5px] focus:outline-none focus:ring-none resize-none min-h-[100px]" onChange={handleChange} value={formData.message}></textarea>
                            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
                           <div className='text-center pt-4 pb-4'>
                           <button className='ctadefault solid large' disabled={loading} type="submit" style={{ cursor: loading ? 'not-allowed' : 'pointer'}}><span>{loading ? 'Sending...' : 'Send Enquiry'}</span></button>
                           </div>
                       </form>
                    </div> */}
                    <GoogleMap
            companyName="Muggun Technologies. Ltd."
            height="400px"
            zoom={18}
          />
                </div>
            </div>
        </div>
        {/* <div className='pt-10'>
          <GoogleMap
            companyName="Muggun Technologies. Ltd."
            height="500px"
            zoom={18}
          />
        </div> */}
    </section>
  )
}

export default Page