'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 'tmt-1',
    name: 'Sunita Krishnamurthy',
    role: 'Working professional, Bengaluru',
    avatar: 'SK',
    avatarBg: 'from-rose-500/30 to-rose-500/10',
    rating: 5,
    service: 'FamilySaath',
    text: 'My mother had a knee replacement and I was in London for work. Priya from HumSaath accompanied her to every post-op appointment. I received updates in real time. I cannot express how much peace of mind this gave me.',
  },
  {
    id: 'tmt-2',
    name: 'Rahul Agarwal',
    role: 'Startup founder, Mumbai',
    avatar: 'RA',
    avatarBg: 'from-primary/30 to-primary/10',
    rating: 5,
    service: 'Saath Kar Do',
    text: 'RTO paperwork used to take three half-days. Arjun handled everything — queue, documents, submission — while I was in back-to-back meetings. The session OTP made me feel safe handing over documents. Brilliant service.',
  },
  {
    id: 'tmt-3',
    name: 'Meenakshi Iyer',
    role: 'Retired teacher, Chennai',
    avatar: 'MI',
    avatarBg: 'from-accent/30 to-accent/10',
    rating: 5,
    service: 'Social Companion',
    text: 'After my husband passed, I stopped going out. My daughter found HumSaath. Kavitha comes with me to the park, the temple, sometimes just for coffee. She is verified, respectful, and has become a genuine friend.',
  },
  {
    id: 'tmt-4',
    name: 'Vikram Malhotra',
    role: 'IT manager, Noida',
    avatar: 'VM',
    avatarBg: 'from-emerald-500/30 to-emerald-500/10',
    rating: 5,
    service: 'GharSaath',
    text: 'I was travelling and a new AC unit was being installed. Ravi waited at home, supervised the technicians, sent me photos, and locked up. Everything was exactly as I left it. Honest, reliable and professional.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 section-gradient">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label block mb-4">Real Stories</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold">
            The moments that matter
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {testimonials?.map((t, i) => (
            <motion.div
              key={t?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group rounded-2xl bg-card border border-border p-6 card-shadow hover:border-primary/25 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote size={24} className="text-primary/30 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-0.5 mb-4">
                {[1, 2, 3, 4, 5]?.map((s) => (
                  <Star key={`tmt-star-${t?.id}-${s}`} size={13} className="text-primary fill-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">
                &ldquo;{t?.text}&rdquo;
              </p>

              {/* Service badge */}
              <span className="verification-badge badge-gold text-2xs mb-4 inline-flex">{t?.service}</span>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-border/50 pt-4">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t?.avatarBg} flex items-center justify-center text-sm font-bold text-foreground border border-white/10`}>
                  {t?.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t?.name}</div>
                  <div className="text-xs text-muted-foreground">{t?.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}