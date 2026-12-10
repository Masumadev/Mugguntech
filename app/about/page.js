import AboutDetails from '@/components/aboutDetails';
import BusinessesTrust from '@/components/businessesTrust';
import GlobalExpertise from '@/components/globalExpertise';
import HeroSectionAboutPage from '@/components/heroSectionAboutPage';
import MeetTheMinds from '@/components/meetTheMinds';
import OurExpertise from '@/components/ourExpertise';
import OurGrowthNumbers from '@/components/ourGrowthNumbers';
import OurJourney from '@/components/ourJourney';
import StartConversation from '@/components/startConversation';
import TrustedGlobalBrands from '@/components/trustedGlobalBrands';
import React from 'react'

const Page = () => {
  return (
    <>
      <HeroSectionAboutPage />
      <AboutDetails />
      <BusinessesTrust />
      <OurExpertise />
      {/* <MeetTheMinds /> */}
      <OurGrowthNumbers />
      {/* <OurJourney /> */}
      {/* <TrustedGlobalBrands /> */}
      {/* <StartConversation /> */}
      <GlobalExpertise />
    </>
  )
}

export default Page;