'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'How is this different from Celigo support?',
    answer: 'Celigo support is great for configuration questions, but they don\'t have visibility into your business or proactive monitoring. We combine Celigo expertise with 24/7 monitoring, dedicated team assignment, and strategic guidance. You get both vendor support AND specialized managed support.',
  },
  {
    question: 'What if we don\'t use Celigo for all our integrations?',
    answer: 'We specialize in Celigo, but many customers also use NetSuite natively, Workato, or other integration platforms. We can provide managed support for your Celigo flows and consulting for other integrations. Let\'s discuss your full stack in the discovery call.',
  },
  {
    question: 'How does pricing work?',
    answer: 'Managed support is priced as a monthly subscription based on your integration complexity, volume, and desired SLA tier. Typical range: $2K-$8K/month. This replaces hourly emergency consulting and usually pays for itself through prevented downtime in the first month.',
  },
  {
    question: 'What SLA commitments do you provide?',
    answer: '4-hour response time, 99.8% uptime guarantee, and we document commitments in a service agreement. If we miss our SLAs, we credit your account. No hidden guarantees—it\'s all in writing.',
  },
  {
    question: 'Can you help us migrate to or optimize our existing Celigo setup?',
    answer: 'Yes. Many customers engage us for a health assessment and optimization project first, then move into managed support. We can audit your current flows, recommend improvements, and help with migrations if needed.',
  },
  {
    question: 'What about out-of-hours emergencies?',
    answer: 'Included in managed support. We monitor 24/7. For critical outages, you\'ll get 1-hour response time and priority escalation. Our team spans multiple time zones to ensure coverage.',
  },
  {
    question: 'Do you provide reports or analytics?',
    answer: 'Yes. Weekly health reports, monthly performance reviews, quarterly business reviews with recommendations. You\'ll see integration metrics, error trends, optimization opportunities, and SLA compliance.',
  },
  {
    question: 'How long does implementation take?',
    answer: 'From discovery call to live support: typically 3-4 weeks. We deploy monitoring, configure alerts, set up communication channels, and train your team. Most customers are live within 2 weeks.',
  },
  {
    question: 'What if we want to cancel?',
    answer: 'Monthly contracts with 30-day cancellation. No long-term lock-in. That said, most customers stay because the value is clear—we\'ll only charge you if you\'re happy.',
  },
  {
    question: 'How do I get started?',
    answer: 'Book a 30-minute discovery call. We\'ll learn about your integration, assess fit, and discuss next steps. No obligation. If it\'s not a good fit, we\'ll tell you directly.',
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

function FAQItem({ question, answer, index }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-accent/10 last:border-b-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 px-6 flex items-center justify-between hover:bg-accent/5 transition-colors group"
      >
        <h3 className="text-lg font-semibold text-foreground text-left group-hover:text-accent transition-colors">
          {question}
        </h3>
        <ChevronDown
          className={`w-5 h-5 text-accent flex-shrink-0 ml-4 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <motion.div
          className="px-6 pb-6"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-muted-foreground">{answer}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section className="py-20 bg-background border-t border-accent/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Have other questions? We&apos;re here to help—just ask in the discovery call.
          </p>
        </motion.div>

        {/* FAQ list */}
        <motion.div
          className="bg-card/30 backdrop-blur border border-accent/10 rounded-lg overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
