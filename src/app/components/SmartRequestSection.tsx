'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

const suggestions = [
  { id: 'sr-1', text: 'Mummy ko kal doctor ke paas le jaana hai', category: 'FamilySaath' },
  { id: 'sr-2', text: 'Mere ghar par technician aayega, koi receive kar le', category: 'GharSaath' },
  { id: 'sr-3', text: 'RTO mein line lagwani hai', category: 'Saath Kar Do' },
  { id: 'sr-4', text: 'Papa ko bank jaana hai, koi saath jaaye', category: 'FamilySaath' },
  { id: 'sr-5', text: 'Akele events mein jaana hai, koi companion chahiye', category: 'Social Companion' },
];

const categoryColors: Record<string, string> = {
  'FamilySaath': 'badge-gold',
  'GharSaath': 'badge-purple',
  'Saath Kar Do': 'badge-verified',
  'Social Companion': 'badge-gold',
};

export default function SmartRequestSection() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 mb-6">
            <Sparkles size={14} className="text-accent" />
            <span className="section-label text-xs text-accent">Smart Request</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">
            Just tell us what you need
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Describe your need in plain language — Hindi, English, or both. We&apos;ll find the right Saathi.
          </p>
        </motion.div>

        {/* Smart Request Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto mb-8"
        >
          <div className="smart-request-bar flex items-center gap-4 px-6 py-4">
            <div className="flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Kya chahiye aapko? What do you need?"
                className="w-full bg-transparent text-foreground placeholder-muted-foreground text-base outline-none font-medium"
              />
            </div>
            <button className="p-2 rounded-full text-muted-foreground hover:text-primary transition-colors" aria-label="Voice input">
              <Mic size={20} />
            </button>
            <Link
              href="/booking-screen"
              className="btn-primary py-2.5 px-5 text-sm flex-shrink-0"
            >
              Find Saathi
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* Example Requests */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-xs text-muted-foreground text-center mb-4 tracking-wide uppercase">Try saying...</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {suggestions.map((s, i) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.07 }}
                onClick={() => setQuery(s.text)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-card border border-border hover:border-primary/40 hover:bg-card-elevated transition-all duration-200 text-left group"
              >
                <span className={`verification-badge ${categoryColors[s.category] || 'badge-gold'} text-2xs flex-shrink-0`}>
                  {s.category}
                </span>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors truncate max-w-[220px]">
                  {s.text}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}