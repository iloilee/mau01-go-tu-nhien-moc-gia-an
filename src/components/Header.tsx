import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { resolveActiveSection } from '../utils/storeLogic';
import {
  EASE_ARCHITECTURAL,
  SPRING_TAB,
  ScrollProgressBar,
} from './MotionPrimitives';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdvisor: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Trang chủ' },
  { id: 'san-pham', label: 'Sản phẩm' },
  { id: 'tu-van-3d', label: 'Phối cảnh 3D' },
  { id: 'cong-trinh', label: 'Công trình' },
  { id: 'cam-nang', label: 'Cẩm nang' },
];

export function Header({
  cartCount,
  onOpenCart,
  onOpenAdvisor,
  onScrollToSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.offsetTop : Number.POSITIVE_INFINITY,
        };
      });
      setActiveNav(resolveActiveSection(offsets, y, 160));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F6]/92 backdrop-blur-lg shadow-[0_8px_28px_-14px_rgba(20,51,38,0.18)] border-b border-[#143326]/12'
          : 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#143326]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark (single line, clean geometric emblem) */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          aria-label="Mộc Gia An — Trang chủ"
        >
          <span
            className="w-9 h-9 rounded-lg bg-[#143326] border border-[#B88A44]/55 flex items-center justify-center text-[#E3C184] font-serif text-sm font-semibold tracking-wider shrink-0 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:border-[#E3C184]"
            aria-hidden="true"
          >
            MG
          </span>
          <span className="font-serif text-xl font-bold tracking-tight text-[#143326] whitespace-nowrap transition-colors duration-200 group-hover:text-[#0E2219]">
            Mộc Gia An
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links with gliding gold underline */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#3E4540]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#143326] font-semibold'
                    : 'hover:text-[#143326]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-nav-indicator"
                    transition={SPRING_TAB}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#B88A44]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quote Bag + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCart}
            aria-label={`Giỏ báo giá (${cartCount} sản phẩm)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#143326]/15 bg-white text-[#143326] hover:border-[#B88A44]/70 hover:shadow-xs transition-colors duration-200 shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <motion.span
              key={cartCount}
              initial={{ scale: 0.65, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
              data-testid="header-cart-count"
              className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#143326] text-[#FAF9F6] text-[11px] font-semibold tabular-nums flex items-center justify-center"
            >
              {cartCount}
            </motion.span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleNavClick('tu-van-3d')}
            className="cta-sheen hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#143326] text-[#FAF9F6] text-sm font-medium hover:bg-[#1D4735] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tư vấn thiết kế
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#143326]/15 bg-white text-[#143326] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle gold scroll reading progress hairline */}
      <ScrollProgressBar />

      {/* Animated mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
            className="lg:hidden border-t border-[#143326]/10 bg-[#FAF9F6] px-4 py-4 space-y-1.5 shadow-lg"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`block py-2.5 px-3 rounded-lg text-[15px] font-medium transition-colors ${
                  activeNav === item.id
                    ? 'bg-[#143326]/8 text-[#143326] font-semibold'
                    : 'text-[#143326] hover:bg-[#143326]/5'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdvisor();
              }}
              className="w-full text-left py-2.5 px-3 rounded-lg text-[15px] font-medium text-[#8A6123] hover:bg-[#B88A44]/10 cursor-pointer"
            >
              Tra cứu Lỗ Ban &amp; Hợp Mệnh
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleNavClick('tu-van-3d')}
                className="w-full py-3 rounded-full bg-[#143326] text-[#FAF9F6] text-sm font-medium cursor-pointer"
              >
                Nhận phối cảnh 3D miễn phí
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
