import { useState } from "react";
import { ArrowLeftRight, Sparkles } from "lucide-react";

export default function BeforeAfterSection({ onBookKeratin }) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section id="transformations" className="border-t border-white/8 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF6A]">
              Real Studio Results
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#F7F3EC] sm:text-4xl">
              Drag to See the Keratin Mirror-Shine Transformation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A8A29E]">
              Our formaldehyde-free Keratin &amp; Argan Gloss therapy tames humidity frizz, seals split cuticles, and delivers weightless shine that lasts 4+ months.
            </p>

            <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-[#161412] p-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#A8A29E]">Treatment</span>
                <span className="font-semibold text-[#F7F3EC]">Keratin Mirror-Shine</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A8A29E]">Session Time</span>
                <span className="font-semibold text-[#F7F3EC]">120 mins</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A8A29E]">Starting Price</span>
                <span className="font-semibold text-[#D4AF6A]">₹3,999</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onBookKeratin}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0C0B0A] transition-colors hover:bg-[#E2C285]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Book This Transformation</span>
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="relative select-none overflow-hidden rounded-3xl border border-white/15 bg-[#161412] shadow-2xl">
              {/* Base image: AFTER */}
              <img
                src="/images/transform-after.jpg"
                alt="After keratin hair smoothing treatment — glossy smooth waves"
                className="aspect-[4/3] w-full object-cover"
                draggable={false}
              />

              {/* Clipped overlay: BEFORE */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/transform-before.jpg"
                  alt="Before keratin hair smoothing treatment — dry frizzy hair"
                  className="aspect-[4/3] h-full w-full object-cover"
                  draggable={false}
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#D4AF6A] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0C0B0A]">
                After
              </span>

              {/* Vertical divider & handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#D4AF6A] shadow-[0_0_12px_rgba(212,175,106,0.9)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0C0B0A] bg-[#D4AF6A] text-[#0C0B0A] shadow-lg">
                  <ArrowLeftRight className="h-4 w-4" />
                </div>
              </div>

              {/* Accessible range input covering the whole comparison area */}
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Drag to compare before and after hair transformation"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
            <p className="mt-3 text-center text-xs text-[#A8A29E]">
              Slide left or right to compare Before &amp; After
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
