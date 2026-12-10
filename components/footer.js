"use client";
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react'
import blogStyles from '@/app/blog/blog.module.css';

const Footer = () => {
  const pathname = usePathname();
  const isBlogPage = pathname === '/blog' || pathname?.startsWith('/blog/');


  const [formData, setFormData] = useState({type: 'newsletter', email: '' });
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const handleChangenews = (e) => {
      const { name } = e.target;
      setFormData({ ...formData, [e.target.name]: e.target.value });
      if (errors[name]) {
      const updatedErrors = { ...errors };
      delete updatedErrors[name];
      setErrors(updatedErrors);
    }
    };
  
  const validatenews = () => {
      const newErrors = {}
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required'
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid'
      }

      setErrors(newErrors)
      return Object.keys(newErrors).length === 0
    }
  
  const handleSubmitnews = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');
    if (!validatenews()) return;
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
          setFormData({ type: 'newsletter', email: ''});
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
    <footer className="bg-white text-gray-200 pt-10 pb-6">
        <div className={isBlogPage ? blogStyles.newsletter : "max-w-7xl px-4 mx-auto mb-10 pb-10 border-b border-[var(--theme-color)] sm:block md:flex lg:flex items-center justify-between"}>
          {isBlogPage ? <span className={blogStyles.mailIcon} aria-hidden="true">✉</span> : (
          <div className="flex items-center mb-5 sm:mb-5 md:mb-0  lg:mb-0">
            <Link href="/">
              <Image alt="image" height="100" width="170" src="/logo.jpeg" />
            </Link>
          </div>
          )}
          <div className={isBlogPage ? blogStyles.newsletterContent : "md:block lg:flex items-center break-words whitespace-normal"}>
            <div>
              <h3 className="text-black text-[24px] font-semibold mr-7 mb-2 sm:mb-2  md:mb-2 lg:mb-0">Newsletter SignUp!</h3>
              {isBlogPage && <p>Get the latest articles, tech insights, and updates from Muggun Technologies.</p>}
            </div>
            <form onSubmit={handleSubmitnews} className="flex items-center relative" style={{ opacity: loading ? '.5' : '1'}}>
              <input id="newsletter-email" type="email" name="email" aria-label="Email address" placeholder="Your E-mail Address..." className="px-4 py-3 w-full sm:w-[100%] md:w-[300px]  lg:w-[300px] border border-[var(--light-bg)] bg-[var(--light-bg)] text-[#212121]/80 placeholder-[#212121]/80 rounded-tl-[10px] rounded-bl-[10px] focus:outline-none focus:ring-none" onChange={handleChangenews} value={formData.email} />
              <button type="submit" disabled={loading} className="px-6 py-3 bg-[var(--theme-color)] text-white hover:bg-[var(--theme-color)]/90 cursor-pointer transition-colors duration-200 rounded-tr-[10px] rounded-br-[10px]">{loading ? 'Sending...' : isBlogPage ? 'Subscribe' : 'subscribe'}</button>
              {errors.email && <p className='text-red-500 absolute left-0 top-full right-0 p-[6px]'>{errors.email}</p>}
              {successMessage && <p className='text-green-500 absolute left-0 top-full right-0 p-[6px]'>{successMessage}</p>}
              {errorMessage && <p className='text-red-500 absolute left-0 top-full right-0 p-[6px]'>{errorMessage}</p>}
            </form>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:px-0 md:px-5 lg:px-10">
          {/* Logo and Description */}
          <div className='sm:px-4 md:px-0'>
            {isBlogPage ? (
              <Link href="/" className="mb-4 inline-block">
                <Image alt="Muggun Technologies" height={60} width={160} src="/logo.jpeg" />
              </Link>
            ) : (
            <h5 className="text-black mb-5 font-semibold relative pb-2">
              Quick Links
            <span className="absolute bottom-0 left-0 w-[40px] h-[3px] bg-[var(--theme-color)]"></span>
            </h5>
            )}
            <p className="text-md text-black mb-3">
              Crafting beautiful web experiences with love and Tailwind.
            </p>
            <div className="flex mt-7 space-x-2 sm:space-x-3 md:space-x-2 lg:space-x-3">
              <Link href="https://www.facebook.com/people/Muggun-Technologies/61592502035424/" target="_blank" className="border border-[var(--theme-color)] h-[32px] w-[32px] rounded-full flex items-center justify-center hover:text-gray-600 hover:opacity-70"><Image alt="image" height="18" width="18" src="/facebook.svg" /></Link>
              <Link href="https://www.linkedin.com/company/143081037/admin/dashboard/" target="_blank" className="border border-[var(--theme-color)] h-[32px] w-[32px] rounded-full flex items-center justify-center hover:text-gray-600 hover:opacity-70"><Image alt="image" height="15" width="15" src="/linkedIn.svg" /></Link>
              <Link href="https://www.instagram.com/mugguntechnologies/" target="_blank" className="border border-[var(--theme-color)] h-[32px] w-[32px] rounded-full flex items-center justify-center hover:text-gray-600 hover:opacity-70"><Image alt="image" height="18" width="18" src="/Instagram.svg" /></Link>
            
            </div>
          </div>
          {/* Navigation Links */}
          <div className='sm:px-4 md:px-0'>
            <h5 className="text-black mb-5 font-semibold relative pb-2">
              Quick Links
              <span className="absolute bottom-0 left-0 w-[40px] h-[3px] bg-[var(--theme-color)]"></span>
              </h5>
            <ul className="space-y-2 text-sm absolute-arrow">
              <li><Link href="/" className="text-black hover:text-gray-600">Home</Link></li>
              <li><Link href="/about" className="text-black hover:text-gray-600">About us</Link></li>
              <li><Link href="/how-we-work" className="text-black hover:text-gray-600">How we work</Link></li>
              <li><Link href="/contact" className="text-black hover:text-gray-600">Contact us</Link></li>
              <li><Link href="/services" className="text-black hover:text-gray-600">Our Services</Link></li>
              {/* <li><Link href="/ourwork" className="text-black hover:text-gray-600">Portfolio</Link></li> */}
              {/* <li><Link href="/hire-developer" className="text-black hover:text-gray-600">Hire Developers</Link></li> */}
              
              {/* <li><Link href="/careers" className="text-black hover:text-gray-600">Careers</Link></li> */}
            </ul>
          </div>
          {/* Social Media */}
          <div className='sm:px-4 md:px-0'>
            <h5 className="text-black mb-5 font-semibold relative pb-2">
              Services
              <span className="absolute bottom-0 left-0 w-[40px] h-[3px] bg-[var(--theme-color)]"></span>
              </h5>
            <ul className="space-y-2 text-sm absolute-arrow">
              <li><Link href="/services/custom-software-development" className="text-black hover:text-gray-600">Custom Software Development</Link></li>
              <li><Link href="/services/web-application-development" className="text-black hover:text-gray-600">Web Application Development</Link></li>
              <li><Link href="/services/mobile-app-development-ios-and-android" className="text-black hover:text-gray-600">Mobile App Development</Link></li>
              <li><Link href="/services/ecommerce-development" className="text-black hover:text-gray-600">E-commerce Development</Link></li>
              <li><Link href="/services/api-development-and-integration" className="text-black hover:text-gray-600">API Development & Integration</Link></li>
             
            </ul>
          </div>
          {/* Resources */}
          <div className='sm:px-4 md:px-0'>
            <h5 className="text-black mb-5 font-semibold relative pb-2">
              Office Address
              <span className="absolute bottom-0 left-0 w-[40px] h-[3px] bg-[var(--theme-color)]"></span>
              </h5>
            <ul className="space-y-2 text-sm absolute-arrow">
            <li className="flex items-center space-x-2 break-words whitespace-normal"><Image alt="image" height="20" width="20" src="/earth-planet.svg" /><span className="break-words text-black">H-221, Suite No. 202, Sector 63, Noida,
Uttar Pradesh, India</span></li>
<li className="flex items-center space-x-2 break-words whitespace-normal"><Image alt="image" height="18" width="18" src="/email.svg" /><span className="break-words text-black">contact@mugguntech.com</span></li>
            <li className="flex items-center space-x-2 break-words whitespace-normal"><Image alt="image" height="25" width="25" src="/phone-orange.png" /><span className="break-words text-black">+91 7982619156</span></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="max-w-7xl mx-auto mt-10 border-t border-[var(--theme-color)] pt-4 text-center text-sm text-black">
          <p>© Copyright Muggun Technologies 2026. </p>
        </div>
      </footer>
  )
}

export default Footer;
