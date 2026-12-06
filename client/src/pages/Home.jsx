import { Helmet } from 'react-helmet-async'
import Layout from '../components/Layout'
import HeroVideo from '../components/luxury/HeroVideo'
import LuxuryIntroSection from '../components/home/LuxuryIntroSection'
import StayAndRevelSection from '../components/home/StayAndRevelSection'
import WelcomeSection from '../components/home/WelcomeSection'
import RoomsSection from '../components/home/RoomsSection'
import ExperiencesSection from '../components/home/ExperiencesSection'
import GallerySection from '../components/home/GallerySection'
import OffersSection from '../components/home/OffersSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import ContactSection from '../components/home/ContactSection'

export default function Home() {
  return (
    <Layout>
      <Helmet>
        <title>Golden Tree — Luxury Hotel &amp; Resort | Experience Luxury, Embrace Nature</title>
        <meta
          name="description"
          content="Golden Tree is a premium luxury hotel and resort offering elegant suites, fine dining, spa and serene surroundings. Discover exceptional hospitality — book your stay today."
        />
        <meta property="og:title" content="Golden Tree — Luxury Hotel & Resort" />
        <meta
          property="og:description"
          content="Experience Luxury. Embrace Nature. Discover exceptional hospitality, beautiful surroundings and unforgettable stays at Golden Tree."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/my-new-website/" />
      </Helmet>

      <HeroVideo />
      <LuxuryIntroSection />
      <StayAndRevelSection />
      <WelcomeSection />
      <RoomsSection />
      <ExperiencesSection />
      <GallerySection />
      <OffersSection />
      <TestimonialsSection />
      <ContactSection />
    </Layout>
  )
}