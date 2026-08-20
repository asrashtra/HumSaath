'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, ChevronLeft, Minus, Plus } from 'lucide-react';
import { BookingData } from './BookingFlow';

const timeSlots = [
  { id: 'ts-0800', time: '08:00 AM', available: true },
  { id: 'ts-0900', time: '09:00 AM', available: true },
  { id: 'ts-1000', time: '10:00 AM', available: true },
  { id: 'ts-1100', time: '11:00 AM', available: false },
  { id: 'ts-1200', time: '12:00 PM', available: true },
  { id: 'ts-1300', time: '01:00 PM', available: true },
  { id: 'ts-1400', time: '02:00 PM', available: true },
  { id: 'ts-1500', time: '03:00 PM', available: false },
  { id: 'ts-1600', time: '04:00 PM', available: true },
  { id: 'ts-1700', time: '05:00 PM', available: true },
  { id: 'ts-1800', time: '06:00 PM', available: true },
  { id: 'ts-1900', time: '07:00 PM', available: false },
];

const durations = [1, 2, 3, 4, 6, 8];

function getDateLabel(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return {
    day: days[date.getDay()],
    date: date.getDate(),
    month: months[date.getMonth()],
    full: `${date.getDate()} ${months[date.getMonth()]} 2026`,
    label: offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : `${days[date.getDay()]}`,
  };
}

interface Props {
  bookingData: BookingData;
  updateBooking: (data: Partial<BookingData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function BookingStepSchedule({ bookingData, updateBooking, onNext, onPrev }: Props) {
  const [selectedDateOffset, setSelectedDateOffset] = useState(0);
  const [selectedTime, setSelectedTime] = useState(bookingData.time || '');
  const [duration, setDuration] = useState(bookingData.duration || 2);
  const [errors, setErrors] = useState({ time: '' });

  const dateOptions = [0, 1, 2, 3, 4, 5, 6].map((offset) => ({ offset, ...getDateLabel(offset) }));

  const handleContinue = () => {
    if (!selectedTime) { setErrors({ time: 'Please select a time slot' }); return; }
    const dateInfo = getDateLabel(selectedDateOffset);
    updateBooking({ date: dateInfo.full, time: selectedTime, duration });
    onNext();
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        {/* Date Selection */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">When do you need the Saathi?</h2>
          <p className="text-sm text-muted-foreground mb-5">Select a date for your session</p>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
            {dateOptions.map((d) => (
              <motion.button
                key={`date-${d.offset}`}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedDateOffset(d.offset)}
                className={`flex flex-col items-center gap-1 px-4 py-3 rounded-xl border-2 flex-shrink-0 min-w-[72px] transition-all duration-200 ${
                  selectedDateOffset === d.offset
                    ? 'border-primary bg-primary/10 saathi-selected-ring' :'border-border bg-card hover:border-primary/30'
                }`}
              >
                <span className={`text-xs font-medium ${selectedDateOffset === d.offset ? 'text-primary' : 'text-muted-foreground'}`}>
                  {d.label}
                </span>
                <span className={`text-2xl font-bold font-tabular ${selectedDateOffset === d.offset ? 'text-primary' : 'text-foreground'}`}>
                  {d.date}
                </span>
                <span className={`text-xs ${selectedDateOffset === d.offset ? 'text-primary' : 'text-muted-foreground'}`}>
                  {d.month}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <h3 className="text-base font-semibold text-foreground mb-2">Select a time</h3>
          <p className="text-sm text-muted-foreground mb-4">Unavailable slots are greyed out</p>
          {errors.time && <p className="text-xs text-red-400 mb-3">{errors.time}</p>}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {timeSlots.map((slot) => (
              <motion.button
                key={slot.id}
                whileTap={slot.available ? { scale: 0.96 } : {}}
                disabled={!slot.available}
                onClick={() => { if (slot.available) { setSelectedTime(slot.time); setErrors({ time: '' }); } }}
                className={`py-3 rounded-xl text-sm font-medium border-2 transition-all duration-200 ${
                  !slot.available
                    ? 'border-border/30 text-border/50 cursor-not-allowed bg-muted/20 line-through'
                    : selectedTime === slot.time
                    ? 'border-primary bg-primary/10 text-primary saathi-selected-ring' :'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {slot.time}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div>
          <h3 className="text-base font-semibold text-foreground mb-2">Session Duration</h3>
          <p className="text-sm text-muted-foreground mb-5">How many hours do you need the Saathi?</p>

          <div className="flex items-center gap-6 mb-5">
            <button
              onClick={() => setDuration((d) => Math.max(1, d - 1))}
              className="w-11 h-11 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all"
              aria-label="Decrease duration"
            >
              <Minus size={18} />
            </button>
            <div className="text-center">
              <span className="text-4xl font-bold text-foreground font-tabular">{duration}</span>
              <span className="text-lg text-muted-foreground ml-2">hr{duration > 1 ? 's' : ''}</span>
            </div>
            <button
              onClick={() => setDuration((d) => Math.min(12, d + 1))}
              className="w-11 h-11 rounded-full border border-border bg-card flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all"
              aria-label="Increase duration"
            >
              <Plus size={18} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {durations.map((d) => (
              <button
                key={`dur-${d}`}
                onClick={() => setDuration(d)}
                className={`px-4 py-2 rounded-full text-sm border transition-all duration-200 font-tabular ${
                  duration === d
                    ? 'border-primary bg-primary/10 text-primary' :'border-border text-muted-foreground hover:border-primary/40'
                }`}
              >
                {d}h
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="sticky top-28 rounded-2xl bg-card border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-5">Session Details</h3>
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3">
              <Calendar size={16} className="text-primary flex-shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Date</div>
                <div className="text-sm font-medium text-foreground">{getDateLabel(selectedDateOffset).full}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-primary flex-shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Time</div>
                <div className="text-sm font-medium text-foreground">{selectedTime || '—'}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={16} className="text-primary flex-shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Duration</div>
                <div className="text-sm font-medium text-foreground">{duration} hour{duration > 1 ? 's' : ''}</div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={onPrev} className="btn-ghost flex-shrink-0 py-3 px-4">
              <ChevronLeft size={16} />
            </button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleContinue}
              className="btn-primary flex-1 py-3.5"
            >
              Choose Saathi
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}