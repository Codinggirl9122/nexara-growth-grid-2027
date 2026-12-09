import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import RegistrationSection from './components/RegistrationSection'
import Footer from './components/Footer'

export default function App() {
  const scrollToRegister = () => {
    const el = document.getElementById('register')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9FF] text-[#061B42]">
      <Navbar onRegisterClick={scrollToRegister} />

      <main className="flex-1">
        <HeroSection />
        <RegistrationSection />
      </main>

      <Footer />
    </div>
  )
}
