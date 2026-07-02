'use client';

import { motion } from 'framer-motion';
import { Calendar, FileText, Zap, CheckCircle, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EngagementProcessProps {
  onCTAClick: () => void;
}

const steps = [
  {
    icon: Calendar,
    number: '1',
    title: 'Discovery Call (30 min)',
    description: 'We learn about your integration, business goals, current challenges, and support gaps. No sales pitch—just a conversation.',
    details: ['Review your Celigo setup', 'Identify pain points', 'Discuss business impact', 'Explore support needs'],
  },
  {
    icon: FileText,
    number: '2',
    title: 'Health Assessment (1 week)',
    description: 'We audit your integrations, run diagnostics, and create a detailed report with findings and recommendations.',
    details: ['Audit integration flows', 'Run performance tests', 'Security review', 'Identify optimization opportunities'],
  },
  {
    icon: Zap,
    number: '3',
    title: 'Custom Proposal (3 days)',
    description: 'Based on your needs, we propose a tailored managed support plan with specific services, SLAs, and pricing.',
    details: ['Customized service tier', 'Clear SLA commitments', 'Pricing & ROI model', 'Onboarding timeline'],
  },
  {
    icon: CheckCircle,
    number: '4',
    title: 'Implementation (2 weeks)',
    description: 'We implement monitoring, set up dashboards, establish communication channels, and onboard your team.',
    details: ['Deploy monitoring tools', 'Configure alerts', 'Create runbooks', 'Team training'],
  },
  {
    icon: TrendingUp,
    number: '5',
    title: 'Ongoing Optimization',
    description: 'Weekly health checks, monthly performance reviews, quarterly audits, and continuous improvement.',
    details: ['24/7 monitoring', 'Weekly reports', 'Monthly reviews', 'Quarterly audits'],
  },
];

export function EngagementProcess({ onCTAClick }: EngagementProcessProps) {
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
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            How It <span className="text-accent">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From first conversation to ongoing support, here's what the process looks like
          </p>
        </motion.div>

        {/* Process timeline */}
        <div className="space-y-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Connector line */}
                {!isLast && (
                  <div className="absolute left-8 top-20 w-1 h-24 bg-gradient-to-b from-accent/50 to-accent/10 md:left-1/2 md:top-20 md:w-1 md:h-24" />
                )}

                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
                  {/* Odd steps: content left, icon right */}
                  {index % 2 === 0 ? (
                    <>
                      <motion.div
                        className="bg-card/30 backdrop-blur border border-accent/10 rounded-lg p-6"
                        whileHover={{ borderColor: '#d4a76a' }}
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/20 border border-accent flex items-center justify-center">
                            <span className="text-accent font-bold text-sm">{step.number}</span>
                          </div>
                          <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">{step.description}</p>
                        <ul className="space-y-2">
                          {step.details.map((detail, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                      <div className="hidden md:flex justify-center">
                        <Icon className="w-12 h-12 text-accent opacity-50" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="hidden md:flex justify-center">
                        <Icon className="w-12 h-12 text-accent opacity-50" />
                      </div>
                      <motion.div
                        className="bg-card/30 backdrop-blur border border-accent/10 rounded-lg p-6"
                        whileHover={{ borderColor: '#d4a76a' }}
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/20 border border-accent flex items-center justify-center">
                            <span className="text-accent font-bold text-sm">{step.number}</span>
                          </div>
                          <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">{step.description}</p>
                        <ul className="space-y-2">
                          {step.details.map((detail, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-background font-semibold"
            onClick={onCTAClick}
          >
            Start with a Discovery Call
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
