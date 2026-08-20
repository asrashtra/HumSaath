'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import AppLogo from '@/components/ui/AppLogo';
import { Phone, Mail, Eye, EyeOff, ArrowRight, ChevronLeft, CheckCircle, Shield, User, Briefcase, Star, Heart, Users, Package, Lock } from 'lucide-react';

type Role = 'user' | 'saathi';
type AuthMode = 'phone' | 'email' | 'password';
type Step = 'role' | 'phone' | 'otp' | 'details' | 'saathi-intro' | 'password-login';

interface PhoneForm { phone: string }
interface OTPForm { otp: string }
interface DetailsForm { name: string; email?: string; referral?: string }
interface PasswordForm { email: string; password: string }

const saathiOnboardingSteps = [
  { id: 'soi-1', icon: User, title: 'Identity & KYC', desc: 'Aadhaar-based verification' },
  { id: 'soi-2', icon: Eye, title: 'Liveness Check', desc: 'Real-time selfie verification' },
  { id: 'soi-3', icon: Briefcase, title: 'Skills & Services', desc: 'Tell us what you can do' },
  { id: 'soi-4', icon: CheckCircle, title: 'Admin Review', desc: 'Usually within 24 hours' },
];

const demoAccounts = [
  { role: 'User', email: 'ananya.iyer@gmail.com', password: 'HumSaath@2026', phone: '+91 98765 43210' },
  { role: 'Saathi', email: 'priya.sharma.saathi@humsaath.in', password: 'Saathi@2026', phone: '+91 91234 56789' },
];

export default function AuthScreen() {
  const [role, setRole] = useState<Role>('user');
  const [step, setStep] = useState<Step>('role');
  const [authMode, setAuthMode] = useState<AuthMode>('phone');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loginError, setLoginError] = useState('');

  const phoneForm = useForm<PhoneForm>();
  const detailsForm = useForm<DetailsForm>();
  const passwordForm = useForm<PasswordForm>();

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handlePhoneSubmit = phoneForm.handleSubmit((data) => {
    setIsLoading(true);
    setPhoneNumber(data.phone);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1200);
  });

  const handleOtpVerify = () => {
    const otp = otpValues.join('');
    if (otp.length < 6) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('details');
    }, 1000);
  };

  const handleDetailsSubmit = detailsForm.handleSubmit(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (role === 'saathi') {
        setStep('saathi-intro');
      } else {
        window.location.href = '/';
      }
    }, 1200);
  });

  const handlePasswordLogin = passwordForm.handleSubmit((data) => {
    setIsLoading(true);
    setLoginError('');
    setTimeout(() => {
      setIsLoading(false);
      const matched = demoAccounts.find(
        (acc) => acc.email === data.email && acc.password === data.password
      );
      if (matched) {
        window.location.href = '/';
      } else {
        setLoginError('Invalid email or password. Try the demo accounts below.');
      }
    }, 1200);
  });

  const handleContinue = () => {
    if (authMode === 'password') {
      setStep('password-login');
    } else {
      setStep('phone');
    }
  };

  const fillDemo = (account: typeof demoAccounts[0]) => {
    if (authMode === 'password') {
      passwordForm.setValue('email', account.email);
      passwordForm.setValue('password', account.password);
      setLoginError('');
    } else {
      phoneForm.setValue('phone', account.phone.replace('+91 ', '').replace(' ', ''));
      detailsForm.setValue('email', account.email);
    }
  };

  return (
    <div className="min-h-screen bg-background flex overflow-hidden">
      {/* Left Panel — Brand */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] blob-gold opacity-40 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] blob-purple opacity-30 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,160,23,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.8) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <AppLogo size={40} />
            <span className="font-display text-2xl font-semibold text-foreground">HumSaath</span>
          </Link>
        </div>
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-display text-5xl xl:text-6xl font-semibold leading-[1.1] mb-6">
              Sometimes,
              <br />
              <span className="text-gradient-gold italic">You Just Need</span>
              <br />
              Someone.
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-md">
              Join India&apos;s verified human network. Trusted Saathis for companionship, care, errands and home assistance.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex gap-4"
          >
            {[
              { id: 'ai-heart', icon: Heart, label: 'Companion' },
              { id: 'ai-users', icon: Users, label: 'FamilySaath' },
              { id: 'ai-package', icon: Package, label: 'Errands' },
              { id: 'ai-star', icon: Star, label: 'Mera Saathi' },
            ].map((item) => {
              const ItemIcon = item.icon;
              return (
                <div key={item.id} className="flex flex-col items-center gap-2">
                  <div className="service-icon-bg w-12 h-12 rounded-xl flex items-center justify-center">
                    <ItemIcon size={20} className="text-primary" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">4,800+ Verified Saathis</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-emerald-400" />
            <span className="text-sm text-muted-foreground">12 Cities</span>
          </div>
          <div className="flex items-center gap-2">
            <Star size={16} className="text-primary fill-primary" />
            <span className="text-sm text-muted-foreground">4.8 Rating</span>
          </div>
        </div>
      </div>

      {/* Right Panel — Auth Form */}
      <div className="w-full lg:w-1/2 xl:w-[45%] flex flex-col justify-center px-6 py-12 md:px-12 xl:px-16 relative">
        {/* Mobile Logo */}
        <div className="lg:hidden mb-8 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <AppLogo size={32} />
            <span className="font-display text-xl font-semibold text-foreground">HumSaath</span>
          </Link>
        </div>

        {/* Back button */}
        {step !== 'role' && (
          <button
            onClick={() => {
              if (step === 'otp') setStep('phone');
              else if (step === 'phone') setStep('role');
              else if (step === 'details') setStep('otp');
              else if (step === 'saathi-intro') setStep('details');
              else if (step === 'password-login') setStep('role');
            }}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
        )}

        <AnimatePresence mode="wait">
          {/* STEP: Role Selection */}
          {step === 'role' && (
            <motion.div
              key="step-role"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-8">
                <h2 className="font-display text-3xl font-semibold text-foreground mb-2">Welcome to HumSaath</h2>
                <p className="text-muted-foreground">How would you like to join us?</p>
              </div>

              {/* Role Cards */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setRole('user')}
                  className={`relative rounded-2xl p-6 border-2 transition-all duration-200 text-left ${
                    role === 'user' ? 'border-primary bg-primary/8 saathi-selected-ring' : 'border-border bg-card hover:border-primary/40'
                  }`}
                >
                  <div className="service-icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <User size={22} className="text-primary" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1">I Need Help</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">Find a verified Saathi for yourself or your family</p>
                  {role === 'user' && (
                    <div className="absolute top-3 right-3">
                      <CheckCircle size={18} className="text-primary" />
                    </div>
                  )}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setRole('saathi')}
                  className={`relative rounded-2xl p-6 border-2 transition-all duration-200 text-left ${
                    role === 'saathi' ? 'border-primary bg-primary/8 saathi-selected-ring' : 'border-border bg-card hover:border-primary/40'
                  }`}
                >
                  <div className="service-icon-bg w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <Briefcase size={22} className="text-primary" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1">Become a Saathi</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">Join the network, help people, earn well</p>
                  {role === 'saathi' && (
                    <div className="absolute top-3 right-3">
                      <CheckCircle size={18} className="text-primary" />
                    </div>
                  )}
                </motion.button>
              </div>

              {/* Auth Mode Toggle */}
              <div className="flex rounded-xl bg-muted p-1 mb-6">
                <button
                  onClick={() => setAuthMode('phone')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    authMode === 'phone' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Phone size={15} />
                  Phone OTP
                </button>
                <button
                  onClick={() => setAuthMode('password')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    authMode === 'password' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Lock size={15} />
                  Password
                </button>
                <button
                  onClick={() => setAuthMode('email')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    authMode === 'email' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Mail size={15} />
                  Email
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleContinue}
                className="btn-primary w-full py-4 text-base mb-4"
              >
                Continue
                <ArrowRight size={18} />
              </motion.button>

              {/* Google */}
              <button className="btn-ghost w-full py-3.5 mb-6 flex items-center justify-center gap-3">
                <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg"><g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)"><path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/><path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/><path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/><path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"/></g></svg>
                <span className="text-sm">Continue with Google</span>
              </button>

              {/* Demo Accounts */}
              <div className="rounded-xl bg-muted/50 border border-border p-4">
                <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Demo Accounts</p>
                <div className="space-y-2">
                  {demoAccounts.map((acc) => (
                    <div key={`demo-${acc.role}`} className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <span className="verification-badge badge-gold text-2xs mr-2">{acc.role}</span>
                        <span className="text-xs text-muted-foreground truncate">{acc.email}</span>
                      </div>
                      <button
                        onClick={() => fillDemo(acc)}
                        className="text-xs text-primary hover:text-primary-light font-semibold flex-shrink-0 transition-colors"
                      >
                        Use
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-muted-foreground text-center mt-6">
                By continuing, you agree to our{' '}
                <Link href="/" className="text-primary hover:underline">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/" className="text-primary hover:underline">Privacy Policy</Link>
              </p>
            </motion.div>
          )}

          {/* STEP: Password Login */}
          {step === 'password-login' && (
            <motion.div
              key="step-password"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-4">
                  <span className="text-xs font-semibold text-primary">{role === 'user' ? 'User Account' : 'Saathi Account'}</span>
                </div>
                <h2 className="font-display text-3xl font-semibold text-foreground mb-2">Sign in with password</h2>
                <p className="text-muted-foreground">Enter your email and password to continue</p>
              </div>

              <form onSubmit={handlePasswordLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
                  <input
                    {...passwordForm.register('email', {
                      required: 'Email is required',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                    })}
                    type="email"
                    placeholder="you@example.com"
                    className="input-field"
                    autoComplete="email"
                  />
                  {passwordForm.formState.errors.email && (
                    <p className="text-xs text-red-400 mt-1.5">{passwordForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      {...passwordForm.register('password', {
                        required: 'Password is required',
                        minLength: { value: 6, message: 'Password must be at least 6 characters' },
                      })}
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      className="input-field pr-12"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  {passwordForm.formState.errors.password && (
                    <p className="text-xs text-red-400 mt-1.5">{passwordForm.formState.errors.password.message}</p>
                  )}
                </div>

                {loginError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/25">
                    <p className="text-xs text-red-400">{loginError}</p>
                  </div>
                )}

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight size={18} />
                    </>
                  )}
                </motion.button>
              </form>

              <button
                onClick={() => { setStep('role'); setAuthMode('phone'); }}
                className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors mt-4"
              >
                Use phone OTP instead
              </button>

              {/* Demo Accounts */}
              <div className="rounded-xl bg-muted/50 border border-border p-4 mt-6">
                <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Demo Accounts</p>
                <div className="space-y-2">
                  {demoAccounts.map((acc) => (
                    <div key={`demo-pw-${acc.role}`} className="flex items-center justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <span className="verification-badge badge-gold text-2xs mr-2">{acc.role}</span>
                        <span className="text-xs text-muted-foreground truncate">{acc.email}</span>
                      </div>
                      <button
                        onClick={() => fillDemo(acc)}
                        className="text-xs text-primary hover:text-primary-light font-semibold flex-shrink-0 transition-colors"
                      >
                        Use
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP: Phone Input */}
          {step === 'phone' && (
            <motion.div
              key="step-phone"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-4">
                  <span className="text-xs font-semibold text-primary">{role === 'user' ? 'User Account' : 'Saathi Account'}</span>
                </div>
                <h2 className="font-display text-3xl font-semibold text-foreground mb-2">
                  {authMode === 'phone' ? 'Enter your phone number' : 'Enter your email'}
                </h2>
                <p className="text-muted-foreground">
                  {authMode === 'phone' ? "We'll send a 6-digit OTP to verify your number" : "We'll send a sign-in link to your email"}
                </p>
              </div>

              <form onSubmit={handlePhoneSubmit}>
                {authMode === 'phone' ? (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-foreground mb-2">Mobile Number</label>
                    <div className="flex gap-3">
                      <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-input border border-border text-sm text-muted-foreground flex-shrink-0">
                        <span className="text-base">🇮🇳</span>
                        <span>+91</span>
                      </div>
                      <input
                        {...phoneForm.register('phone', {
                          required: 'Phone number is required',
                          pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' },
                        })}
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="98765 43210"
                        className="input-field flex-1"
                      />
                    </div>
                    {phoneForm.formState.errors.phone && (
                      <p className="text-xs text-red-400 mt-2">{phoneForm.formState.errors.phone.message}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">Standard SMS charges may apply</p>
                  </div>
                ) : (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input type="email" placeholder="you@example.com" className="input-field" />
                  </div>
                )}

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending OTP...
                    </span>
                  ) : (
                    <>Send OTP <ArrowRight size={18} /></>
                  )}
                </motion.button>
              </form>

              <button
                onClick={() => setAuthMode(authMode === 'phone' ? 'email' : 'phone')}
                className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors mt-4"
              >
                {authMode === 'phone' ? 'Use email instead' : 'Use phone instead'}
              </button>
            </motion.div>
          )}

          {/* STEP: OTP Verification */}
          {step === 'otp' && (
            <motion.div
              key="step-otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-8">
                <div className="w-14 h-14 rounded-2xl service-icon-bg flex items-center justify-center mb-5">
                  <Phone size={24} className="text-primary" strokeWidth={1.8} />
                </div>
                <h2 className="font-display text-3xl font-semibold text-foreground mb-2">Verify your number</h2>
                <p className="text-muted-foreground">
                  Enter the 6-digit OTP sent to{' '}
                  <span className="text-foreground font-medium">+91 {phoneNumber || '98765 43210'}</span>
                </p>
              </div>

              <div className="flex gap-3 mb-6 justify-center">
                {otpValues.map((val, i) => (
                  <input
                    key={`otp-input-${i}`}
                    id={`otp-${i}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    className="otp-input"
                  />
                ))}
              </div>

              <p className="text-xs text-muted-foreground text-center mb-6">
                Didn&apos;t receive it?{' '}
                <button className="text-primary hover:underline font-medium">Resend OTP</button>
                {' '}(valid for 10 minutes)
              </p>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleOtpVerify}
                disabled={isLoading || otpValues.join('').length < 6}
                className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  <>Verify & Continue <ArrowRight size={18} /></>
                )}
              </motion.button>

              <div className="mt-6 p-4 rounded-xl bg-muted/40 border border-border">
                <div className="flex items-start gap-2">
                  <Shield size={14} className="text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">
                    Your OTP is confidential. HumSaath will never ask for your OTP via call or message.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP: User Details */}
          {step === 'details' && (
            <motion.div
              key="step-details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                    <CheckCircle size={14} className="text-emerald-400" />
                  </div>
                  <span className="text-sm text-emerald-400 font-medium">Phone verified</span>
                </div>
                <h2 className="font-display text-3xl font-semibold text-foreground mb-2">
                  {role === 'user' ? 'Complete your profile' : 'Tell us about yourself'}
                </h2>
                <p className="text-muted-foreground">Just a few details to get you started</p>
              </div>

              <form onSubmit={handleDetailsSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                  <p className="text-xs text-muted-foreground mb-2">As per your government ID</p>
                  <input
                    {...detailsForm.register('name', { required: 'Full name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })}
                    type="text"
                    placeholder="Ananya Krishnamurthy"
                    className="input-field"
                  />
                  {detailsForm.formState.errors.name && (
                    <p className="text-xs text-red-400 mt-1.5">{detailsForm.formState.errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
                  <p className="text-xs text-muted-foreground mb-2">For booking confirmations and receipts</p>
                  <input
                    {...detailsForm.register('email', {
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
                    })}
                    type="email"
                    placeholder="you@gmail.com"
                    className="input-field"
                  />
                  {detailsForm.formState.errors.email && (
                    <p className="text-xs text-red-400 mt-1.5">{detailsForm.formState.errors.email.message}</p>
                  )}
                </div>

                {role === 'user' && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Referral Code <span className="text-muted-foreground font-normal">(optional)</span>
                    </label>
                    <input
                      {...detailsForm.register('referral')}
                      type="text"
                      placeholder="Enter referral code"
                      className="input-field"
                    />
                  </div>
                )}

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Creating account...
                    </span>
                  ) : (
                    <>
                      {role === 'user' ? 'Find My Saath' : 'Continue to Saathi Setup'}
                      <ArrowRight size={18} />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          )}

          {/* STEP: Saathi Onboarding Intro */}
          {step === 'saathi-intro' && (
            <motion.div
              key="step-saathi-intro"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <div className="mb-8">
                <div className="w-14 h-14 rounded-2xl service-icon-bg flex items-center justify-center mb-5">
                  <Briefcase size={24} className="text-primary" strokeWidth={1.8} />
                </div>
                <h2 className="font-display text-3xl font-semibold text-foreground mb-2">Your Saathi journey starts here</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Complete these steps to become a verified Saathi. Only verified Saathis can accept bookings.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {saathiOnboardingSteps.map((s, i) => {
                  const StepIcon = s.icon;
                  return (
                    <motion.div
                      key={s.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border"
                    >
                      <div className="how-step-number w-10 h-10 text-base flex-shrink-0">{i + 1}</div>
                      <div className="service-icon-bg w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <StepIcon size={17} className="text-primary" strokeWidth={1.8} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-foreground">{s.title}</div>
                        <div className="text-xs text-muted-foreground">{s.desc}</div>
                      </div>
                      <div className="w-5 h-5 rounded-full border border-border flex-shrink-0" />
                    </motion.div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-primary/8 border border-primary/20 mb-6">
                <p className="text-sm text-foreground font-medium mb-1">Admin Review takes 24 hours</p>
                <p className="text-xs text-muted-foreground">Our team reviews every Saathi application carefully. You&apos;ll be notified by SMS and email once approved.</p>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => { window.location.href = '/'; }}
                className="btn-primary w-full py-4 text-base"
              >
                Begin KYC Verification
                <ArrowRight size={18} />
              </motion.button>

              <p className="text-xs text-muted-foreground text-center mt-4">
                You can complete KYC later from your Saathi Dashboard
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}