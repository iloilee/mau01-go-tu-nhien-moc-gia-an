import { Armchair, BedDouble, Compass, LampDesk, UtensilsCrossed } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { SpaceCategory } from '../types/store';
import { SPRING_TAB, StaggerGroup, StaggerItem } from './MotionPrimitives';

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
  const prefersReduced = useReducedMotion();

  return (
    <section aria-label="Chọn nhanh theo không gian" className="py-4 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerGroup
          stagger={0.06}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5"
        >
          {SPACE_CARDS.map((card) => {
            const Icon = card.icon;
            const isSelected = activeCategory === card.id;
            return (
              <StaggerItem key={card.id} className="flex">
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  onClick={() => onSelectCategory(card.id)}
                  className={`relative w-full group rounded-2xl border p-5 text-center flex flex-col items-center transition-colors duration-200 cursor-pointer overflow-hidden ${
                    isSelected
                      ? 'bg-white border-[#143326] shadow-[0_14px_30px_-18px_rgba(20,51,38,0.3)]'
                      : 'bg-white border-[#143326]/10 hover:border-[#B88A44]/65 hover:shadow-[0_14px_30px_-18px_rgba(20,51,38,0.2)]'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#143326] text-[#E3C184]'
                        : 'bg-[#F5EFE3] text-[#143326] group-hover:bg-[#143326] group-hover:text-[#FAF9F6] group-hover:scale-105'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <strong className="font-serif text-[16px] font-bold text-[#14201A]">
                    {card.title}
                  </strong>
                  <span className="text-xs text-[#565D58] mt-1 leading-relaxed">
                    {card.subtitle}
                  </span>

                  {isSelected && (
                    <motion.span
                      layoutId="space-quick-active"
                      transition={SPRING_TAB}
                      className="absolute inset-x-6 bottom-0 h-[3px] rounded-t-full bg-[#B88A44]"
                    />
                  )}
                </motion.button>
              </StaggerItem>
            );
          })}

          {/* 5th highlight card: Feng Shui & Lỗ Ban interactive lookup */}
          <StaggerItem className="col-span-2 md:col-span-1 flex">
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { y: -4 }}
              whileTap={prefersReduced ? undefined : { scale: 0.985 }}
              onClick={onOpenAdvisor}
              className="group w-full rounded-2xl border border-[#B88A44]/45 bg-gradient-to-b from-[#FBF4E7] to-[#F5E8D0] hover:border-[#B88A44] hover:shadow-[0_14px_30px_-18px_rgba(138,97,35,0.35)] p-5 text-center flex flex-col items-center transition-colors duration-200 cursor-pointer"
            >
              <span className="w-11 h-11 rounded-xl bg-white border border-[#B88A44]/35 text-[#8A6123] flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105">
                <Compass
                  className="w-5 h-5 transition-transform duration-500 ease-out group-hover:rotate-45"
                  aria-hidden="true"
                />
              </span>
              <strong className="font-serif text-[16px] font-bold text-[#7A5318]">
                Tra Cứu Hợp Mệnh
              </strong>
              <span className="text-xs text-[#6B5023] mt-1 leading-relaxed">
                Theo Năm sinh &amp; Lỗ Ban →
              </span>
            </motion.button>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
