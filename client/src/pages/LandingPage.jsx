import HeroSection from '../components/landing/HeroSection'
import HowItWorksSection from '../components/landing/HowItWorksSection'
import UpcomingEventsSection from '../components/landing/UpcomingEventsSection'
import ForManagersSection from '../components/landing/ForManagersSection'
import ClosingCtaSection from '../components/landing/ClosingCtaSection'
import LandingFooter from '../components/landing/LandingFooter'

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <HowItWorksSection />
      <UpcomingEventsSection />
      <ForManagersSection />
      <ClosingCtaSection />
      <LandingFooter />
    </div>
  )
}
