import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Compass, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { NguHanhResult, Product } from '../types/store';
import { formatVnd, lookupNguHanh } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface FengShuiAdvisorModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function FengShuiAdvisorModal({
  open,
  onClose,
  onSelectProduct,
}: FengShuiAdvisorModalProps) {
  const [yearInput, setYearInput] = useState('1988');
  const [error, setError] = useState('');
  const [result, setResult] = useState<NguHanhResult | null>(() =>
    lookupNguHanh(1988)
  );

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const parsed = Number.parseInt(yearInput.trim(), 10);
    const lookup = lookupNguHanh(parsed);
    if (!lookup) {
      setError('Vui lòng nhập năm sinh dương lịch hợp lệ từ 1930 đến 2026.');
      return;
    }
    setError('');
    setResult(lookup);
  };

  const recommendedProducts = result
    ? PRODUCTS.filter((p) => result.recommendedProductIds.includes(p.id))
    : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fengshui-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF9F6] w-full max-w-3xl rounded-[24px] overflow-hidden shadow-2xl border border-[#143326]/15 my-auto max-h-[92vh] flex flex-col">
        <div className="px-6 py-4 bg-[#143326] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-[#E3C184]" aria-hidden="true" />
            <h2 id="fengshui-modal-title" className="font-serif text-xl font-bold">
              Tra Cứu Ngũ Hành &amp; Thước Lỗ Ban Theo Năm Sinh
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng công cụ tra cứu hợp mệnh"
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <form
            onSubmit={handleLookup}
            className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
          >
            <div className="flex-1">
              <label
                htmlFor="birth-year-input"
                className="block text-sm font-semibold text-[#14201A] mb-1.5"
              >
                Nhập năm sinh dương lịch của gia chủ
              </label>
              <input
                id="birth-year-input"
                type="number"
                min={1930}
                max={2026}
                value={yearInput}
                onChange={(e) => setYearInput(e.target.value)}
                placeholder="Ví dụ: 1984, 1988, 1992..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#143326]/20 text-sm text-[#1A1E1B] tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-[#143326] text-white text-sm font-semibold hover:bg-[#1E4A38] whitespace-nowrap cursor-pointer"
            >
              Tra cứu hợp mệnh
            </button>
          </form>

          {error && (
            <p role="alert" className="text-xs text-[#9B2C2C] font-medium">
              {error}
            </p>
          )}

          {result && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-white border border-[#B88A44]/35 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#143326]/10">
                  <div>
                    <p className="text-xs text-[#616964]">
                      Năm sinh {result.birthYear} · Tuổi{' '}
                      <strong className="text-[#14201A]">{result.canChi}</strong>
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-[#143326] mt-0.5">
                      Bản mệnh: Mệnh {result.element}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-[#8A6123]">
                    {result.napAm}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6123] mb-1">
                      Dòng gỗ đề xuất
                    </p>
                    <p className="text-[#2E3631] leading-relaxed">
                      {result.woodRecommendation}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6123] mb-1">
                      Bảng màu nội thất hài hòa
                    </p>
                    <p className="text-[#2E3631] leading-relaxed">
                      {result.accentPalette}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6123] mb-1.5">
                    Kích thước cung đỏ Lỗ Ban đẹp nhất
                  </p>
                  <p className="text-sm text-[#143326] font-medium">
                    {result.loBanSizes.join('  ·  ')}
                  </p>
                </div>

                <p className="text-sm text-[#4C544F] leading-relaxed pt-2 border-t border-[#143326]/8">
                  {result.advice}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#14201A] mb-3">
                  Mẫu nội thất tương hợp cho gia chủ Mệnh {result.element}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {recommendedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="rounded-xl bg-white border border-[#143326]/10 overflow-hidden flex flex-col"
                    >
                      <div className="aspect-[4/3] bg-[#EFEBE2]">
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col">
                        <p className="text-xs text-[#616964] mb-1">{product.sku}</p>
                        <h4 className="font-serif text-sm font-bold text-[#14201A] line-clamp-2 mb-2">
                          {product.name}
                        </h4>
                        <p className="text-sm font-bold text-[#143326] tabular-nums mt-auto mb-2.5">
                          {formatVnd(product.basePrice)}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectProduct(product);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#8A6123] hover:text-[#143326] cursor-pointer"
                        >
                          <span>Chọn cỡ &amp; Gỗ</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
