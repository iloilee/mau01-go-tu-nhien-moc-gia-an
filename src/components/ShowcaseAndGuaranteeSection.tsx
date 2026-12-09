import { ArrowRight, Compass, Hammer, ShieldCheck, Truck } from 'lucide-react';
import { ASSETS, CLIENT_PROJECTS, GUARANTEES } from '../data/catalog';
import { SafeImage } from './SafeImage';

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
  return (
    <>
      {/* Real Client Projects — Proof adjacent to claims */}
      <section
        id="cong-trinh"
        aria-labelledby="projects-heading"
        className="scroll-mt-20 py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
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
            <button
              type="button"
              onClick={onScrollToConsult}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#143326]/20 bg-white text-sm font-medium text-[#143326] hover:border-[#143326] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Đặt lịch khảo sát nhà bạn</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CLIENT_PROJECTS.map((project) => (
              <article
                key={project.id}
                className="bg-white rounded-2xl border border-[#143326]/10 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE3]">
                  <SafeImage
                    src={project.image}
                    alt={`Công trình thực tế nhà ${project.clientName}`}
                    className="w-full h-full object-cover"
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
                      className="text-xs font-semibold text-[#143326] hover:text-[#8A6123] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Xem mẫu này →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Dark Workshop Experience Banner matching vantien.com's 18-frame dark banner */}
          <div className="mt-14 relative rounded-[26px] overflow-hidden bg-[#12261D] border border-[#143326]/15">
            <SafeImage
              src={ASSETS.workshop}
              alt="Xưởng chế tác nội thất gỗ tự nhiên Mộc Gia An"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0E2118]/95 via-[#132B20]/88 to-[#0E2118]/70"
              aria-hidden="true"
            />

            <div className="relative z-10 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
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
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onExploreCatalog}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B88A44] text-[#0D1B14] text-sm font-semibold hover:bg-[#CDA059] transition-colors cursor-pointer"
                  >
                    <span>Khám phá bộ sưu tập</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onScrollToConsult}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/25 bg-white/5 text-white text-sm font-medium hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    Đặt hẹn tham quan xưởng
                  </button>
                </div>
              </div>

              {/* 3 Glass Metric Tiles */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                {[
                  { value: '18', label: 'Mẫu vân gỗ thật' },
                  { value: '6', label: 'Không gian mẫu' },
                  { value: '100%', label: 'Gỗ tự nhiên FAS' },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-white/[0.08] backdrop-blur-sm border border-white/15 px-3 py-5 text-center"
                  >
                    <strong className="block font-serif text-2xl sm:text-3xl font-bold text-[#E5C285] tabular-nums">
                      {metric.value}
                    </strong>
                    <span className="block text-[11.5px] sm:text-xs text-white/85 mt-1.5 leading-snug">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Golden Guarantees on subtle warm linen grid */}
      <section
        aria-labelledby="guarantees-heading"
        className="linen-grid-bg py-16 lg:py-20 border-y border-[#143326]/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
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
            <button
              type="button"
              onClick={onScrollToConsult}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#143326]/15 text-sm font-medium text-[#143326] hover:border-[#143326] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Nhận hồ sơ năng lực xưởng →</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GUARANTEES.map((item, idx) => {
              const Icon = GUARANTEE_ICONS[idx] ?? Hammer;
              return (
                <div
                  key={item.index}
                  className="bg-white rounded-2xl border border-[#143326]/10 p-6 text-center flex flex-col items-center"
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#F6EFE2] text-[#8A6123] flex items-center justify-center mb-4">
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
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
