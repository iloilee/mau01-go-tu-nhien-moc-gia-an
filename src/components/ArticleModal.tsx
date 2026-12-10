import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { JournalArticle } from '../types/store';
import { SafeImage } from './SafeImage';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

interface ArticleModalProps {
  article: JournalArticle | null;
  onClose: () => void;
  onConsult: () => void;
}

export function ArticleModal({
  article,
  onClose,
  onConsult,
}: ArticleModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          key="article-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.article
            key="article-panel"
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }
            }
            transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
            className="bg-[#FAF9F6] w-full max-w-3xl rounded-[24px] overflow-hidden shadow-2xl border border-[#143326]/15 my-auto max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 bg-white border-b border-[#143326]/10 flex items-center justify-between gap-4">
              <div className="text-xs text-[#616964]">
                <span className="font-semibold text-[#8A6123]">
                  {article.category}
                </span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{article.readTime}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bài viết cẩm nang"
                className="w-9 h-9 rounded-full border border-[#143326]/15 flex items-center justify-center text-[#143326] hover:bg-[#143326]/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              <h2
                id="article-modal-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-[#14201A] leading-snug"
              >
                {article.title}
              </h2>

              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#EFEBE2]">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-base text-[#3D4641] leading-relaxed font-medium">
                {article.excerpt}
              </p>

              <div className="space-y-5">
                {article.sections.map((section) => (
                  <section key={section.heading} className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-[#143326]">
                      {section.heading}
                    </h3>
                    <p className="text-[15px] text-[#4C544F] leading-[1.75]">
                      {section.body}
                    </p>
                  </section>
                ))}
              </div>

              <div className="pt-5 border-t border-[#143326]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#565D58]">
                  Cần kiến trúc sư tư vấn trực tiếp cho mặt bằng nhà bạn?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onConsult();
                  }}
                  className="cta-sheen px-5 py-2.5 rounded-full bg-[#143326] text-white text-sm font-semibold hover:bg-[#1E4A38] transition-colors cursor-pointer"
                >
                  Nhận phối cảnh 3D miễn phí
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
