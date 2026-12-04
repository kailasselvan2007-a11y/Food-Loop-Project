import { FormEvent, useRef, useState } from 'react';
import { FOODLOOP_IMAGES } from '../data/foodloopData';
import { UserRole } from '../types';
import { ResilientImage } from './ResilientImage';

type AuthView = 'login' | 'register' | 'forgot' | 'otp' | 'success';

interface AuthPortalProps {
  initialMode?: 'login' | 'register';
  initialRole?: UserRole;
  onNavigateLanding: () => void;
  onAuthComplete: (role: UserRole, userName: string) => void;
}

const ROLES: {
  role: UserRole;
  shortLabel: string;
  regLabel: string;
  regSub: string;
  icon: string;
}[] = [
  {
    role: 'Customer',
    shortLabel: 'Customer',
    regLabel: 'Customer',
    regSub: 'Order & redirect',
    icon: 'person',
  },
  {
    role: 'Restaurant Partner',
    shortLabel: 'Restaurant',
    regLabel: 'Restaurant',
    regSub: 'Kitchen & rescue',
    icon: 'storefront',
  },
  {
    role: 'Delivery Partner',
    shortLabel: 'Delivery',
    regLabel: 'Delivery Partner',
    regSub: 'Smart routes',
    icon: 'two_wheeler',
  },
  {
    role: 'Administrator',
    shortLabel: 'Admin',
    regLabel: 'Administrator',
    regSub: 'Network ops',
    icon: 'admin_panel_settings',
  },
];

export function AuthPortal({
  initialMode = 'login',
  initialRole = 'Customer',
  onNavigateLanding,
  onAuthComplete,
}: AuthPortalProps) {
  const [view, setView] = useState<AuthView>(initialMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>(initialRole);
  const [activeUserName, setActiveUserName] = useState('Maya Lin');

  const [loginEmail, setLoginEmail] = useState('maya.lin@studio.co');
  const [loginPassword, setLoginPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');

  const [forgotEmail, setForgotEmail] = useState('maya.lin@studio.co');
  const [otpDigits, setOtpDigits] = useState(['4', '8', '2', '9', '1', '6']);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const email = loginEmail.trim();
    const pw = loginPassword.trim();
    if (!email.includes('@') || pw.length < 4) {
      setLoginError('Please enter a valid email address and password.');
      return;
    }
    setLoginError('');
    setActiveUserName(
      email === 'maya.lin@studio.co' ? 'Maya Lin' : email.split('@')[0] || 'Maya Lin'
    );
    setView('success');
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = regName.trim();
    const email = regEmail.trim();
    const pw = regPassword.trim();
    if (!name || !email.includes('@') || pw.length < 6) {
      setRegError('Please complete your name, a valid email, and a password (6+ chars).');
      return;
    }
    setRegError('');
    setActiveUserName(name);
    setView('otp');
  };

  const handleForgotSubmit = (e: FormEvent) => {
    e.preventDefault();
    setView('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/[^0-9]/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const showTabs = view === 'login' || view === 'register';

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-light-background text-light-on-background">
      {/* Left Brand & Mission Panel */}
      <aside className="lg:col-span-5 bg-light-primary text-light-on-primary p-gutter-xl lg:p-12 flex flex-col justify-between gap-gutter-xl">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateLanding}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-md bg-accent text-on-accent flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                alt_route
              </span>
            </div>
            <span className="font-headline text-headline-sm text-light-on-primary">FoodLoop</span>
          </button>
          <button
            type="button"
            onClick={onNavigateLanding}
            className="font-label text-label-md text-accent hover:underline cursor-pointer"
          >
            Public Landing
          </button>
        </div>

        <div className="flex flex-col gap-gutter-lg my-auto py-8">
          <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-light-secondary text-accent font-label text-label-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              verified_user
            </span>
            Role-Based Access Portal
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-balance">
            Don&apos;t Waste the Food. Reroute the Delivery.
          </h1>
          <p className="font-body text-body-lg text-light-surface-container-high max-w-prose">
            Sign in to access your role-specific workspace—whether you&apos;re ordering, rescuing
            meals, managing kitchen prep, or routing deliveries.
          </p>

          <div className="rounded-lg overflow-hidden border border-accent/25 bg-light-secondary">
            <ResilientImage
              src={FOODLOOP_IMAGES.heroFoodBowl}
              alt="Sustainable gourmet food bowls"
              className="w-full h-48 object-cover"
              fallbackLabel="Today's Network Impact"
            />
            <div className="p-gutter-md flex items-center justify-between gap-4">
              <div>
                <p className="font-label text-label-md text-accent">Today&apos;s Network Impact</p>
                <p className="font-body text-body-sm text-light-surface-container-high">
                  1,420 orders kept out of landfills
                </p>
              </div>
              <span className="font-mono text-mono-md text-accent tabular-nums">+94.6%</span>
            </div>
          </div>
        </div>

        <p className="font-body text-body-sm text-light-surface-container-high/80">
          Prototype authentication • Simulated role routing
        </p>
      </aside>

      {/* Right Interactive Auth Card */}
      <main className="lg:col-span-7 flex items-center justify-center p-gutter-lg lg:p-12">
        <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-sm">
          {/* View Switcher Tabs */}
          {showTabs && (
            <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-light-surface-container mb-6">
              <button
                type="button"
                onClick={() => setView('login')}
                className={`py-2 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                  view === 'login'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setView('register')}
                className={`py-2 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                  view === 'register'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          {/* VIEW 1: LOGIN */}
          {view === 'login' && (
            <section className="flex flex-col gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Welcome back
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Sign in to continue to your FoodLoop dashboard.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setView('success')}
                className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container font-label text-label-lg text-light-on-surface transition-colors cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary"
                  aria-hidden="true"
                >
                  account_circle
                </span>
                <span>Continue with Google</span>
              </button>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-light-outline-variant" />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  OR USE EMAIL
                </span>
                <div className="h-px flex-1 bg-light-outline-variant" />
              </div>

              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-gutter-md" noValidate>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Sign in as role
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {ROLES.map((r) => {
                      const active = selectedRole === r.role;
                      return (
                        <button
                          key={r.role}
                          type="button"
                          onClick={() => setSelectedRole(r.role)}
                          className={`px-3 py-2 rounded-md border font-label text-label-md text-left flex items-center gap-2 transition-colors cursor-pointer ${
                            active
                              ? 'border-light-primary bg-light-surface-container text-light-primary'
                              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary/50'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            {r.icon}
                          </span>
                          {r.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Email address
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[20px] text-light-outline absolute left-3.5 pointer-events-none"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@foodloop.app"
                      className="w-full pl-11 pr-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Password</span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[20px] text-light-outline absolute left-3.5 pointer-events-none"
                    >
                      lock
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-11 pr-11 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                      className="absolute right-3 text-light-outline hover:text-light-primary cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-light-outline-variant text-light-primary focus:ring-light-primary"
                    />
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setView('forgot')}
                    className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>

                {loginError && (
                  <div
                    className="rounded-md bg-error-container text-on-error-container px-3.5 py-2.5 font-body text-body-sm"
                    role="alert"
                  >
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  <span>Sign In to FoodLoop</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>
            </section>
          )}

          {/* VIEW 2: REGISTER WITH ROLE SELECTION */}
          {view === 'register' && (
            <section className="flex flex-col gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Create your account
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Select your role to tailor your FoodLoop workspace.
                </p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-gutter-md" noValidate>
                <div className="grid grid-cols-2 gap-2">
                  {ROLES.map((r) => {
                    const active = selectedRole === r.role;
                    return (
                      <button
                        key={r.role}
                        type="button"
                        onClick={() => setSelectedRole(r.role)}
                        className={`p-2.5 rounded-md border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-light-primary bg-light-surface-container'
                            : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/50'
                        }`}
                      >
                        <p
                          className={`font-label text-label-md ${
                            active ? 'text-light-primary' : 'text-light-on-surface'
                          }`}
                        >
                          {r.regLabel}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {r.regSub}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Full name</span>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Maya Lin"
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Email address
                  </span>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="maya.lin@studio.co"
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Create password
                  </span>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                  />
                </label>

                {regError && (
                  <div
                    className="rounded-md bg-error-container text-on-error-container px-3.5 py-2.5 font-body text-body-sm"
                    role="alert"
                  >
                    {regError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  <span>Continue to OTP Verification</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>
            </section>
          )}

          {/* VIEW 3: FORGOT PASSWORD */}
          {view === 'forgot' && (
            <section className="flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={() => setView('login')}
                className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-light-primary hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                Back to Sign In
              </button>
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Reset your password
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Enter your registered email and we&apos;ll send a 6-digit verification code.
                </p>
              </div>
              <form onSubmit={handleForgotSubmit} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Email address
                  </span>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Send Verification Code
                </button>
              </form>
            </section>
          )}

          {/* VIEW 4: OTP VERIFICATION */}
          {view === 'otp' && (
            <section className="flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={() => setView('login')}
                className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-light-primary hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                Back to Sign In
              </button>
              <div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Verify your code
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Enter the 6-digit OTP sent to your email.
                </p>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {otpDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => {
                      otpRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    aria-label={`OTP digit ${index + 1}`}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    className="text-center py-3 rounded-md border border-light-outline-variant font-mono text-title-lg focus:border-light-primary focus:outline-none"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setView('success')}
                className="w-full px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
              >
                Verify &amp; Enter Dashboard
              </button>
            </section>
          )}

          {/* VIEW 5: SUCCESS & ROLE REDIRECT */}
          {view === 'success' && (
            <section className="flex flex-col items-center text-center gap-gutter-md py-4">
              <div className="w-14 h-14 rounded-full bg-accent text-on-accent flex items-center justify-center">
                <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                  check_circle
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Signed in as {selectedRole}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Authenticated successfully. Routing you to your personalized FoodLoop{' '}
                {selectedRole} workspace.
              </p>
              <button
                type="button"
                onClick={() => onAuthComplete(selectedRole, activeUserName)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
              >
                <span>Open {selectedRole} Dashboard</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
