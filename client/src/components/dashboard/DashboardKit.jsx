import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaSignOutAlt, FaPlay } from "react-icons/fa";

import NotificationBell from "../notification/NotificationBell";

/* ------------------------------------------------------------------ */
/*  Shared kit for the Mentor / Teacher / Alumni dashboards.            */
/*  Same visual language as the Student dashboard; each role only       */
/*  swaps the four theme colours below.                                 */
/*  Type: Bricolage Grotesque (headings) + DM Sans (body)               */
/* ------------------------------------------------------------------ */

export const THEMES = {
  mentor: { accent: "#0E8F63", soft: "#E3F6EE", dark: "#0B2A22", hi: "#FFB020" },
  teacher: { accent: "#6B3FD4", soft: "#F0E8FF", dark: "#1E1040", hi: "#FFB020" },
  alumni: { accent: "#D9650B", soft: "#FFEBD6", dark: "#33180A", hi: "#7DD3FC" },
};

export const TONES = {
  blue: "bg-[#E6EDFF] text-[#2457F5]",
  green: "bg-[#E3F6EE] text-[#0E8F63]",
  violet: "bg-[#F0E8FF] text-[#6B3FD4]",
  rose: "bg-[#FFE9EE] text-[#D1325A]",
  amber: "bg-[#FFF1D6] text-[#B36B00]",
};

const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600&display=swap');
.bc-dash { font-family: 'DM Sans', system-ui, sans-serif; }
.bc-dash .bc-display { font-family: 'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif; letter-spacing: -0.02em; }
`;

export const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

export const formatDate = (value) => {
  if (!value) return "Date to be announced";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? String(value) : d.toLocaleDateString();
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

/* ----------------------------- Layout ------------------------------ */

function Avatar({ profile }) {
  const initial = (profile?.name || "U").trim().charAt(0).toUpperCase();
  if (profile?.profileImage) {
    return (
      <img src={profile.profileImage} alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-white" />
    );
  }
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] font-bold text-white ring-2 ring-white">
      {initial}
    </span>
  );
}

export function DashboardLayout({ theme, homePath, profilePath, profile, children }) {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div
      className="bc-dash min-h-screen bg-[#F4F6FB] text-[#0E1A33]"
      style={{
        "--accent": theme.accent,
        "--soft": theme.soft,
        "--dark": theme.dark,
        "--hi": theme.hi,
      }}
    >
      <style>{FONT_CSS}</style>

      <header className="sticky top-0 z-20 border-b border-[#E3E8F2] bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <Link to={homePath} className="bc-display text-2xl font-extrabold text-[#0E1A33]">
            Bridge<span className="text-[var(--accent)]">Campus</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <span className="text-slate-600" aria-label="Notifications">
              <NotificationBell />
            </span>

            <Link
              to={profilePath}
              className={`flex items-center gap-3 rounded-full py-1 pl-1 pr-3 transition hover:bg-slate-100 ${focusRing}`}
            >
              <Avatar profile={profile} />
              <span className="hidden text-sm font-semibold sm:block">{profile?.name || "Profile"}</span>
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-full border border-[#E3E8F2] px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
            >
              <FaSignOutAlt aria-hidden="true" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-8">{children}</main>
    </div>
  );
}

/* ------------------------------ Hero ------------------------------- */

/**
 * Greeting + main card + one "next step" card.
 * stats: [{ label, value }]   next: { icon: Icon, title, text, to, cta }
 */
export function Hero({ name, lead, title, primary, secondary, stats, next, loading }) {
  const reduce = useReducedMotion();
  const NextIcon = next.icon;

  const container = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.06 } } };
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div variants={item}>
        <h1 className="bc-display text-4xl font-extrabold sm:text-5xl">
          {greeting()}, {name}.
        </h1>
        <p className="mt-2 text-lg text-slate-500">{lead}</p>
      </motion.div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        <motion.div
          variants={item}
          className="relative overflow-hidden rounded-[32px] bg-[var(--accent)] p-8 text-white lg:col-span-2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[36px] border-white/10"
          />
          <h2 className="bc-display max-w-xl text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={primary.to}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[var(--accent)] transition hover:bg-[var(--soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaPlay className="text-xs" aria-hidden="true" />
              {primary.label}
            </Link>
            {secondary && (
              <Link
                to={secondary.to}
                className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {secondary.label}
              </Link>
            )}
          </div>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/20 pt-5">
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="bc-display text-3xl font-bold">{loading ? "–" : s.value}</dd>
                <dt className="text-sm text-white/75">{s.label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div variants={item} className="flex flex-col justify-between rounded-[32px] bg-[var(--dark)] p-8 text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[var(--hi)]">
            <NextIcon aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm text-white/60">Suggested next step</p>
            <p className="bc-display mt-2 text-2xl font-bold leading-snug">{next.title}</p>
            <p className="mt-2 text-sm text-white/70">{next.text}</p>
            <Link
              to={next.to}
              className="mt-5 inline-block rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {next.cta}
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ------------------------------ Tiles ------------------------------ */

function Tile({ item }) {
  const Icon = item.icon;

  if (item.featured) {
    return (
      <Link
        to={item.to}
        className={`relative col-span-1 flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[28px] bg-[var(--dark)] p-6 text-white transition-transform duration-200 hover:-translate-y-1 sm:col-span-2 ${focusRing}`}
      >
        {/* bridge-span motif */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 120"
          className="pointer-events-none absolute -bottom-2 right-0 w-[70%] opacity-30"
          fill="none"
          stroke="var(--hi)"
          strokeWidth="2"
        >
          <path d="M0 100 Q100 10 200 100" />
          <path d="M200 100 Q300 10 400 100" />
          <path d="M0 100 H400" />
          {[40, 80, 120, 160, 240, 280, 320, 360].map((x) => (
            <path key={x} d={`M${x} 100 V${100 - Math.sin(((x % 200) / 200) * Math.PI) * 62}`} strokeWidth="1" />
          ))}
        </svg>

        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--hi)] text-xl text-[var(--dark)]">
          <Icon />
        </span>
        <div className="relative">
          <h3 className="bc-display text-2xl font-bold">{item.label}</h3>
          <p className="mt-1 max-w-xs text-sm text-white/70">{item.desc}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={item.to}
      className={`flex min-h-[190px] flex-col justify-between rounded-[22px] border border-[#E3E8F2] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_14px_30px_-18px_rgba(14,26,51,0.35)] ${focusRing}`}
    >
      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${TONES[item.tone] || TONES.blue}`}>
        <Icon />
      </span>
      <div>
        <h3 className="bc-display text-lg font-bold text-[#0E1A33]">{item.label}</h3>
        <p className="mt-1 text-sm leading-snug text-slate-500">{item.desc}</p>
      </div>
    </Link>
  );
}

/** modules: [{ to, label, desc, icon, tone?, featured? }] — featured spans two columns. */
export function TileGrid({ heading, modules }) {
  return (
    <section className="mt-12" aria-labelledby="tiles-heading">
      <h2 id="tiles-heading" className="bc-display text-2xl font-extrabold">
        {heading}
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <Tile key={m.to + m.label} item={m} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ Panels ----------------------------- */

export function Panel({ title, action, children, className = "" }) {
  return (
    <section className={`rounded-[28px] border border-[#E3E8F2] bg-white p-6 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="bc-display text-xl font-bold text-[#0E1A33]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PanelLink({ to, children }) {
  return (
    <Link to={to} className="text-sm font-semibold text-[var(--accent)] hover:underline">
      {children}
    </Link>
  );
}

/** Empty state that tells the person what to do next. */
export function EmptyNote({ children, to, cta }) {
  return (
    <div className="rounded-2xl bg-[#F4F6FB] p-5 text-slate-500">
      <p>{children}</p>
      {to && (
        <Link to={to} className="mt-2 inline-block font-semibold text-[var(--accent)] hover:underline">
          {cta}
        </Link>
      )}
    </div>
  );
}

/** One row inside a panel: icon chip, title, subtitle, optional right-hand badge. */
export function Row({ icon: Icon, tone = "blue", title, sub, badge, to }) {
  const body = (
    <>
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${TONES[tone]}`}>
        <Icon aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{title}</span>
        {sub && <span className="block truncate text-sm text-slate-500">{sub}</span>}
      </span>
      {badge}
    </>
  );
  const cls = "flex items-center gap-4 rounded-2xl border border-[#E3E8F2] p-4";
  return to ? (
    <Link to={to} className={`${cls} transition hover:border-[var(--accent)] hover:bg-[#F8FAFF] ${focusRing}`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function StatusPill({ published }) {
  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
        published ? "bg-[#E3F6EE] text-[#0E7A55]" : "bg-[#FFF1D6] text-[#8A5200]"
      }`}
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}
