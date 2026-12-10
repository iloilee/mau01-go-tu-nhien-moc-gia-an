import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CartItem, Product } from '../types/store';
import { calculateConfiguredPrice, formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

interface ProductConfigModalProps {
  product: Product | null;
  initialWoodId?: string;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export function ProductConfigModal({
  product,
  initialWoodId,
  onClose,
  onAddToCart,
}: ProductConfigModalProps) {
  const prefersReduced = useReducedMotion();
  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [selectedWoodId, setSelectedWoodId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!product) return;
    setSelectedSizeId(product.sizes[0]?.id ?? '');
    const matchingWood = product.woods.find((w) => w.id === initialWoodId);
    setSelectedWoodId(matchingWood?.id ?? product.woods[0]?.id ?? '');
    setQuantity(1);
  }, [product, initialWoodId]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  const selectedSize = product
    ? product.sizes.find((s) => s.id === selectedSizeId) ?? product.sizes[0]
    : null;
  const selectedWood = product
    ? product.woods.find((w) => w.id === selectedWoodId) ?? product.woods[0]
    : null;

  const pricing =
    product && selectedSize && selectedWood
      ? calculateConfiguredPrice(
          product.basePrice,
          selectedSize.priceMultiplier,
          selectedWood.surcharge,
          product.discountPercent
        )
      : null;

  const handleConfirmAdd = () => {
    if (!product || !selectedSize || !selectedWood || !pricing) return;
    onAddToCart({
      key: `${product.id}::${selectedSize.id}::${selectedWood.id}`,
      productId: product.id,
      sku: product.sku,
      name: product.name,
      image: product.image,
      sizeLabel: selectedSize.label,
      woodName: selectedWood.name,
      unitPrice: pricing.finalPrice,
      originalUnitPrice: pricing.originalPrice,
      quantity,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {product && selectedSize && selectedWood && pricing && (
        <motion.div
          key="config-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="config-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="config-modal-panel"
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }
            }
            transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
            className="bg-[#FAF9F6] w-full max-w-4xl rounded-[24px] overflow-hidden shadow-2xl border border-[#143326]/15 my-auto max-h-[92vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#143326]/10 flex items-center justify-between gap-4 bg-white">
              <div className="text-xs text-[#616964]">
                Mã sản phẩm:{' '}
                <strong className="text-[#14201A] font-semibold">
                  {product.sku}
                </strong>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{product.categoryLabel}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng chọn kích thước và chất liệu gỗ"
                className="w-9 h-9 rounded-full border border-[#143326]/15 flex items-center justify-center text-[#143326] hover:bg-[#143326]/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              {/* Left image + key specs */}
              <div className="lg:col-span-5 space-y-4">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFEBE2] border border-[#143326]/10">
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-sm text-[#4C544F] leading-relaxed">
                  {product.summary}
                </p>

                <div className="rounded-xl bg-white border border-[#143326]/10 p-4 space-y-2 text-xs text-[#4C544F]">
                  <p className="flex items-center gap-2 text-[#143326] font-semibold">
                    <ShieldCheck
                      className="w-4 h-4 text-[#8A6123] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{product.warranty}</span>
                  </p>
                  <p>Thời gian chế tác: {product.leadTime}</p>
                  <p>Nghiệm thu phần gỗ mộc trước khi lau dầu hoàn thiện.</p>
                </div>
              </div>

              {/* Right contiguous purchase/configurator module */}
              <div className="lg:col-span-7 flex flex-col">
                <h2
                  id="config-modal-title"
                  className="font-serif text-2xl font-bold text-[#14201A] leading-snug mb-3"
                >
                  {product.name}
                </h2>

                {/* Animated Live Price Display */}
                <div className="rounded-2xl bg-white border border-[#143326]/10 p-4 mb-5 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs text-[#616964] block mb-0.5">
                      Đơn giá theo cấu hình đã chọn (-{product.discountPercent}%)
                    </span>
                    <motion.span
                      key={pricing.finalPrice}
                      initial={prefersReduced ? false : { opacity: 0.4, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: EASE_ARCHITECTURAL }}
                      data-testid="config-live-price"
                      className="inline-block text-2xl font-bold text-[#143326] tabular-nums"
                    >
                      {formatVnd(pricing.finalPrice)}
                    </motion.span>
                    <span className="ml-2.5 text-sm text-[#828A84] line-through tabular-nums">
                      {formatVnd(pricing.originalPrice)}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#8A6123] tabular-nums">
                    Tiết kiệm {formatVnd(pricing.savings)}
                  </span>
                </div>

                {/* Step 1: Size Selector (Lỗ Ban) */}
                <div className="mb-5">
                  <p className="text-sm font-semibold text-[#14201A] mb-2">
                    1. Chọn kích thước chuẩn Lỗ Ban
                  </p>
                  <div className="space-y-2">
                    {product.sizes.map((size) => {
                      const active = size.id === selectedSize.id;
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => setSelectedSizeId(size.id)}
                          aria-pressed={active}
                          className={`w-full text-left rounded-xl border p-3 cursor-pointer flex items-start justify-between gap-3 transition-all duration-150 ${
                            active
                              ? 'bg-[#EEF4F0] border-[#143326] ring-1 ring-[#143326]'
                              : 'bg-white border-[#D6D9D5] hover:border-[#143326]/45'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-semibold text-[#14201A]">
                              {size.label}
                            </span>
                            <span className="block text-xs text-[#565D58] mt-0.5">
                              {size.dimensions} ·{' '}
                              <span className="text-[#8A6123] font-medium">
                                {size.loBanNote}
                              </span>
                            </span>
                          </div>
                          {active && (
                            <Check
                              className="w-4 h-4 text-[#143326] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Wood Species Selector */}
                <div>
                  <p className="text-sm font-semibold text-[#14201A] mb-2">
                    2. Chọn chất liệu gỗ tự nhiên
                  </p>
                  <div className="space-y-2">
                    {product.woods.map((wood) => {
                      const active = wood.id === selectedWood.id;
                      return (
                        <button
                          key={wood.id}
                          type="button"
                          onClick={() => setSelectedWoodId(wood.id)}
                          aria-pressed={active}
                          className={`w-full text-left rounded-xl border p-3 cursor-pointer flex items-center justify-between gap-3 transition-all duration-150 ${
                            active
                              ? 'bg-[#EEF4F0] border-[#143326] ring-1 ring-[#143326]'
                              : 'bg-white border-[#D6D9D5] hover:border-[#143326]/45'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="w-7 h-7 rounded-lg border border-black/15 shrink-0 shadow-xs"
                              style={{ backgroundColor: wood.swatchHex }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <span className="block text-sm font-semibold text-[#14201A] truncate">
                                {wood.name}
                              </span>
                              <span className="block text-xs text-[#616964] truncate">
                                {wood.origin}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-semibold text-[#143326] tabular-nums whitespace-nowrap">
                              {wood.surcharge === 0
                                ? 'Tiêu chuẩn'
                                : wood.surcharge > 0
                                  ? `+${formatVnd(wood.surcharge)}`
                                  : formatVnd(wood.surcharge)}
                            </span>
                            {active && (
                              <Check
                                className="w-4 h-4 text-[#143326] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Modal Footer: always visible primary CTA */}
            <div className="px-6 py-4 bg-white border-t border-[#143326]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <div className="inline-flex items-center justify-between rounded-full border border-[#143326]/20 bg-[#FAF9F6] px-2 py-1 sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#143326] hover:bg-[#143326]/8 cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-sm font-semibold text-[#14201A] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Tăng số lượng"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#143326] hover:bg-[#143326]/8 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                onClick={handleConfirmAdd}
                className="cta-sheen flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#143326] text-[#FAF9F6] text-sm font-semibold hover:bg-[#1E4A38] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>
                  Thêm vào giỏ báo giá · {formatVnd(pricing.finalPrice * quantity)}
                </span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
