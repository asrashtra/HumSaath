'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Copy, Share2, Shield, Bell, Home, MessageCircle, Star } from 'lucide-react';
import { BookingData } from './BookingFlow';

// Stable mock booking data — no Math.random or Date.now in render
const BOOKING_ID = 'HMS-2026-084712';
const SESSION_OTP = '7 3 4 9 1 8';
const BOOKING_TIME = '20 Aug 2026, 10:00 AM';

interface Props {
  bookingData: BookingData;
}

export default function BookingStepConfirmation({ bookingData }: Props) {
  const [otpCopied, setOtpCopied] = useState(false);
  const [idCopied, setIdCopied] = useState(false);

  const handleCopyOtp = () => {
    setOtpCopied(true);
    setTimeout(() => setOtpCopied(false), 2000);
  };

  const handleCopyId = () => {
    setIdCopied(true);
    setTimeout(() => setIdCopied(false), 2000);
  };

  const duration = bookingData.duration || 2;
  const pricePerHour = bookingData.saathiPrice || 320;
  const baseAmount = pricePerHour * duration;
  const platformFee = Math.round(baseAmount * 0.12);
  const gst = Math.round((baseAmount + platformFee) * 0.18);
  const total = baseAmount + platformFee + gst;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Success Animation */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 200, damping: 15 }}
        className="text-center mb-10"
      >
        <div className="relative inline-flex items-center justify-center w-24 h-24 mb-6">
          <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-pulse-gold" />
          <div className="w-20 h-20 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 flex items-center justify-center">
            <CheckCircle size={40} className="text-emerald-400" />
          </div>
        </div>
        <h1 className="font-display text-4xl font-semibold text-foreground mb-3">Booking Confirmed!</h1>
        <p className="text-muted-foreground text-lg">
          Your Saathi has been notified. You&apos;ll receive live updates throughout the session.
        </p>
      </motion.div>

      {/* Booking ID Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="rounded-2xl bg-card border border-border p-6 mb-5"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-foreground">Booking Reference</h3>
          <span className="verification-badge badge-verified text-xs">
            <CheckCircle size={11} /> Confirmed
          </span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border mb-4">
          <div>
            <div className="text-xs text-muted-foreground mb-0.5">Booking ID</div>
            <div className="text-base font-bold text-foreground font-tabular tracking-wider">{BOOKING_ID}</div>
          </div>
          <button
            onClick={handleCopyId}
            className="flex items-center gap-1.5 text-xs text-primary hover:text-primary-light transition-colors"
          >
            <Copy size={14} />
            {idCopied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          {[
            { label: 'Service', value: bookingData.service || 'FamilySaath' },
            { label: 'Saathi', value: bookingData.saathiName || 'Priya Sharma' },
            { label: 'Date & Time', value: BOOKING_TIME },
            { label: 'Duration', value: `${duration} hours` },
            { label: 'Location', value: bookingData.location || 'Bengaluru' },
            { label: 'Amount Paid', value: `₹${total.toLocaleString('en-IN')}` },
          ].map((row) => (
            <div key={`conf-${row.label}`}>
              <div className="text-xs text-muted-foreground mb-0.5">{row.label}</div>
              <div className="text-sm font-medium text-foreground">{row.value}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Session OTP — Critical Safety Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="rounded-2xl border-2 border-primary/40 bg-primary/5 p-6 mb-5"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
            <Shield size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Your Session OTP</h3>
            <p className="text-xs text-muted-foreground">Share this PIN ONLY when your Saathi arrives in person</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-background border border-primary/20 mb-4">
          <div className="flex gap-3">
            {SESSION_OTP.split(' ').map((digit, i) => (
              <div
                key={`otp-digit-${i}`}
                className="w-10 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-2xl font-bold text-primary font-tabular"
              >
                {digit}
              </div>
            ))}
          </div>
          <button
            onClick={handleCopyOtp}
            className="flex items-center gap-1.5 text-sm text-primary hover:text-primary-light transition-colors ml-4"
          >
            <Copy size={15} />
            {otpCopied ? 'Copied!' : 'Copy OTP'}
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Shield size={13} className="text-primary mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground">Do NOT share this OTP with anyone before the Saathi arrives physically</p>
          </div>
          <div className="flex items-start gap-2">
            <Shield size={13} className="text-primary mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground">HumSaath will never ask for your OTP via call or message</p>
          </div>
          <div className="flex items-start gap-2">
            <Shield size={13} className="text-primary mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground">Session starts only after OTP verification — protects both you and the Saathi</p>
          </div>
        </div>
      </motion.div>

      {/* Live Status Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="rounded-2xl bg-card border border-border p-6 mb-5"
      >
        <h3 className="text-base font-semibold text-foreground mb-4">
          <Bell size={16} className="inline mr-2 text-primary" />
          What happens next
        </h3>
        <div className="space-y-3">
          {[
            { label: 'Saathi Notified', desc: 'Priya has been notified of your booking', done: true },
            { label: 'Confirmation SMS', desc: 'Booking details sent to your mobile', done: true },
            { label: 'Saathi Assigned', desc: 'You\'ll receive a confirmation with Saathi details', done: false },
            { label: 'On the Way', desc: 'Live ETA and location updates', done: false },
            { label: 'Session Begins', desc: 'Share OTP when Saathi arrives', done: false },
          ].map((item, i) => (
            <div key={`next-step-${i}`} className="flex items-start gap-3">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                item.done ? 'bg-emerald-500/20 border border-emerald-500/40' : 'bg-muted border border-border'
              }`}>
                {item.done && <CheckCircle size={12} className="text-emerald-400" />}
              </div>
              <div>
                <div className={`text-sm font-medium ${item.done ? 'text-foreground' : 'text-muted-foreground'}`}>{item.label}</div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Share with Family */}
      {bookingData.forFamily && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="rounded-2xl bg-primary/8 border border-primary/20 p-5 mb-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-0.5">Share session with family</h4>
              <p className="text-xs text-muted-foreground">Let your family member know the Saathi is on the way</p>
            </div>
            <button className="btn-ghost py-2.5 px-4 text-sm flex items-center gap-2">
              <Share2 size={15} />
              Share
            </button>
          </div>
        </motion.div>
      )}

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <Link href="/" className="btn-primary py-4 justify-center">
          <Home size={18} />
          Go to Home
        </Link>
        <Link href="/home-screen" className="btn-secondary py-4 justify-center">
          <MessageCircle size={18} />
          Message Saathi
        </Link>
        <Link href="/home-screen" className="btn-ghost py-4 justify-center">
          <Star size={18} />
          Save Saathi
        </Link>
      </motion.div>

      {/* Safety Center reminder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-6 p-4 rounded-xl bg-muted/30 border border-border/50 text-center"
      >
        <Shield size={16} className="text-primary inline mr-2" />
        <span className="text-xs text-muted-foreground">
          Need help during your session?{' '}
          <Link href="/home-screen" className="text-primary hover:underline font-medium">Safety Center</Link>
          {' '}is available 24/7 — including SOS and trusted contact sharing.
        </span>
      </motion.div>
    </div>
  );
}