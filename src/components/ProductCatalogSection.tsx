import { Search, SlidersHorizontal } from 'lucide-react';
import type { Product, SpaceCategory } from '../types/store';
import { calculateConfiguredPrice, formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface ProductCatalogSectionProps {
  products: Product[];
  activeCategory: SpaceCategory;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc';
  onCategoryChange: (category: SpaceCategory) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (value: 'featured' | 'price-asc' | 'price-desc') => void;
  onSelectProduct: (product: Product) => void;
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
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
}: ProductCatalogSectionProps) {
  return (
    <section
      id="san-pham"
      aria-labelledby="catalog-heading"
      className="scroll-mt-20 py-12 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8A6123] mb-2">
              ★ Được gia chủ &amp; kiến trúc sư tin chọn
            </p>
            <h2
              id="catalog-heading"
              className="font-serif text-3xl sm:text-4xl font-bold text-[#14201A] tracking-tight"
            >
              Sản Phẩm Bán Chạy Nhất
            </h2>
            <p className="text-[15px] text-[#565D58] mt-2 max-w-2xl">
              Giá niêm yết công khai minh bạch theo kích thước chuẩn Lỗ Ban và dòng
              gỗ tự nhiên nhập khẩu, nhận đặt đóng may đo riêng tại xưởng.
            </p>
          </div>

          <div className="text-sm text-[#565D58] tabular-nums">
            Hiển thị <strong className="text-[#143326]">{products.length}</strong> mẫu thiết kế
          </div>
        </div>

        {/* Interactive filter bar: segmented category tabs + search + sort */}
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
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#143326] text-[#FAF9F6] shadow-xs'
                      : 'text-[#3D4641] hover:text-[#143326]'
                  }`}
                >
                  {tab.label}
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
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#143326]/15 text-sm text-[#1A1E1B] placeholder:text-[#7A827D] focus:border-[#143326]"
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
                className="w-full sm:w-auto pl-9 pr-8 py-2.5 rounded-xl bg-white border border-[#143326]/15 text-sm text-[#1A1E1B] cursor-pointer"
              >
                <option value="featured">Nổi bật nhất</option>
                <option value="price-asc">Giá thấp đến cao</option>
                <option value="price-desc">Giá cao đến thấp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="rounded-2xl border border-[#143326]/10 bg-white p-12 text-center">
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
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {products.map((product) => {
              const pricing = calculateConfiguredPrice(
                product.basePrice,
                1,
                0,
                product.discountPercent
              );
              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-[#143326]/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Uniform 4:3 Image Frame */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`Xem chi tiết và chọn kích thước ${product.name}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE2] block text-left cursor-pointer"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Card content with consistent field order */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#616964] mb-2">
                      <span>
                        Mã: <strong className="text-[#14201A] font-semibold">{product.sku}</strong>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span> {product.categoryLabel}</span>
                      </span>
                      <span className="truncate">{product.craftLabel}</span>
                    </div>

                    <h3 className="font-serif text-[19px] leading-snug font-bold text-[#14201A] mb-4 line-clamp-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#8A6123] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <div className="mt-auto pt-4 border-t border-[#143326]/8 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#6A726D] mb-0.5">
                          Giá ưu đãi từ{' '}
                          <span className="font-semibold text-[#9B2C2C]">
                            -{product.discountPercent}%
                          </span>
                        </p>
                        <p className="text-[19px] font-bold text-[#14201A] tabular-nums leading-tight">
                          {formatVnd(pricing.finalPrice)}
                        </p>
                        <p className="text-xs text-[#7E8680] line-through tabular-nums mt-0.5">
                          {formatVnd(pricing.originalPrice)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="px-4 py-2.5 rounded-full bg-[#143326] text-[#FAF9F6] text-xs font-semibold hover:bg-[#1E4A38] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Chọn cỡ &amp; Gỗ
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
