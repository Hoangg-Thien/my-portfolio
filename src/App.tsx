import { Footer, Header } from '@/components/layout'
import { About, EducationContact, Experience, Hero, Projects, Skills } from '@/sections'

export default function App() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Experience />
        <EducationContact />
      </main>
      <Footer />
    </div>
  )
}
