import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CRAFT_STAGES } from '../data/catalog';
import { SafeImage } from './SafeImage';
import {
  EASE_ARCHITECTURAL,
  EditorialTextReveal,
  GoldHairline,
  Reveal,
} from './MotionPrimitives';

interface CraftScrollytellingSectionProps {
  onScrollToConsult: () => void;
}

export function CraftScrollytellingSection({
  onScrollToConsult,
}: CraftScrollytellingSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const elements = stageRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: '-36% 0px -36% 0px',
        threshold: 0.1,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const currentStage = CRAFT_STAGES[activeIndex] ?? CRAFT_STAGES[0];

  return (
    <section
      id="quy-trinh-che-tac"
      aria-labelledby="craft-story-heading"
      className="scroll-mt-20 py-16 lg:py-22 bg-[#F4EFE6]/70 border-y border-[#143326]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6123] mb-2.5">
            Hành trình chế tác tại làng nghề
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <EditorialTextReveal>
              <h2
                id="craft-story-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#14201A] tracking-tight"
              >
                4 Công Đoạn Tạo Nên Tác Phẩm Chuẩn Xưởng
              </h2>
            </EditorialTextReveal>
            <p className="text-sm text-[#565D58] max-w-md">
              Cuộn hoặc chạm từng bước để theo dõi quy trình biến phôi gỗ nguyên
              kiện thành món nội thất bền vững qua nhiều thế hệ.
            </p>
          </div>
          <GoldHairline className="mt-6" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: 4 interactive / scroll-triggered craft chapters */}
          <div className="lg:col-span-6 space-y-4">
            {CRAFT_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  type="button"
                  data-stage-index={idx}
                  data-testid={`craft-stage-${stage.step}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#B88A44]/70 shadow-[0_20px_40px_-24px_rgba(20,51,38,0.28)]'
                      : 'bg-white/55 border-[#143326]/10 hover:bg-white hover:border-[#143326]/25'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-serif text-2xl sm:text-[28px] font-bold tabular-nums leading-none mt-0.5 transition-colors duration-200 ${
                        isActive ? 'text-[#B88A44]' : 'text-[#9AA29C]'
                      }`}
                    >
                      {stage.step}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8A6123] mb-1">
                        {stage.subtitle}
                      </p>
                      <h3
                        className={`font-serif text-xl font-bold leading-snug mb-2 transition-colors ${
                          isActive ? 'text-[#14201A]' : 'text-[#3F4842]'
                        }`}
                      >
                        {stage.title}
                      </h3>
                      <p className="text-sm text-[#565D58] leading-relaxed">
                        {stage.description}
                      </p>

                      <div className="mt-3.5 pt-3 border-t border-[#143326]/8 flex items-center justify-between text-xs">
                        <span className="text-[#616964]">{stage.metricLabel}</span>
                        <strong className="text-[#143326] font-semibold tabular-nums">
                          {stage.metricValue}
                        </strong>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right column: Sticky visual showcase frame that crossfades per stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-[24px] overflow-hidden bg-[#10221A] border border-[#143326]/15 shadow-[0_28px_56px_-28px_rgba(16,34,26,0.55)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E1E16]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.step}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.035 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.985 }
                    }
                    transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
                    className="w-full h-full"
                  >
                    <SafeImage
                      src={currentStage.image}
                      alt={currentStage.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D1E16]/90 via-[#0D1E16]/40 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-semibold text-[#F6E4C0] bg-[#0E1E16]/75 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-white/15">
                  <span className="tabular-nums">
                    Công đoạn {currentStage.step} / 04
                  </span>
                </div>
              </div>

              <div className="p-6 text-white">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#E3C184] font-semibold">
                      {currentStage.metricLabel}
                    </p>
                    <p className="font-serif text-xl font-bold text-white mt-0.5">
                      {currentStage.metricValue}
                    </p>
                  </div>

                  {/* Step progress dots (static interactive indicators, no pulse) */}
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {CRAFT_STAGES.map((s, i) => (
                      <span
                        key={s.step}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === activeIndex
                            ? 'w-7 bg-[#E3C184]'
                            : 'w-2 bg-white/25'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-white/80 leading-relaxed mb-5">
                  {currentStage.title} — {currentStage.subtitle}.
                </p>

                <button
                  type="button"
                  onClick={onScrollToConsult}
                  className="group inline-flex items-center gap-2 text-xs font-semibold text-[#E3C184] hover:text-[#F4D99E] transition-colors cursor-pointer"
                >
                  <span>Đặt lịch xem mộc trực tiếp tại xưởng Mộc Gia An</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
