import { BackToTop } from './components/common/BackToTop';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ScrollProgress } from './components/common/ScrollProgress';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AudienceSection } from './components/sections/AudienceSection';
import { CapabilityMarquee } from './components/sections/CapabilityMarquee';
import { ContactSection } from './components/sections/ContactSection';
import { FaqSection } from './components/sections/FaqSection';
import { HeroSection } from './components/sections/HeroSection';
import { MetricsSection } from './components/sections/MetricsSection';
import { ModulesSection } from './components/sections/ModulesSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ShowcaseSection } from './components/sections/ShowcaseSection';
import { VisualGallerySection } from './components/sections/VisualGallerySection';

export function App() {
  return (
    <ErrorBoundary fallbackTitle="Mago Works encountered an unexpected error">
      <ScrollProgress />
      <Navbar />
      <main>
        <ErrorBoundary fallbackTitle="Hero preview unavailable">
          <HeroSection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Capabilities ticker unavailable">
          <CapabilityMarquee />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Highlights unavailable">
          <MetricsSection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Visual showcase unavailable">
          <VisualGallerySection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Platform modules unavailable">
          <ModulesSection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Interactive preview unavailable">
          <ShowcaseSection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Workflow overview unavailable">
          <ProcessSection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Client overview unavailable">
          <AudienceSection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="FAQ unavailable">
          <FaqSection />
        </ErrorBoundary>
        <ErrorBoundary fallbackTitle="Contact form unavailable">
          <ContactSection />
        </ErrorBoundary>
      </main>
      <Footer />
      <BackToTop />
    </ErrorBoundary>
  );
}
export default App;
