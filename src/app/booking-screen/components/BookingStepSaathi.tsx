'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle, MapPin, Clock, ArrowRight, ChevronLeft, Filter } from 'lucide-react';
import { BookingData } from './BookingFlow';

// Backend integration point: Firestore query — saathis collection filtered by service category, location, availability date/time
const mockSaathis = [
  {
    id: 'saathi-001',
    name: 'Priya Sharma',
    age: 34,
    location: 'Indiranagar, Bengaluru',
    avatar: 'PS',
    avatarBg: 'from-rose-500/30 to-rose-500/10',
    services: ['FamilySaath', 'Senior Care', 'Hospital Companion'],
    languages: ['Hindi', 'Kannada', 'English'],
    rating: 4.9,
    reviews: 142,
    sessions: 312,
    pricePerHour: 320,
    availability: 'Available',
    badges: ['Identity Verified', 'Background Verified', 'Liveness Verified'],
    tagline: 'Your family is my family.',
    responseTime: '< 5 min',
    distance: '2.4 km',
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
    pricePerHour: 280,
    availability: 'Available',
    badges: ['Identity Verified', 'Phone Verified'],
    tagline: 'Koi bhi kaam, karo mujhse.',
    responseTime: '< 3 min',
    distance: '1.1 km',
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
    pricePerHour: 360,
    availability: 'Available',
    badges: ['Identity Verified', 'Background Verified', 'Liveness Verified'],
    tagline: 'Trustworthy presence when it matters.',
    responseTime: '< 10 min',
    distance: '3.8 km',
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
    pricePerHour: 260,
    availability: 'Available',
    badges: ['Identity Verified', 'Phone Verified', 'Background Verified'],
    tagline: '20 saal ka anubhav, bharosa guaranteed.',
    responseTime: '< 8 min',
    distance: '5.2 km',
  },
  {
    id: 'saathi-005',
    name: 'Deepa Menon',
    age: 38,
    location: 'Banjara Hills, Hyderabad',
    avatar: 'DM',
    avatarBg: 'from-teal-500/30 to-teal-500/10',
    services: ['Social Companion', 'FamilySaath', 'GharSaath'],
    languages: ['Telugu', 'Hindi', 'English'],
    rating: 4.9,
    reviews: 115,
    sessions: 267,
    pricePerHour: 300,
    availability: 'Available',
    badges: ['Identity Verified', 'Background Verified', 'Liveness Verified'],
    tagline: 'I believe in being genuinely present.',
    responseTime: '< 6 min',
    distance: '4.0 km',
  },
];

const sortOptions = ['Best Match', 'Highest Rated', 'Most Sessions', 'Price: Low to High', 'Nearest'];
const languageFilters = ['All', 'Hindi', 'English', 'Kannada', 'Tamil', 'Telugu', 'Malayalam', 'Marathi'];

interface Props {
  bookingData: BookingData;
  updateBooking: (data: Partial<BookingData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function BookingStepSaathi({ bookingData, updateBooking, onNext, onPrev }: Props) {
  const [selectedSaathi, setSelectedSaathi] = useState(bookingData.saathiId || '');
  const [sortBy, setSortBy] = useState('Best Match');
  const [langFilter, setLangFilter] = useState('All');
  const [error, setError] = useState('');

  const handleSelect = (saathi: typeof mockSaathis[0]) => {
    setSelectedSaathi(saathi.id);
    updateBooking({ saathiId: saathi.id, saathiName: saathi.name, saathiPrice: saathi.pricePerHour });
    setError('');
  };

  const handleContinue = () => {
    if (!selectedSaathi) { setError('Please select a Saathi to continue'); return; }
    onNext();
  };

  const filteredSaathis = mockSaathis.filter((s) =>
    langFilter === 'All' || s.languages.includes(langFilter)
  );

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex items-center gap-2 flex-1">
            <Filter size={15} className="text-muted-foreground flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field py-2.5 text-sm"
            >
              {sortOptions.map((opt) => (
                <option key={`sort-${opt}`} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {languageFilters.map((lang) => (
              <button
                key={`lang-filter-${lang}`}
                onClick={() => setLangFilter(lang)}
                className={`px-3 py-1.5 rounded-full text-xs border flex-shrink-0 transition-all duration-200 ${
                  langFilter === lang
                    ? 'border-primary bg-primary/10 text-primary' :'border-border text-muted-foreground hover:border-primary/30'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="text-xs text-red-400 mb-4">{error}</p>}

        <p className="text-sm text-muted-foreground mb-5">
          <span className="text-foreground font-semibold font-tabular">{filteredSaathis.length}</span> verified Saathis available for your request
        </p>

        {/* Saathi Cards */}
        <div className="space-y-4">
          {filteredSaathis.map((saathi, i) => {
            const isSelected = selectedSaathi === saathi.id;
            return (
              <motion.div
                key={saathi.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                onClick={() => handleSelect(saathi)}
                className={`rounded-2xl border-2 p-5 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'border-primary bg-primary/5 saathi-selected-ring' :'border-border bg-card hover:border-primary/30 hover:bg-card-elevated'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${saathi.avatarBg} flex items-center justify-center text-base font-bold text-foreground border border-white/10 flex-shrink-0`}>
                    {saathi.avatar}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-semibold text-foreground">{saathi.name}, {saathi.age}</h3>
                          {isSelected && <CheckCircle size={16} className="text-primary" />}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <MapPin size={11} className="text-muted-foreground flex-shrink-0" />
                          <span className="text-xs text-muted-foreground">{saathi.location}</span>
                          <span className="text-muted-foreground text-xs">·</span>
                          <span className="text-xs text-muted-foreground">{saathi.distance} away</span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-lg font-bold text-foreground price-tag">₹{saathi.pricePerHour}</div>
                        <div className="text-xs text-muted-foreground">per hour</div>
                      </div>
                    </div>

                    {/* Rating & Sessions */}
                    <div className="flex items-center gap-4 mt-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={`sr-${saathi.id}-${s}`} size={11} className={s <= Math.round(saathi.rating) ? 'text-primary fill-primary' : 'text-border'} />
                          ))}
                        </div>
                        <span className="text-sm font-bold text-foreground font-tabular">{saathi.rating}</span>
                        <span className="text-xs text-muted-foreground">({saathi.reviews})</span>
                      </div>
                      <span className="text-xs text-muted-foreground font-tabular">{saathi.sessions} sessions</span>
                      <div className="flex items-center gap-1">
                        <Clock size={11} className="text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{saathi.responseTime}</span>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {saathi.badges.map((badge) => (
                        <span key={`badge-${saathi.id}-${badge}`} className="verification-badge badge-verified text-2xs">
                          <CheckCircle size={9} />
                          {badge.replace(' Verified', '')} ✓
                        </span>
                      ))}
                    </div>

                    {/* Languages & Tagline */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-muted-foreground italic">&ldquo;{saathi.tagline}&rdquo;</span>
                      <div className="flex gap-1 flex-shrink-0">
                        {saathi.languages.slice(0, 2).map((lang) => (
                          <span key={`lang-${saathi.id}-${lang}`} className="text-2xs px-2 py-0.5 rounded-full bg-muted border border-border text-muted-foreground">{lang}</span>
                        ))}
                        {saathi.languages.length > 2 && (
                          <span className="text-2xs px-2 py-0.5 rounded-full bg-muted border border-border text-muted-foreground">+{saathi.languages.length - 2}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="sticky top-28 rounded-2xl bg-card border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Selected Saathi</h3>

          {selectedSaathi ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5"
            >
              {(() => {
                const s = mockSaathis.find((x) => x.id === selectedSaathi);
                if (!s) return null;
                return (
                  <div className="p-4 rounded-xl bg-primary/8 border border-primary/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.avatarBg} flex items-center justify-center text-sm font-bold text-foreground border border-white/10`}>
                        {s.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{s.name}</div>
                        <div className="flex items-center gap-1">
                          <Star size={11} className="text-primary fill-primary" />
                          <span className="text-xs font-bold text-foreground">{s.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-foreground price-tag">₹{s.pricePerHour}/hr</div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {s.badges.slice(0, 2).map((b) => (
                        <span key={`sel-badge-${b}`} className="verification-badge badge-verified text-2xs">
                          <CheckCircle size={9} /> {b.replace(' Verified', '')} ✓
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          ) : (
            <div className="p-4 rounded-xl bg-muted/30 border border-border text-center mb-5">
              <p className="text-sm text-muted-foreground">No Saathi selected yet</p>
              <p className="text-xs text-muted-foreground mt-1">Click a card to select</p>
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={onPrev} className="btn-ghost py-3 px-4 flex-shrink-0">
              <ChevronLeft size={16} />
            </button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              className="btn-primary flex-1 py-3.5"
            >
              Review Price
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}