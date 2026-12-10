import { useState } from 'react';
import { ArrowRight, Check, Scale, Search, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Product, SpaceCategory } from '../types/store';
import { calculateConfiguredPrice, formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';
import {
  EASE_ARCHITECTURAL,
  EditorialTextReveal,
  GoldHairline,
  Reveal,
  SPRING_TAB,
} from './MotionPrimitives';

interface ProductCatalogSectionProps {
  products: Product[];
  activeCategory: SpaceCategory;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
  compareIds: string[];
  onCategoryChange: (category: SpaceCategory) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (value: 'featured' | 'price-asc' | 'price-desc') => void;
  onSelectProduct: (product: Product, initialWoodId?: string) => void;
  onToggleCompare: (productId: string) => void;
}

const FILTER_TABS: { id: SpaceCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'phong-khach', label: 'Phòng Khách' },
  { id: 'phong-an', label: 'Phòng Ăn' },
  { id: 'phong-ngu', label: 'Phòng Ngủ' },
  { id: 'tu-ke', label: 'Tủ & Kệ' },
];

export function ProductCatalogSection({
  products,
  activeCategory,
  searchQuery,
  sortBy,
  compareIds,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onToggleCompare,
}: ProductCatalogSectionProps) {
  const prefersReduced = useReducedMotion();
  const [cardWoodMap, setCardWoodMap] = useState<Record<string, string>>({});

  return (
    <section
      id="san-pham"
      aria-labelledby="catalog-heading"
      className="scroll-mt-20 py-12 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <Reveal className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8A6123] mb-2">
                ★ Được gia chủ &amp; kiến trúc sư tin chọn
              </p>
              <EditorialTextReveal>
                <h2
                  id="catalog-heading"
                  className="font-serif text-3xl sm:text-4xl font-bold text-[#14201A] tracking-tight"
                >
                  Sản Phẩm Bán Chạy Nhất
                </h2>
              </EditorialTextReveal>
              <p className="text-[15px] text-[#565D58] mt-2 max-w-2xl">
                Giá niêm yết công khai minh bạch theo kích thước chuẩn Lỗ Ban và dòng
                gỗ tự nhiên nhập khẩu, nhận đặt đóng may đo riêng tại xưởng.
              </p>
            </div>

            <div className="text-sm text-[#565D58] tabular-nums">
              Hiển thị{' '}
              <strong className="text-[#143326]">{products.length}</strong> mẫu thiết kế
            </div>
          </div>
          <GoldHairline className="mt-5" />
        </Reveal>

        {/* Interactive filter bar: gliding segmented tabs + search + sort */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#143326]/10">
          <div
            role="tablist"
            aria-label="Lọc theo không gian"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFEBE2]"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'text-[#FAF9F6]'
                      : 'text-[#3D4641] hover:text-[#143326]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-active-tab"
                      transition={SPRING_TAB}
                      className="absolute inset-0 rounded-lg bg-[#143326] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#6B736E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="catalog-search" className="sr-only">
                Tìm kiếm mẫu nội thất theo tên hoặc mã sản phẩm
              </label>
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm tên mẫu, mã MGA..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#143326]/15 text-sm text-[#1A1E1B] placeholder:text-[#7A827D] focus:border-[#143326] transition-colors"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal
                className="w-4 h-4 text-[#6B736E] absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="catalog-sort" className="sr-only">
                Sắp xếp sản phẩm
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) =>
                  onSortChange(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                className="w-full sm:w-auto pl-9 pr-8 py-2.5 rounded-xl bg-white border border-[#143326]/15 text-sm text-[#1A1E1B] cursor-pointer transition-colors hover:border-[#143326]/40"
              >
                <option value="featured">Nổi bật nhất</option>
                <option value="price-asc">Giá thấp đến cao</option>
                <option value="price-desc">Giá cao đến thấp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid with fluid reflow & live wood swatch preview */}
        {products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
            className="rounded-2xl border border-[#143326]/10 bg-white p-12 text-center"
          >
            <p className="font-serif text-xl font-semibold text-[#14201A] mb-2">
              Không tìm thấy mẫu nội thất phù hợp
            </p>
            <p className="text-sm text-[#565D58] mb-5">
              Thử đổi từ khóa tìm kiếm hoặc chọn lại toàn bộ danh mục không gian.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
              }}
              className="px-5 py-2.5 rounded-full bg-[#143326] text-[#FAF9F6] text-sm font-medium hover:bg-[#1D4735] cursor-pointer"
            >
              Xem toàn bộ bộ sưu tập
            </button>
          </motion.div>
        ) : (
          <motion.div
            layout={!prefersReduced}
            data-testid="product-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {products.map((product, index) => {
                const selectedWoodId =
                  cardWoodMap[product.id] ?? product.woods[0]?.id ?? '';
                const selectedWood =
                  product.woods.find((w) => w.id === selectedWoodId) ??
                  product.woods[0];
                const pricing = calculateConfiguredPrice(
                  product.basePrice,
                  1,
                  selectedWood?.surcharge ?? 0,
                  product.discountPercent
                );

                const isCompared = compareIds.includes(product.id);
                const compareFull = !isCompared && compareIds.length >= 3;

                return (
                  <motion.article
                    key={product.id}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.05, 0.2),
                      ease: EASE_ARCHITECTURAL,
                    }}
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    className="group bg-white rounded-2xl border border-[#143326]/10 hover:border-[#B88A44]/50 overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(20,51,38,0.28)]"
                  >
                    {/* Uniform 4:3 Image Frame with quiet hover reveal */}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, selectedWood?.id)}
                      aria-label={`Xem chi tiết và chọn kích thước ${product.name}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE2] block text-left cursor-pointer"
                    >
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D1E16]/75 via-[#0D1E16]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between px-4 pb-3"
                        aria-hidden="true"
                      >
                        <span className="text-xs font-medium text-[#F6E4C0] translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          Tùy chỉnh kích thước Lỗ Ban &amp; gỗ
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F6E4C0] -translate-x-1 group-hover:translate-x-0 transition-transform duration-300" />
                      </div>
                    </button>

                    {/* Card content with consistent field order */}
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#616964] mb-2">
                        <span className="truncate">
                          Mã:{' '}
                          <strong className="text-[#14201A] font-semibold">
                            {product.sku}
                          </strong>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{product.categoryLabel}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleCompare(product.id)}
                          disabled={compareFull}
                          aria-pressed={isCompared}
                          data-testid={`compare-toggle-${product.id}`}
                          title={
                            compareFull
                              ? 'Chỉ so sánh tối đa 3 mẫu cùng lúc'
                              : isCompared
                                ? 'Bỏ khỏi danh sách so sánh'
                                : 'Thêm vào so sánh thông số'
                          }
                          className={`inline-flex items-center gap-1 text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            isCompared
                              ? 'text-[#143326]'
                              : 'text-[#6B736E] hover:text-[#8A6123]'
                          }`}
                        >
                          {isCompared ? (
                            <Check className="w-3.5 h-3.5 text-[#8A6123]" aria-hidden="true" />
                          ) : (
                            <Scale className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{isCompared ? 'Đã chọn so sánh' : 'So sánh'}</span>
                        </button>
                      </div>

                      <h3 className="font-serif text-[19px] leading-snug font-bold text-[#14201A] mb-3.5 line-clamp-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product, selectedWood?.id)}
                          className="text-left hover:text-[#8A6123] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      {/* Interactive inline wood swatch preview */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div
                          className="flex items-center gap-2"
                          role="group"
                          aria-label={`Chọn nhanh chất liệu gỗ cho ${product.name}`}
                        >
                          {product.woods.map((wood) => {
                            const activeWood = wood.id === selectedWood?.id;
                            return (
                              <button
                                key={wood.id}
                                type="button"
                                onClick={() =>
                                  setCardWoodMap((prev) => ({
                                    ...prev,
                                    [product.id]: wood.id,
                                  }))
                                }
                                title={wood.name}
                                aria-label={`Xem giá ${wood.name} cho ${product.sku}`}
                                aria-pressed={activeWood}
                                className={`w-6 h-6 rounded-full border transition-transform duration-150 flex items-center justify-center cursor-pointer ${
                                  activeWood
                                    ? 'border-[#143326] ring-2 ring-[#B88A44]/60 scale-110'
                                    : 'border-black/15 hover:scale-105'
                                }`}
                              >
                                <span
                                  className="w-4 h-4 rounded-full block"
                                  style={{ backgroundColor: wood.swatchHex }}
                                  aria-hidden="true"
                                />
                              </button>
                            );
                          })}
                        </div>
                        <span className="text-[11.5px] text-[#616964] truncate">
                          {selectedWood?.name.replace(' (Loại 1)', '')}
                        </span>
                      </div>

                      <div className="mt-auto pt-4 border-t border-[#143326]/8 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#6A726D] mb-0.5">
                            Giá ưu đãi từ{' '}
                            <span className="font-semibold text-[#9B2C2C]">
                              -{product.discountPercent}%
                            </span>
                          </p>
                          <motion.p
                            key={`${product.id}-${pricing.finalPrice}`}
                            initial={prefersReduced ? false : { opacity: 0.45, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                            className="text-[19px] font-bold text-[#14201A] tabular-nums leading-tight"
                          >
                            {formatVnd(pricing.finalPrice)}
                          </motion.p>
                          <p className="text-xs text-[#7E8680] line-through tabular-nums mt-0.5">
                            {formatVnd(pricing.originalPrice)}
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                          onClick={() => onSelectProduct(product, selectedWood?.id)}
                          className="cta-sheen px-4 py-2.5 rounded-full bg-[#143326] text-[#FAF9F6] text-xs font-semibold hover:bg-[#1E4A38] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Chọn cỡ &amp; Gỗ
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
