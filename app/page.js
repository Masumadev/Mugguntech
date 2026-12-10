import React from 'react'
import DrivingPartners from '@/components/drivingPartners';
import HeroSectionMain from '@/components/heroSectionMain';
import InsightsTrends from '@/components/insightsTrends';
import OurProcess from '@/components/ourProcess'
import OurWork from '@/components/ourWork';
import GloballyRecognized from '@/components/globallyRecognized';
import SkilledDevelopers from '@/components/skilledDevelopers';
import TechStack from '@/components/techStack';
import RrustedLeaders from '@/components/trustedLeaders';
import PartnerLogo from '@/components/partnerLogo';
import TrustedExcellence from '@/components/trustedExcellence';
import GlobalExpertise from '@/components/globalExpertise';
import DigitalInnovation from '@/components/digitalInnovation';
import CompleteDigitalSolutions from '@/components/completeDigitalSolutions';
import WorkingHours from '@/components/workingHours';
import StartConversation from '@/components/startConversation';
import blogData from './db/blog';
import BusinessesTrust from '@/components/businessesTrust';
import OurExpertise from '@/components/ourExpertise';

  const logos = [
    '/netflix.png',
    '/spacex.png',
    '/amazon.png',
    '/it.png',
    '/microsoft.png',
    '/adobe.png',
    '/netflix.png',
    '/spacex.png',
    '/amazon.png',
    '/it.png',
    '/microsoft.png',
    '/adobe.png',
  ];

    const DrivingLogos = [
    '/microsoft.png',
    '/adobe.png',
    '/sofify.png',
    '/bigcommerce.png',
    '/contentful.png',
    '/microsoft.png',
    '/adobe.png',
    '/sofify.png',
    '/bigcommerce.png',
    '/contentful.png',
    '/microsoft.png',
    '/adobe.png',
    '/sofify.png',
    '/bigcommerce.png',
    '/contentful.png',
  ];

  const GloballyLogos = [
    '/clutch.png',
    '/goodfirms.webp',
    '/gartner.png',
    '/techreviewer.webp',
    '/designrush.webp',
    '/softwareworld.webp',
    '/itfirms.webp',
    '/trustpilot.webp',
    '/inc.png',
    '/themanifest.webp',
    '/clutch.png',
    '/goodfirms.webp',
    '/gartner.png',
    '/techreviewer.webp',
    '/designrush.webp',
    '/softwareworld.webp',
    '/itfirms.webp',
    '/trustpilot.webp',
    '/inc.png',
    '/themanifest.webp',
  ]

  

const expertiseData = [
    // 1. Software Development
    {
        icon: '/software-development.png',
        title: 'Custom Software Development',
        url: '/services/custom-software-development',
        content: 'End-to-end tailored software solutions designed around your workflows and business goals.'
    },
    {
        icon: '/web-development.png',
        title: 'Web Application Development',
        url: '/services/web-application-development',
        content: 'Build scalable, high-performance web applications using React, Next.js, and modern frameworks.'
    },
    {
        icon: '/mobile-app.png',
        title: 'Mobile App Development (iOS & Android)',
        url: '/services/mobile-app-development-ios-and-android',
        content: 'Develop fast, intuitive mobile applications for iOS and Android with seamless user experiences.'
    },
    {
        icon: '/erp-crm.png',
        title: 'Enterprise Software Solutions (ERP & CRM)',
        url: '/services/erp-and-crm-development',
        content: 'Optimize business operations with customized ERP and CRM solutions for better productivity.'
    },
    {
        icon: '/api-integration.png',
        title: 'API Development & Integration',
        url: '/services/api-development-and-integration',
        content: 'Connect applications and third-party platforms through secure and scalable API integrations.'
    },

    // 2. UI/UX & Product Design
    {
        icon: '/ui-ux.png',
        title: 'UI/UX Design & Strategy',
        url: '/services/ui-ux-design-and-strategy',
        content: 'Create intuitive, engaging, and user-focused digital experiences through strategic UI/UX design.'
    },
    {
        icon: '/wireframe.png',
        title: 'Wireframing & Interactive Prototyping',
        url: '/services/wireframing-and-interactive-prototyping',
        content: 'Transform ideas into interactive prototypes and structured wireframes before development.'
    },
    {
        icon: '/website-design.png',
        title: 'Website & Application Design',
        url: '/services/website-and-application-design',
        content: 'Design modern, visually appealing websites and applications focused on usability and performance.'
    },
    {
        icon: '/design-system.png',
        title: 'Design Systems & Visual Branding',
        url: '/services/design-systems-and-visual-branding',
        content: 'Build consistent brand identities and scalable design systems for digital products.'
    },
    {
        icon: '/responsive-design.png',
        title: 'Responsive & Cross-Platform Design',
        url: '/services/responsive-and-cross-platform-design',
        content: 'Deliver seamless user experiences across mobile, tablet, and desktop devices.'
    },

    // 3. Cloud & IT Infrastructure
    {
        icon: '/cloud.png',
        title: 'Cloud Infrastructure Management',
        url: '/services/cloud-infrastructure-management',
        content: 'Manage and optimize secure, reliable, and scalable cloud infrastructure for your business.'
    },
    {
        icon: '/cloud-migration.png',
        title: 'Cloud Migration & Deployment',
        url: '/services/cloud-migration-and-deployment',
        content: 'Move your applications and business systems to the cloud with efficient deployment strategies.'
    },
    {
        icon: '/server.png',
        title: 'Server Management & Administration',
        url: '/services/server-management-and-administration',
        content: 'Maintain server performance, security, reliability, and continuous business operations.'
    },
    {
        icon: '/it-infrastructure.png',
        title: 'IT Infrastructure Setup',
        url: '/services/it-infrastructure-setup',
        content: 'Build robust IT infrastructure tailored to your organization’s operational requirements.'
    },
    {
        icon: '/network.png',
        title: 'Networking & Connectivity',
        url: '/services/networking-and-connectivity',
        content: 'Establish secure and reliable networking solutions for seamless business connectivity.'
    },
    {
        icon: '/data-center.png',
        title: 'Data Center Solutions',
        url: '/services/data-center-solutions',
        content: 'Deliver reliable data center solutions for storage, computing, infrastructure, and management.'
    },

    // 4. Cybersecurity Solutions
    {
        icon: '/network-security.png',
        title: 'Network Security & Protection',
        url: '/services/network-security-and-protection',
        content: 'Protect business networks with advanced security solutions and proactive threat prevention.'
    },
    {
        icon: '/vulnerability.png',
        title: 'Vulnerability Assessment',
        url: '/services/vulnerability-assessment',
        content: 'Identify security weaknesses and vulnerabilities to strengthen your digital infrastructure.'
    },
    {
        icon: '/security-audit.png',
        title: 'Security Audits & Risk Assessment',
        url: '/services/security-audits-and-risk-assessment',
        content: 'Evaluate security systems, identify potential risks, and improve your organization’s security posture.'
    },
    {
        icon: '/firewall.png',
        title: 'Firewall & Endpoint Security',
        url: '/services/firewall-and-endpoint-security',
        content: 'Secure business networks, devices, and endpoints with advanced protection solutions.'
    },
    {
        icon: '/data-protection.png',
        title: 'Data Protection & Encryption',
        url: '/services/data-protection-and-encryption',
        content: 'Protect confidential business information through encryption and comprehensive data security.'
    },
    {
        icon: '/security-monitoring.png',
        title: 'Security Monitoring & Management',
        url: '/services/security-monitoring-and-management',
        content: 'Monitor IT environments and proactively detect, manage, and respond to security threats.'
    },

    // 5. Microsoft Business Solutions
    {
        icon: '/microsoft-365.png',
        title: 'Microsoft 365 Implementation',
        url: '/services/microsoft-365-implementation',
        content: 'Improve business productivity with professional Microsoft 365 setup and implementation.'
    },
    {
        icon: '/azure.png',
        title: 'Microsoft Azure Cloud Services',
        url: '/services/microsoft-azure-cloud-services',
        content: 'Leverage Microsoft Azure for scalable cloud infrastructure, hosting, and business solutions.'
    },
    {
        icon: '/teams-sharepoint.png',
        title: 'Microsoft Teams & SharePoint',
        url: '/services/microsoft-teams-and-sharepoint',
        content: 'Enhance workplace collaboration, communication, and document management.'
    },
    {
        icon: '/business-email.png',
        title: 'Business Email Solutions',
        url: '/services/business-email-solutions',
        content: 'Set up professional business email solutions for secure and reliable communication.'
    },
    {
        icon: '/power-bi.png',
        title: 'Microsoft Power BI & Analytics',
        url: '/services/microsoft-power-bi-and-analytics',
        content: 'Convert complex business data into actionable insights with interactive Power BI dashboards.'
    },
    {
        icon: '/automation.png',
        title: 'Microsoft Business Automation',
        url: '/services/microsoft-business-automation',
        content: 'Automate business workflows and improve productivity using Microsoft automation solutions.'
    },

    // 6. eCommerce Development
    {
        icon: '/shopify.png',
        title: 'Shopify Development',
        url: '/services/shopify-development',
        content: 'Build customized Shopify stores with powerful features and conversion-focused shopping experiences.'
    },
    {
        icon: '/woocommerce.png',
        title: 'WooCommerce Development',
        url: '/services/woocommerce-development',
        content: 'Create flexible WooCommerce stores with custom functionality and seamless WordPress integration.'
    },
    {
        icon: '/ecommerce.png',
        title: 'Custom eCommerce Solutions',
        url: '/services/custom-ecommerce-solutions',
        content: 'Develop tailored eCommerce platforms designed to meet your unique business requirements.'
    },
    {
        icon: '/payment-gateway.png',
        title: 'Payment Gateway Integration',
        url: '/services/payment-gateway-integration',
        content: 'Integrate secure and reliable payment gateways for smooth online transactions.'
    },
    // {
    //     icon: '/ecommerce-support.png',
    //     title: 'eCommerce Maintenance & Support',
    //     url: '/services/ecommerce-maintenance-and-support',
    //     content: 'Keep your online store secure, updated, optimized, and running smoothly.'
    // }
];



const HomePage = () => {
  return (
    <>
    <HeroSectionMain />
    {/* <PartnerLogo logos={logos} titleAlign="left" title="" /> */}
    {/* <DrivingPartners /> */}
    {/* <GloballyRecognized /> */}
    {/* <RrustedLeaders /> */}
    <OurExpertise 
    title='Our Expertise – Tailored <span class="text-[var(--theme-color)]">Digital Solutions</span> for You'
    subtitle="We specialize in building intelligent, adaptable, and result-driven digital products."
    gridType={3}
    data={expertiseData} />
    {/* <TrustedExcellence /> */}
    {/* <DigitalInnovation /> */}
    <TechStack />
    <BusinessesTrust />
    {/* <CompleteDigitalSolutions /> */}
    {/* <WorkingHours /> */}
    {/* <OurWork /> */}
    {/* <PartnerLogo logos={DrivingLogos} titleAlign="left" title={<>Our Strategic <span className="text-[var(--theme-color)]">Technology</span><br className="hidden sm:block" /> Alliances</>} />
    <PartnerLogo logos={GloballyLogos} titleAlign="left" title={<>Award-Winning Expertise. <br/><span className='text-[var(--theme-color)]'>Trusted Worldwide</span></>} /> */}
    {/* <SkilledDevelopers /> */}
    {/* <OurProcess /> */}
    <InsightsTrends slides={blogData.slice(0, 9)} title="Insights & Trends in <span class='text-[var(--theme-color)]'>Tech</span>" />
    {/* <StartConversation /> */}
    <GlobalExpertise />
    </>
  )
}

export default HomePage;