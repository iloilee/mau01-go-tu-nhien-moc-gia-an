import { ArrowRight, Compass, Hammer, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onRequestConsultation: () => void;
}

const TRUST_HIGHLIGHTS = [
  {
    icon: Hammer,
    title: '100% Gỗ Tự Nhiên',
    subtitle: 'Óc Chó, Sồi & Gõ Đỏ nhập khẩu FAS',
  },
  {
    icon: Compass,
    title: 'Chuẩn Lỗ Ban',
    subtitle: 'May đo kích thước & chọn vân gỗ',
  },
  {
    icon: ShieldCheck,
    title: '15+ Năm',
    subtitle: 'Bảo hành kết cấu & độ bền mộng',
  },
];

export function HeroSection({
  onExploreCatalog,
  onRequestConsultation,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="scroll-mt-20 bg-gradient-to-b from-[#F4EFE6] to-[#FAF9F6] pt-8 pb-12 lg:pt-12 lg:pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left narrative column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8A6123] mb-4">
                ✦ Xưởng Gỗ Tự Nhiên Thủ Công 100%
              </p>

              <h1 className="font-serif text-[clamp(2.2rem,3.8vw,3.45rem)] leading-[1.15] font-bold text-[#14201A] tracking-tight mb-5">
                Thổi hồn thủ công vào{' '}
                <em className="italic font-semibold text-[#B88A44] sm:whitespace-nowrap">
                  không gian sống
                </em>{' '}
                đẳng cấp
              </h1>

              <p className="text-[15.5px] leading-[1.7] text-[#4C544F] max-w-[54ch] mb-8">
                Từ sofa phòng khách gỗ Óc Chó Bắc Mỹ, bàn ăn nguyên tấm đến giường
                mây đan thủ công — mỗi tác phẩm tại Mộc Gia An được ghép mộng tỉ mỉ
                theo đúng cung số đỏ thước Lỗ Ban và bền đẹp qua nhiều thế hệ.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-9">
                <button
                  type="button"
                  onClick={onExploreCatalog}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#143326] text-[#FAF9F6] text-[15px] font-medium hover:bg-[#1C4534] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Khám phá Bộ Sưu Tập</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-white text-[#143326] border border-[#143326]/20 text-[15px] font-medium hover:border-[#143326]/45 hover:bg-[#FAF9F6] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Nhận phối cảnh 3D miễn phí
                </button>
              </div>
            </div>

            {/* 3-column trust strip matching vantien.com */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-[#143326]/8">
              {TRUST_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl border border-[#143326]/10 p-4 text-center flex flex-col items-center"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#F6EFE2] text-[#8A6123] flex items-center justify-center mb-2.5">
                      <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <strong className="font-serif text-[16px] font-bold text-[#14201A]">
                      {item.title}
                    </strong>
                    <span className="text-xs text-[#565D58] mt-1 leading-relaxed">
                      {item.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right full-height architectural showcase frame */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[340px] lg:min-h-[490px] rounded-[24px] overflow-hidden border border-[#143326]/12 shadow-sm bg-[#143326]">
              <SafeImage
                src={ASSETS.heroLiving}
                alt="Không gian phòng khách Indochine sang trọng với nội thất gỗ Óc Chó Mộc Gia An"
                fallbackTitle="Phòng khách gỗ Óc Chó Mộc Gia An"
                className="w-full h-full object-cover"
              />

              {/* Subtle bottom scrim for high legibility */}
              <div
                className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/75 via-black/35 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Frosted dark consultation strip anchored at bottom */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 rounded-2xl bg-[#101F18]/85 backdrop-blur-md border border-white/15 px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-9 h-9 rounded-lg bg-[#143326] border border-[#B88A44]/60 flex items-center justify-center text-[#E3C184] font-serif text-xs font-semibold shrink-0"
                    aria-hidden="true"
                  >
                    MG
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">
                      Xưởng Nội Thất Mộc Gia An
                    </p>
                    <p className="text-xs text-white/80 truncate">
                      Tư vấn đo đạc &amp; phối cảnh gỗ 1:1 tận nhà
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onRequestConsultation}
                  className="px-4 py-2 rounded-full bg-[#B88A44] text-[#0E1B14] text-xs font-semibold hover:bg-[#CCA05A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Gọi 0982 688 996
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
