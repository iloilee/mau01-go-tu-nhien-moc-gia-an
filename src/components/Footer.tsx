import type { SpaceCategory } from '../types/store';
import { Reveal } from './MotionPrimitives';

interface FooterProps {
  onSelectCategory: (category: SpaceCategory) => void;
  onOpenAdvisor: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export function Footer({
  onSelectCategory,
  onOpenAdvisor,
  onScrollToSection,
}: FooterProps) {
  return (
    <footer className="bg-[#0F241B] text-white pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Consultation CTA Banner inside footer */}
        <Reveal>
          <div className="rounded-2xl bg-white/[0.06] border border-white/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
            <div>
              <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-white mb-1.5">
                Cần kiến trúc sư tư vấn đo đạc &amp; phối cảnh 3D miễn phí?
              </h3>
              <p className="text-sm text-white/75 max-w-2xl">
                Gửi ảnh phòng khách, phòng ăn hoặc năm sinh gia chủ — Mộc Gia An
                gửi bản phối cảnh tỷ lệ chuẩn Lỗ Ban trong 15 phút.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:0982688996"
                className="cta-sheen px-6 py-3 rounded-full bg-[#B88A44] text-[#0D1B14] text-sm font-semibold hover:bg-[#CDA059] transition-colors whitespace-nowrap"
              >
                Gọi 0982 688 996
              </a>
              <button
                type="button"
                onClick={() => onScrollToSection('tu-van-3d')}
                className="px-6 py-3 rounded-full border border-white/25 bg-white/5 text-white text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
              >
                Gửi yêu cầu trực tuyến
              </button>
            </div>
          </div>
        </Reveal>

        {/* 4-column structured footer links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="w-9 h-9 rounded-lg bg-[#143326] border border-[#B88A44]/60 flex items-center justify-center text-[#E3C184] font-serif text-sm font-semibold"
                aria-hidden="true"
              >
                MG
              </span>
              <span className="font-serif text-xl font-bold text-white">
                Mộc Gia An
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Xưởng thiết kế và chế tác nội thất gỗ tự nhiên thủ công 100% — kết
              hợp kỹ nghệ mộng truyền thống và thẩm mỹ kiến trúc đương đại cho
              không gian sống Việt.
            </p>
            <p className="text-xs text-[#E3C184] tracking-wide">
              ✦ 100% Gỗ FAS · Bảo hành 15 năm · Giao lắp toàn quốc
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Không Gian Sống
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {[
                { id: 'phong-khach' as const, label: 'Nội thất Phòng Khách' },
                { id: 'phong-an' as const, label: 'Nội thất Phòng Ăn' },
                { id: 'phong-ngu' as const, label: 'Nội thất Phòng Ngủ' },
                { id: 'tu-ke' as const, label: 'Tủ & Kệ Kiến Trúc' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.id)}
                    className="hover:text-[#E3C184] hover:translate-x-1 transition-all duration-150 cursor-pointer inline-block"
                  >
                    › {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Dịch Vụ &amp; Hỗ Trợ
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={onOpenAdvisor}
                  className="hover:text-[#E3C184] hover:translate-x-1 transition-all duration-150 cursor-pointer inline-block"
                >
                  › Tra cứu Hợp Mệnh &amp; Thước Lỗ Ban
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('tu-van-3d')}
                  className="hover:text-[#E3C184] hover:translate-x-1 transition-all duration-150 cursor-pointer inline-block"
                >
                  › Phối cảnh 3D không gian miễn phí
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('cong-trinh')}
                  className="hover:text-[#E3C184] hover:translate-x-1 transition-all duration-150 cursor-pointer inline-block"
                >
                  › Công trình thực tế &amp; Đánh giá
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('cam-nang')}
                  className="hover:text-[#E3C184] hover:translate-x-1 transition-all duration-150 cursor-pointer inline-block"
                >
                  › Cẩm nang chọn gỗ &amp; bảo quản
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Kết Nối Xưởng Mộc
            </h4>
            <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-2.5 text-sm">
              <div>
                <span className="block text-xs text-white/60">
                  Hotline / Zalo Tư vấn
                </span>
                <a
                  href="tel:0982688996"
                  className="font-semibold text-[#E3C184] tabular-nums hover:underline"
                >
                  0982 688 996
                </a>
              </div>
              <div>
                <span className="block text-xs text-white/60">
                  Email Báo giá &amp; KTS
                </span>
                <a
                  href="mailto:lienhe@mocgiaan.vn"
                  className="text-white/90 hover:text-[#E3C184] transition-colors"
                >
                  lienhe@mocgiaan.vn
                </a>
              </div>
              <div>
                <span className="block text-xs text-white/60">
                  Xưởng &amp; Phòng Trưng Bày
                </span>
                <p className="text-white/85 text-xs leading-relaxed">
                  Làng nghề Chàng Sơn, Thạch Thất, Hà Nội · Showroom Quận 2,
                  TP.HCM
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© 2026 Mộc Gia An — Nội Thất Gỗ Tự Nhiên Thủ Công. Bảo lưu mọi quyền.</p>
          <p>Giờ mở cửa: 08:00 – 21:00 (Tất cả các ngày trong tuần)</p>
        </div>
      </div>
    </footer>
  );
}
