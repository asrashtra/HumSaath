'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

import Link from 'next/link';
import { Send, Search, CheckCircle, Shield, Phone, MoreVertical, ArrowLeft, ChevronRight } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'saathi';
  time: string;
  read: boolean;
}

interface Conversation {
  id: string;
  saathiName: string;
  saathiAvatar: string;
  avatarBg: string;
  lastMessage: string;
  time: string;
  unread: number;
  status: 'online' | 'offline' | 'in-session';
  bookingId?: string;
  rating: number;
  messages: Message[];
}

const conversations: Conversation[] = [
  {
    id: 'conv-001',
    saathiName: 'Priya Sharma',
    saathiAvatar: 'PS',
    avatarBg: 'from-rose-500/40 to-rose-600/20',
    lastMessage: 'I will be there by 10:30 AM. Please keep the documents ready.',
    time: '10:12 AM',
    unread: 2,
    status: 'online',
    bookingId: 'HS-2024-0312',
    rating: 4.9,
    messages: [
      { id: 'm1', text: 'Hello! I have confirmed your booking for tomorrow at 10 AM.', sender: 'saathi', time: '9:45 AM', read: true },
      { id: 'm2', text: 'Great! My mother needs to visit the cardiologist at Apollo.', sender: 'user', time: '9:47 AM', read: true },
      { id: 'm3', text: 'Understood. I have the address. Should I arrange a cab or will you?', sender: 'saathi', time: '9:50 AM', read: true },
      { id: 'm4', text: 'Please arrange a cab. She finds it easier.', sender: 'user', time: '9:52 AM', read: true },
      { id: 'm5', text: 'Of course. I will book an accessible cab. Any special requirements?', sender: 'saathi', time: '9:55 AM', read: true },
      { id: 'm6', text: 'She uses a walker. Please ensure the cab can accommodate that.', sender: 'user', time: '10:02 AM', read: true },
      { id: 'm7', text: 'I will be there by 10:30 AM. Please keep the documents ready.', sender: 'saathi', time: '10:12 AM', read: false },
    ],
  },
  {
    id: 'conv-002',
    saathiName: 'Arjun Mehta',
    saathiAvatar: 'AM',
    avatarBg: 'from-primary/40 to-primary/10',
    lastMessage: 'RTO queue done! Collecting your documents now.',
    time: 'Yesterday',
    unread: 0,
    status: 'offline',
    bookingId: 'HS-2024-0298',
    rating: 4.8,
    messages: [
      { id: 'm1', text: 'Reached RTO. Queue is long but moving.', sender: 'saathi', time: '9:00 AM', read: true },
      { id: 'm2', text: 'How long do you think it will take?', sender: 'user', time: '9:05 AM', read: true },
      { id: 'm3', text: 'About 2 hours. I will keep you updated.', sender: 'saathi', time: '9:06 AM', read: true },
      { id: 'm4', text: 'RTO queue done! Collecting your documents now.', sender: 'saathi', time: '11:30 AM', read: true },
    ],
  },
  {
    id: 'conv-003',
    saathiName: 'Kavitha Nair',
    saathiAvatar: 'KN',
    avatarBg: 'from-accent/40 to-accent/10',
    lastMessage: 'Thank you for the kind review! Looking forward to helping again.',
    time: 'Mon',
    unread: 0,
    status: 'offline',
    rating: 5.0,
    messages: [
      { id: 'm1', text: 'Session completed. Hope your father is feeling better!', sender: 'saathi', time: '4:30 PM', read: true },
      { id: 'm2', text: 'He is much better. Thank you so much Kavitha ji!', sender: 'user', time: '5:00 PM', read: true },
      { id: 'm3', text: 'Thank you for the kind review! Looking forward to helping again.', sender: 'saathi', time: '5:15 PM', read: true },
    ],
  },
];

export default function MessagesPage() {
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [localMessages, setLocalMessages] = useState<Record<string, Message[]>>({});

  const getMessages = (conv: Conversation) => localMessages[conv.id] || conv.messages;

  const handleSend = () => {
    if (!newMessage.trim() || !activeConv) return;
    const msg: Message = {
      id: `local-${Date.now()}`,
      text: newMessage.trim(),
      sender: 'user',
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    setLocalMessages((prev) => ({
      ...prev,
      [activeConv.id]: [...getMessages(activeConv), msg],
    }));
    setNewMessage('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-28 lg:pb-0">
        <div className="max-w-screen-xl mx-auto h-[calc(100vh-80px)] flex">
          {/* Conversation List */}
          <div className={`w-full lg:w-[360px] xl:w-[400px] flex-shrink-0 border-r border-border flex flex-col ${activeConv ? 'hidden lg:flex' : 'flex'}`}>
            {/* Header */}
            <div className="px-6 py-5 border-b border-border">
              <h1 className="font-display text-2xl font-semibold text-foreground mb-4">Messages</h1>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="input-field pl-9 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv) => (
                <motion.button
                  key={conv.id}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveConv(conv)}
                  className={`w-full flex items-start gap-3 px-6 py-4 hover:bg-white/3 transition-colors border-b border-border/50 text-left ${
                    activeConv?.id === conv.id ? 'bg-primary/5 border-l-2 border-l-primary' : ''
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${conv.avatarBg} flex items-center justify-center`}>
                      <span className="font-display text-sm font-bold text-foreground">{conv.saathiAvatar}</span>
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-background ${
                      conv.status === 'online' ? 'bg-emerald-400' :
                      conv.status === 'in-session' ? 'bg-primary' : 'bg-muted-foreground'
                    }`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold text-foreground text-sm">{conv.saathiName}</span>
                      <span className="text-2xs text-muted-foreground flex-shrink-0">{conv.time}</span>
                    </div>
                    <p className={`text-xs truncate ${conv.unread > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                      {conv.lastMessage}
                    </p>
                    {conv.bookingId && (
                      <span className="text-2xs text-primary mt-0.5 block">Booking #{conv.bookingId}</span>
                    )}
                  </div>

                  {conv.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-2xs font-bold text-background">{conv.unread}</span>
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <AnimatePresence mode="wait">
            {activeConv ? (
              <motion.div
                key={activeConv.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                className="flex-1 flex flex-col"
              >
                {/* Chat Header */}
                <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-card/50">
                  <button
                    onClick={() => setActiveConv(null)}
                    className="lg:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-colors mr-1"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div className="relative">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeConv.avatarBg} flex items-center justify-center`}>
                      <span className="font-display text-sm font-bold text-foreground">{activeConv.saathiAvatar}</span>
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background ${
                      activeConv.status === 'online' ? 'bg-emerald-400' : 'bg-muted-foreground'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{activeConv.saathiName}</h3>
                      <CheckCircle size={14} className="text-emerald-400" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {activeConv.status === 'online' ? '● Online' : 'Last seen recently'}
                      {activeConv.bookingId && ` · Booking #${activeConv.bookingId}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                      <Phone size={18} />
                    </button>
                    <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                      <Shield size={18} />
                    </button>
                    <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </div>

                {/* Safety Notice */}
                <div className="mx-6 mt-4 px-4 py-2.5 rounded-xl bg-primary/8 border border-primary/20 flex items-center gap-2">
                  <Shield size={14} className="text-primary flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">
                    All messages are secured. Never share OTPs, passwords or personal financial details.
                  </p>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                  {getMessages(activeConv).map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === 'user' ?'bg-primary text-background rounded-br-sm font-medium' :'bg-card border border-border text-foreground rounded-bl-sm'
                      }`}>
                        <p>{msg.text}</p>
                        <div className={`flex items-center gap-1 mt-1 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <span className={`text-2xs ${msg.sender === 'user' ? 'text-background/70' : 'text-muted-foreground'}`}>
                            {msg.time}
                          </span>
                          {msg.sender === 'user' && (
                            <CheckCircle size={10} className={msg.read ? 'text-background/70' : 'text-background/40'} />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="px-6 py-4 border-t border-border">
                  <div className="flex items-end gap-3">
                    <div className="flex-1 relative">
                      <textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        rows={1}
                        className="input-field resize-none py-3 pr-4 text-sm leading-relaxed"
                        style={{ minHeight: '48px', maxHeight: '120px' }}
                      />
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      onClick={handleSend}
                      disabled={!newMessage.trim()}
                      className="w-12 h-12 rounded-xl btn-primary flex items-center justify-center flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed p-0"
                    >
                      <Send size={18} className="text-background" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 hidden lg:flex flex-col items-center justify-center text-center px-8"
              >
                <div className="w-20 h-20 rounded-3xl service-icon-bg flex items-center justify-center mb-5">
                  <Send size={32} className="text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-2">Your Messages</h3>
                <p className="text-muted-foreground max-w-xs leading-relaxed">
                  Select a conversation to start messaging your Saathi securely.
                </p>
                <Link href="/discover" className="btn-primary mt-6 text-sm py-2.5 px-5">
                  Find a Saathi
                  <ChevronRight size={16} />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
