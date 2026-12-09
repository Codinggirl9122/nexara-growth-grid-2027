import nexaraLogo from '../assets/nexara-logo.png'

export default function NexaraLogo({ className = 'h-9 sm:h-11 w-auto' }) {
  return (
    <img
      src={nexaraLogo}
      alt="NEXARA NETWORK"
      className={`object-contain select-none ${className}`}
    />
  )
}
