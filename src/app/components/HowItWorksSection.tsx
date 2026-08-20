'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { MessageSquare, Search, CalendarCheck, Star, ArrowRight } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const steps = [
  {
    id: 'hiw-1',
    number: '01',
    icon: MessageSquare,
    title: 'Describe your need',
    desc: 'Type or speak naturally — Hindi, English or both. Smart Request understands what you need and recommends the right service.',
    example: '"Papa ko bank jaana hai, koi saath jaaye."',
  },
  {
    id: 'hiw-2',
    number: '02',
    icon: Search,
    title: 'Choose a verified Saathi',
    desc: 'Browse profiles with full verification badges, ratings, completed sessions, languages and real reviews. Pick who you trust.',
    example: 'Filter by location, service, language and availability.',
  },
  {
    id: 'hiw-3',
    number: '03',
    icon: CalendarCheck,
    title: 'Book with full transparency',
    desc: 'See the complete price breakdown before confirming. Receive a booking ID and session OTP for your safety.',
    example: 'Session OTP shared only when Saathi arrives.',
  },
  {
    id: 'hiw-4',
    number: '04',
    icon: Star,
    title: 'Live session & review',
    desc: 'Track status in real time. Message, call, share with family. After the session, leave a review and save your Saathi.',
    example: 'Completed sessions build Saathi reputation.',
  },
];

export default function HowItWorksSection() {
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
          <span className="section-label block mb-4">How It Works</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">
            Simple. Transparent. Human.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From your first request to a completed session — every step is designed to feel safe and effortless.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {steps?.map((step, i) => {
            const Icon = step?.icon;
            return (
              <motion.div
                key={step?.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative group"
              >
                {/* Connector line */}
                {i < steps?.length - 1 && (
                  <div className="hidden xl:block absolute top-6 left-full w-full h-px step-connector z-0 -translate-x-4" />
                )}

                <div className="relative z-10 rounded-2xl bg-card border border-border p-6 card-shadow group-hover:border-primary/30 transition-all duration-300">
                  {/* Step number */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="how-step-number">
                      <span className="font-tabular">{step?.number}</span>
                    </div>
                    <div className="service-icon-bg w-10 h-10 rounded-xl flex items-center justify-center">
                      <Icon size={18} className="text-primary" strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-foreground mb-2">{step?.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{step?.desc}</p>
                  <p className="text-xs text-primary/80 italic border-t border-border/50 pt-3">{step?.example}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link href="/booking-screen" className="btn-primary text-base py-4 px-10">
            Get Started — It&apos;s Simple
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}