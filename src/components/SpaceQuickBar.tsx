import { Armchair, BedDouble, Compass, LampDesk, UtensilsCrossed } from 'lucide-react';
import type { SpaceCategory } from '../types/store';

interface SpaceQuickBarProps {
  activeCategory: SpaceCategory;
  onSelectCategory: (category: SpaceCategory) => void;
  onOpenAdvisor: () => void;
}

const SPACE_CARDS: {
  id: Exclude<SpaceCategory, 'all'>;
  title: string;
  subtitle: string;
  icon: typeof Armchair;
}[] = [
  {
    id: 'phong-khach',
    title: 'Nội Thất Phòng Khách',
    subtitle: 'Sofa văng & bàn trà nguyên tấm',
    icon: Armchair,
  },
  {
    id: 'phong-an',
    title: 'Nội Thất Phòng Ăn',
    subtitle: 'Bàn ăn sum vầy 6–10 ghế',
    icon: UtensilsCrossed,
  },
  {
    id: 'phong-ngu',
    title: 'Nội Thất Phòng Ngủ',
    subtitle: 'Giường mây đan & tab đồng bộ',
    icon: BedDouble,
  },
  {
    id: 'tu-ke',
    title: 'Tủ & Kệ Kiến Trúc',
    subtitle: 'Console nan sọc & bàn làm việc',
    icon: LampDesk,
  },
];

export function SpaceQuickBar({
  activeCategory,
  onSelectCategory,
  onOpenAdvisor,
}: SpaceQuickBarProps) {
  return (
    <section aria-label="Chọn nhanh theo không gian" className="py-4 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {SPACE_CARDS.map((card) => {
            const Icon = card.icon;
            const isSelected = activeCategory === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCategory(card.id)}
                className={`group rounded-2xl border p-5 text-center flex flex-col items-center transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#143326] shadow-sm -translate-y-0.5'
                    : 'bg-white border-[#143326]/10 hover:border-[#B88A44]/60 hover:-translate-y-0.5'
                }`}
              >
                <span className="w-11 h-11 rounded-xl bg-[#F5EFE3] text-[#143326] flex items-center justify-center mb-3 group-hover:bg-[#143326] group-hover:text-[#FAF9F6] transition-colors duration-150">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <strong className="font-serif text-[16px] font-bold text-[#14201A]">
                  {card.title}
                </strong>
                <span className="text-xs text-[#565D58] mt-1 leading-relaxed">
                  {card.subtitle}
                </span>
              </button>
            );
          })}

          {/* 5th highlight card: Feng Shui & Lỗ Ban interactive lookup */}
          <button
            type="button"
            onClick={onOpenAdvisor}
            className="col-span-2 md:col-span-1 rounded-2xl border border-[#B88A44]/40 bg-[#FAF2E4] hover:bg-[#F5E8D0] p-5 text-center flex flex-col items-center transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="w-11 h-11 rounded-xl bg-white border border-[#B88A44]/30 text-[#8A6123] flex items-center justify-center mb-3">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </span>
            <strong className="font-serif text-[16px] font-bold text-[#7A5318]">
              Tra Cứu Hợp Mệnh
            </strong>
            <span className="text-xs text-[#6B5023] mt-1 leading-relaxed">
              Theo Năm sinh &amp; Lỗ Ban →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
