'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Heart, Users, Package, Wrench, Home, Star, ArrowRight
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const services = [
  {
    id: 'svc-social',
    icon: Heart,
    name: 'Social Companion',
    tagline: 'Never go alone',
    description: 'Coffee dates, movies, events, shopping, walks, hobbies and parties. Platonic companionship, always safety-first.',
    tags: ['Events', 'Movies', 'Shopping', 'Walks'],
    color: 'from-rose-500/15 to-rose-500/5',
    borderColor: 'border-rose-500/20',
    iconColor: 'text-rose-400',
    sessions: '2,840+',
  },
  {
    id: 'svc-family',
    icon: Users,
    name: 'FamilySaath',
    tagline: 'Care from afar',
    description: 'Hospital visits, doctor appointments, medicine pickup, bank visits and senior assistance for your loved ones.',
    tags: ['Hospital', 'Doctor', 'Senior Care', 'Bank'],
    color: 'from-primary/15 to-primary/5',
    borderColor: 'border-primary/25',
    iconColor: 'text-primary',
    sessions: '4,120+',
    featured: true,
  },
  {
    id: 'svc-errands',
    icon: Package,
    name: 'Saath Kar Do',
    tagline: 'Errands sorted',
    description: 'Queue assistance, documents, courier, vehicle pickup, RTO visits, office assistance and local errands.',
    tags: ['RTO', 'Courier', 'Documents', 'Queue'],
    color: 'from-amber-500/15 to-amber-500/5',
    borderColor: 'border-amber-500/20',
    iconColor: 'text-amber-400',
    sessions: '6,390+',
  },
  {
    id: 'svc-local',
    icon: Wrench,
    name: 'Local Help',
    tagline: 'Skilled hands nearby',
    description: 'Electricians, plumbers, mechanics, drivers, carpenters, local guides and skilled helpers on demand.',
    tags: ['Electrician', 'Plumber', 'Driver', 'Carpenter'],
    color: 'from-blue-500/15 to-blue-500/5',
    borderColor: 'border-blue-500/20',
    iconColor: 'text-blue-400',
    sessions: '3,750+',
  },
  {
    id: 'svc-ghar',
    icon: Home,
    name: 'GharSaath',
    tagline: 'Home taken care of',
    description: 'Home check-ins, delivery reception, technician supervision, waiting at home, moving and household assistance.',
    tags: ['Check-in', 'Delivery', 'Moving', 'Supervision'],
    color: 'from-violet-500/15 to-violet-500/5',
    borderColor: 'border-violet-500/20',
    iconColor: 'text-violet-400',
    sessions: '1,980+',
  },
  {
    id: 'svc-mera',
    icon: Star,
    name: 'Mera Saathi',
    tagline: 'Your trusted circle',
    description: 'Save your favourite Saathis and book them again instantly. Build a circle of people you trust.',
    tags: ['Favourites', 'Repeat', 'Trusted', 'Personal'],
    color: 'from-accent/15 to-accent/5',
    borderColor: 'border-accent/20',
    iconColor: 'text-accent',
    sessions: 'Personalized',
  },
];

export default function ServicesSection() {
  return (
    <section className="py-24 section-gradient" id="services">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label block mb-4">Our Services</span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">
            Every need, one network
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From companionship to care, errands to home assistance — HumSaath covers every legitimate human need.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services?.map((service, i) => {
            const Icon = service?.icon;
            return (
              <motion.div
                key={service?.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className={`relative group rounded-2xl p-6 bg-gradient-to-br ${service?.color} border ${service?.borderColor} card-shadow transition-all duration-300 saathi-card-glow cursor-pointer ${
                  service?.featured ? 'ring-1 ring-primary/30' : ''
                }`}
              >
                {service?.featured && (
                  <div className="absolute -top-3 left-6">
                    <span className="verification-badge badge-gold text-2xs">Most Booked</span>
                  </div>
                )}

                {/* Icon */}
                <div className={`service-icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-5`}>
                  <Icon size={22} className={service?.iconColor} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-lg font-semibold text-foreground">{service?.name}</h3>
                    <span className="text-xs text-muted-foreground font-tabular mt-0.5">{service?.sessions}</span>
                  </div>
                  <p className="text-sm font-medium text-primary mb-2">{service?.tagline}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service?.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {service?.tags?.map((tag) => (
                    <span
                      key={`tag-${service?.id}-${tag}`}
                      className="text-2xs px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  href="/booking-screen"
                  className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all duration-200"
                >
                  Book Now
                  <ArrowRight size={15} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}