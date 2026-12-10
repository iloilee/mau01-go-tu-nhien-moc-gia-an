import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CartItem, QuoteOrderReceipt } from '../types/store';
import {
  calculateCartTotals,
  formatVnd,
  validateVietnamesePhone,
} from '../utils/storeLogic';
import { SafeImage } from './SafeImage';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckoutComplete: (receipt: QuoteOrderReceipt) => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckoutComplete,
}: CartDrawerProps) {
  const prefersReduced = useReducedMotion();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<QuoteOrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const totals = calculateCartTotals(items);

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || customerName.trim().length < 2) {
      setFormError('Vui lòng nhập họ tên người nhận báo giá.');
      return;
    }
    if (!validateVietnamesePhone(phone)) {
      setFormError('Vui lòng nhập số điện thoại hợp lệ (10 số).');
      return;
    }
    if (!address.trim()) {
      setFormError('Vui lòng nhập địa chỉ giao lắp hoặc tỉnh/thành phố.');
      return;
    }

    setFormError('');
    const newReceipt: QuoteOrderReceipt = {
      orderCode: `MGA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      subtotal: totals.subtotal,
      itemCount: totals.totalItems,
      createdAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setReceipt(newReceipt);
    onCheckoutComplete(newReceipt);
    setCustomerName('');
    setPhone('');
    setAddress('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cart-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="cart-drawer-panel"
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.32, ease: EASE_ARCHITECTURAL }}
            className="w-full max-w-md bg-[#FAF9F6] h-full flex flex-col shadow-2xl border-l border-[#143326]/15"
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 bg-white border-b border-[#143326]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#143326]" aria-hidden="true" />
                <h2
                  id="cart-drawer-title"
                  className="font-serif text-xl font-bold text-[#14201A]"
                >
                  Giỏ Báo Giá ({totals.totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng giỏ báo giá"
                className="w-9 h-9 rounded-full border border-[#143326]/15 flex items-center justify-center text-[#143326] hover:bg-[#143326]/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {receipt ? (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.36, ease: EASE_ARCHITECTURAL }}
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-white border border-[#143326]/15 p-6 text-center space-y-3"
                >
                  <CheckCircle2
                    className="w-11 h-11 text-[#143326] mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-xl font-bold text-[#143326]">
                    Đã chốt yêu cầu đơn #{receipt.orderCode}
                  </h3>
                  <p className="text-sm text-[#4C544F] leading-relaxed">
                    Cảm ơn <strong>{receipt.customerName}</strong>. Chuyên viên xưởng
                    Mộc Gia An sẽ gọi xác nhận tiến độ sản xuất và lịch duyệt gỗ mộc
                    tới số <strong className="tabular-nums">{receipt.phone}</strong>.
                  </p>
                  <div className="rounded-xl bg-[#F5F2EA] p-3.5 text-xs text-left space-y-1.5 text-[#3F4742]">
                    <p>
                      Số lượng sản phẩm:{' '}
                      <strong className="tabular-nums">{receipt.itemCount}</strong>
                    </p>
                    <p>
                      Tổng dự toán:{' '}
                      <strong className="text-[#143326] tabular-nums">
                        {formatVnd(receipt.subtotal)}
                      </strong>
                    </p>
                    <p>Khu vực giao lắp: {receipt.address}</p>
                    <p>
                      Thanh toán: Kiểm tra nghiệm thu tại nhà mới thanh toán phần còn lại.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      onClose();
                    }}
                    className="w-full py-3 rounded-full bg-[#143326] text-white text-sm font-semibold hover:bg-[#1D4735] transition-colors cursor-pointer"
                  >
                    Tiếp tục xem sản phẩm
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag
                    className="w-10 h-10 text-[#143326]/30 mx-auto"
                    aria-hidden="true"
                  />
                  <p className="font-serif text-lg font-semibold text-[#14201A]">
                    Chưa có sản phẩm trong giỏ báo giá
                  </p>
                  <p className="text-sm text-[#565D58]">
                    Chọn kích thước chuẩn Lỗ Ban và dòng gỗ yêu thích ở danh mục sản
                    phẩm để xem tổng dự toán chi tiết.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 rounded-full bg-[#143326] text-white text-sm font-medium cursor-pointer"
                  >
                    Khám phá bộ sưu tập
                  </button>
                </div>
              ) : (
                <>
                  <ul className="space-y-4">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.key}
                          layout={!prefersReduced}
                          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, x: 40, transition: { duration: 0.2 } }
                          }
                          transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
                          className="rounded-2xl bg-white border border-[#143326]/10 p-4 flex gap-3.5"
                        >
                          <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#EFEBE2] shrink-0">
                            <SafeImage
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-semibold text-[#14201A] leading-snug line-clamp-2">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Xóa ${item.name}`}
                                className="text-[#7E8680] hover:text-[#9B2C2C] p-1 cursor-pointer shrink-0 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                            <p className="text-xs text-[#616964] mt-1">
                              {item.sizeLabel} · {item.woodName}
                            </p>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center rounded-full border border-[#143326]/15 bg-[#FAF9F6] px-1 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, -1)}
                                  aria-label={`Giảm số lượng ${item.name}`}
                                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#143326] hover:bg-[#143326]/8 cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, 1)}
                                  aria-label={`Tăng số lượng ${item.name}`}
                                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#143326] hover:bg-[#143326]/8 cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>

                              <span className="text-sm font-bold text-[#143326] tabular-nums">
                                {formatVnd(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  {/* Totals summary */}
                  <div className="rounded-2xl bg-white border border-[#143326]/10 p-4 space-y-2 text-sm">
                    <div className="flex justify-between text-[#565D58]">
                      <span>Tạm tính niêm yết</span>
                      <span className="tabular-nums">
                        {formatVnd(totals.totalOriginal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#8A6123]">
                      <span>Ưu đãi trực tiếp tại xưởng</span>
                      <span className="tabular-nums">
                        -{formatVnd(totals.totalSavings)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#565D58]">
                      <span>Vận chuyển &amp; lắp đặt</span>
                      <span className="font-medium text-[#143326]">
                        {totals.freeInstallEligible
                          ? 'Miễn phí toàn quốc'
                          : 'Theo khu vực'}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-[#143326]/10 flex justify-between items-baseline">
                      <span className="font-semibold text-[#14201A]">
                        Tổng dự toán
                      </span>
                      <motion.span
                        key={totals.subtotal}
                        initial={prefersReduced ? false : { opacity: 0.5, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        data-testid="cart-subtotal"
                        className="text-xl font-bold text-[#143326] tabular-nums"
                      >
                        {formatVnd(totals.subtotal)}
                      </motion.span>
                    </div>
                  </div>

                  {/* Quick Checkout / Quote Confirmation Form */}
                  <form
                    onSubmit={handleConfirmOrder}
                    noValidate
                    className="rounded-2xl bg-white border border-[#143326]/10 p-4 space-y-3"
                  >
                    <p className="text-sm font-semibold text-[#14201A]">
                      Thông tin chốt đơn / Nhận hợp đồng sản xuất
                    </p>
                    {formError && (
                      <p role="alert" className="text-xs text-[#9B2C2C] font-medium">
                        {formError}
                      </p>
                    )}
                    <div>
                      <label htmlFor="cart-name" className="sr-only">
                        Họ và tên khách hàng
                      </label>
                      <input
                        id="cart-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Họ và tên anh/chị *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#143326]/15 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="cart-phone" className="sr-only">
                        Số điện thoại liên hệ
                      </label>
                      <input
                        id="cart-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Số điện thoại (Zalo) *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#143326]/15 text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="cart-address" className="sr-only">
                        Địa chỉ giao lắp
                      </label>
                      <input
                        id="cart-address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Địa chỉ công trình / Quận, Tỉnh *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#143326]/15 text-sm"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                      className="cta-sheen w-full py-3 rounded-full bg-[#143326] text-white text-sm font-semibold hover:bg-[#1E4A38] transition-colors cursor-pointer"
                    >
                      Gửi yêu cầu đặt đóng (Kiểm mộc trước khi giao)
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
