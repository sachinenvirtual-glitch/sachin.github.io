'use client';

import { motion } from 'framer-motion';
import { Award, Users, Clock, CheckCircle, Zap } from 'lucide-react';

const credentials = [
  {
    icon: Award,
    number: '12+',
    label: 'Years NetSuite & Celigo Experience',
    description: 'Thousands of integrations designed, built, and optimized',
  },
  {
    icon: CheckCircle,
    number: 'Celigo',
    label: 'Level 4 Certification',
    description: 'Highest Celigo expertise tier—only 2% of consultants achieve this',
  },
  {
    icon: Zap,
    number: '500+',
    label: 'Integrations Actively Managed',
    description: 'From simple 2-system connectors to complex multi-flow orchestrations',
  },
  {
    icon: Clock,
    number: '99.8%',
    label: 'Average Uptime SLA',
    description: 'Enterprise-grade monitoring and proactive maintenance',
  },
];

const whyChooseUs = [
  {
    title: 'Experts, Not Generalists',
    description: 'Every team member is a certified Celigo expert with real production experience. We live and breathe integrations.',
  },
  {
    title: 'Proactive, Not Reactive',
    description: 'We catch issues before they become crises. Your integrations are monitored 24/7 with automated alerts and weekly health reports.',
  },
  {
    title: 'Your Business Matters',
    description: 'We understand NetSuite, ecommerce, 3PL, and enterprise workflows. We fix your issues in context of your business goals.',
  },
  {
    title: 'Speed & Reliability',
    description: 'Average 4-hour response time, not 3+ day waits. When issues arise, we fix them fast and prevent recurrence.',
  },
  {
    title: 'SLA Guarantees',
    description: '99.8% uptime SLA, 4-hour response time, and dedicated support. Miss our targets? Your bill gets reduced.',
  },
  {
    title: 'Cost Effective',
    description: 'Pay one predictable monthly fee instead of hourly emergency consulting. Planned maintenance beats crisis firefighting.',
  },
];

export function WhySynttara() {
  return (
    <section className="py-20 bg-background border-t border-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Credentials grid */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
            Why <span className="text-accent">Synttara</span>?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {credentials.map((cred, index) => {
              const Icon = cred.icon;
              return (
                <motion.div
                  key={index}
                  className="relative bg-card/30 backdrop-blur border border-accent/10 rounded-lg p-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Icon className="w-8 h-8 text-accent mx-auto mb-4" />
                  <div className="text-2xl font-bold text-accent mb-1">{cred.number}</div>
                  <div className="text-sm font-semibold text-foreground mb-2">{cred.label}</div>
                  <p className="text-xs text-muted-foreground">{cred.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Why choose us section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold mb-12 text-center">What Makes Us Different</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-accent/5 to-transparent border border-accent/10 rounded-lg p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                </div>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
