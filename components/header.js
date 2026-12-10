"use client";
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const MenuItem = [
    {
    SubMenu:false,
    MenuItemName:"Home",
    MenuItemLink:"/",
    ChildMenu:[],
  },
  {
    SubMenu:false,
    MenuItemName:"About Us",
    MenuItemLink:"/about",
    ChildMenu:[],
  },
  {
      SubMenu:true,
      MenuItemName:"Our Services",
      MenuItemLink:"/services",
      MenuColCount:"3",
      MenuItemNameDetails: "Technology That Moves Your Business Forward.",
      MenuItemNameImg: "/menuitem.png",
      ChildMenu:[
          {
              SubMenu:true,
              MenuItemName:"Software Development",
              MenuItemLink:"/",
              ChildMenuInner:[
                  {
                      SubMenu:false,
                      MenuItemName:"Custom Software Development",
                      MenuItemLink:"/services/custom-software-development",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"Web Application Development",
                      MenuItemLink:"/services/web-application-development",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"Mobile App Development (iOS & Android)",
                      MenuItemLink:"/services/mobile-app-development-ios-and-android",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"Enterprise Software Solutions (ERP & CRM)",
                      MenuItemLink:"/services/erp-and-crm-development",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"API Development & Integration",
                      MenuItemLink:"/services/api-development-and-integration",
                  },
              ],
          },
          {
              SubMenu:true,
              MenuItemName:"UI/UX & Product Design",
              MenuItemLink:"/",
              ChildMenuInner:[
                  {
                      SubMenu:false,
                      MenuItemName:"UI/UX Design & Strategy",
                      MenuItemLink:"/services/ui-ux-design-and-strategy",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"Wireframing & Interactive Prototyping",
                      MenuItemLink:"/services/wireframing-and-interactive-prototyping",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"Website & Application Design",
                      MenuItemLink:"/services/website-and-application-design",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"Design Systems & Visual Branding",
                      MenuItemLink:"/services/design-systems-and-visual-branding",
                  },
                  {
                      SubMenu:false,
                      MenuItemName:"Responsive & Cross-Platform Design",
                      MenuItemLink:"/services/responsive-and-cross-platform-design",
                  },
              ],
          },
          {
            SubMenu:true,
            MenuItemName:"Cloud & IT Infrastructure",
            MenuItemLink:"/",
            ChildMenuInner:[
                {
                    SubMenu:false,
                    MenuItemName:"Cloud Infrastructure Management",
                    MenuItemLink:"/services/cloud-infrastructure-management",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Cloud Migration & Deployment",
                    MenuItemLink:"/services/cloud-migration-and-deployment",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Server Management & Administration",
                    MenuItemLink:"/services/server-management-and-administration",
                },
                {
                    SubMenu:false,
                    MenuItemName:"IT Infrastructure Setup",
                    MenuItemLink:"/services/it-infrastructure-setup",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Networking & Connectivity",
                    MenuItemLink:"/services/networking-and-connectivity",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Data Center Solutions",
                    MenuItemLink:"/services/data-center-solutions",
                },
            ],
          },
          {
            SubMenu:true,
            MenuItemName:"Cybersecurity Solutions",
            MenuItemLink:"/",
            ChildMenuInner:[
                {
                    SubMenu:false,
                    MenuItemName:"Network Security & Protection",
                    MenuItemLink:"/services/network-security-and-protection",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Vulnerability Assessment",
                    MenuItemLink:"/services/vulnerability-assessment",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Security Audits & Risk Assessment",
                    MenuItemLink:"/services/security-audits-and-risk-assessment",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Firewall & Endpoint Security",
                    MenuItemLink:"/services/firewall-and-endpoint-security",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Data Protection & Encryption",
                    MenuItemLink:"/services/data-protection-and-encryption",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Security Monitoring & Management",
                    MenuItemLink:"/services/security-monitoring-and-management",
                },
            ],
          },
          {
            SubMenu:true,
            MenuItemName:"Microsoft Business Solutions",
            MenuItemLink:"/",
            ChildMenuInner:[
                {
                    SubMenu:false,
                    MenuItemName:"Microsoft 365 Implementation",
                    MenuItemLink:"/services/microsoft-365-implementation",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Microsoft Azure Cloud Services",
                    MenuItemLink:"/services/microsoft-azure-cloud-services",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Microsoft Teams & SharePoint",
                    MenuItemLink:"/services/microsoft-teams-and-sharepoint",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Business Email Solutions",
                    MenuItemLink:"/services/business-email-solutions",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Microsoft Power BI & Analytics",
                    MenuItemLink:"/services/microsoft-power-bi-and-analytics",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Microsoft Business Automation",
                    MenuItemLink:"/services/microsoft-business-automation",
                },
            ],
          },
          {
            SubMenu:true,
            MenuItemName:"eCommerce Development",
            MenuItemLink:"/",
            ChildMenuInner:[
                {
                    SubMenu:false,
                    MenuItemName:"Shopify Development",
                    MenuItemLink:"/services/shopify-development",
                },
                {
                    SubMenu:false,
                    MenuItemName:"WooCommerce Development",
                    MenuItemLink:"/services/woocommerce-development",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Custom eCommerce Solutions",
                    MenuItemLink:"/services/custom-ecommerce-solutions",
                },
                {
                    SubMenu:false,
                    MenuItemName:"Payment Gateway Integration",
                    MenuItemLink:"/services/payment-gateway-integration",
                },
                {
                    SubMenu:false,
                    MenuItemName:"eCommerce Maintenance & Support",
                    MenuItemLink:"/services/ecommerce-maintenance-and-support",
                },
            ],
          },
      ],
  },
  // {
  //   SubMenu:true,
  //   MenuItemName:"Technologies",
  //   MenuItemLink:"/technology",
  //   MenuColCount:"4",
  //   MenuItemNameDetails: "Technology is Best when <br/> it Brings People <br/> together.",
  //   MenuItemNameImg: "/menuitem.png",
  //   ChildMenu:[
  //         {
  //           SubMenu:true,
  //           MenuItemName:"Mobile App",
  //           MenuItemLink:"/",
  //           ChildMenuInner:[
  //               {
  //                   SubMenu:false,
  //                   MenuItemName:"Android",
  //                   MenuItemLink:"/technology/android",
  //               },
  //               {
  //                   SubMenu:false,
  //                   MenuItemName:"Ios",
  //                   MenuItemLink:"/technology/ios",
  //               },
  //               {
  //                   SubMenu:false,
  //                   MenuItemName:"Flutter",
  //                   MenuItemLink:"/technology/flutter-app",
  //               },
  //               {
  //                   SubMenu:false,
  //                   MenuItemName:"React Native",
  //                   MenuItemLink:"/technology/react-native",
  //               },
  //           ],
  //         },
  //         {
  //           SubMenu:true,
  //           MenuItemName:"Frontend",
  //           MenuItemLink:"/",
  //           ChildMenuInner:[
  //               {
  //                   SubMenu:false,
  //                   MenuItemName:"React.js",
  //                   MenuItemLink:"/technology/react-js",
  //               },
  //               {
  //                   SubMenu:false,
  //                   MenuItemName:"Angular",
  //                   MenuItemLink:"/technology/angular-js",
  //               },
  //               {
  //                 SubMenu:false,
  //                 MenuItemName:"Vue.js",
  //                 MenuItemLink:"/technology/vue-js",
  //               },
  //               {
  //                   SubMenu:false,
  //                   MenuItemName:"Next.js",
  //                   MenuItemLink:"/technology/next-js",
  //               },
  //           ],
  //         },
  //         {
  //             SubMenu:true,
  //             MenuItemName:"Backend",
  //             MenuItemLink:"/",
  //             ChildMenuInner:[
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Node.js",
  //                     MenuItemLink:"/technology/node-js",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:".Net",
  //                     MenuItemLink:"/technology/dot-net",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"PHP",
  //                     MenuItemLink:"/technology/php",
  //                 },
  //                 {
  //                   SubMenu:false,
  //                   MenuItemName:"Java",
  //                   MenuItemLink:"/technology/java",
  //                 },
  //                 {
  //                   SubMenu:false,
  //                   MenuItemName:"Python",
  //                   MenuItemLink:"/technology/python",
  //                 },
  //                 {
  //                   SubMenu:false,
  //                   MenuItemName:"GoLang",
  //                   MenuItemLink:"/technology/golang",
  //               },
  //             ],
  //         },
  //         {
  //             SubMenu:true,
  //             MenuItemName:"Full Stack",
  //             MenuItemLink:"/",
  //             ChildMenuInner:[
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"MERN Stack",
  //                     MenuItemLink:"/technology/mern-stack",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"MEAN Stack",
  //                     MenuItemLink:"/technology/mean-stack",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Java Full Stack",
  //                     MenuItemLink:"/technology/java-full-stack",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Python Full Stack",
  //                     MenuItemLink:"/technology/python-full-stack",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Next.js + NestJS",
  //                     MenuItemLink:"/technology/nextjs-nestjs",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Flutter + Firebase",
  //                     MenuItemLink:"/technology/flutter-firebase",
  //                 },
  //             ],
  //         },
  //         {
  //             SubMenu:true,
  //             MenuItemName:"Cloud & DevOps",
  //             MenuItemLink:"/",
  //             ChildMenuInner:[
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"AWS",
  //                     MenuItemLink:"/technology/aws",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Azure",
  //                     MenuItemLink:"/technology/azure",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"GCP",
  //                     MenuItemLink:"/technology/gcp",
  //                 },
  //                 {
  //                   SubMenu:false,
  //                   MenuItemName:"Docker",
  //                   MenuItemLink:"/technology/docker",
  //                 },
  //                 {
  //                   SubMenu:false,
  //                   MenuItemName:"Kubernetes",
  //                   MenuItemLink:"/technology/kubernetes",
  //                 },
  //                 {
  //                   SubMenu:false,
  //                   MenuItemName:"CI/CD",
  //                   MenuItemLink:"/technology/ci-cd",
  //                 },
  //             ],
  //         },
  //         {
  //             SubMenu:true,
  //             MenuItemName:"AI, Data & Innovation",
  //             MenuItemLink:"/",
  //             ChildMenuInner:[
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"AI & ML",
  //                     MenuItemLink:"/technology/ai-ml",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Chatbots & NLP",
  //                     MenuItemLink:"/technology/chatbots-nlp",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"BlockChain",
  //                     MenuItemLink:"/technology/blockchain",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Data Analytics",
  //                     MenuItemLink:"/technology/data-analytics",
  //                 },
  //                 {
  //                   SubMenu:false,
  //                   MenuItemName:"AR/VR",
  //                   MenuItemLink:"/technology/ar-vr",
  //               },
  //             ],
  //         },
  //         {
  //             SubMenu:true,
  //             MenuItemName:"CMS & E-Commerce",
  //             MenuItemLink:"/",
  //             ChildMenuInner:[
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Wordpress",
  //                     MenuItemLink:"/technology/wordpress",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Shopify",
  //                     MenuItemLink:"/technology/shopify",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Drupal",
  //                     MenuItemLink:"/technology/drupal",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Sitecore",
  //                     MenuItemLink:"/technology/sitecore",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"Magento",
  //                     MenuItemLink:"/technology/magento",
  //                 },
  //                 {
  //                     SubMenu:false,
  //                     MenuItemName:"WooCommerce",
  //                     MenuItemLink:"/technology/woocommerce",
  //                 },
  //             ],
  //         },
  //     ],
  // },
  {
    SubMenu: false,
    MenuItemName:"How We Work",
    MenuItemLink:"/how-we-work",
    ChildMenu:[],
  },
  {
      SubMenu:false,
      MenuItemName:"Blogs",
      MenuItemLink:"/blog",
      ChildMenu:[],
  },
  // {
  //   SubMenu:false,
  //   MenuItemName:"Portfolio",
  //   MenuItemLink:"/ourwork",
  //   ChildMenu:[],
  // },
  
  {
    SubMenu:false,
    MenuItemName:"Lets’Talk",
    MenuItemLink:"/contact",
    MenuItemButton: true,
    ChildMenu:[],
  }
];

const Header = () => {

  const [isOpen, setIsopen] = useState(false);
  const [isActive, setisActive] = useState(false);
  const [addActive, setaddActive] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const pathname = usePathname();

  const ToggleSidebar = () => {
      isOpen === true ? setIsopen(false) : setIsopen(true);
      setisActive(false);
      setaddActive(false);
  };

  useEffect(() => {
  if (isOpen) {
    document.body.classList.add("overflow-hidden");
  } else {
    document.body.classList.remove("overflow-hidden");
  }
}, [isOpen]);

  const handleMenuClose = () => {
  setIsopen(false);
};


  const OpenMenuActive = (ind) => {
    if (isActive === ind) {
      return setisActive(null);
    }
    setisActive(ind);
  };

 
  const OpenAddActive = (childInd) => {
    if (addActive === childInd) {
      return setaddActive(null);
    }
    setaddActive(childInd);
  };

  return (
    <header className={`absolute top-0 left-0 right-0 max-w-[100%] w-[100%] ${pathname.startsWith("/services/") ? "z-50" : ""}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2">
        <div className='flex relative items-center justify-between'>
          <div className="text-2xl font-bold text-gray-800 relative z-11 md:static">
            <Link href="/">
              <Image alt="logo" height="69" width="215" src="/logo.jpeg" className='filtered' />
            </Link>
          </div>
          <nav className="hidden lg:flex items-center">
            <ul className='md:flex md:space-x-0 lg:space-x-3 items-center'>
              {MenuItem && MenuItem.length > 0 ? (
                MenuItem.map((menuVal, Ind) => {
                  const isActive = pathname === menuVal.MenuItemLink;
                  return (
                    <li className={`${menuVal.SubMenu ? "group" : ""}`} onMouseEnter={() => setActiveMenu(menuVal.MenuItemName)} onMouseLeave={() => setActiveMenu(null)} key={Ind}>

                      {menuVal.SubMenu && menuVal.SubMenu ? (
                        <Link className={`px-2 md:py-7 lg:py-6 px-1 md:px-2 lg:px-3 lg:pr-5 md:pr-4 md:text-[15px] lg:text-[16px] block hover:text-[#d75201] cursor-pointer relative whitespace-nowrap ${isActive ? "text-[#d75201]" : "text-black"}`} onClick={() => setActiveMenu(null)} href={menuVal.MenuItemLink}
                        >
                          {menuVal.MenuItemName}
                          <svg className={`absolute right-0 top-[42%] w-4 h-4 group-hover:text-[#d75201] transition-transform duration-300 group-hover:rotate-180 ${isActive ? "text-[#d75201]" : "text-black"}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </Link>
                      ) : (
                      <Link className={menuVal.MenuItemButton === true ? "px-3 md:px-3 lg:px-5 py-2 block rounded-[5px] md:text-[15px] lg:text-[16px] bg-[#d75201] whitespace-nowrap text-white hover:text-[#ffffff] hover:bg-[#c24900]" : `px-1 md:px-2 lg:px-3 md:py-7 lg:py-6 md:text-[15px] lg:text-[16px] block hover:text-[#d75201] whitespace-nowrap ${isActive ? "text-[#d75201]" : "text-black"}`} href={menuVal.MenuItemLink}>{menuVal.MenuItemName}</Link>
                    )}
                    
                    {menuVal.SubMenu && (
                      <div className={`absolute top-full left-0 right-0 bg-white shadow-md rounded-[15px] z-10 ${activeMenu === menuVal.MenuItemName ? "block" : "hidden"}`}>
                        <div className='flex justify-between'>
                          <div className='w-[20%] bg-[#d75201] relative rounded-[15px] p-4 md:pt-[13%] lg:pt-[10%] overflow-hidden'>
                            <span className='absolute z-0 top-[-15] right-[-10] md:w-[80px] lg:w-[120px] md:h-[80px] lg:h-[120px] border border-t-0 border-r-0 left-[auto] rounded-full border-white z-1 bg-[#c24900]'></span>
                            <h4 className='text-white text-[20px] mb-7 font-semibold'>{menuVal.MenuItemName}</h4>
                            <p className='text-white text-[17px]'><span dangerouslySetInnerHTML={{ __html: menuVal.MenuItemNameDetails }} /></p>
                            <span className='absolute z-0 top-[auto] bottom-[-15] right-[auto] w-[130px] h-[130px] border border-l-0 border-b-0 left-[-15] rounded-full border-white z-1 bg-[#c24900]'></span>
                          </div>
                          <div className='w-[80%] bg-[var(--light-bg)] py-5 px-2'>
                            <div className='flex flex-wrap h-[100%]'>
                          {menuVal.ChildMenu && menuVal.ChildMenu.map((childVal, childInd) => {
                            return (
                              <div className={ menuVal.MenuColCount === '2' ? "md:w-[50%] px-4 py-2" : menuVal.MenuColCount === '4' ? "md:w-[33.333%] lg:w-[25%] px-4 py-4" : "md:w-[33.333%] lg:w-[33%] px-4 py-4" } key={childInd}>
                              <h5 className="mb-3 text-[18px] font-semibold text-[var(--theme-color)] before:content-[''] before:inline-block before:w-2 before:h-2 before:bg-[#c24900] before:mr-2 before:relative before:top-[-2]">{childVal.MenuItemName}</h5>
                              
                              { childVal.ChildMenuInner && childVal.ChildMenuInner &&
                              <ul className="[&>*]:text-[15px] space-y-2">
                                {childVal.ChildMenuInner && childVal.ChildMenuInner.map((cInnerVal, cInnerInd) => {
                                  return (
                                    <li key={cInnerInd}>
                                      <Link href={cInnerVal.MenuItemLink} onClick={() => setActiveMenu(null)} >{cInnerVal.MenuItemName}</Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            }
                              </div>
                            );
                          })}
                          </div>
                          </div>
                          {/* <div className='w-[20%] relative z-0'>
                            <Image src="/menuitem.png" alt="menu" height="300" width="316" className='h-[100%] object-cover rounded-[15px]' />
                          </div> */}
                        </div>
                        </div>
                      )}
                    
                      </li>
                  );
                })
              ) : (
                <li>No menu items available</li>
              )}
          </ul>
          </nav>
          
           <div onClick={ToggleSidebar} className={` lg:hidden triggerBtn z-99 ${isOpen == true ? 'mobile-open' : ''} `}>
              <div className="trigger1" >
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
        </div>
      </div>
      <div className={`custom-3d-menuactive ${isOpen == true ? 'custom-3d-menuplay' : ''}`} >
        <ul className={`custom-3d-effect ${isOpen == true ? 'custom-3d-play' : '' }`}>
          {MenuItem && MenuItem.length > 0 ? (
            MenuItem.map((menuVal, Ind) => {
              return (
                <li
                  className={`menu-item ${menuVal.SubMenu ? "has-submenu" : ""}`}
                  key={Ind}
                >
                  {menuVal.SubMenu && menuVal.SubMenu ? (
                    <span
                      className={`flex py-3 px-2 text-[15px] sm:text-[17px] text-white relative leading-tight ${isActive === Ind ? "active" : ""}`}
                      onClick={() => OpenMenuActive(Ind)}
                    >
                      {menuVal.MenuItemName}
                      <svg className={`relative top-1 left-1 w-4 h-4 text-white ${isActive === Ind ? "rotate-180" : ""} `} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  ) : (
                    <Link href={menuVal.MenuItemLink} onClick={handleMenuClose} className='block py-3 px-2 text-[15px] sm:text-[17px] text-white leading-tight'>{menuVal.MenuItemName}</Link>
                  )}

                  {menuVal.SubMenu && (
                    <ul className={`bg-[rgba(221,221,221,0.2)] pl-2 ${isActive === Ind ? "block" : "hidden"}`}>
                      {menuVal.ChildMenu && menuVal.ChildMenu.map((childVal, childInd) => {
                        return (
                          <li
                            className={`menu-item ${childVal.SubMenu ? "has-submenu" : ""}`}
                            key={childInd}
                          >
                            {childVal.SubMenu ? (
                              <span
                                className={`flex py-3 px-2 text-[15px] sm:text-[17px] text-white relative leading-tight ${addActive === childInd ? "active" : ""}`}
                                onClick={() => OpenAddActive(childInd)}
                              >
                                {childVal.MenuItemName}
                                <svg className={`relative top-1 left-1 w-4 h-4 text-white ${addActive === childInd ? "rotate-180" : ""} `} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                              </span>
                            ) : (
                              <Link href={menuVal.MenuItemLink} onClick={handleMenuClose} className='block py-3 px-2 text-[15px] sm:text-[17px] text-white leading-tight'>{childVal.MenuItemName}</Link>
                            )}
                          { childVal.ChildMenuInner && childVal.ChildMenuInner &&
                           <ul className={`bg-[rgba(221,221,221,0.1)] pl-2 ${addActive === childInd ? "block" : "hidden"}`}>
                            {childVal.ChildMenuInner && childVal.ChildMenuInner.map((cInnerVal, cInnerInd) => {
                              return (
                                <li className="menu-item" key={cInnerInd}>
                                  <Link href={cInnerVal.MenuItemLink} onClick={handleMenuClose} className='block py-3 px-2 text-[15px] sm:text-[17px] text-white leading-tight'>{cInnerVal.MenuItemName}</Link>
                                </li>
                              );
                            })}
                          </ul>
                         }
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })
          ) : (
            <li>No menu items available</li>
          )}
        </ul>
      </div>
    </header>
  )
}

export default Header
