import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Minus,
  Plus,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types/store';
import {
  calculateConfiguredPrice,
  evaluateLoBan,
  findProductsNearLength,
  formatVnd,
  type LoBanRulerType,
} from '../utils/storeLogic';
import { SafeImage } from './SafeImage';
import {
  EASE_ARCHITECTURAL,
  EditorialTextReveal,
  GoldHairline,
  Reveal,
  SPRING_TAB,
} from './MotionPrimitives';

interface LoBanInteractiveSectionProps {
  onSelectProduct: (product: Product) => void;
}

const PRESET_LENGTHS = [153, 176, 197, 215, 236, 255, 295];

export function LoBanInteractiveSection({
  onSelectProduct,
}: LoBanInteractiveSectionProps) {
  const prefersReduced = useReducedMotion();
  const [rulerType, setRulerType] = useState<LoBanRulerType>('42.9');
  const [lengthCm, setLengthCm] = useState<number>(215);

  const evaluation = useMemo(
    () => evaluateLoBan(lengthCm, rulerType),
    [lengthCm, rulerType]
  );

  const matchingProducts = useMemo(
    () => findProductsNearLength(PRODUCTS, lengthCm),
    [lengthCm]
  );

  // Compute a 37-cm centered visual strip of the Lỗ Ban ruler around lengthCm
  const rulerTicks = useMemo(() => {
    const span = 18;
    const ticks: {
      cm: number;
      isAuspicious: boolean;
      cungName: string;
      isMajor: boolean;
    }[] = [];
    for (let cm = lengthCm - span; cm <= lengthCm + span; cm++) {
      const clamped = Math.max(40, Math.min(400, cm));
      const evalTick = evaluateLoBan(clamped, rulerType);
      ticks.push({
        cm,
        isAuspicious: evalTick.cung.isAuspicious,
        cungName: evalTick.cung.name,
        isMajor: cm % 5 === 0,
      });
    }
    return ticks;
  }, [lengthCm, rulerType]);

  return (
    <section
      id="thuoc-lo-ban"
      aria-labelledby="loban-heading"
      className="scroll-mt-20 py-14 lg:py-18 bg-white border-y border-[#143326]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8A6123] mb-2">
            Công cụ tra cứu chuẩn nghề mộc
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <EditorialTextReveal>
              <h2
                id="loban-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#14201A] tracking-tight"
              >
                Thước Lỗ Ban Trực Tuyến &amp; Gợi Ý Kích Thước Đẹp
              </h2>
            </EditorialTextReveal>

            {/* Ruler Type Segmented Control */}
            <div
              role="tablist"
              aria-label="Chọn hệ thước Lỗ Ban"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFEBE2] self-start lg:self-auto"
            >
              {(
                [
                  { id: '42.9', label: 'Thước 42.9cm · Đồ nội thất' },
                  { id: '52.2', label: 'Thước 52.2cm · Thông thủy' },
                ] as const
              ).map((tab) => {
                const active = rulerType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`loban-type-${tab.id}`}
                    onClick={() => setRulerType(tab.id)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'text-[#FAF9F6]'
                        : 'text-[#3D4641] hover:text-[#143326]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="loban-ruler-type"
                        transition={SPRING_TAB}
                        className="absolute inset-0 rounded-lg bg-[#143326]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <GoldHairline className="mt-5" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left 7 cols: Interactive Ruler & Readout */}
          <div className="lg:col-span-7 rounded-[24px] bg-[#FAF9F6] border border-[#143326]/12 p-5 sm:p-7 flex flex-col justify-between">
            <div>
              {/* Top numeric readout & +/- stepper */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#143326] text-[#E3C184] flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-[#616964]">
                      Chiều dài đang tra cứu (thước {rulerType} cm)
                    </p>
                    <p
                      data-testid="loban-length-readout"
                      className="font-serif text-3xl font-bold text-[#14201A] tabular-nums leading-tight"
                    >
                      {lengthCm}{' '}
                      <span className="text-base font-sans font-medium text-[#565D58]">
                        cm
                      </span>
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#143326]/15 px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setLengthCm((v) => Math.max(80, v - 1))}
                    aria-label="Giảm 1 centimet"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#143326] hover:bg-[#143326]/8 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="text-xs font-semibold text-[#565D58] px-1.5">
                    ±1 cm
                  </span>
                  <button
                    type="button"
                    onClick={() => setLengthCm((v) => Math.min(320, v + 1))}
                    aria-label="Tăng 1 centimet"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#143326] hover:bg-[#143326]/8 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Visual Sliding Lỗ Ban Ruler Strip */}
              <div className="relative rounded-2xl bg-[#14201A] border border-[#143326]/20 p-3.5 mb-5 overflow-hidden">
                {/* Brass Center Hairline Needle */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-[#E3C184] z-20 shadow-[0_0_10px_rgba(227,193,132,0.85)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-[#E3C184] z-20"
                />

                {/* Color-coded Cát (Red) vs Hung (Dark) band */}
                <div className="grid grid-cols-[repeat(37,minmax(0,1fr))] h-14 rounded-lg overflow-hidden">
                  {rulerTicks.map((tick) => (
                    <div
                      key={tick.cm}
                      className={`relative flex flex-col justify-between items-center py-1 border-r border-black/15 last:border-r-0 transition-colors duration-150 ${
                        tick.isAuspicious
                          ? 'bg-[#8F2724] text-[#FDE8E6]'
                          : 'bg-[#262C29] text-white/60'
                      }`}
                    >
                      <span
                        className={`w-[1px] bg-white/55 ${
                          tick.isMajor ? 'h-3' : 'h-1.5 opacity-55'
                        }`}
                      />
                      {tick.isMajor && (
                        <span className="text-[9px] font-medium tabular-nums select-none">
                          {tick.cm}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px] text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-xs bg-[#8F2724] inline-block"
                      aria-hidden="true"
                    />
                    Cung Đỏ (Cát · Nên chọn)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-xs bg-[#3A423E] border border-white/25 inline-block"
                      aria-hidden="true"
                    />
                    Cung Đen (Hung · Nên tránh)
                  </span>
                </div>
              </div>

              {/* Range Slider */}
              <div className="mb-5">
                <label htmlFor="loban-range-slider" className="sr-only">
                  Kéo chọn chiều dài nội thất từ 80 đến 320 centimet
                </label>
                <input
                  id="loban-range-slider"
                  data-testid="loban-slider"
                  type="range"
                  min={80}
                  max={320}
                  value={lengthCm}
                  onChange={(e) => setLengthCm(Number(e.target.value))}
                  className="w-full accent-[#143326] h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#6B736E] tabular-nums mt-1">
                  <span>80 cm</span>
                  <span>150 cm</span>
                  <span>215 cm</span>
                  <span>270 cm</span>
                  <span>320 cm</span>
                </div>
              </div>

              {/* Preset Popular Furniture Sizes */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-xs text-[#616964] mr-1">Mốc đẹp hay dùng:</span>
                {PRESET_LENGTHS.map((preset) => {
                  const isCurrent = lengthCm === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setLengthCm(preset)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#143326] text-[#FAF9F6]'
                          : 'bg-white border border-[#143326]/15 text-[#2E3631] hover:border-[#B88A44]'
                      }`}
                    >
                      {preset} cm
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Cung Evaluation Result Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${rulerType}-${evaluation.cungIndex}-${evaluation.subCungName}`}
                initial={prefersReduced ? false : { opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
                data-testid="loban-result-card"
                className={`rounded-2xl border p-4 sm:p-5 ${
                  evaluation.cung.isAuspicious
                    ? 'bg-[#FBF3F2] border-[#9B2C2C]/35'
                    : 'bg-[#F0EFEA] border-[#143326]/20'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.08em] ${
                        evaluation.cung.isAuspicious
                          ? 'text-[#9B2C2C]'
                          : 'text-[#3F4842]'
                      }`}
                    >
                      {evaluation.cung.isAuspicious
                        ? '✦ Cung Đỏ · Đại Cát'
                        : 'Cung Đen · Chưa thuận'}
                    </span>
                    <span aria-hidden="true" className="text-[#99A09B]">·</span>
                    <strong className="font-serif text-lg font-bold text-[#14201A]">
                      {evaluation.cung.name} — {evaluation.subCungName}
                    </strong>
                  </div>

                  {!evaluation.cung.isAuspicious && (
                    <button
                      type="button"
                      data-testid="loban-snap-good-btn"
                      onClick={() => setLengthCm(evaluation.nearestGoodCm)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#9B2C2C] text-white text-xs font-semibold hover:bg-[#7E2121] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        Dịch tới cung đỏ gần nhất ({evaluation.nearestGoodCm} cm)
                      </span>
                    </button>
                  )}
                </div>

                <p className="text-sm text-[#434B46] leading-relaxed">
                  {evaluation.cung.meaning}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 5 cols: Matching Catalog Products near chosen length */}
          <div className="lg:col-span-5 rounded-[24px] bg-[#143326] text-white p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E3C184] mb-1.5">
                Gợi ý từ xưởng Mộc Gia An
              </p>
              <h3 className="font-serif text-2xl font-bold text-white leading-snug mb-2">
                Mẫu đóng sẵn quanh mốc {lengthCm} cm
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-5">
                Tất cả mẫu dưới đây có thể may đo chuẩn từng centimet theo đúng
                số đỏ gia chủ đã chọn.
              </p>

              {matchingProducts.length === 0 ? (
                <div className="rounded-2xl bg-white/[0.06] border border-white/12 p-5 text-sm text-white/80">
                  Mốc <strong>{lengthCm} cm</strong> là kích thước đặc biệt. Xưởng
                  Mộc Gia An nhận đóng may đo 1:1 theo bản vẽ riêng — hãy chọn một
                  mốc gần hơn (153–295 cm) hoặc gửi yêu cầu phối cảnh 3D.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {matchingProducts.map(({ product, matchedSizeLabel, diffCm }) => {
                    const price = calculateConfiguredPrice(
                      product.basePrice,
                      1,
                      0,
                      product.discountPercent
                    );
                    return (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="group w-full text-left rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 hover:border-[#E3C184]/60 p-3.5 flex items-center gap-3.5 transition-colors cursor-pointer"
                      >
                        <div className="w-20 h-16 rounded-xl overflow-hidden bg-black/20 shrink-0">
                          <SafeImage
                            src={product.image}
                            alt={product.imageAlt}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-[#E3C184] font-semibold">
                            {matchedSizeLabel}
                            {diffCm === 0 ? ' · Khớp chính xác' : ` · Lệch ${diffCm} cm`}
                          </p>
                          <p className="font-serif text-[15px] font-bold text-white truncate mt-0.5">
                            {product.name}
                          </p>
                          <div className="flex items-center justify-between gap-2 mt-1">
                            <span className="text-xs font-semibold text-white/90 tabular-nums">
                              Từ {formatVnd(price.finalPrice)}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#E3C184] group-hover:translate-x-0.5 transition-transform">
                              Cấu hình <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <p className="text-[11.5px] text-white/65 mt-5 pt-4 border-t border-white/10">
              Lưu ý: Thước 42.9 cm dùng cho đồ nội thất đặc (sofa, bàn, tủ, giường);
              thước 52.2 cm dùng đo khoảng thông thủy cửa và lối đi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
