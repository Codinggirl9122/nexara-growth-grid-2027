import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import RegistrationSection from './components/RegistrationSection'
import Footer from './components/Footer'
import ThankYouModal from './components/ThankYouModal'

export default function App() {
  const [isThankYouOpen, setIsThankYouOpen] = useState(true)

  const handleOpenThankYou = () => {
    setIsThankYouOpen(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9FF] text-[#061B42]">
      <Navbar onOpenThankYou={handleOpenThankYou} />

      <main className="flex-1">
        <HeroSection />
        <RegistrationSection onOpenThankYou={handleOpenThankYou} />
      </main>

      <Footer />

      <ThankYouModal
        isOpen={isThankYouOpen}
        onClose={() => setIsThankYouOpen(false)}
      />
    </div>
  )
}
