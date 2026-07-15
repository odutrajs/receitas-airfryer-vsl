import UrgencyBar from './components/UrgencyBar';
import LangSwitcher from './components/LangSwitcher';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import SolutionSection from './components/SolutionSection';
import RecipeGallery from './components/RecipeGallery';
import PerfectForSection from './components/PerfectForSection';
import BonusSection from './components/BonusSection';
import ReviewsSection from './components/ReviewsSection';
import PricingSection from './components/PricingSection';
import GuaranteeSection from './components/GuaranteeSection';
import DeliverySection from './components/DeliverySection';
import FaqSection from './components/FaqSection';
import FinalCta from './components/FinalCta';
import StickyCta from './components/StickyCta';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <UrgencyBar />
      <LangSwitcher />
      <Hero />
      <PainSection />
      <SolutionSection />
      <RecipeGallery />
      <PerfectForSection />
      <BonusSection />
      <ReviewsSection />
      <PricingSection />
      <GuaranteeSection />
      <DeliverySection />
      <FaqSection />
      <FinalCta />
      <StickyCta />
      <Footer />
    </>
  );
}
