"use client";

import { useMemo, useState } from "react";
import { Calendar, Sparkles, Sun, Waves } from "lucide-react";

const vibes = [
  {
    title: "Morning energy",
    message: "Breathe in the sunrise glow and start something joyful today.",
    accent: "from-orange-300 via-rose-300 to-pink-400",
  },
  {
    title: "Deep focus",
    message: "Mute the noise, sip your tea, and build the thing that makes you proud.",
    accent: "from-blue-300 via-sky-400 to-indigo-400",
  },
  {
    title: "Soft unwind",
    message: "Slow down, light a candle, and celebrate every tiny win.",
    accent: "from-emerald-300 via-teal-300 to-cyan-300",
  },
];

const highlights = [
  {
    icon: Sparkles,
    title: "Joyful micro-moments",
    description:
      "Curated prompts and playlists filtered by the vibe you want to feel right now.",
  },
  {
    icon: Calendar,
    title: "Flow-friendly agenda",
    description:
      "A gentle day planner that leaves space for breaks, dreams, and surprise adventures.",
  },
  {
    icon: Waves,
    title: "Breathing room",
    description:
      "Guided breath patterns that sync with ambient sounds to calm your nervous system in 90 seconds.",
  },
];

export default function Home() {
  const [name, setName] = useState("friend");
  const [activeVibe, setActiveVibe] = useState(0);

  const greeting = useMemo(() => {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const vibe = vibes[activeVibe];

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244,187,255,0.35),rgba(12,10,23,0.05),transparent_65%)]" />
      <main className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-6 pb-32 pt-24 sm:px-10">
        <section className="flex flex-col gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[0_18px_90px_-45px_rgba(244,187,255,0.55)] backdrop-blur-xl">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.2em] text-white/80">
            hi there, stay a while
          </span>
          <div className="flex flex-col gap-6 text-left sm:max-w-2xl">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              {greeting}, {name}! Let&apos;s design a day that feels good.
            </h1>
            <p className="text-lg leading-relaxed text-white/80">
              Hii is your cozy little ritual builder. Pick a vibe, craft a flow, and let gentle reminders nudge you toward the moments that make your heart light.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
            <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
              <label className="text-sm font-medium uppercase tracking-widest text-white/60">
                who should I greet next?
              </label>
              <div className="flex items-center gap-3 rounded-xl bg-black/50 px-4 py-3 ring-1 ring-white/10 focus-within:ring-2 focus-within:ring-rose-300/70">
                <Sun className="size-5 text-rose-200" aria-hidden />
                <input
                  className="w-full bg-transparent text-base font-medium text-white placeholder:text-white/40 focus:outline-none"
                  placeholder="type a name"
                  value={name}
                  onChange={(event) => setName(event.currentTarget.value || "friend")}
                />
              </div>
              <p className="text-sm text-white/60">
                Prefer something playful? Try typing a nickname or inside joke to see it live.
              </p>
              <div className="rounded-xl bg-black/40 px-4 py-3">
                <span className="text-xs uppercase tracking-[0.25em] text-white/50">
                  today&apos;s vibe
                </span>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{vibe.message}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {vibes.map((option, index) => (
                <button
                  key={option.title}
                  type="button"
                  onClick={() => setActiveVibe(index)}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 p-[1px] transition duration-300 ${
                    activeVibe === index ? "scale-[1.01] border-rose-200/80" : "hover:border-white/40"
                  }`}
                >
                  <span
                    className={`flex h-full w-full flex-col gap-4 rounded-2xl bg-gradient-to-br ${option.accent} px-5 py-6 text-left text-sm font-medium text-zinc-900 transition group-hover:translate-y-[-2px] group-hover:shadow-lg`}
                  >
                    <span className="uppercase tracking-[0.18em] text-xs text-zinc-700/80">
                      {option.title}
                    </span>
                    <span className="text-base leading-relaxed text-zinc-900/90">
                      {option.message}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.04] p-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl font-semibold text-white">What&apos;s inside</h2>
              <p className="text-base leading-relaxed text-white/70">
                Each vibe unlocks a mindful micro-flow—complete with ambient soundscapes, gentle stretches, and prompts for gratitude, creativity, or deep focus. Stack them to design your perfect day.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/40 p-6 shadow-inner"
                >
                  <item.icon className="size-10 rounded-full bg-white/10 p-2 text-rose-200" aria-hidden />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-white/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-black/50 p-8 shadow-lg">
            <div className="flex items-center gap-3">
              <Calendar className="size-6 text-rose-200" aria-hidden />
              <span className="uppercase tracking-[0.3em] text-xs text-white/60">
                Sample lineup
              </span>
            </div>
            <ul className="flex flex-col gap-4 text-sm text-white/70">
              <li className="rounded-xl bg-white/[0.04] p-4">
                <strong className="text-white">08:30 · Sunrise stretch</strong>
                <p className="text-white/60">Breathe with ocean waves and open your shoulders.</p>
              </li>
              <li className="rounded-xl bg-white/[0.04] p-4">
                <strong className="text-white">13:15 · Creative pulse</strong>
                <p className="text-white/60">Three prompts to spark a playful maker session.</p>
              </li>
              <li className="rounded-xl bg-white/[0.04] p-4">
                <strong className="text-white">21:00 · Candlelight wind-down</strong>
                <p className="text-white/60">Slow exhales, warm tea, and a gratitude reflection.</p>
              </li>
            </ul>
            <p className="rounded-xl bg-gradient-to-r from-rose-200/20 to-purple-200/10 p-4 text-xs uppercase tracking-[0.3em] text-white/70">
              swap any tile to remix your flow • share the playlist with a friend
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.07] px-8 py-10 text-center sm:text-left">
          <h2 className="text-3xl font-semibold text-white">Ready to craft your next mini-ritual?</h2>
          <p className="text-base leading-relaxed text-white/70">
            Drop your email and we&apos;ll send a fresh routine every Monday, tuned to the vibe you pick today. No spam, only softness.
          </p>
          <form className="flex flex-col gap-4 sm:flex-row">
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="h-12 flex-1 rounded-full border border-white/20 bg-black/60 px-5 text-base text-white placeholder:text-white/40 focus:border-rose-200/70 focus:outline-none"
            />
            <button
              type="submit"
              className="group h-12 rounded-full bg-gradient-to-r from-rose-300 via-amber-200 to-pink-300 px-6 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-900 transition hover:scale-[1.02]"
            >
              send the magic
            </button>
          </form>
        </section>
      </main>
      <footer className="relative border-t border-white/10 bg-black/60 py-10">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>crafted with care · Hii Studio</span>
          <div className="flex gap-6 text-white/60">
            <a className="hover:text-white" href="#">Instagram</a>
            <a className="hover:text-white" href="#">Spotify</a>
            <a className="hover:text-white" href="#">Newsletter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
