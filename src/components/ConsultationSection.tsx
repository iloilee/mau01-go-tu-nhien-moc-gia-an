import { useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { CheckCircle2, MoveHorizontal, Upload } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../data/catalog';
import type { ConsultationSubmission } from '../types/store';
import { validateConsultationForm } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';
import {
  EASE_ARCHITECTURAL,
  EditorialTextReveal,
  GoldHairline,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

interface ConsultationSectionProps {
  submissions: ConsultationSubmission[];
  onSubmitSuccess: (submission: ConsultationSubmission) => void;
}

const STEPS = [
  {
    num: '1',
    title: 'Chụp ảnh hoặc gửi mặt bằng phòng cần bố trí',
    desc: 'Chụp rõ chiều rộng tường, cửa sổ hoặc bản vẽ mặt bằng căn hộ/nhà phố để kiến trúc sư nắm ánh sáng.',
  },
  {
    num: '2',
    title: 'Chọn dòng gỗ & để lại năm sinh nếu cần tư vấn Lỗ Ban',
    desc: 'Đội ngũ xưởng Mộc Gia An đề xuất 2–3 phương án kích thước cung đỏ và màu gỗ hài hòa sàn, tường.',
  },
  {
    num: '3',
    title: 'Nhận ảnh phối cảnh 3D & dự toán chi tiết sau 15 phút',
    desc: 'Ưng ý thực sự mới hẹn đo thực tế hoặc đặt đóng tại xưởng — minh bạch từng hạng mục không phát sinh.',
  },
];

export function ConsultationSection({
  submissions,
  onSubmitSuccess,
}: ConsultationSectionProps) {
  const prefersReduced = useReducedMotion();
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const [splitPercent, setSplitPercent] = useState(46);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [spaceType, setSpaceType] = useState('Phòng khách (Sofa & Bàn trà)');
  const [woodPreference, setWoodPreference] = useState(
    'Nhờ KTS đề xuất dòng gỗ'
  );
  const [note, setNote] = useState('');
  const [fileName, setFileName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestSubmitted, setLatestSubmitted] =
    useState<ConsultationSubmission | null>(null);

  const updateSliderFromClientX = (clientX: number) => {
    const el = sliderContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.round(Math.max(8, Math.min(92, rawPct))));
  };

  const handleSliderPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setIsDraggingSlider(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSlider) return;
    updateSliderFromClientX(e.clientX);
  };

  const handleSliderPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingSlider) return;
    setIsDraggingSlider(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const formValues = {
      fullName,
      phone,
      spaceType,
      woodPreference,
      note,
      fileName: fileName || undefined,
    };

    const validationErrors = validateConsultationForm(formValues);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const newSubmission: ConsultationSubmission = {
      ...formValues,
      id: `TV-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setLatestSubmitted(newSubmission);
    onSubmitSuccess(newSubmission);
    setFullName('');
    setPhone('');
    setNote('');
    setFileName('');
  };

  return (
    <section
      id="tu-van-3d"
      aria-labelledby="consultation-heading"
      className="scroll-mt-20 py-16 lg:py-20 bg-gradient-to-br from-[#0F241B] via-[#132E22] to-[#0B1B14] text-white overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Headline + Interactive Before/After 3D Comparison + 3 steps */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E3C184] mb-3.5">
                Đặc quyền miễn phí tại Mộc Gia An
              </p>

              <EditorialTextReveal className="mb-4">
                <h2
                  id="consultation-heading"
                  className="font-serif text-3xl sm:text-[40px] leading-[1.18] font-bold text-white"
                >
                  Bạn phân vân mẫu gỗ nào{' '}
                  <em className="italic font-semibold text-[#D9AD62]">
                    hợp nhất với phòng nhà mình?
                  </em>
                </h2>
              </EditorialTextReveal>

              <p className="text-[15px] leading-relaxed text-white/80 mb-5 max-w-xl">
                Kéo thanh trượt dưới đây để xem phòng trống trước và sau khi kiến
                trúc sư Mộc Gia An dựng phối cảnh 3D gỗ Óc Chó chuẩn tỷ lệ Lỗ Ban.
              </p>
            </Reveal>

            {/* Interactive Before / After 3D Comparison Slider */}
            <Reveal delay={0.08} className="mb-7">
              <div className="flex items-center justify-between text-xs text-white/75 mb-2">
                <span>So sánh trực quan · Mặt bằng thô ↔ Phối cảnh 3D</span>
                <span className="text-[#E3C184] font-semibold tabular-nums">
                  {splitPercent}% hiện trạng
                </span>
              </div>

              <div
                ref={sliderContainerRef}
                onPointerDown={handleSliderPointerDown}
                onPointerMove={handleSliderPointerMove}
                onPointerUp={handleSliderPointerUp}
                onPointerCancel={handleSliderPointerUp}
                data-testid="before-after-slider"
                className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/20 shadow-2xl select-none touch-none cursor-ew-resize bg-[#0D1E16]"
              >
                {/* Base Layer: After (3D Furnished Living Room) */}
                <SafeImage
                  src={ASSETS.heroLiving}
                  alt="Phối cảnh 3D phòng khách sau khi bố trí nội thất gỗ Óc Chó Mộc Gia An"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Top Clipped Layer: Before (Empty Raw Living Room) */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                  }}
                >
                  <SafeImage
                    src={ASSETS.beforeRawLiving}
                    alt="Hiện trạng phòng khách trống trước khi bố trí nội thất"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Corner labels */}
                <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-[#0E1E16]/80 backdrop-blur-xs text-[11px] font-medium text-white/95 pointer-events-none">
                  Hiện trạng thô
                </span>
                <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-md bg-[#B88A44]/92 text-[11px] font-semibold text-[#0E1B14] pointer-events-none">
                  Phối cảnh 3D Óc Chó
                </span>

                {/* Vertical Brass Divider + Circular Handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${splitPercent}%` }}
                  className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-[#E3C184] shadow-[0_0_12px_rgba(0,0,0,0.65)] pointer-events-none z-20"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF9F6] text-[#143326] border-2 border-[#B88A44] shadow-xl flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Accessible Range Slider synced with pointer drag */}
              <div className="mt-2.5 flex items-center gap-3">
                <label
                  htmlFor="before-after-range"
                  className="text-[11.5px] text-white/70 whitespace-nowrap"
                >
                  Kéo so sánh:
                </label>
                <input
                  id="before-after-range"
                  type="range"
                  min={8}
                  max={92}
                  value={splitPercent}
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  aria-label="Điều chỉnh tỷ lệ so sánh phòng trống và phối cảnh 3D"
                  className="w-full accent-[#D9AD62] h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </Reveal>

            <GoldHairline className="mb-6 opacity-70" />

            <StaggerGroup stagger={0.1} className="relative space-y-3.5">
              {STEPS.map((step) => (
                <StaggerItem key={step.num}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { x: 4 }}
                    transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                    className="flex items-start gap-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/12 hover:border-[#B88A44]/45 p-4 transition-colors duration-200"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#B88A44] text-[#0D1C15] text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums shadow-sm">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-sans text-[15px] font-semibold text-white mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] text-white/75 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <AnimatePresence>
              {submissions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
                  className="mt-6 rounded-xl border border-[#B88A44]/40 bg-[#B88A44]/10 px-4 py-3 text-xs text-[#F2DCAD]"
                >
                  Đã ghi nhận <strong>{submissions.length}</strong> yêu cầu phối
                  cảnh 3D trong phiên này (Mã gần nhất:{' '}
                  <strong className="tabular-nums">{submissions[0].id}</strong>).
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right column: Elevated white form card */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="bg-white text-[#1A1E1B] rounded-[24px] p-6 sm:p-8 shadow-2xl border border-white/20">
              <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-[#14201A] mb-1.5">
                Gửi Ảnh Phòng — Nhận Phối Cảnh 3D Miễn Phí
              </h3>
              <p className="text-sm text-[#565D58] mb-6">
                Hỗ trợ gửi ảnh chụp điện thoại hoặc kích thước tường ước lượng.
              </p>

              <AnimatePresence mode="wait">
                {latestSubmitted ? (
                  <motion.div
                    key="consult-success"
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.38, ease: EASE_ARCHITECTURAL }}
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl bg-[#F2F7F4] border border-[#143326]/20 p-6 text-center space-y-3"
                  >
                    <motion.div
                      initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1, duration: 0.4, ease: EASE_ARCHITECTURAL }}
                    >
                      <CheckCircle2
                        className="w-10 h-10 text-[#143326] mx-auto"
                        aria-hidden="true"
                      />
                    </motion.div>
                    <h4 className="font-serif text-xl font-bold text-[#143326]">
                      Đã nhận yêu cầu phối cảnh #{latestSubmitted.id}
                    </h4>
                    <p className="text-sm text-[#3F4842] leading-relaxed">
                      Cảm ơn <strong>{latestSubmitted.fullName}</strong>. Kiến trúc
                      sư Mộc Gia An sẽ gửi bản phối cảnh 3D cho không gian{' '}
                      <strong>{latestSubmitted.spaceType}</strong> qua Zalo{' '}
                      <strong className="tabular-nums">{latestSubmitted.phone}</strong>{' '}
                      trong vòng 15 phút.
                    </p>
                    <button
                      type="button"
                      onClick={() => setLatestSubmitted(null)}
                      className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#143326] text-white text-sm font-medium hover:bg-[#1D4735] transition-colors cursor-pointer"
                    >
                      Gửi thêm yêu cầu cho phòng khác
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="consult-form"
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-sm font-semibold text-[#1A1E1B] mb-1.5"
                      >
                        Họ và tên anh/chị <span className="text-[#9B2C2C]">*</span>
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: '' }));
                          }
                        }}
                        placeholder="Ví dụ: Anh Tuấn / Chị Hương"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8F6F1] border text-sm text-[#1A1E1B] placeholder:text-[#7E8680] transition-colors ${
                          errors.fullName
                            ? 'border-[#9B2C2C]'
                            : 'border-[#143326]/15 focus:border-[#143326]'
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="text-xs text-[#9B2C2C] mt-1 font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-sm font-semibold text-[#1A1E1B] mb-1.5"
                      >
                        Số điện thoại nhận phối cảnh Zalo{' '}
                        <span className="text-[#9B2C2C]">*</span>
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: '' }));
                          }
                        }}
                        placeholder="Nhập số điện thoại của bạn (VD: 0982 688 996)"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8F6F1] border text-sm text-[#1A1E1B] placeholder:text-[#7E8680] tabular-nums transition-colors ${
                          errors.phone
                            ? 'border-[#9B2C2C]'
                            : 'border-[#143326]/15 focus:border-[#143326]'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs text-[#9B2C2C] mt-1 font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="consult-space"
                          className="block text-sm font-semibold text-[#1A1E1B] mb-1.5"
                        >
                          Không gian cần tư vấn
                        </label>
                        <select
                          id="consult-space"
                          value={spaceType}
                          onChange={(e) => setSpaceType(e.target.value)}
                          className="w-full px-3.5 py-3 rounded-xl bg-[#F8F6F1] border border-[#143326]/15 text-sm text-[#1A1E1B]"
                        >
                          <option>Phòng khách (Sofa &amp; Bàn trà)</option>
                          <option>Phòng ăn (Bàn ghế nguyên tấm)</option>
                          <option>Phòng ngủ Master</option>
                          <option>Trọn gói căn hộ / Biệt thự</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="consult-wood"
                          className="block text-sm font-semibold text-[#1A1E1B] mb-1.5"
                        >
                          Dòng gỗ quan tâm
                        </label>
                        <select
                          id="consult-wood"
                          value={woodPreference}
                          onChange={(e) => setWoodPreference(e.target.value)}
                          className="w-full px-3.5 py-3 rounded-xl bg-[#F8F6F1] border border-[#143326]/15 text-sm text-[#1A1E1B]"
                        >
                          <option>Nhờ KTS đề xuất dòng gỗ</option>
                          <option>Gỗ Óc Chó Bắc Mỹ (Loại 1)</option>
                          <option>Gỗ Sồi Trắng Bắc Mỹ</option>
                          <option>Gỗ Gõ Đỏ Pachy Nam Phi</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-photo"
                        className="block text-sm font-semibold text-[#1A1E1B] mb-1.5"
                      >
                        Tải ảnh phòng hoặc bản vẽ (Tùy chọn – JPG/PNG/PDF)
                      </label>
                      <label
                        htmlFor="consult-photo"
                        className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#F8F6F1] border border-dashed border-[#143326]/25 hover:border-[#143326] text-sm text-[#565D58] cursor-pointer transition-colors"
                      >
                        <span className="inline-flex items-center gap-2 truncate">
                          <Upload className="w-4 h-4 text-[#8A6123] shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {fileName || 'Chọn ảnh từ thiết bị của bạn'}
                          </span>
                        </span>
                        <span className="text-xs font-semibold text-[#143326] shrink-0">
                          Chọn tệp
                        </span>
                      </label>
                      <input
                        id="consult-photo"
                        type="file"
                        accept="image/*,.pdf"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setFileName(file ? file.name : '');
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-note"
                        className="block text-sm font-semibold text-[#1A1E1B] mb-1.5"
                      >
                        Ghi chú kích thước tường hoặc năm sinh gia chủ
                      </label>
                      <textarea
                        id="consult-note"
                        rows={3}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="VD: Phòng khách dài 4m2, gia chủ sinh năm 1988, muốn kê sofa chữ I..."
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F6F1] border border-[#143326]/15 text-sm text-[#1A1E1B] placeholder:text-[#7E8680] resize-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={prefersReduced ? undefined : { y: -1 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                      className="cta-sheen w-full py-3.5 px-6 rounded-full bg-[#143326] text-[#FAF9F6] text-[15px] font-semibold hover:bg-[#1E4A38] transition-colors duration-200 cursor-pointer"
                    >
                      Gửi yêu cầu phối cảnh 3D miễn phí
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
