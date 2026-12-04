import { FOODLOOP_IMAGES } from '../data/foodloopData';
import { UserRole } from '../types';
import { ResilientImage } from './ResilientImage';

interface PublicLandingPageProps {
  onNavigateAuth: (mode?: 'login' | 'register', preselectedRole?: UserRole) => void;
}

export function PublicLandingPage({ onNavigateAuth }: PublicLandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      {/* Top Site Navigation */}
      <header className="sticky top-0 z-30 bg-light-background/95 backdrop-blur-md border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg h-18 py-4 flex items-center justify-between gap-gutter-md">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-md bg-light-primary text-accent flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                alt_route
              </span>
            </div>
            <span className="font-headline text-headline-sm text-light-on-surface tracking-tight whitespace-nowrap">
              FoodLoop
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-gutter-xl" aria-label="Primary navigation">
            <a
              href="#how-it-works"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#smart-redirect"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              Smart Redirect
            </a>
            <a
              href="#food-rescue"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              Food Rescue
            </a>
            <a
              href="#partners"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-120 whitespace-nowrap shrink-0"
            >
              Partners
            </a>
          </nav>

          <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => onNavigateAuth('login')}
              className="px-3 sm:px-4 py-2 rounded-full font-label text-label-lg text-light-primary hover:bg-light-surface-container transition-colors duration-120 whitespace-nowrap cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onNavigateAuth('register')}
              className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-120 whitespace-nowrap cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-light-primary text-light-on-primary relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-gutter-lg py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-secondary text-accent border border-accent/30">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  eco
                </span>
                <span className="font-label text-label-md">
                  Don&apos;t Waste the Food. Reroute the Delivery.
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-balance">
                Your Food Has Another Destination.
              </h1>

              <p className="font-body text-body-lg text-light-surface-container-high max-w-prose text-pretty">
                Reschedule, redirect, and rescue food with intelligent delivery technology. FoodLoop
                makes every order count.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateAuth('register')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:brightness-95 transition-all duration-120 cursor-pointer"
                >
                  <span>Get Started</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-light-surface-container-high/40 text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-120"
                >
                  Discover How It Works
                </a>
              </div>

              <div className="grid grid-cols-3 gap-gutter-sm sm:gap-gutter-md pt-6 border-t border-light-surface-container-high/20">
                <div>
                  <p className="font-headline text-headline-sm sm:text-headline-md text-accent tabular-nums">
                    42,800+
                  </p>
                  <p className="font-body text-body-sm text-light-surface-container-high">
                    Meals redirected
                  </p>
                </div>
                <div>
                  <p className="font-headline text-headline-sm sm:text-headline-md text-light-on-primary tabular-nums">
                    94.6%
                  </p>
                  <p className="font-body text-body-sm text-light-surface-container-high">
                    Redirection success
                  </p>
                </div>
                <div>
                  <p className="font-headline text-headline-sm sm:text-headline-md text-highlight tabular-nums">
                    18.4 t
                  </p>
                  <p className="font-body text-body-sm text-light-surface-container-high">
                    Food waste prevented
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="rounded-xl overflow-hidden border border-accent/25 shadow-2xl bg-light-secondary">
                <ResilientImage
                  src={FOODLOOP_IMAGES.heroFoodBowl}
                  alt="Fresh harvest grain bowls packaged for smart delivery"
                  className="w-full h-80 lg:h-[420px] object-cover"
                  fallbackLabel="Fresh Harvest Grain Bowls"
                />
              </div>
              {/* Floating Live Redirect Preview */}
              <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-left-6 max-w-sm rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-gutter-md shadow-xl">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">
                    <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden="true" />
                    Live Smart Redirect
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    #FL-4829
                  </span>
                </div>
                <p className="font-title text-title-md text-light-on-surface">
                  Rerouted to Harvest Pantry (+4 min)
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                  Freshness 96% verified • Courier &amp; kitchen approved
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Delivery Redirection Explanation */}
        <section id="smart-redirect" className="max-w-7xl mx-auto px-gutter-lg py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-light-surface-container text-light-on-secondary-container font-label text-label-sm">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  alt_route
                </span>
                Signature Engine
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Plans change. Good food shouldn&apos;t go to waste.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                When you&apos;re stuck in a meeting or away from your door, FoodLoop&apos;s Smart
                Delivery Redirection Engine checks food freshness, courier proximity, and restaurant
                readiness in real time—offering safe nearby alternatives in one tap.
              </p>
              <ul className="flex flex-col gap-3 pt-2">
                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-light-secondary mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    Redirect to your saved office, a nearby friend, or a verified Food Rescue
                    partner.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-light-secondary mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    Or reschedule your delivery slot with live kitchen and courier availability.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-light-secondary mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    Private addresses stay protected—never exposed to unrelated recipients.
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-lg lg:p-gutter-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      Simulated Route Optimization
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Sample live detour preview • Downtown District
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                    98% Suitability
                  </span>
                </div>
                <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg">
                  <svg
                    viewBox="0 0 600 220"
                    className="w-full h-48"
                    role="img"
                    aria-label="Smart route map showing original destination and alternative rescue route"
                  >
                    <rect width="600" height="220" rx="12" fill="#F8F7F1" />
                    <path
                      d="M0 60 H600 M0 140 H600 M150 0 V220 M350 0 V220 M490 0 V220"
                      stroke="#EAF4EC"
                      strokeWidth="2"
                    />
                    <path
                      d="M90 160 Q220 150 320 65"
                      fill="none"
                      stroke="#C7D1CA"
                      strokeWidth="3"
                      strokeDasharray="6 6"
                    />
                    <path
                      d="M90 160 Q250 185 465 110"
                      fill="none"
                      stroke="#064E3B"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M90 160 Q250 185 465 110"
                      fill="none"
                      stroke="#B9F56B"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="195" cy="164" r="11" fill="#064E3B" />
                    <circle cx="195" cy="164" r="5" fill="#B9F56B" />
                    <text
                      x="155"
                      y="196"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      fontWeight="600"
                      fill="#17231F"
                    >
                      Courier (12 min)
                    </text>
                    <circle cx="90" cy="160" r="8" fill="#0B6B50" />
                    <text
                      x="55"
                      y="138"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      fontWeight="600"
                      fill="#404944"
                    >
                      Kitchen
                    </text>
                    <circle cx="320" cy="65" r="8" fill="#BA1A1A" />
                    <text
                      x="275"
                      y="45"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      fontWeight="600"
                      fill="#BA1A1A"
                    >
                      Original (Away)
                    </text>
                    <circle
                      cx="465"
                      cy="110"
                      r="12"
                      fill="#B9F56B"
                      stroke="#064E3B"
                      strokeWidth="3"
                    />
                    <text
                      x="415"
                      y="85"
                      fontFamily="Inter, sans-serif"
                      fontSize="11"
                      fontWeight="700"
                      fill="#064E3B"
                    >
                      Redirect (+4 min)
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How FoodLoop Works */}
        <section
          id="how-it-works"
          className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="max-w-2xl mb-12">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-3">
                How FoodLoop works
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                One connected logistics network linking customers, restaurants, couriers, and
                community food hubs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
                <div className="w-10 h-10 rounded-md bg-light-surface-container text-light-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    restaurant_menu
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  1. Order Normally
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Browse local restaurants with real-time freshness &amp; eco-packaging scores.
                </p>
              </article>

              <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
                <div className="w-10 h-10 rounded-md bg-light-surface-container text-light-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    schedule
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  2. Smart Reschedule
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Running late? Pick an approved time slot before the courier arrives.
                </p>
              </article>

              <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
                <div className="w-10 h-10 rounded-md bg-accent text-on-accent flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    alt_route
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  3. Reroute Instantly
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Send an eligible order to a nearby friend, saved address, or rescue partner.
                </p>
              </article>

              <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
                <div className="w-10 h-10 rounded-md bg-highlight text-on-highlight flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    volunteer_activism
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">4. Track Impact</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Earn sustainability milestones and view transparent charity contributions.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Food Rescue & Partner Participation */}
        <section id="food-rescue" className="max-w-7xl mx-auto px-gutter-lg py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            <article
              id="partners"
              className="rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg"
            >
              <div>
                <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                  Food Rescue Circle
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface mt-4 mb-2">
                  Every successful rescue helps reduce unnecessary food waste.
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Verified community pantries and shelters receive only safety-checked,
                  freshness-eligible orders with explicit customer consent and courier confirmation.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-gutter-md pt-4 border-t border-light-outline-variant">
                <div>
                  <p className="font-headline text-headline-sm text-light-primary tabular-nums">
                    128
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Verified rescue hubs
                  </p>
                </div>
                <div>
                  <p className="font-headline text-headline-sm text-light-primary tabular-nums">
                    100%
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Transparent donation receipts
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div>
                <span className="px-3 py-1 rounded-full bg-highlight text-on-highlight font-label text-label-sm">
                  For Restaurants &amp; Couriers
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface mt-4 mb-2">
                  Built for every role in the delivery loop.
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Dedicated role-based portals give restaurant partners kitchen prep control,
                  delivery partners extra earnings on approved detours, and two-way
                  fairness-moderated feedback.
                </p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onNavigateAuth('register', 'Restaurant Partner')}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Join as Restaurant
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateAuth('register', 'Delivery Partner')}
                  className="px-5 py-2.5 rounded-full bg-light-surface-container text-light-on-secondary-container font-label text-label-md hover:bg-light-surface-container-high transition-colors cursor-pointer"
                >
                  Drive with FoodLoop
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* Community Stories */}
        <section className="max-w-7xl mx-auto px-gutter-lg pb-16 lg:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-8">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Community stories
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Sample prototype testimonials
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface">
                &ldquo;I got pulled into a client call 10 minutes before delivery. Redirected my
                lunch to a coworker two blocks away in three taps.&rdquo;
              </p>
              <div>
                <p className="font-title text-title-md text-light-on-surface">Elena R.</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Customer • Sample Profile
                </p>
              </div>
            </article>
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface">
                &ldquo;We cut end-of-night cancellations by 62% and our kitchen loves seeing
                rescued bowls reach local community centers.&rdquo;
              </p>
              <div>
                <p className="font-title text-title-md text-light-on-surface">Green Bowl Kitchen</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Restaurant Partner • Sample Profile
                </p>
              </div>
            </article>
            <article className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface">
                &ldquo;Approved redirects add a small detour bonus and I never have to wait around
                at an empty doorstep anymore.&rdquo;
              </p>
              <div>
                <p className="font-title text-title-md text-light-on-surface">Marcus V.</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Delivery Partner • Sample Profile
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="max-w-7xl mx-auto px-gutter-lg pb-20">
          <div className="rounded-xl bg-light-primary text-light-on-primary p-gutter-xl lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="max-w-xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg mb-2">
                Ready to make every delivery count?
              </h2>
              <p className="font-body text-body-lg text-light-surface-container-high">
                Sign in or create a role-based FoodLoop account to explore the platform.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateAuth('login')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg hover:brightness-95 transition-all shrink-0 cursor-pointer"
            >
              <span>Sign In or Register</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
              alt_route
            </span>
            <span className="font-title text-title-md text-light-on-surface">FoodLoop</span>
            <span className="font-body text-body-sm text-light-on-surface-variant ml-2">
              Don&apos;t Waste the Food. Reroute the Delivery.
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Interactive UI Prototype • Simulated logistics &amp; sustainability data
          </p>
        </div>
      </footer>
    </div>
  );
}
