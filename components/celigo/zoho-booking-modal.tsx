'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface ZohoBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ZohoBookingModal({ isOpen, onClose }: ZohoBookingModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-background border border-accent/30 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="sticky top-0 bg-background border-b border-accent/10 p-6 flex items-center justify-between z-10">
                <h2 className="text-2xl font-bold text-foreground">Book Your Discovery Call</h2>
                <button
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Zoho Booking Embed */}
                <div className="mb-6">
                  <p className="text-muted-foreground mb-4">
                    Select a time that works best for you. Our team will reach out with meeting details.
                  </p>
                </div>

                {/* Zoho Booking Frame - Add your Zoho Booking URL here */}
                <div className="mb-6 p-6 bg-accent/5 border border-accent/20 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground mb-3">
                    📅 To connect your Zoho Booking calendar:
                  </p>
                  <ol className="text-sm text-muted-foreground text-left space-y-2 mb-4">
                    <li>1. Set up your Zoho Booking widget</li>
                    <li>2. Get your embed URL from Zoho Booking settings</li>
                    <li>3. Replace the iframe src in zoho-booking-modal.tsx with your URL</li>
                  </ol>
                  <p className="text-xs text-muted-foreground italic">
                    Or use the email fallback below to collect booking requests.
                  </p>
                </div>

                {/* Alternative text if no embed */}
                <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-lg text-center">
                  <p className="text-sm text-muted-foreground mb-3">
                    Can&apos;t see the booking widget? No problem.
                  </p>
                  <a
                    href="mailto:hello@synttara.com?subject=Book%20Discovery%20Call%20-%20Celigo%20Managed%20Support"
                    className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-semibold transition-colors"
                  >
                    Email us to schedule
                    <span>→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
