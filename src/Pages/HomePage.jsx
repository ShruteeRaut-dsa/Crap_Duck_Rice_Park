import { useEffect } from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../Components/home/HeroSection'
import AboutSection from '../Components/home/AboutSection'
import EcosystemSection from '../Components/home/EcosystemSection'
import ActivitiesSection from '../Components/home/ActivitiesSection'
import SeasonsSection from '../Components/home/SeasonsSection'
import TestimonialsSection from '../Components/home/TestimonialsSection'
import VisitSection from '../Components/home/VisitSection'
import ProgramsProjects from '../Components/home/ProgramsProjects'
import WhereWeWork from '../Components/home/WhereWeWork'


const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, transition: { duration: 0.4 } },
}

export default function HomePage() {
  useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <motion.main className="page-wrapper" variants={pageVariants} initial="hidden" animate="visible" exit="exit">
      <HeroSection />
      <AboutSection />
      <EcosystemSection />
      <WhereWeWork />
      
        <ProgramsProjects/>
      
      <ActivitiesSection />
      <SeasonsSection />
      <TestimonialsSection />
      <VisitSection />
    </motion.main>
  )
}