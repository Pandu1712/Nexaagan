import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lock, Rocket } from 'lucide-react';

/**
 * Website launch gate.
 * - Before LAUNCH_AT: full-screen countdown, Launch button locked, site not rendered.
 * - From LAUNCH_AT: Launch button works. Clicking it fires a burst + "Congratulations"
 *   and opens the site. The click is remembered in this browser (localStorage), so the
 *   gate never shows again here, even after reload.
 * - From GATE_OFF_AT: the gate is switched off for every visitor.
 * Times are absolute IST instants, so they are correct in any visitor time zone.
 */
const LAUNCH_AT = new Date('2026-12-24T18:30:00+05:30').getTime();
const GATE_OFF_AT = new Date('2026-12-25T00:00:00+05:30').getTime();
const STORAGE_KEY = 'nexaagen-site-launched';

const readLaunched = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

const gateNeeded = () => !readLaunched() && Date.now() < GATE_OFF_AT;

const pad = (n) => String(n).padStart(2, '0');

function Burst({ onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#F2CF63', '#E5C158', '#C59B27', '#FFF1B8', '#ffffff', '#A855F7', '#7C3AED', '#F472B6'];
    const particles = [];
    const explode = (x, y, count, power) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random()) * power;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - power * 0.25,
          size: 3 + Math.random() * 5,
          color: colors[(Math.random() * colors.length) | 0],
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          life: 0,
          max: 110 + Math.random() * 80,
          shape: Math.random() < 0.5 ? 'rect' : 'circle',
        });
      }
    };

    const w = () => window.innerWidth;
    const h = () => window.innerHeight;
    const timers = [
      setTimeout(() => explode(w() / 2, h() / 2, 260, 16), 0),
      setTimeout(() => explode(w() * 0.2, h() * 0.35, 140, 12), 350),
      setTimeout(() => explode(w() * 0.8, h() * 0.35, 140, 12), 550),
      setTimeout(() => explode(w() * 0.35, h() * 0.7, 120, 11), 900),
      setTimeout(() => explode(w() * 0.65, h() * 0.7, 120, 11), 1150),
      setTimeout(() => explode(w() / 2, h() * 0.4, 200, 14), 1600),
    ];

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, w(), h());
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.22;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        const alpha = Math.max(0, 1 - p.life / p.max);
        if (alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const end = setTimeout(onDone, 5200);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(end);
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [onDone]);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[10001] h-full w-full" aria-hidden="true" />;
}

export default function LaunchGate({ children }) {
  const [gated, setGated] = useState(gateNeeded);
  const [now, setNow] = useState(Date.now());
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    if (!gated) return undefined;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= GATE_OFF_AT) setGated(false);
    }, 250);
    return () => clearInterval(id);
  }, [gated]);

  useEffect(() => {
    document.body.style.overflow = gated ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [gated]);

  const ready = now >= LAUNCH_AT;

  const launch = () => {
    if (Date.now() < LAUNCH_AT) return;
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* private mode: launch still works for this visit */
    }
    setGated(false);
    setCelebrating(true);
  };

  const endCelebration = useCallback(() => setCelebrating(false), []);

  const remaining = Math.max(0, LAUNCH_AT - now);
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return (
    <>
      {!gated && children}

      {gated && (
        <div
          data-no-brand
          className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,#4C1D95_0%,#2A0650_45%,#12001F_100%)] px-5 text-center text-white"
        >
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-3xl" />
          <div className="relative w-full max-w-2xl">
            <img
              src="/assets/logo/nexaagen-logo-transparent.png"
              alt="NEXAAGEN"
              className="mx-auto mb-6 h-20 w-auto sm:h-28"
            />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#E5C158] sm:text-sm">Website Launch</p>
            <h1 className="mb-8 w-full !text-center text-3xl font-extrabold leading-tight sm:text-5xl">
              {ready ? 'The moment is here' : 'Launching today at 6:30 PM'}
            </h1>

            <div className="mb-10 flex items-center justify-center gap-3 sm:gap-5" aria-live="polite">
              {[
                ['Hours', hours],
                ['Minutes', minutes],
                ['Seconds', seconds],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="w-20 rounded-2xl border border-[#D4AF37]/35 bg-white/5 py-4 shadow-[0_0_30px_rgba(212,175,55,0.12)] backdrop-blur-sm sm:w-28 sm:py-5"
                >
                  <div className="text-3xl font-extrabold tabular-nums text-[#F2CF63] sm:text-5xl">{pad(value)}</div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/60 sm:text-xs">{label}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={launch}
              disabled={!ready}
              className={`inline-flex items-center gap-3 rounded-full px-10 py-4 text-lg font-bold transition-all sm:px-14 sm:py-5 sm:text-xl ${
                ready
                  ? 'animate-pulse bg-gradient-to-r from-[#F2CF63] via-[#E5C158] to-[#C59B27] text-[#2A0650] shadow-[0_0_45px_rgba(229,193,88,0.6)] hover:scale-105 hover:animate-none'
                  : 'cursor-not-allowed border border-white/15 bg-white/10 text-white/50'
              }`}
            >
              {ready ? <Rocket className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
              Launch
            </button>
            <p className="mt-4 text-sm text-white/55">
              {ready ? 'Click Launch to open the website' : 'The Launch button unlocks at exactly 6:30 PM IST'}
            </p>
          </div>
        </div>
      )}

      {celebrating && (
        <>
          <Burst onDone={endCelebration} />
          <div className="pointer-events-none fixed inset-0 z-[10002] flex items-center justify-center px-5" data-no-brand>
            <div className="launch-congrats rounded-3xl border border-[#D4AF37]/50 bg-[#2A0650]/90 px-8 py-8 text-center shadow-[0_0_60px_rgba(229,193,88,0.45)] backdrop-blur-md sm:px-14 sm:py-10">
              <div className="mb-2 text-5xl sm:text-6xl" aria-hidden="true">🎉</div>
              <h2 className="bg-gradient-to-b from-[#FFF1B8] via-[#F2CF63] to-[#C59B27] bg-clip-text text-4xl font-extrabold text-transparent sm:text-6xl">
                Congratulations!
              </h2>
              <p className="mt-3 text-base font-semibold text-white sm:text-xl">The NEXAAGEN website is now live</p>
            </div>
          </div>
        </>
      )}
    </>
  );
}
