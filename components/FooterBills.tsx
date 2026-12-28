"use client";
import { useLang } from "../context/LangContext";
import type { L } from "./ui";

const BILLS: {
  name: L;
  amount: string;
  tilt: number;
  top: number;
  lines: number[];
}[] = [
  {
    name: { en: "Electricity", ar: "الكهرباء" },
    amount: "13,731",
    tilt: -4,
    top: 22,
    lines: [100, 72, 86, 60, 100, 78, 92],
  },
  {
    name: { en: "Diesel", ar: "الديزل" },
    amount: "2,058",
    tilt: 2,
    top: 0,
    lines: [100, 58, 80, 100, 66, 90, 74],
  },
  {
    name: { en: "Cooling service", ar: "خدمة التبريد" },
    amount: "1,150",
    tilt: -2,
    top: 30,
    lines: [100, 80, 64, 88, 100, 70, 84],
  },
  {
    name: { en: "Water", ar: "المياه" },
    amount: "864",
    tilt: 3.5,
    top: 8,
    lines: [100, 66, 90, 74, 100, 58, 80],
  },
];

const TEETH = 14;
const EDGE = `polygon(${Array.from(
  { length: TEETH * 2 + 1 },
  (_, i) => `${(i / (TEETH * 2)) * 100}% ${i % 2 ? 0 : 9}px`,
).join(",")},100% 100%,0 100%)`;

export default function FooterBills() {
  const { t } = useLang();

  return (
    <div aria-hidden="true" className="h-[340px] overflow-hidden pt-6">
      <div
        dir="ltr"
        className="mx-auto grid max-w-[1190px] grid-cols-2 gap-5 px-3 sm:gap-7 sm:px-6 lg:grid-cols-4"
      >
        {BILLS.map((b, i) => (
          <div
            key={b.amount}
            className={`group min-w-0 ${i > 1 ? "hidden lg:block" : ""}`}
            style={{ paddingTop: b.top }}
          >
            <div
              className="drop-shadow-[0_6px_18px_rgba(2,28,61,0.08)] transition-[translate] duration-300 ease-out group-hover:-translate-y-4 motion-reduce:transition-none"
              style={{ rotate: `${b.tilt}deg` }}
            >
              <div
                className="h-[400px] bg-[#FAFAF5] bg-[linear-gradient(160deg,transparent_30%,rgba(2,28,61,0.018)_30%,transparent_62%)] px-5 pt-10 font-mono text-[#5F7385] sm:px-8 sm:pt-12"
                style={{ clipPath: EDGE }}
              >
                <p className="text-[15px] sm:text-[17px]">{t(b.name)}</p>
                <p className="mt-6 text-[32px] font-medium leading-none tracking-tight sm:text-[40px]">
                  {b.amount}
                </p>
                <p className="mt-3 text-sm">SAR</p>
                <div className="mt-7 border-t border-dashed border-[#021C3D]/25" />
                <div className="mt-6 space-y-[15px]">
                  {b.lines.map((w, j) => (
                    <span
                      key={j}
                      className="block h-1 bg-[#021C3D]/10"
                      style={{ width: `${w}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
