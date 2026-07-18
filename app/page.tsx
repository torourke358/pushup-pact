"use client";

import { useEffect, useState } from "react";

type Day = { date: string; done: boolean };

const TARGET = 30;
const STAKE = 5;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

const SEED: Day[] = [
  { date: "2026-07-13", done: true },
  { date: "2026-07-14", done: true },
  { date: "2026-07-15", done: false },
  { date: "2026-07-16", done: true },
];

export default function Home() {
  const [days, setDays] = useState<Day[]>([]);
  const [party, setParty] = useState("the party you hate");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem("pp.days");
      const p = localStorage.getItem("pp.party");
      setDays(s ? (JSON.parse(s) as Day[]) : SEED);
      if (p) setParty(p);
    } catch {
      setDays(SEED);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("pp.days", JSON.stringify(days));
  }, [days, loaded]);

  useEffect(() => {
    if (loaded) localStorage.setItem("pp.party", party);
  }, [party, loaded]);

  const today = todayKey();
  const doneToday = days.some((d) => d.date === today && d.done);
  const missed = days.filter((d) => !d.done).length;
  const owed = missed * STAKE;

  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].done) streak++;
    else break;
  }

  function checkIn() {
    if (doneToday) return;
    setDays((d) => [...d.filter((x) => x.date !== today), { date: today, done: true }]);
  }

  if (!loaded) return null;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 py-8">
      <header className="mb-8 flex items-baseline justify-between">
        <div>
          <span className="font-mono text-sm font-bold tracking-[0.18em]">PUSHUP PACT</span>{" "}
          <span className="ml-2 text-xs text-mut">by Smart AI Automations</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
          stakes: ${STAKE}/miss
        </span>
      </header>

      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
        motivation by <span className="text-violet-bright">spite</span>
      </p>

      <main className="mt-4 flex-1">
        <div className="rise-in rounded-lg border border-line bg-surface p-6 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
            today&apos;s target
          </p>
          <p className="font-mono text-6xl font-bold">{TARGET}</p>
          <p className="mt-1 text-sm text-sec">push-ups before midnight</p>
          <button
            onClick={checkIn}
            disabled={doneToday}
            className={`mt-5 rounded-md px-6 py-3 text-sm font-semibold ${
              doneToday
                ? "cursor-default border border-line text-good"
                : "bg-violet text-bg hover:bg-violet-bright"
            }`}
          >
            {doneToday ? "✓ done — your money is safe today" : "I did all " + TARGET}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-line bg-surface p-4 text-center">
            <p className="font-mono text-3xl font-bold text-ink">{streak}</p>
            <p className="text-xs text-sec">day streak</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-4 text-center">
            <p className="font-mono text-3xl font-bold text-ink">{missed}</p>
            <p className="text-xs text-sec">days missed</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-4 text-center">
            <p className={`font-mono text-3xl font-bold ${owed > 0 ? "text-warn" : "text-ink"}`}>
              ${owed}
            </p>
            <p className="text-xs text-sec">pledged in shame</p>
          </div>
        </div>

        <section className="mt-6 rounded-lg border border-line bg-surface p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mut">
            the shame ledger — payable to{" "}
            <input
              value={party}
              onChange={(e) => setParty(e.target.value)}
              className="w-40 rounded border border-line bg-raised px-1.5 py-0.5 font-mono text-[11px] normal-case tracking-normal text-warn"
              aria-label="Party your money goes to"
            />
          </p>
          <div className="mt-2">
            {days
              .slice()
              .reverse()
              .map((d) => (
                <div className="ledger-row" key={d.date}>
                  <span className={d.done ? "text-good" : "text-bad"}>{d.done ? "✓" : "✗"}</span>
                  <span className="text-sec">{d.date}</span>
                  <span className={`font-mono text-xs ${d.done ? "text-mut" : "text-warn"}`}>
                    {d.done ? "$0" : `$${STAKE} → ${party}`}
                  </span>
                </div>
              ))}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-line pt-4 text-xs text-mut">
        Prototype — demo data only, nothing is saved to a server and no money moves
        (that&apos;s the point where it gets motivating). Inspired by{" "}
        <a
          className="underline hover:text-sec"
          href="https://www.reddit.com/r/AppIdeas/comments/1uxmx4y/im_building_a_pushup_app_that_donates_your_money/"
        >
          this r/AppIdeas post
        </a>
        .
      </footer>
    </div>
  );
}
