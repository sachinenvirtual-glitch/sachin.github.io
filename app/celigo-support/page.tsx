'use client';

import { useState } from 'react';
import { CeligoHero } from '@/components/celigo/hero';
import { PainPoints } from '@/components/celigo/pain-points';
import { ManagedSupportServices } from '@/components/celigo/managed-support-services';
import { WhySynttara } from '@/components/celigo/why-synttara';
import { CaseStudy } from '@/components/celigo/case-study';
import { EngagementProcess } from '@/components/celigo/engagement-process';
import { FAQ } from '@/components/celigo/faq';
import { Testimonials } from '@/components/celigo/testimonials';
import { ClosingCTA } from '@/components/celigo/closing-cta';
import { ZohoBookingModal } from '@/components/celigo/zoho-booking-modal';
import { Footer } from '@/components/footer';

export default function CeligoSupportPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleCTAClick = () => {
    setIsBookingOpen(true);
  };

  return (
    <>
      <main className="min-h-screen bg-background">
        <CeligoHero onCTAClick={handleCTAClick} />
        <PainPoints />
        <ManagedSupportServices />
        <WhySynttara />
        <CaseStudy />
        <EngagementProcess onCTAClick={handleCTAClick} />
        <FAQ />
        <Testimonials />
        <ClosingCTA onCTAClick={handleCTAClick} />
      </main>
      <Footer />
      <ZohoBookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
