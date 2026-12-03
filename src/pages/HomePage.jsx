import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyEpiq from '../components/WhyEpiq';
import ContactSection from '../components/ContactSection';
import CtaBanner from '../components/CtaBanner';

export default function HomePage({
  selectedService,
  onSelectService,
  onOpenConsultation,
  onNavigateToServices,
  onNavigateToAbout,
}) {
  return (
    <>
      <Hero
        onOpenConsultation={onOpenConsultation}
        onNavigateToServices={onNavigateToServices}
      />
      <Services
        onSelectService={onSelectService}
        onNavigateToServices={onNavigateToServices}
      />
      <WhyEpiq
        onOpenConsultation={onOpenConsultation}
        onNavigateToAbout={onNavigateToAbout}
      />
      <ContactSection
        selectedService={selectedService}
        onServiceChange={onSelectService}
      />
      <CtaBanner />
    </>
  );
}
