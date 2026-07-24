import Hero from './components/Hero.jsx'
import PhotoReveal from './components/PhotoReveal.jsx'
import VoteSection from './components/VoteSection.jsx'
import QualitiesSection from './components/QualitiesSection.jsx'
import FeedbackForm from './components/FeedbackForm.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <main className="relative bg-ink">
      <div className="grain" />
      <Hero />
      <PhotoReveal />
      <VoteSection />
      <QualitiesSection />
      <FeedbackForm />
      <Footer />
    </main>
  )
}
