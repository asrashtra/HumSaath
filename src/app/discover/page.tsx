'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import Footer from '@/components/Footer';
import {
  Search, MapPin, Star, CheckCircle, Filter, Heart, Users,
  Package, Wrench, Home, SlidersHorizontal, Clock, ArrowRight
} from 'lucide-react';

const categories = [
  { id: 'all', label: 'All', icon: null },
  { id: 'companion', label: 'Companion', icon: Heart },
  { id: 'family', label: 'FamilySaath', icon: Users },
  { id: 'errands', label: 'Errands', icon: Package },
  { id: 'local', label: 'Local Help', icon: Wrench },
  { id: 'home', label: 'GharSaath', icon: Home },
];

const saathis = [
  {
    id: 'ds-001',
    name: 'Priya Sharma',
    age: 34,
    location: 'Indiranagar, Bengaluru',
    avatar: 'PS',
    avatarBg: 'from-rose-500/40 to-rose-600/20',
    services: ['FamilySaath', 'Senior Care', 'Hospital Companion'],
    languages: ['Hindi', 'Kannada', 'English'],
    rating: 4.9,
    reviews: 142,
    sessions: 312,
    price: '₹320/hr',
    availability: 'Available Today',
    badges: ['Identity Verified', 'Background Verified'],
    tagline: 'Your family is my family.',
    responseTime: '< 5 min',
    category: 'family',
  },
  {
    id: 'ds-002',
    name: 'Arjun Mehta',
    age: 28,
    location: 'Andheri West, Mumbai',
    avatar: 'AM',
    avatarBg: 'from-primary/40 to-primary/10',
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
    category: 'errands',
  },
  {
    id: 'ds-003',
    name: 'Kavitha Nair',
    age: 41,
    location: 'Koramangala, Bengaluru',
    avatar: 'KN',
    avatarBg: 'from-accent/40 to-accent/10',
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
    category: 'companion',
  },
  {
    id: 'ds-004',
    name: 'Ravi Kumar',
    age: 45,
    location: 'Sector 62, Noida',
    avatar: 'RK',
    avatarBg: 'from-emerald-500/40 to-emerald-500/10',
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
    category: 'local',
  },
  {
    id: 'ds-005',
    name: 'Sunita Rao',
    age: 38,
    location: 'Banjara Hills, Hyderabad',
    avatar: 'SR',
    avatarBg: 'from-violet-500/40 to-violet-500/10',
    services: ['GharSaath', 'Senior Care', 'FamilySaath'],
    languages: ['Telugu', 'Hindi', 'English'],
    rating: 4.9,
    reviews: 115,
    sessions: 267,
    price: '₹300/hr',
    availability: 'Available Today',
    badges: ['Identity Verified', 'Liveness Verified'],
    tagline: 'Ghar ko ghar banane mein madad.',
    responseTime: '< 6 min',
    category: 'home',
  },
  {
    id: 'ds-006',
    name: 'Deepak Joshi',
    age: 31,
    location: 'Powai, Mumbai',
    avatar: 'DJ',
    avatarBg: 'from-amber-500/40 to-amber-500/10',
    services: ['Social Companion', 'Errands', 'Local Help'],
    languages: ['Hindi', 'Marathi', 'Gujarati'],
    rating: 4.6,
    reviews: 87,
    sessions: 194,
    price: '₹240/hr',
    availability: 'Available Now',
    badges: ['Identity Verified', 'Phone Verified'],
    tagline: 'Saath chalna, saath rehna.',
    responseTime: '< 4 min',
    category: 'companion',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={`star-${s}`}
          size={12}
          className={s <= Math.round(rating) ? 'text-primary fill-primary' : 'text-border'}
        />
      ))}
    </div>
  );
}

export default function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = saathis.filter((s) => {
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.services.some((svc) => svc.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-28 lg:pb-16">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="section-label block mb-2">Discover</span>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-2">
              Find Your Saathi
            </h1>
            <p className="text-muted-foreground">
              Browse verified Saathis near you — rated, reviewed and ready to help.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mb-6"
          >
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, service or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-11 pr-12"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors">
              <SlidersHorizontal size={15} />
            </button>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide"
          >
            {categories.map((cat) => {
              const CatIcon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                    activeCategory === cat.id
                      ? 'bg-primary text-background font-semibold' :'bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {CatIcon && <CatIcon size={14} />}
                  {cat.label}
                </button>
              );
            })}
          </motion.div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-semibold">{filtered.length}</span> Saathis found
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={14} />
              <span>All Cities</span>
            </div>
          </div>

          {/* Saathi Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((saathi, i) => (
              <motion.div
                key={saathi.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border rounded-2xl p-5 card-shadow saathi-card-glow transition-all duration-300 cursor-pointer"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${saathi.avatarBg} flex items-center justify-center flex-shrink-0`}>
                    <span className="font-display text-lg font-bold text-foreground">{saathi.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-foreground text-base truncate">{saathi.name}</h3>
                      <span className="text-xs text-muted-foreground flex-shrink-0">{saathi.age}y</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1.5">
                      <MapPin size={11} />
                      <span className="truncate">{saathi.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <StarRating rating={saathi.rating} />
                      <span className="text-xs font-semibold text-foreground">{saathi.rating}</span>
                      <span className="text-xs text-muted-foreground">({saathi.reviews})</span>
                    </div>
                  </div>
                  <div className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                    saathi.availability === 'Available Now' ?'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                      : saathi.availability === 'Available Today' ?'bg-primary/12 text-primary border border-primary/25' :'bg-muted text-muted-foreground border border-border'
                  }`}>
                    {saathi.availability === 'Available Now' ? '● Now' : saathi.availability === 'Available Today' ? 'Today' : 'Tomorrow'}
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-sm text-muted-foreground italic mb-3 leading-relaxed">"{saathi.tagline}"</p>

                {/* Services */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {saathi.services.slice(0, 3).map((svc) => (
                    <span key={`${saathi.id}-${svc}`} className="text-2xs px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-muted-foreground">
                      {svc}
                    </span>
                  ))}
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {saathi.badges.slice(0, 2).map((badge) => (
                    <span key={`${saathi.id}-badge-${badge}`} className="verification-badge badge-verified text-2xs">
                      <CheckCircle size={10} />
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div>
                    <span className="text-lg font-bold text-primary price-tag">{saathi.price}</span>
                    <div className="flex items-center gap-1 text-2xs text-muted-foreground mt-0.5">
                      <Clock size={10} />
                      <span>Responds {saathi.responseTime}</span>
                    </div>
                  </div>
                  <Link
                    href="/booking-screen"
                    className="btn-primary text-sm py-2.5 px-4"
                  >
                    Book
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl service-icon-bg flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-foreground mb-2">No Saathis found</h3>
              <p className="text-muted-foreground text-sm">Try a different search or category</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
