'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, CheckCircle, TrendingUp, Clock, Shield } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const benefits = [
  { id: 'sb-1', icon: TrendingUp, text: 'Earn ₹18,000–₹45,000/month' },
  { id: 'sb-2', icon: Clock, text: 'Flexible hours, your schedule' },
  { id: 'sb-3', icon: Shield, text: 'Full safety support from HumSaath' },
  { id: 'sb-4', icon: CheckCircle, text: 'Training and onboarding provided' },
];

export default function BecomeSaathiCTA() {
  return (
    <section className="py-24">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-primary/6 to-accent/8" />
          <div className="absolute inset-0 border border-primary/20 rounded-3xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] blob-gold opacity-30 pointer-events-none" />

          <div className="relative z-10 p-10 md:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="section-label block mb-4">Become a Saathi</span>
                <h2 className="font-display text-4xl md:text-5xl font-semibold mb-5 leading-[1.15]">
                  Be the someone
                  <br />
                  <span className="text-gradient-gold">someone needs</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  Join India&apos;s most trusted human assistance network. Help people. Earn well. Build a reputation that matters.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {benefits?.map((b) => {
                    const Icon = b?.icon;
                    return (
                      <div key={b?.id} className="flex items-center gap-3">
                        <div className="service-icon-bg w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon size={15} className="text-primary" />
                        </div>
                        <span className="text-sm text-foreground">{b?.text}</span>
                      </div>
                    );
                  })}
                </div>
                <Link href="/sign-up-login-screen" className="btn-primary text-base py-4 px-8">
                  Apply as Saathi
                  <ArrowRight size={18} />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-5">
                {[
                  { id: 'stat-1', value: '4,800+', label: 'Active Saathis', sub: 'across 12 cities' },
                  { id: 'stat-2', value: '₹28K', label: 'Avg. Monthly Earning', sub: 'top Saathis earn more' },
                  { id: 'stat-3', value: '4.8★', label: 'Platform Rating', sub: 'by verified users' },
                  { id: 'stat-4', value: '94%', label: 'Repeat Bookings', sub: 'users come back' },
                ]?.map((stat) => (
                  <div key={stat?.id} className="glass-card rounded-2xl p-5 text-center">
                    <div className="font-display text-3xl font-bold text-gradient-gold font-tabular mb-1">{stat?.value}</div>
                    <div className="text-sm font-semibold text-foreground mb-0.5">{stat?.label}</div>
                    <div className="text-xs text-muted-foreground">{stat?.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}