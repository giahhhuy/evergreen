import About from '../components/About'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import Team from '../components/Team'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <About />
        <Services />
        <WhyChooseUs />
        <Team />
      </main>
      <Footer />
    </>
  )
}
