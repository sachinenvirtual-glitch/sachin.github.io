'use client';

import { motion } from 'framer-motion';
import { AlertCircle, Clock, Users, TrendingDown, Zap, Shield } from 'lucide-react';

const painPoints = [
  {
    icon: Clock,
    title: 'Slow Vendor Response Times',
    description: 'Celigo support waits for business hours. Your integration breaks at 2 AM. You wait until Monday.',
    impact: 'Hours of downtime = thousands in lost revenue',
  },
  {
    icon: Users,
    title: 'Generic Support, Not Expert Help',
    description: 'Support tickets get assigned to whoever is available. Most don\'t understand your specific use case.',
    impact: 'Multiple escalations, wrong solutions, wasted time',
  },
  {
    icon: TrendingDown,
    title: 'Integration Degradation Over Time',
    description: 'No one proactively monitoring your flows. Small issues compound into major problems.',
    impact: 'Data sync failures, revenue impact, customer dissatisfaction',
  },
  {
    icon: AlertCircle,
    title: 'Post-Go-Live Abandonment',
    description: 'Launch your integration successfully, then get minimal support as you scale.',
    impact: 'You figure it out alone or pay consultants hourly',
  },
  {
    icon: Zap,
    title: 'No Performance Optimization',
    description: 'Your integration works, but runs inefficiently. Slow data sync, unnecessary API calls.',
    impact: 'Higher costs, slower business processes, frustrated teams',
  },
  {
    icon: Shield,
    title: 'Compliance & Security Gaps',
    description: 'No one ensuring your integrations meet security, compliance, and audit requirements.',
    impact: 'Potential vulnerabilities, audit failures, reputation risk',
  },
];

export function PainPoints() {
  return (
    <section className="py-20 bg-background border-t border-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-6">
            <AlertCircle className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-medium">The Real Problem</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Generic Celigo Support <span className="text-accent">Isn't Built for You</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            You're not a generic customer. Your integrations are business-critical. Yet you're stuck with generic support that treats your $50k integration the same as a free tier.
          </p>
        </motion.div>

        {/* Pain points grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={index}
                className="group relative bg-card/30 backdrop-blur border border-accent/10 hover:border-accent/30 rounded-lg p-6 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, borderColor: '#d4a76a' }}
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-1 h-12 bg-gradient-to-b from-accent to-transparent rounded-r opacity-0 group-hover:opacity-100 transition-opacity" />

                <Icon className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-lg font-semibold mb-2 text-foreground">{point.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{point.description}</p>
                <div className="pt-4 border-t border-accent/10">
                  <p className="text-xs text-accent font-medium">
                    💰 Impact: {point.impact}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-2">
            Sound familiar? Most Celigo users experience 3-4 of these challenges.
          </p>
          <p className="text-accent font-semibold">
            There's a better way. Keep reading.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
