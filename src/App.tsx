import { useState } from 'react';
import { CtaFooter } from './components/CtaFooter';
import { FaqSection } from './components/FaqSection';
import { FloatingActions } from './components/FloatingActions';
import { HeroBento } from './components/HeroBento';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { ProofSection } from './components/ProofSection';
import { ServicesBento } from './components/ServicesBento';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <Navbar />

      <main>
        <HeroBento />
        <ServicesBento />
        <TestimonialsSection />
        <ProofSection />
        <FaqSection />
        <CtaFooter />
      </main>

      <FloatingActions onOpenOrderModal={() => setIsOrderModalOpen(true)} />
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />
    </div>
  );
}
