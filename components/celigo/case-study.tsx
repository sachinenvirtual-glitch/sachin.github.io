'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Clock, DollarSign, AlertTriangle } from 'lucide-react';

export function CaseStudy() {
  return (
    <section className="py-20 bg-background border-t border-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Real Results from <span className="text-accent">Real Customers</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how Synttara's Celigo Managed Support transforms businesses
          </p>
        </motion.div>

        {/* Case study card */}
        <motion.div
          className="relative bg-gradient-to-br from-card/50 to-card/20 backdrop-blur border border-accent/10 rounded-lg overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Accent line */}
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent via-accent/50 to-transparent" />

          <div className="p-8 md:p-12">
            {/* Company info */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">Enterprise Ecommerce Retailer</h3>
              <p className="text-muted-foreground">$50M+ annual revenue, 3 business units, complex Celigo integration</p>
            </div>

            {/* The challenge */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-4 mb-6">
                <AlertTriangle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">The Challenge</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Relying on Celigo support with 3-5 day response times</li>
                    <li>• Integration failures causing $15K/day in lost revenue</li>
                    <li>• No proactive monitoring—they'd only discover issues when customers complained</li>
                    <li>• Spending $40K/year on emergency consulting fixes</li>
                    <li>• No SLA guarantees or accountability from vendors</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* The solution */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-4 mb-6">
                <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">The Solution</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Engaged Synttara Celigo Managed Support (enterprise tier)</li>
                    <li>• 24/7 monitoring with 4-hour SLA response time</li>
                    <li>• Quarterly integration audits and optimization reviews</li>
                    <li>• Proactive health checks and weekly performance reports</li>
                    <li>• Direct access to dedicated Celigo experts via email/Slack/phone</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-4">
                <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div className="w-full">
                  <h4 className="text-lg font-semibold text-foreground mb-4">Results in 6 Months</h4>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent mb-1">99.8%</div>
                      <p className="text-sm text-muted-foreground">Integration uptime (vs. 92% before)</p>
                    </div>
                    <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent mb-1">-87%</div>
                      <p className="text-sm text-muted-foreground">Unplanned downtime incidents</p>
                    </div>
                    <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent mb-1">$250K</div>
                      <p className="text-sm text-muted-foreground">Saved in prevented outages</p>
                    </div>
                    <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent mb-1">50%</div>
                      <p className="text-sm text-muted-foreground">Faster API response times</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quote */}
            <motion.div
              className="border-l-2 border-accent pl-6 py-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              viewport={{ once: true }}
            >
              <p className="text-foreground italic mb-2">
                "Synttara gave us peace of mind. We know our integrations are being watched 24/7, and when something goes wrong, someone picks up the phone. That's worth every penny."
              </p>
              <p className="text-accent font-semibold text-sm">— Chief Technology Officer, Enterprise Retailer</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-2">Similar situation? We can help.</p>
          <p className="text-accent font-semibold">Get your integration health assessment in our discovery call →</p>
        </motion.div>
      </div>
    </section>
  );
}
