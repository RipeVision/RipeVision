import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { Problem, Origin, Why } from './sections/Story'
import { Survey } from './sections/Survey'
import { Fruits } from './sections/Fruits'
import { Interviews } from './sections/Interviews'
import { Proof, Advisors } from './sections/Proof'
import { Solution, Market, Roadmap, Status } from './sections/Business'
import { Faq, Contact, Footer } from './sections/End'

export default function App() {
  return (
    <>
      <a className="skip" href="#problem">Skip the intro</a>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Origin />
        <Why />
        <Fruits />
        <Survey />
        <Interviews />
        <Proof />
        <Advisors />
        <Solution />
        <Market />
        <Roadmap />
        <Status />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
