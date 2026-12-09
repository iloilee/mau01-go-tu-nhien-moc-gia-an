import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface DualSpotlightSectionProps {
  onOpenAdvisor: () => void;
  onScrollToConsult: () => void;
}

export function DualSpotlightSection({
  onOpenAdvisor,
  onScrollToConsult,
}: DualSpotlightSectionProps) {
  return (
    <section
      aria-label="Điểm nhấn dịch vụ và phong thủy"
      className="py-6 lg:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Feng Shui & Lỗ Ban */}
          <div className="relative rounded-[22px] overflow-hidden min-h-[280px] flex flex-col justify-end p-7 sm:p-8 bg-[#12261D]">
            <SafeImage
              src={ASSETS.console}
              alt="Nội thất gỗ tự nhiên hợp mệnh gia chủ chuẩn thước Lỗ Ban"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0C1D15]/95 via-[#0F241B]/75 to-[#0F241B]/30"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-lg">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E3C184] mb-2">
                Phong thủy đại cát
              </p>
              <h3 className="font-serif text-2xl sm:text-[28px] font-bold text-white leading-snug mb-2.5">
                Nội Thất Hợp Mệnh Gia Chủ — Khai Thông Vượng Khí
              </h3>
              <p className="text-sm text-white/85 leading-relaxed mb-5">
                Tra cứu dòng gỗ, sắc độ hoàn thiện và kích thước cung đỏ Lỗ Ban
                chuẩn ngũ hành Kim – Mộc – Thủy – Hỏa – Thổ theo năm sinh.
              </p>
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E3C184] hover:text-white transition-colors cursor-pointer"
              >
                <span>Tra cứu hợp mệnh ngay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Card 2: Bespoke 1:1 Workshop */}
          <div className="relative rounded-[22px] overflow-hidden min-h-[280px] flex flex-col justify-end p-7 sm:p-8 bg-[#12261D]">
            <SafeImage
              src={ASSETS.workshop}
              alt="Chế tác nội thất gỗ nguyên tấm theo yêu cầu tại xưởng Mộc Gia An"
              className="absolute inset-0 w-full h-full object-cover opacity-45"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0C1D15]/95 via-[#0F241B]/75 to-[#0F241B]/30"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-lg">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E3C184] mb-2">
                Chế tác riêng 1:1 tại xưởng
              </p>
              <h3 className="font-serif text-2xl sm:text-[28px] font-bold text-white leading-snug mb-2.5">
                Đặt Đóng May Đo Khổ Lớn Chuẩn Thước Lỗ Ban
              </h3>
              <p className="text-sm text-white/85 leading-relaxed mb-5">
                Tùy chỉnh kích thước vừa khít mặt bằng căn hộ hay biệt thự, chọn
                18 mẫu vân gỗ thật và kiểm tra phần mộc trực tiếp trước khi sơn.
              </p>
              <button
                type="button"
                onClick={onScrollToConsult}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#E3C184] hover:text-white transition-colors cursor-pointer"
              >
                <span>Tìm hiểu dịch vụ đặt đóng riêng</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
