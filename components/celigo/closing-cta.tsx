'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ClosingCTAProps {
  onCTAClick: () => void;
}

export function ClosingCTA({ onCTAClick }: ClosingCTAProps) {
  return (
    <section className="py-20 bg-background border-t border-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          className="relative bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 border border-accent/30 rounded-lg p-12 md:p-16 text-center overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Animated background elements */}
          <motion.div
            className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl"
            animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl"
            animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          <div className="relative z-10">
            {/* Heading */}
            <motion.h2
              className="text-4xl sm:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Ready to Transform Your Celigo Support?
            </motion.h2>

            {/* Subheading */}
            <motion.p
              className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
            >
              Let's start with a quick 30-minute discovery call. We'll learn about your integration, identify gaps, and show you how Synttara can help.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-background font-semibold group"
                onClick={onCTAClick}
              >
                <Calendar className="mr-2 w-5 h-5" />
                Book Discovery Call
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            {/* Additional info */}
            <motion.div
              className="mt-12 pt-8 border-t border-accent/20 space-y-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">✓ 30 minutes</span> – No long meetings
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">✓ Free assessment</span> – Come learn about your options
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">✓ No obligation</span> – See if it's a fit
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
