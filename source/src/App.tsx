import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { Problem, Origin } from './sections/Story'
import { Fruits } from './sections/Fruits'
import { Interviews } from './sections/Interviews'
import { Proof } from './sections/Proof'
import { Voices } from './sections/Voices'
import { Market, Solution as GetStarted } from './sections/Business'
import { HowItWorks, Customers, Pilot, Team, Research } from './sections/Product'
import { Network } from './sections/Network'
import { Faq, Contact, Footer } from './sections/End'

export default function App() {
  return (
    <>
      <a className="skip" href="#problem">Skip the intro</a>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Fruits />
        <Proof />
        <Market />
        <Customers />
        <Network />
        <Pilot />
        <GetStarted />
        <Team />
        <Origin />
        <Voices />
        <Research />
        <Interviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
