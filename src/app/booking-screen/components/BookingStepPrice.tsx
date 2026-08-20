'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, CheckCircle, Shield, Tag, CreditCard, Smartphone, Building2, Wallet } from 'lucide-react';
import { BookingData } from './BookingFlow';
import Icon from '@/components/ui/AppIcon';


const paymentMethods = [
  { id: 'pm-upi', icon: Smartphone, label: 'UPI', sub: 'GPay, PhonePe, Paytm' },
  { id: 'pm-card', icon: CreditCard, label: 'Card', sub: 'Credit / Debit' },
  { id: 'pm-netbanking', icon: Building2, label: 'Net Banking', sub: 'All major banks' },
  { id: 'pm-wallet', icon: Wallet, label: 'Wallet', sub: 'HumSaath Credits' },
];

interface Props {
  bookingData: BookingData;
  updateBooking: (data: Partial<BookingData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function BookingStepPrice({ bookingData, updateBooking, onNext, onPrev }: Props) {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('pm-upi');
  const [isLoading, setIsLoading] = useState(false);

  const duration = bookingData.duration || 2;
  const pricePerHour = bookingData.saathiPrice || 320;
  const baseAmount = pricePerHour * duration;
  const platformFee = Math.round(baseAmount * 0.12);
  const gst = Math.round((baseAmount + platformFee) * 0.18);
  const discount = promoApplied ? Math.round(baseAmount * 0.1) : 0;
  const total = baseAmount + platformFee + gst - discount;

  const handlePromo = () => {
    if (promoCode.toUpperCase() === 'SAATH10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try SAATH10 for 10% off.');
    }
  };

  const handleConfirm = () => {
    setIsLoading(true);
    // Backend integration point: Razorpay/Stripe payment initiation, then Firestore booking document creation
    setTimeout(() => {
      setIsLoading(false);
      onNext();
    }, 1800);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main */}
      <div className="lg:col-span-2 space-y-6">
        {/* Booking Summary */}
        <div className="rounded-2xl bg-card border border-border p-6">
          <h2 className="text-xl font-semibold text-foreground mb-5">Booking Summary</h2>
          <div className="space-y-3 pb-4 border-b border-border mb-4">
            {[
              { label: 'Service', value: bookingData.service || '—' },
              { label: 'Location', value: bookingData.location || '—' },
              { label: 'Date & Time', value: `${bookingData.date || '—'} at ${bookingData.time || '—'}` },
              { label: 'Duration', value: `${duration} hour${duration > 1 ? 's' : ''}` },
              { label: 'Saathi', value: bookingData.saathiName || '—' },
            ].map((row) => (
              <div key={`summary-${row.label}`} className="flex items-start justify-between gap-4">
                <span className="text-sm text-muted-foreground">{row.label}</span>
                <span className="text-sm font-medium text-foreground text-right max-w-[200px]">{row.value}</span>
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <h3 className="text-sm font-semibold text-foreground mb-3">Price Breakdown</h3>
          <div className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Saathi fee ({duration}h × ₹{pricePerHour})</span>
              <span className="text-foreground font-tabular">₹{baseAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Platform fee (12%)</span>
              <span className="text-foreground font-tabular">₹{platformFee.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">GST (18%)</span>
              <span className="text-foreground font-tabular">₹{gst.toLocaleString('en-IN')}</span>
            </div>
            {promoApplied && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="flex justify-between text-sm"
              >
                <span className="text-emerald-400 flex items-center gap-1.5">
                  <Tag size={13} />
                  Promo discount (SAATH10)
                </span>
                <span className="text-emerald-400 font-tabular">-₹{discount.toLocaleString('en-IN')}</span>
              </motion.div>
            )}
            <div className="pt-3 border-t border-border flex justify-between">
              <span className="text-base font-semibold text-foreground">Total Amount</span>
              <span className="text-xl font-bold text-foreground price-tag">₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Promo Code */}
        <div className="rounded-2xl bg-card border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">
            <Tag size={16} className="inline mr-2 text-primary" />
            Promo Code
          </h3>
          <div className="flex gap-3">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => { setPromoCode(e.target.value.toUpperCase()); setPromoError(''); }}
              placeholder="Enter promo code (try SAATH10)"
              className="input-field flex-1 uppercase"
              disabled={promoApplied}
            />
            <button
              onClick={handlePromo}
              disabled={promoApplied || !promoCode}
              className={`btn-secondary px-5 flex-shrink-0 ${promoApplied ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {promoApplied ? 'Applied ✓' : 'Apply'}
            </button>
          </div>
          {promoError && <p className="text-xs text-red-400 mt-2">{promoError}</p>}
          {promoApplied && <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1"><CheckCircle size={12} /> SAATH10 applied — 10% off your booking!</p>}
        </div>

        {/* Payment Method */}
        <div className="rounded-2xl bg-card border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-5">
            <CreditCard size={16} className="inline mr-2 text-primary" />
            Payment Method
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              const isSelected = selectedPayment === method.id;
              return (
                <motion.button
                  key={method.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                    isSelected ? 'border-primary bg-primary/8 saathi-selected-ring' : 'border-border bg-card hover:border-primary/30'
                  }`}
                >
                  <Icon size={22} className={`mx-auto mb-2 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} strokeWidth={1.8} />
                  <div className={`text-sm font-semibold ${isSelected ? 'text-primary' : 'text-foreground'}`}>{method.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{method.sub}</div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="rounded-xl bg-muted/30 border border-border/50 p-4">
          <h4 className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">Cancellation Policy</h4>
          <ul className="space-y-1.5">
            <li className="text-xs text-muted-foreground">• Free cancellation up to 2 hours before session start</li>
            <li className="text-xs text-muted-foreground">• 50% charge for cancellations within 2 hours</li>
            <li className="text-xs text-muted-foreground">• No refund for no-shows after Saathi arrives</li>
            <li className="text-xs text-muted-foreground">• Disputed sessions reviewed within 24 hours</li>
          </ul>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="sticky top-28 rounded-2xl bg-card border border-border p-6">
          <div className="text-center mb-6">
            <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Total to Pay</div>
            <div className="text-4xl font-bold text-foreground price-tag">₹{total.toLocaleString('en-IN')}</div>
            {promoApplied && (
              <div className="text-xs text-emerald-400 mt-1">You saved ₹{discount.toLocaleString('en-IN')}!</div>
            )}
          </div>

          <div className="space-y-3 mb-6 p-4 rounded-xl bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-emerald-400 flex-shrink-0" />
              <span className="text-xs text-muted-foreground">Payment held in escrow until session completes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-primary flex-shrink-0" />
              <span className="text-xs text-muted-foreground">Session OTP generated after payment</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-primary flex-shrink-0" />
              <span className="text-xs text-muted-foreground">256-bit encrypted transaction</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onPrev} className="btn-ghost py-3 px-4 flex-shrink-0">
              <ChevronLeft size={16} />
            </button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleConfirm}
              disabled={isLoading}
              className="btn-primary flex-1 py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                <>
                  Confirm & Pay
                  <ArrowRight size={16} />
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}