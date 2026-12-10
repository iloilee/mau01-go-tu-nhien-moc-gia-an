import { useEffect } from 'react';
import { ArrowRight, ShieldCheck, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Product } from '../types/store';
import { calculateConfiguredPrice, formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

interface CompareModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemoveProduct: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function CompareModal({
  open,
  products,
  onClose,
  onRemoveProduct,
  onSelectProduct,
}: CompareModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="compare-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs overflow-y-auto"
        >
          <motion.div
            key="compare-modal-panel"
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }
            }
            transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
            className="bg-[#FAF9F6] w-full max-w-5xl rounded-[24px] overflow-hidden shadow-2xl border border-[#143326]/15 my-auto max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 bg-white border-b border-[#143326]/10 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A6123]">
                  Đối chiếu thông số kỹ thuật
                </p>
                <h2
                  id="compare-modal-title"
                  className="font-serif text-xl sm:text-2xl font-bold text-[#14201A]"
                >
                  So Sánh Mẫu Nội Thất ({products.length}/3)
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng so sánh sản phẩm"
                className="w-9 h-9 rounded-full border border-[#143326]/15 flex items-center justify-center text-[#143326] hover:bg-[#143326]/5 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-auto p-6">
              {products.length === 0 ? (
                <div className="text-center py-12">
                  <p className="font-serif text-xl text-[#14201A] mb-2">
                    Chưa có sản phẩm nào trong danh sách so sánh
                  </p>
                  <p className="text-sm text-[#565D58]">
                    Hãy nhấn nút “So sánh” trên tối đa 3 mẫu sản phẩm để đối chiếu kích thước và giá.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {products.map((product) => {
                    const price = calculateConfiguredPrice(
                      product.basePrice,
                      1,
                      0,
                      product.discountPercent
                    );
                    return (
                      <div
                        key={product.id}
                        className="rounded-2xl bg-white border border-[#143326]/12 overflow-hidden flex flex-col"
                      >
                        <div className="relative aspect-[4/3] bg-[#EFEBE2]">
                          <SafeImage
                            src={product.image}
                            alt={product.imageAlt}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => onRemoveProduct(product.id)}
                            aria-label={`Bỏ ${product.name} khỏi so sánh`}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/92 text-[#565D58] hover:text-[#9B2C2C] flex items-center justify-center shadow-sm cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="p-5 flex-1 flex flex-col space-y-4">
                          <div>
                            <p className="text-[11px] text-[#8A6123] font-semibold uppercase tracking-wide">
                              {product.sku} · {product.categoryLabel}
                            </p>
                            <h3 className="font-serif text-lg font-bold text-[#14201A] leading-snug mt-1">
                              {product.name}
                            </h3>
                          </div>

                          <div className="pt-3 border-t border-[#143326]/8">
                            <span className="text-[11px] text-[#616964] block">
                              Giá ưu đãi khởi điểm (-{product.discountPercent}%)
                            </span>
                            <strong className="text-xl font-bold text-[#143326] tabular-nums">
                              {formatVnd(price.finalPrice)}
                            </strong>
                            <span className="ml-2 text-xs text-[#828A84] line-through tabular-nums">
                              {formatVnd(price.originalPrice)}
                            </span>
                          </div>

                          <div className="pt-3 border-t border-[#143326]/8 text-xs space-y-2">
                            <p className="font-semibold text-[#14201A]">
                              Kích thước chuẩn Lỗ Ban:
                            </p>
                            <ul className="space-y-1 text-[#4C544F]">
                              {product.sizes.map((s) => (
                                <li key={s.id}>
                                  <strong className="text-[#143326]">
                                    {s.label}
                                  </strong>{' '}
                                  — {s.loBanNote.split('—')[0].trim()}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-3 border-t border-[#143326]/8 text-xs text-[#4C544F] space-y-1.5">
                            <p>
                              <strong className="text-[#14201A]">Hoàn thiện:</strong>{' '}
                              {product.leadTime}
                            </p>
                            <p className="flex items-center gap-1.5 text-[#143326] font-medium">
                              <ShieldCheck className="w-3.5 h-3.5 text-[#8A6123] shrink-0" />
                              <span>{product.warranty}</span>
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectProduct(product);
                            }}
                            className="mt-auto w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#143326] text-[#FAF9F6] text-xs font-semibold hover:bg-[#1E4A38] transition-colors cursor-pointer"
                          >
                            <span>Chọn cỡ &amp; Gỗ mẫu này</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
