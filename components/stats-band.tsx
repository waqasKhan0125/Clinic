"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: v => setVal(v) });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  );
}

const stats: [number, string, string, number?][] = [
  [25000, "+", "Patients cared for"],
  [15, "+", "Years of experience"],
  [4.9, "/5", "Average patient rating", 1],
  [10, " min", "Average wait with booking"],
];

export function StatsBand() {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
      {stats.map(([to, suffix, label, decimals]) => (
        <div key={label} className="group relative rounded-3xl bg-white/[0.04] px-5 py-6 text-center ring-1 ring-white/10 backdrop-blur transition duration-300 hover:bg-white/[0.08] lg:text-left">
          <dt className="bg-gradient-to-br from-white via-pine-100 to-gold-300 bg-clip-text font-serif text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
            <Counter to={to} suffix={suffix} decimals={decimals ?? 0} />
          </dt>
          <dd className="mt-2 text-sm text-pine-100/75">{label}</dd>
        </div>
      ))}
    </dl>
  );
}
