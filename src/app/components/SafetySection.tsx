'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, Lock, Eye, AlertTriangle, Phone, UserCheck, FileCheck } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const safetyFeatures = [
  { id: 'sf-1', icon: UserCheck, title: 'Identity & KYC Verification', desc: 'Every Saathi undergoes Aadhaar-based KYC and identity verification before activation.' },
  { id: 'sf-2', icon: Eye, title: 'Liveness Verification', desc: 'Real-time liveness detection ensures the verified person is the one showing up.' },
  { id: 'sf-3', icon: Lock, title: 'Session OTP / PIN', desc: 'Share your unique session PIN only when the Saathi arrives at your door or location.' },
  { id: 'sf-4', icon: CheckCircle, title: 'Background Verification', desc: 'Top-tier Saathis undergo thorough background checks by certified agencies.' },
  { id: 'sf-5', icon: Phone, title: 'Privacy-Protected Calls', desc: 'All calls are routed through masked numbers — your personal number stays private.' },
  { id: 'sf-6', icon: AlertTriangle, title: 'Emergency SOS', desc: 'One-tap SOS alerts your trusted contacts and our safety team simultaneously.' },
  { id: 'sf-7', icon: Shield, title: 'Secure Payments', desc: 'All transactions are encrypted. Saathi earnings held in escrow until session completion.' },
  { id: 'sf-8', icon: FileCheck, title: 'Report & Dispute System', desc: 'Any concern is escalated to our dedicated safety team within 2 hours.' },
];

export default function SafetySection() {
  return (
    <section className="py-24 relative overflow-hidden" id="safety">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl service-icon-bg mb-6">
            <Shield size={28} className="text-primary" strokeWidth={1.8} />
          </div>
          <span className="section-label block mb-4">Safety Center</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">
            Safety is not a feature.
            <br />
            <span className="text-gradient-gold">It&apos;s our foundation.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every layer of HumSaath is built with trust and safety at its core — for users, for families, and for Saathis.
          </p>
        </motion.div>

        {/* Safety Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {safetyFeatures?.map((feature, i) => {
            const Icon = feature?.icon;
            return (
              <motion.div
                key={feature?.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group rounded-xl bg-card border border-border p-5 card-shadow hover:border-primary/30 transition-all duration-300"
              >
                <div className="service-icon-bg w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <Icon size={18} className="text-primary" strokeWidth={1.8} />
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-2">{feature?.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature?.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Social Companion Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 p-6 rounded-2xl bg-card border border-border/50 flex items-start gap-4"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/12 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
            <Shield size={18} className="text-emerald-400" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-1">HumSaath is strictly platonic and safety-first</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All Social Companion services are explicitly platonic. HumSaath does not facilitate or tolerate any form of sexual services, escort services, illegal activities, or harassment. Violations are reported to authorities and result in permanent bans.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}