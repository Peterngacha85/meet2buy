import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { MessageCircle, ShieldCheck, Smartphone, Store, Users, Video } from 'lucide-react';
import { FullLogo } from '../components/Logo.jsx';
import { DEVELOPER } from '../config/legal.js';

// Pre-launch page (VITE_COMING_SOON=true). Shows what Meet2buy is about to open, so visitors
// know what is coming. Optional VITE_LAUNCH_DATE (e.g. 2026-12-15T09:00:00+03:00) adds a countdown.

const LAUNCH = import.meta.env.VITE_LAUNCH_DATE ? new Date(import.meta.env.VITE_LAUNCH_DATE) : null;
const LAUNCH_OK = LAUNCH && !Number.isNaN(LAUNCH.getTime());

const FEATURES = [
  {
    icon: Store,
    title: 'A whole mall, online',
    text: 'Walk through wings of real Kenyan shops — fashion, electronics, beauty, home and more.',
  },
  {
    icon: Video,
    title: 'Meet the seller, live',
    text: 'Step into a shop and see the product on live video. Ask to see the back, the size, the colour.',
  },
  {
    icon: MessageCircle,
    title: 'Ask before you buy',
    text: 'Chat with the person selling it, request a demo and agree on an offer, all in one room.',
  },
  {
    icon: Smartphone,
    title: 'Pay with M-Pesa',
    text: 'Pay from your phone with an STK prompt. Your receipt is ready the moment you pay.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe and tracked',
    text: 'Every order is recorded, from payment to delivery, with support if anything goes wrong.',
  },
  {
    icon: Users,
    title: 'Open your own shop',
    text: 'Sellers get a storefront, a live counter and payouts. Sell to customers anywhere.',
  },
];

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!target) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);
  if (!target) return null;
  const left = Math.max(0, target.getTime() - now);
  return {
    done: left === 0,
    days: Math.floor(left / 86_400_000),
    hours: Math.floor(left / 3_600_000) % 24,
    minutes: Math.floor(left / 60_000) % 60,
    seconds: Math.floor(left / 1000) % 60,
  };
}

function TimeBox({ value, label }) {
  return (
    <div className="w-[4.5rem] rounded-card border border-white/15 bg-white/[0.06] px-2 py-3 backdrop-blur sm:w-24 sm:py-4">
      <p className="font-display text-3xl font-extrabold tabular-nums text-white sm:text-4xl">
        {String(value).padStart(2, '0')}
      </p>
      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">{label}</p>
    </div>
  );
}

/** A phone showing a live shop — a glimpse of the product. */
function LivePreview() {
  return (
    <div className="relative mx-auto w-[min(78vw,280px)] animate-rise [animation-delay:150ms]">
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-orange/25 blur-3xl" aria-hidden />
      <div className="relative rounded-[2.2rem] border border-white/20 bg-navy p-2.5 shadow-2xl">
        <div className="relative aspect-[9/17] overflow-hidden rounded-[1.7rem] bg-navy-dark">
          <img
            src="/Boutique Handbag Livestream Showcase.png"
            alt="A seller showing a handbag on live video"
            className="absolute inset-0 size-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" aria-hidden />
          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-danger px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            <span className="size-1.5 animate-live-pulse rounded-full bg-white" aria-hidden />
            Live
          </div>
          <div className="absolute right-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white">
            24 watching
          </div>
          <div className="absolute inset-x-3 bottom-3 space-y-2 text-left">
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white/90 px-3 py-1.5 text-xs text-ink">
              Can I see the inside?
            </p>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-orange px-3 py-1.5 text-xs text-white">
              Sure, opening it now 👜
            </p>
            <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
              <span className="text-xs font-semibold text-ink">KSh 4,500</span>
              <span className="animate-pay-ring rounded-lg bg-orange px-3 py-1 text-xs font-bold text-white">PAY</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ComingSoon() {
  const countdown = useCountdown(LAUNCH_OK ? LAUNCH : null);
  const launchLabel = LAUNCH_OK
    ? LAUNCH.toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : null;

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[1000px] -translate-x-1/2 rounded-full bg-orange/15 blur-[130px]"
          aria-hidden
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
          <div className="animate-rise text-center lg:text-left">
            <FullLogo inverse className="mx-auto w-[min(70vw,360px)] lg:mx-0" />

            <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              <span className="size-1.5 animate-live-pulse rounded-full bg-orange" aria-hidden />
              {countdown?.done ? 'Opening now' : 'Coming soon'}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              The mall where you <span className="text-orange">meet the seller</span> before you buy.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/80 lg:mx-0">
              Meet2buy is a virtual shopping mall. Walk into a shop, watch the product on live video,
              ask questions and pay with M-Pesa. We&rsquo;re putting the final touches on the doors.
            </p>

            {countdown && !countdown.done && (
              <div className="mt-9">
                <div className="flex justify-center gap-2 sm:gap-3 lg:justify-start" role="timer" aria-live="off">
                  <TimeBox value={countdown.days} label={countdown.days === 1 ? 'Day' : 'Days'} />
                  <TimeBox value={countdown.hours} label="Hours" />
                  <TimeBox value={countdown.minutes} label="Mins" />
                  <TimeBox value={countdown.seconds} label="Secs" />
                </div>
                <p className="mt-3 text-sm text-white/60">Doors open {launchLabel}</p>
              </div>
            )}
            {countdown?.done && (
              <p className="mt-8 text-lg font-semibold text-white">The doors are opening — refresh in a moment.</p>
            )}
          </div>

          <LivePreview />
        </div>
        <div className="h-1.5 bg-orange" aria-hidden />
      </section>

      <section className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:py-20">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-orange-ink">What&rsquo;s inside</p>
        <h2 className="mt-3 text-center text-3xl font-extrabold sm:text-4xl">Shopping, the way it feels in person</h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="animate-rise rounded-card border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              style={{ animationDelay: `${200 + i * 70}ms` }}
            >
              <span className="grid size-11 place-items-center rounded-btn bg-orange-soft text-orange-ink">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-card bg-navy-soft px-6 py-8 text-center sm:px-10">
          <h2 className="text-2xl font-extrabold">Selling something?</h2>
          <p className="mx-auto mt-2 max-w-lg text-muted">
            We&rsquo;re welcoming our first shops now so the mall is full on opening day. Talk to the
            Meet2buy team to reserve your space.
          </p>
        </div>
      </section>

      <footer className="bg-navy-dark text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Meet2buy. Payments by M-Pesa.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1 font-medium">
            <Link to="/terms" className="hover:text-white hover:underline">Terms of Use</Link>
            <Link to="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link>
            <Link to="/login" className="hover:text-white hover:underline">Team login</Link>
            <a href={DEVELOPER.url} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
              Developed by {DEVELOPER.name}
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
