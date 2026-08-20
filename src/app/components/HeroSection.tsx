'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, CheckCircle, Lock, Star } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const trustBadges = [
  { icon: CheckCircle, label: 'ID Verified', color: 'text-emerald-400' },
  { icon: Shield, label: 'Liveness Verified', color: 'text-primary' },
  { icon: Lock, label: 'Safety First', color: 'text-accent' },
  { icon: Star, label: 'Secure Payments', color: 'text-primary' },
];

const floatingCards = [
  {
    id: 'fc-1',
    name: 'Priya Sharma',
    service: 'Hospital Companion',
    rating: '4.9',
    sessions: '312',
    badge: 'Background Verified',
    avatar: 'PS',
    color: 'from-emerald-500/20 to-emerald-500/5',
  },
  {
    id: 'fc-2',
    name: 'Arjun Mehta',
    service: 'Errand Assistant',
    rating: '4.8',
    sessions: '248',
    badge: 'Identity Verified',
    avatar: 'AM',
    color: 'from-primary/20 to-primary/5',
  },
  {
    id: 'fc-3',
    name: 'Kavitha Nair',
    service: 'Senior Care',
    rating: '5.0',
    sessions: '189',
    badge: 'Background Verified',
    avatar: 'KN',
    color: 'from-accent/20 to-accent/5',
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient pt-24 pb-16">
      {/* Background Blobs */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] blob-gold opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] blob-purple opacity-50 pointer-events-none" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(212,160,23,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.8) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="relative z-10">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse-gold" />
                <span className="section-label text-xs">India&apos;s Verified Human Network</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-6xl xl:text-7xl font-semibold leading-[1.1] tracking-tight mb-6"
            >
              Sometimes,{' '}
              <span className="text-gradient-gold italic">You Just</span>
              <br />
              Need Someone.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-lg"
            >
              Someone to help you. Someone to be there.
              <br />
              Someone to go with you.
              <br />
              <span className="text-foreground/70 text-base mt-2 block">
                Verified Saathis for companionship, care, errands and home assistance — across India.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link href="/booking-screen" className="btn-primary text-base py-4 px-8">
                Find Your Saath
                <ArrowRight size={18} />
              </Link>
              <Link href="/sign-up-login-screen" className="btn-secondary text-base py-4 px-8">
                Become a Saathi
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              {trustBadges.map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={`trust-badge-${badge.label}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                    className="trust-badge"
                  >
                    <Icon size={14} className={badge.color} />
                    <span className="text-xs">{badge.label}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Right — Floating Saathi Cards */}
          <div className="relative hidden lg:flex items-center justify-center h-[540px]">
            {/* Central Glow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 rounded-full blob-gold opacity-40" />
            </div>

            {/* Stats Badge - Center */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="glass-card rounded-2xl p-6 text-center min-w-[160px]">
                <div className="text-4xl font-display font-bold text-gradient-gold font-tabular mb-1">4,800+</div>
                <div className="text-xs text-muted-foreground font-medium tracking-wide uppercase">Verified Saathis</div>
                <div className="text-xs text-emerald-400 mt-2 flex items-center justify-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active across India
                </div>
              </div>
            </motion.div>

            {/* Floating Saathi Cards */}
            {floatingCards.map((card, i) => {
              const positions = [
                { top: '8%', left: '5%', rotate: -6 },
                { top: '60%', right: '0%', rotate: 4 },
                { top: '5%', right: '8%', rotate: 3 },
              ];
              const pos = positions[i];
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30, rotate: pos.rotate }}
                  animate={{ opacity: 1, y: 0, rotate: pos.rotate }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    top: pos.top,
                    left: (pos as { left?: string }).left,
                    right: (pos as { right?: string }).right,
                    rotate: `${pos.rotate}deg`,
                  }}
                  className="animate-float"
                  whileHover={{ scale: 1.04, rotate: 0 }}
                >
                  <div className="glass-card rounded-2xl p-4 w-52 saathi-card-glow transition-all duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${card.color} flex items-center justify-center text-sm font-bold text-foreground border border-white/10`}>
                        {card.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{card.name}</div>
                        <div className="text-xs text-muted-foreground">{card.service}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1">
                        <Star size={12} className="text-primary fill-primary" />
                        <span className="text-sm font-bold text-foreground font-tabular">{card.rating}</span>
                      </div>
                      <span className="text-xs text-muted-foreground font-tabular">{card.sessions} sessions</span>
                    </div>
                    <div className="verification-badge badge-verified text-2xs">
                      <CheckCircle size={10} />
                      {card.badge}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Session OTP Preview Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="absolute bottom-8 left-0 z-20"
            >
              <div className="glass-card rounded-xl p-3 flex items-center gap-3 w-56">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center flex-shrink-0">
                  <Lock size={16} className="text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Session OTP</div>
                  <div className="text-2xs text-muted-foreground">Share only when Saathi arrives</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground tracking-widest uppercase">Explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-border/60 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}