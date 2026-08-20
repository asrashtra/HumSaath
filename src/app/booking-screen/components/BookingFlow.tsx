'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BookingStepService from './BookingStepService';
import BookingStepSchedule from './BookingStepSchedule';
import BookingStepSaathi from './BookingStepSaathi';
import BookingStepPrice from './BookingStepPrice';
import BookingStepConfirmation from './BookingStepConfirmation';
import { MapPin, Calendar, Users, CreditCard, CheckCircle } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const steps = [
  { id: 'bstep-1', number: 1, label: 'Service', icon: MapPin },
  { id: 'bstep-2', number: 2, label: 'Schedule', icon: Calendar },
  { id: 'bstep-3', number: 3, label: 'Saathi', icon: Users },
  { id: 'bstep-4', number: 4, label: 'Payment', icon: CreditCard },
  { id: 'bstep-5', number: 5, label: 'Confirm', icon: CheckCircle },
];

export interface BookingData {
  service: string;
  serviceCategory: string;
  location: string;
  date: string;
  time: string;
  duration: number;
  saathiId: string;
  saathiName: string;
  saathiPrice: number;
  forFamily: boolean;
  familyMember: string;
  notes: string;
}

const initialData: BookingData = {
  service: '',
  serviceCategory: '',
  location: '',
  date: '',
  time: '',
  duration: 2,
  saathiId: '',
  saathiName: '',
  saathiPrice: 0,
  forFamily: false,
  familyMember: '',
  notes: '',
};

export default function BookingFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>(initialData);

  const updateBooking = (updates: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...updates }));
  };

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, 5));
  const goPrev = () => setCurrentStep((s) => Math.max(s - 1, 1));

  return (
    <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
      {/* Page Header */}
      <div className="mb-10">
        <span className="section-label block mb-3">Book a Saathi</span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
          Find your perfect match
        </h1>
      </div>

      {/* Progress Bar */}
      <div className="mb-10">
        <div className="flex items-center gap-0">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isActive = currentStep === step.number;
            const isDone = currentStep > step.number;
            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                  <motion.div
                    animate={{
                      scale: isActive ? 1.1 : 1,
                    }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive ? 'progress-step-active' : isDone ?'progress-step-done': 'progress-step-pending'
                    }`}
                  >
                    {isDone ? <CheckCircle size={18} /> : <Icon size={16} />}
                  </motion.div>
                  <span className={`text-xs font-medium hidden sm:block transition-colors ${
                    isActive ? 'text-primary' : isDone ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mb-5 mx-2 transition-all duration-500 ${
                    currentStep > step.number ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {currentStep === 1 && (
          <motion.div
            key="booking-step-1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
          >
            <BookingStepService bookingData={bookingData} updateBooking={updateBooking} onNext={goNext} />
          </motion.div>
        )}
        {currentStep === 2 && (
          <motion.div
            key="booking-step-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
          >
            <BookingStepSchedule bookingData={bookingData} updateBooking={updateBooking} onNext={goNext} onPrev={goPrev} />
          </motion.div>
        )}
        {currentStep === 3 && (
          <motion.div
            key="booking-step-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
          >
            <BookingStepSaathi bookingData={bookingData} updateBooking={updateBooking} onNext={goNext} onPrev={goPrev} />
          </motion.div>
        )}
        {currentStep === 4 && (
          <motion.div
            key="booking-step-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
          >
            <BookingStepPrice bookingData={bookingData} updateBooking={updateBooking} onNext={goNext} onPrev={goPrev} />
          </motion.div>
        )}
        {currentStep === 5 && (
          <motion.div
            key="booking-step-5"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <BookingStepConfirmation bookingData={bookingData} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}