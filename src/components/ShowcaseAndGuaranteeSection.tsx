import { useState } from 'react';
import { ArrowRight, Compass, Hammer, ShieldCheck, Truck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ASSETS,
  CLIENT_PROJECTS,
  GUARANTEES,
  WOOD_ATELIER_PROFILES,
} from '../data/catalog';
import { SafeImage } from './SafeImage';
import {
  AnimatedCounter,
  EASE_ARCHITECTURAL,
  Reveal,
  SPRING_TAB,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

interface ShowcaseAndGuaranteeSectionProps {
  onOpenProductById: (productId: string) => void;
  onExploreCatalog: () => void;
  onScrollToConsult: () => void;
}

const GUARANTEE_ICONS = [Hammer, Compass, ShieldCheck, Truck];

export function ShowcaseAndGuaranteeSection({
  onOpenProductById,
  onExploreCatalog,
  onScrollToConsult,
}: ShowcaseAndGuaranteeSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeWoodId, setActiveWoodId] = useState(WOOD_ATELIER_PROFILES[0].id);

  const activeWood =
    WOOD_ATELIER_PROFILES.find((w) => w.id === activeWoodId) ??
    WOOD_ATELIER_PROFILES[0];

  return (
    <>
      {/* Real Client Projects — Proof adjacent to claims */}
      <section
        id="cong-trinh"
        aria-labelledby="projects-heading"
        className="scroll-mt-20 py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2
                id="projects-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#14201A] tracking-tight"
              >
                Không Gian Thực Tế Nhà Khách Hàng
              </h2>
              <p className="text-[15px] text-[#565D58] mt-2 max-w-2xl">
                Cảm nhận chân thực từ các gia chủ biệt thự, penthouse và kiến
                trúc sư đối tác đã bàn giao nội thất Mộc Gia An.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              onClick={onScrollToConsult}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#143326]/20 bg-white text-sm font-medium text-[#143326] hover:border-[#B88A44] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Đặt lịch khảo sát nhà bạn</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>
          </Reveal>

          <StaggerGroup
            stagger={0.09}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {CLIENT_PROJECTS.map((project) => (
              <StaggerItem key={project.id} className="flex">
                <motion.article
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="group bg-white rounded-2xl border border-[#143326]/10 hover:border-[#B88A44]/50 overflow-hidden flex flex-col w-full transition-shadow duration-300 hover:shadow-[0_20px_38px_-24px_rgba(20,51,38,0.28)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE3]">
                    <SafeImage
                      src={project.image}
                      alt={`Công trình thực tế nhà ${project.clientName}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs font-medium text-[#8A6123] mb-2">
                      {project.spaceLabel}
                    </p>
                    <blockquote className="text-sm text-[#2E3631] leading-relaxed mb-4 flex-1">
                      “{project.quote}”
                    </blockquote>
                    <p className="text-xs font-semibold text-[#143326] mb-4">
                      Kết quả: {project.outcome}
                    </p>
                    <div className="pt-4 border-t border-[#143326]/8 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#14201A] truncate">
                          {project.clientName}
                        </p>
                        <p className="text-xs text-[#616964] truncate">
                          {project.roleAndLocation}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProductById(project.productId)}
                        className="text-xs font-semibold text-[#143326] hover:text-[#8A6123] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                      >
                        Xem mẫu này →
                      </button>
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Dark Workshop Experience Banner with Interactive Wood Material Explorer & Animated Counters */}
          <Reveal delay={0.08} className="mt-14">
            <div className="relative rounded-[26px] overflow-hidden bg-[#12261D] border border-[#143326]/15 shadow-[0_28px_56px_-28px_rgba(11,27,20,0.65)]">
              <SafeImage
                src={ASSETS.workshop}
                alt="Xưởng chế tác nội thất gỗ tự nhiên Mộc Gia An"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0E2118]/96 via-[#132B20]/90 to-[#0E2118]/80"
                aria-hidden="true"
              />

              <div className="relative z-10 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E3C184] mb-3">
                    Xưởng mộc Mộc Gia An · Giao lắp toàn quốc
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-snug mb-3.5">
                    Trải Nghiệm 18 Mẫu Vân Gỗ Thật &amp; Xem Mộc Trực Tiếp Tại Xưởng
                  </h2>
                  <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-xl mb-6">
                    Trực tiếp cảm nhận thớ gỗ Óc Chó Bắc Mỹ, Sồi Trắng, Gõ Đỏ cùng
                    mẫu vải lanh, da bò Ý và xem bản phối cảnh 3D chuẩn tỷ lệ trước
                    khi chốt sản xuất.
                  </p>

                  {/* 3 Animated Metric Tiles */}
                  <div className="grid grid-cols-3 gap-3 mb-7 max-w-md">
                    {[
                      { target: 18, suffix: '', label: 'Mẫu vân gỗ thật' },
                      { target: 6, suffix: '', label: 'Không gian mẫu' },
                      { target: 100, suffix: '%', label: 'Gỗ tự nhiên FAS' },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl bg-white/[0.07] backdrop-blur-sm border border-white/12 px-3 py-3.5 text-center"
                      >
                        <strong className="block font-serif text-2xl sm:text-[28px] font-bold text-[#E5C285] tabular-nums">
                          <AnimatedCounter
                            target={metric.target}
                            suffix={metric.suffix}
                          />
                        </strong>
                        <span className="block text-[11px] sm:text-xs text-white/80 mt-1 leading-snug">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                      onClick={onExploreCatalog}
                      className="cta-sheen group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B88A44] text-[#0D1B14] text-sm font-semibold hover:bg-[#CDA059] transition-colors cursor-pointer"
                    >
                      <span>Khám phá bộ sưu tập</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                      onClick={onScrollToConsult}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/25 bg-white/5 text-white text-sm font-medium hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      Đặt hẹn tham quan xưởng
                    </motion.button>
                  </div>
                </div>

                {/* Right column: Interactive Wood Material Explorer */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl bg-[#0B1A13]/75 backdrop-blur-md border border-white/15 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E3C184]">
                        Khám phá 3 dòng gỗ chủ lực
                      </p>
                      <span className="text-xs text-white/65">
                        Chọn mẫu để xem thông số
                      </span>
                    </div>

                    {/* Interactive Wood Tabs */}
                    <div
                      role="tablist"
                      aria-label="Chọn dòng gỗ xem thông số kỹ thuật"
                      className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.06] border border-white/10 mb-5"
                    >
                      {WOOD_ATELIER_PROFILES.map((wood) => {
                        const isSelected = wood.id === activeWood.id;
                        return (
                          <button
                            key={wood.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveWoodId(wood.id)}
                            className={`relative px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 ${
                              isSelected
                                ? 'text-[#0E1E16]'
                                : 'text-white/80 hover:text-white'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="atelier-wood-pill"
                                transition={SPRING_TAB}
                                className="absolute inset-0 rounded-lg bg-[#E3C184]"
                              />
                            )}
                            <span
                              className="relative z-10 w-2.5 h-2.5 rounded-full border border-black/25 shrink-0"
                              style={{ backgroundColor: wood.swatchHex }}
                              aria-hidden="true"
                            />
                            <span className="relative z-10 truncate">
                              {wood.shortName}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Animated Wood Spec Panel */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeWood.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
                        className="space-y-4"
                      >
                        {/* Tactile Wood Grain Swatch Band */}
                        <div
                          className="h-24 rounded-xl border border-white/15 relative overflow-hidden flex items-end p-4"
                          style={{ background: activeWood.grainGradient }}
                        >
                          <div
                            className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                'repeating-linear-gradient(12deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 9px)',
                            }}
                            aria-hidden="true"
                          />
                          <div className="relative z-10">
                            <p className="font-serif text-lg font-bold text-white drop-shadow-xs">
                              {activeWood.name}
                            </p>
                            <p className="text-xs text-white/85">
                              {activeWood.origin}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm text-white/82 leading-relaxed">
                          {activeWood.character}
                        </p>

                        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-white/10 text-left">
                          <div>
                            <span className="block text-[11px] text-white/60">
                              Độ ẩm sấy hơi
                            </span>
                            <strong className="text-xs sm:text-sm font-semibold text-[#E5C285] tabular-nums">
                              {activeWood.moisture}
                            </strong>
                          </div>
                          <div>
                            <span className="block text-[11px] text-white/60">
                              Độ cứng Janka
                            </span>
                            <strong className="text-xs sm:text-sm font-semibold text-[#E5C285] tabular-nums">
                              {activeWood.hardness}
                            </strong>
                          </div>
                          <div>
                            <span className="block text-[11px] text-white/60">
                              Hoàn thiện
                            </span>
                            <strong className="text-xs sm:text-sm font-semibold text-white">
                              {activeWood.finish}
                            </strong>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 Golden Guarantees on subtle warm linen grid */}
      <section
        aria-labelledby="guarantees-heading"
        className="linen-grid-bg py-16 lg:py-20 border-y border-[#143326]/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2
                id="guarantees-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#14201A] tracking-tight"
              >
                Cam Kết Vàng Từ Xưởng Mộc Gia An
              </h2>
              <p className="text-[15px] text-[#565D58] mt-2">
                Chuẩn mực nghề mộc thực thụ làm nên uy tín bền vững suốt 15 năm
                chế tác nội thất gỗ tự nhiên.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              onClick={onScrollToConsult}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#143326]/15 text-sm font-medium text-[#143326] hover:border-[#B88A44] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Nhận hồ sơ năng lực xưởng →</span>
            </motion.button>
          </Reveal>

          <StaggerGroup
            stagger={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {GUARANTEES.map((item, idx) => {
              const Icon = GUARANTEE_ICONS[idx] ?? Hammer;
              return (
                <StaggerItem key={item.index} className="flex">
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    className="group w-full bg-white rounded-2xl border border-[#143326]/10 hover:border-[#B88A44]/55 hover:shadow-[0_16px_32px_-20px_rgba(20,51,38,0.25)] p-6 text-center flex flex-col items-center transition-colors duration-200"
                  >
                    <span className="w-12 h-12 rounded-2xl bg-[#F6EFE2] text-[#8A6123] group-hover:bg-[#143326] group-hover:text-[#E3C184] flex items-center justify-center mb-4 transition-all duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8A6123] mb-1.5">
                      {item.index}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#14201A] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#565D58] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
