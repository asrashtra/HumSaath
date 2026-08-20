'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Bell, MapPin, CheckCircle, Phone, ArrowRight, Users } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const steps = [
  {
    id: 'fs-step-1',
    icon: Users,
    title: 'Add your loved one',
    desc: 'Add Mother, Father, Grandparents or any family member with their details and location.',
  },
  {
    id: 'fs-step-2',
    icon: CheckCircle,
    title: 'Book a Saathi for them',
    desc: 'Choose a verified Saathi and schedule the visit — hospital, bank, shopping, or just company.',
  },
  {
    id: 'fs-step-3',
    icon: Bell,
    title: 'Get live updates',
    desc: 'Receive real-time notifications — Assigned, On the Way, Arrived, In Progress, Completed.',
  },
  {
    id: 'fs-step-4',
    icon: Heart,
    title: 'Peace of mind',
    desc: 'Your family member is safe and cared for. You get a full session summary when done.',
  },
];

export default function FamilySaathSection() {
  return (
    <section className="py-24 relative overflow-hidden" id="family">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] blob-gold opacity-30 pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label block mb-4">FamilySaath</span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6 leading-[1.15]">
              Care for your parents,
              <br />
              <span className="text-gradient-gold">from anywhere in India</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
              Living in another city doesn&apos;t mean you can&apos;t be there. Book a verified Saathi for your parents or elderly loved ones — and follow along in real time.
            </p>

            {/* Steps */}
            <div className="space-y-5 mb-8">
              {steps?.map((step, i) => {
                const Icon = step?.icon;
                return (
                  <motion.div
                    key={step?.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="service-icon-bg w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-primary" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-0.5">{step?.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step?.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <Link href="/booking-screen" className="btn-primary">
              Book for Family
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Right — Live Session Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="glass-card rounded-3xl p-6 gold-border-gradient">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Live Session</div>
                  <div className="text-base font-semibold text-foreground">Maa ki doctor visit</div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-500/20">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-emerald-400">In Progress</span>
                </div>
              </div>

              {/* Saathi Info */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-base font-bold text-foreground border border-white/10">
                  PS
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">Priya Sharma</span>
                    <span className="verification-badge badge-verified text-2xs">
                      <CheckCircle size={9} /> Verified
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-primary" />
                    <span className="text-xs text-muted-foreground">Jayadeva Hospital, Bengaluru</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-lg bg-emerald-500/12 border border-emerald-500/20 flex items-center justify-center" aria-label="Call">
                    <Phone size={14} className="text-emerald-400" />
                  </button>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="space-y-3 mb-5">
                {[
                  { label: 'Assigned', time: '10:15 AM', done: true },
                  { label: 'On the Way', time: '10:22 AM', done: true },
                  { label: 'Arrived', time: '10:48 AM', done: true },
                  { label: 'In Progress', time: '10:52 AM', done: true, current: true },
                  { label: 'Completed', time: 'ETA ~12:00 PM', done: false },
                ]?.map((status, i) => (
                  <div key={`fs-status-${i}`} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      status?.current ? 'bg-primary animate-pulse-gold' :
                      status?.done ? 'bg-emerald-500/20 border border-emerald-500/40': 'bg-muted border border-border'
                    }`}>
                      {status?.done && !status?.current && <CheckCircle size={12} className="text-emerald-400" />}
                      {status?.current && <div className="w-2 h-2 rounded-full bg-primary-foreground" />}
                    </div>
                    <span className={`text-sm flex-1 ${status?.done ? 'text-foreground' : 'text-muted-foreground'} ${status?.current ? 'font-semibold' : ''}`}>
                      {status?.label}
                    </span>
                    <span className="text-xs text-muted-foreground font-tabular">{status?.time}</span>
                  </div>
                ))}
              </div>

              {/* Notification preview */}
              <div className="p-3 rounded-xl bg-primary/8 border border-primary/20">
                <div className="flex items-start gap-2">
                  <Bell size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-foreground mb-0.5">Update for you</p>
                    <p className="text-xs text-muted-foreground">Priya and your mother are at the doctor&apos;s consultation. All is well.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating notification */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 glass-card rounded-xl p-3 flex items-center gap-2 w-48"
            >
              <div className="w-7 h-7 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                <Heart size={14} className="text-primary" />
              </div>
              <div>
                <div className="text-xs font-semibold text-foreground">Maa is safe</div>
                <div className="text-2xs text-muted-foreground">Priya is with her</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}