'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Package, Wrench, Home, Star, MapPin, ArrowRight, CheckCircle } from 'lucide-react';
import { BookingData } from './BookingFlow';
import Icon from '@/components/ui/AppIcon';


const services = [
  { id: 'svc-social', icon: Heart, name: 'Social Companion', category: 'Social', desc: 'Companionship for events, outings, movies, walks', color: 'text-rose-400', bgColor: 'from-rose-500/12 to-rose-500/5', border: 'border-rose-500/20' },
  { id: 'svc-family', icon: Users, name: 'FamilySaath', category: 'Family', desc: 'Senior care, hospital visits, doctor appointments', color: 'text-primary', bgColor: 'from-primary/12 to-primary/5', border: 'border-primary/20' },
  { id: 'svc-errands', icon: Package, name: 'Saath Kar Do', category: 'Errands', desc: 'RTO, courier, documents, queue assistance', color: 'text-amber-400', bgColor: 'from-amber-500/12 to-amber-500/5', border: 'border-amber-500/20' },
  { id: 'svc-local', icon: Wrench, name: 'Local Help', category: 'Local', desc: 'Electricians, plumbers, mechanics, carpenters', color: 'text-blue-400', bgColor: 'from-blue-500/12 to-blue-500/5', border: 'border-blue-500/20' },
  { id: 'svc-ghar', icon: Home, name: 'GharSaath', category: 'Home', desc: 'Home check-ins, delivery reception, supervision', color: 'text-violet-400', bgColor: 'from-violet-500/12 to-violet-500/5', border: 'border-violet-500/20' },
  { id: 'svc-mera', icon: Star, name: 'Mera Saathi', category: 'Personal', desc: 'Book your saved and trusted Saathis again', color: 'text-accent', bgColor: 'from-accent/12 to-accent/5', border: 'border-accent/20' },
];

const cities = ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad'];

interface Props {
  bookingData: BookingData;
  updateBooking: (data: Partial<BookingData>) => void;
  onNext: () => void;
}

export default function BookingStepService({ bookingData, updateBooking, onNext }: Props) {
  const [locationInput, setLocationInput] = useState(bookingData.location || '');
  const [forFamily, setForFamily] = useState(bookingData.forFamily);
  const [familyMember, setFamilyMember] = useState(bookingData.familyMember || '');
  const [notes, setNotes] = useState(bookingData.notes || '');
  const [locationError, setLocationError] = useState('');
  const [serviceError, setServiceError] = useState('');

  const handleContinue = () => {
    if (!bookingData.service) { setServiceError('Please select a service'); return; }
    if (!locationInput.trim()) { setLocationError('Please enter your location'); return; }
    updateBooking({ location: locationInput, forFamily, familyMember, notes });
    onNext();
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-8">
        {/* Service Selection */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">What do you need?</h2>
          <p className="text-sm text-muted-foreground mb-5">Select the type of assistance you&apos;re looking for</p>
          {serviceError && <p className="text-xs text-red-400 mb-3">{serviceError}</p>}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              const isSelected = bookingData.service === svc.name;
              return (
                <motion.button
                  key={svc.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { updateBooking({ service: svc.name, serviceCategory: svc.category }); setServiceError(''); }}
                  className={`relative rounded-xl p-4 border-2 text-left transition-all duration-200 bg-gradient-to-br ${svc.bgColor} ${
                    isSelected ? `${svc.border} saathi-selected-ring` : 'border-border hover:border-primary/30'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-3 right-3">
                      <CheckCircle size={16} className="text-primary" />
                    </div>
                  )}
                  <div className="service-icon-bg w-10 h-10 rounded-lg flex items-center justify-center mb-3">
                    <Icon size={18} className={svc.color} strokeWidth={1.8} />
                  </div>
                  <div className="text-sm font-semibold text-foreground mb-1">{svc.name}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{svc.desc}</div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Location */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Where do you need help?</h2>
          <p className="text-sm text-muted-foreground mb-5">Enter the address or area where the session should take place</p>

          <div className="mb-4">
            <label className="block text-sm font-medium text-foreground mb-1.5">
              <MapPin size={14} className="inline mr-1.5 text-primary" />
              Address / Area
            </label>
            <input
              type="text"
              value={locationInput}
              onChange={(e) => { setLocationInput(e.target.value); setLocationError(''); }}
              placeholder="e.g. Indiranagar, Bengaluru or full address"
              className="input-field"
            />
            {locationError && <p className="text-xs text-red-400 mt-1.5">{locationError}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Or select your city</label>
            <div className="flex flex-wrap gap-2">
              {cities.map((city) => (
                <button
                  key={`city-${city}`}
                  onClick={() => { setLocationInput(city); setLocationError(''); }}
                  className={`px-3 py-1.5 rounded-full text-sm border transition-all duration-200 ${
                    locationInput === city
                      ? 'border-primary bg-primary/10 text-primary' :'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* For Family Toggle */}
        <div className="rounded-xl bg-card border border-border p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Booking for a family member?</h3>
              <p className="text-xs text-muted-foreground mt-0.5">FamilySaath — book for your parents or loved ones remotely</p>
            </div>
            <button
              onClick={() => setForFamily(!forFamily)}
              className={`relative w-12 h-6 rounded-full transition-all duration-300 flex-shrink-0 ${forFamily ? 'bg-primary' : 'bg-muted border border-border'}`}
              aria-label="Toggle family booking"
            >
              <motion.div
                animate={{ x: forFamily ? 24 : 2 }}
                transition={{ duration: 0.2 }}
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
              />
            </button>
          </div>
          {forFamily && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <input
                type="text"
                value={familyMember}
                onChange={(e) => setFamilyMember(e.target.value)}
                placeholder="e.g. Mother — Saroj Devi, age 68, Delhi"
                className="input-field mt-2"
              />
            </motion.div>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Additional Instructions <span className="text-muted-foreground font-normal">(optional)</span></label>
          <p className="text-xs text-muted-foreground mb-2">Any specific requirements for your Saathi</p>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Please speak Hindi. My mother is hard of hearing. Bring patience."
            rows={3}
            className="input-field resize-none"
          />
        </div>
      </div>

      {/* Sidebar Summary */}
      <div className="lg:col-span-1">
        <div className="sticky top-28 rounded-2xl bg-card border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-5">Booking Summary</h3>
          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="service-icon-bg w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle size={14} className="text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-0.5">Service</div>
                <div className="text-sm font-medium text-foreground">{bookingData.service || '—'}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="service-icon-bg w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin size={14} className="text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-0.5">Location</div>
                <div className="text-sm font-medium text-foreground">{locationInput || '—'}</div>
              </div>
            </div>
            {forFamily && familyMember && (
              <div className="flex items-start gap-3">
                <div className="service-icon-bg w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users size={14} className="text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">For</div>
                  <div className="text-sm font-medium text-foreground">{familyMember}</div>
                </div>
              </div>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleContinue}
            className="btn-primary w-full py-3.5"
          >
            Continue to Schedule
            <ArrowRight size={16} />
          </motion.button>

          <div className="mt-4 p-3 rounded-lg bg-muted/40 border border-border/50">
            <div className="flex items-center gap-2">
              <CheckCircle size={13} className="text-emerald-400 flex-shrink-0" />
              <p className="text-xs text-muted-foreground">All Saathis are identity verified before activation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}