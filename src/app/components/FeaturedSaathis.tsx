'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, CheckCircle, MapPin, ArrowRight, Clock } from 'lucide-react';

const saathis = [
  {
    id: 'saathi-001',
    name: 'Priya Sharma',
    age: 34,
    location: 'Indiranagar, Bengaluru',
    avatar: 'PS',
    avatarBg: 'from-rose-500/30 to-rose-600/20',
    services: ['FamilySaath', 'Senior Care', 'Hospital Companion'],
    languages: ['Hindi', 'Kannada', 'English'],
    rating: 4.9,
    reviews: 142,
    sessions: 312,
    price: '₹320/hr',
    availability: 'Available Today',
    badges: ['Identity Verified', 'Background Verified', 'Liveness Verified'],
    tagline: 'Your family is my family.',
    responseTime: '< 5 min',
  },
  {
    id: 'saathi-002',
    name: 'Arjun Mehta',
    age: 28,
    location: 'Andheri West, Mumbai',
    avatar: 'AM',
    avatarBg: 'from-primary/30 to-primary/10',
    services: ['Saath Kar Do', 'Local Help', 'Errands'],
    languages: ['Hindi', 'Marathi', 'English'],
    rating: 4.8,
    reviews: 98,
    sessions: 248,
    price: '₹280/hr',
    availability: 'Available Now',
    badges: ['Identity Verified', 'Phone Verified'],
    tagline: 'Koi bhi kaam, karo mujhse.',
    responseTime: '< 3 min',
  },
  {
    id: 'saathi-003',
    name: 'Kavitha Nair',
    age: 41,
    location: 'Koramangala, Bengaluru',
    avatar: 'KN',
    avatarBg: 'from-accent/30 to-accent/10',
    services: ['FamilySaath', 'Social Companion', 'GharSaath'],
    languages: ['Malayalam', 'Kannada', 'Hindi', 'English'],
    rating: 5.0,
    reviews: 76,
    sessions: 189,
    price: '₹360/hr',
    availability: 'Available Tomorrow',
    badges: ['Identity Verified', 'Background Verified', 'Liveness Verified'],
    tagline: 'Trustworthy presence when it matters.',
    responseTime: '< 10 min',
  },
  {
    id: 'saathi-004',
    name: 'Ravi Kumar',
    age: 45,
    location: 'Sector 62, Noida',
    avatar: 'RK',
    avatarBg: 'from-emerald-500/30 to-emerald-500/10',
    services: ['Local Help', 'Saath Kar Do', 'GharSaath'],
    languages: ['Hindi', 'English', 'Bhojpuri'],
    rating: 4.7,
    reviews: 203,
    sessions: 421,
    price: '₹260/hr',
    availability: 'Available Now',
    badges: ['Identity Verified', 'Phone Verified', 'Background Verified'],
    tagline: '20 saal ka anubhav, bharosa guaranteed.',
    responseTime: '< 8 min',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={`star-${s}`}
          size={13}
          className={s <= Math.round(rating) ? 'text-primary fill-primary' : 'text-border'}
        />
      ))}
    </div>
  );
}

export default function FeaturedSaathis() {
  return (
    <section className="py-24" id="saathis">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <span className="section-label block mb-4">Featured Saathis</span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold">
              Meet the people
              <br />
              <span className="text-gradient-gold">behind the help</span>
            </h2>
          </div>
          <Link href="/booking-screen" className="btn-ghost flex-shrink-0">
            View All Saathis
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Saathi Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {saathis.map((saathi, i) => (
            <motion.div
              key={saathi.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl bg-card border border-border card-shadow saathi-card-glow transition-all duration-300 overflow-hidden"
            >
              {/* Card Header */}
              <div className="relative p-5 pb-4">
                {/* Availability indicator */}
                <div className="absolute top-4 right-4">
                  <span className={`flex items-center gap-1.5 text-2xs font-semibold px-2.5 py-1 rounded-full ${
                    saathi.availability === 'Available Now' ? 'bg-emerald-500/12 text-emerald-400 border border-emerald-500/20' :
                    saathi.availability === 'Available Today'? 'bg-primary/12 text-primary border border-primary/20' : 'bg-muted text-muted-foreground border border-border'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      saathi.availability === 'Available Now' ? 'bg-emerald-400 animate-pulse' :
                      saathi.availability === 'Available Today'? 'bg-primary' : 'bg-muted-foreground'
                    }`} />
                    {saathi.availability}
                  </span>
                </div>

                {/* Avatar */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${saathi.avatarBg} flex items-center justify-center text-xl font-bold text-foreground border border-white/10 mb-4`}>
                  {saathi.avatar}
                </div>

                {/* Name & Location */}
                <h3 className="text-base font-semibold text-foreground mb-0.5">{saathi.name}, {saathi.age}</h3>
                <div className="flex items-center gap-1.5 mb-3">
                  <MapPin size={12} className="text-muted-foreground flex-shrink-0" />
                  <span className="text-xs text-muted-foreground truncate">{saathi.location}</span>
                </div>

                {/* Tagline */}
                <p className="text-xs text-muted-foreground italic mb-3 leading-relaxed">
                  &ldquo;{saathi.tagline}&rdquo;
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <StarRating rating={saathi.rating} />
                  <span className="text-sm font-bold text-foreground font-tabular">{saathi.rating}</span>
                  <span className="text-xs text-muted-foreground">({saathi.reviews})</span>
                  <span className="text-xs text-muted-foreground ml-auto font-tabular">{saathi.sessions} sessions</span>
                </div>

                {/* Verification Badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {saathi.badges.map((badge) => (
                    <span key={`badge-${saathi.id}-${badge}`} className="verification-badge badge-verified text-2xs">
                      <CheckCircle size={9} />
                      {badge.replace(' Verified', '')} ✓
                    </span>
                  ))}
                </div>

                {/* Services */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {saathi.services.slice(0, 2).map((svc) => (
                    <span key={`svc-${saathi.id}-${svc}`} className="text-2xs px-2 py-0.5 rounded-full bg-muted border border-border text-muted-foreground">
                      {svc}
                    </span>
                  ))}
                  {saathi.services.length > 2 && (
                    <span className="text-2xs px-2 py-0.5 rounded-full bg-muted border border-border text-muted-foreground">
                      +{saathi.services.length - 2}
                    </span>
                  )}
                </div>

                {/* Languages */}
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="text-2xs text-muted-foreground">Speaks:</span>
                  {saathi.languages.slice(0, 3).map((lang) => (
                    <span key={`lang-${saathi.id}-${lang}`} className="text-2xs text-foreground font-medium">{lang}</span>
                  )).reduce((prev, curr, i) => i === 0 ? [curr] : [...prev, <span key={`sep-${saathi.id}-${i}`} className="text-muted-foreground text-2xs">·</span>, curr] as React.ReactNode[], [] as React.ReactNode[])}
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 pb-5 pt-0 border-t border-border/50 mt-0">
                <div className="flex items-center justify-between pt-4">
                  <div>
                    <div className="text-lg font-bold text-foreground price-tag">{saathi.price}</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock size={11} className="text-muted-foreground" />
                      <span className="text-2xs text-muted-foreground">Responds in {saathi.responseTime}</span>
                    </div>
                  </div>
                  <Link
                    href="/booking-screen"
                    className="btn-primary text-xs py-2.5 px-4"
                  >
                    Book
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}