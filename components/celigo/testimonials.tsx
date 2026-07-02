'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: 'Synttara turned our Celigo integration from a source of stress into a strategic asset. Proactive support means we sleep better at night.',
    author: 'Director of Operations',
    company: 'Enterprise Retailer',
    stars: 5,
  },
  {
    quote: 'The 4-hour response time is a game-changer. Before, we\'d wait days for answers. Now, issues get resolved before they impact customers.',
    author: 'VP of Technology',
    company: 'SaaS Company',
    stars: 5,
  },
  {
    quote: 'We cut emergency consulting spend by 60% and improved uptime. One of the best partnerships we\'ve made.',
    author: 'CFO',
    company: 'Mid-Market Manufacturer',
    stars: 5,
  },
];

export function Testimonials() {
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
            Trusted by <span className="text-accent">Enterprise Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our customers say about working with Synttara
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="group relative bg-gradient-to-br from-card/50 to-card/20 backdrop-blur border border-accent/10 hover:border-accent/30 rounded-lg p-8 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, borderColor: '#d4a76a' }}
            >
              {/* Accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-accent/10">
                <p className="text-sm font-semibold text-accent">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground text-lg">
            Your success story could be next. Let&apos;s talk.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
