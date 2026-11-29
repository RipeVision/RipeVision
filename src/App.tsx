import { useEffect } from 'react'
import Hero from './hero/Hero'
import { SectionNav } from './components/SectionNav'
import { Intro } from './sections/Intro'
import { Advisors } from './sections/Advisors'
import { Problem } from './sections/Problem'
import { Origin } from './sections/Origin'
import { Team } from './sections/Team'
import { Why } from './sections/Why'
import { Survey } from './sections/Survey'
import { InReview } from './sections/InReview'
import { HowRipeVisionWorks } from './sections/HowRipeVisionWorks'
import { Model } from './sections/Model'
import { Market } from './sections/Market'
import { Solution } from './sections/Solution'
import { RoadAhead } from './sections/RoadAhead'
import { PrototypeStatus } from './sections/PrototypeStatus'
import { NextStep } from './sections/NextStep'
import { FAQ } from './sections/FAQ'
import { Footer } from './sections/Footer'
import { assertInvariants } from './lib/survey'

export default function App() {
  useEffect(() => {
    assertInvariants()
  }, [])

  return (
    <>
      <Hero />
      <SectionNav />
      <div className="content">
        <Intro />
        <Advisors />
        <Problem />
        <Origin />
        <Why />
        <Survey />
        <Team />
        <InReview />
        <HowRipeVisionWorks />
        <Model />
        <Market />
        <Solution />
        <RoadAhead />
        <PrototypeStatus />
        <NextStep />
        <FAQ />
        <Footer />
      </div>
    </>
  )
}
