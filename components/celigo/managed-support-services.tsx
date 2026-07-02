'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Headphones, Eye, Wrench, TrendingUp, AlertTriangle } from 'lucide-react';

const services = [
  {
    icon: Headphones,
    title: 'Dedicated Expert Support',
    features: [
      '4-hour response time (not 3+ days)',
      'Direct access to Celigo-certified engineers',
      'Email, phone, and Slack support',
      'Priority queue—your tickets come first',
    ],
  },
  {
    icon: Eye,
    title: 'Proactive Monitoring',
    features: [
      'Real-time integration health monitoring',
      'Automated alerts for failures and slowdowns',
      'Weekly performance reports',
      'Trend analysis to spot issues early',
    ],
  },
  {
    icon: Wrench,
    title: 'Maintenance & Optimization',
    features: [
      'Quarterly integration health audits',
      'Flow optimization to reduce API calls',
      'Error log analysis and remediation',
      'Security and compliance reviews',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Growth & Scaling',
    features: [
      'Help scale integrations as volume grows',
      'Best practice recommendations',
      'New integration planning and architecture',
      'Post-go-live optimization',
    ],
  },
  {
    icon: AlertTriangle,
    title: 'Crisis Management',
    features: [
      'Emergency support for critical failures',
      '1-hour response for outages',
      'Root cause analysis and prevention',
      'Post-incident review and documentation',
    ],
  },
  {
    icon: CheckCircle2,
    title: 'Compliance & Documentation',
    features: [
      'Security audit trail maintenance',
      'Compliance reporting and documentation',
      'Integration documentation and runbooks',
      'SLA monitoring and reporting',
    ],
  },
];

export function ManagedSupportServices() {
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
            <CheckCircle2 className="w-4 h-4 text-accent" />
            <span className="text-accent text-sm font-medium">The Solution</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Celigo Managed Support <span className="text-accent">Built for You</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide enterprise-grade support that's as specialized as your integration. No waiting. No generalists. Just expert Celigo engineers who know your business.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="group relative bg-gradient-to-br from-card/50 to-card/20 backdrop-blur border border-accent/10 hover:border-accent/30 rounded-lg p-6 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, borderColor: '#d4a76a' }}
              >
                {/* Accent gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 rounded-lg transition-opacity" />

                <div className="relative z-10">
                  <Icon className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-lg font-semibold mb-4 text-foreground">{service.title}</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom highlight */}
        <motion.div
          className="bg-gradient-to-r from-accent/10 to-transparent border-l-2 border-accent rounded-lg p-6"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-foreground font-semibold mb-2">✓ All services backed by our SLA guarantee:</p>
          <p className="text-muted-foreground">
            99.8% uptime monitoring, 4-hour response time, and dedicated expert support—or we reduce your bill. That's how confident we are.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
