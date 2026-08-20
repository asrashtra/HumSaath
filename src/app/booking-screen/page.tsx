import React from 'react';
import BookingFlow from './components/BookingFlow';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-24 lg:pb-12">
        <BookingFlow />
      </main>
      <BottomNav />
    </div>
  );
}