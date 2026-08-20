'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="w-16 h-16 rounded-2xl service-icon-bg flex items-center justify-center mx-auto mb-8">
            <div className="w-6 h-6 rounded-full bg-primary animate-pulse-gold" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-semibold mb-6 leading-[1.1]">
            Whenever you need
            <br />
            <span className="text-gradient-gold italic">someone,</span>
            <br />
            we&apos;re there.
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Across Bengaluru, Mumbai, Delhi, Hyderabad, Pune and growing.
            <br />
            Verified. Safe. Human.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking-screen" className="btn-primary text-base py-4 px-10">
              Find Your Saath
              <ArrowRight size={18} />
            </Link>
            <Link href="/sign-up-login-screen" className="btn-secondary text-base py-4 px-10">
              Create Account
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}