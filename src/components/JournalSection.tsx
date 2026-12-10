import { motion, useReducedMotion } from 'motion/react';
import { JOURNAL_ARTICLES } from '../data/catalog';
import type { JournalArticle } from '../types/store';
import { SafeImage } from './SafeImage';
import {
  EditorialTextReveal,
  GoldHairline,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';

interface JournalSectionProps {
  onReadArticle: (article: JournalArticle) => void;
}

export function JournalSection({ onReadArticle }: JournalSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="cam-nang"
      aria-labelledby="journal-heading"
      className="scroll-mt-20 py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10">
          <div>
            <EditorialTextReveal>
              <h2
                id="journal-heading"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#14201A] tracking-tight"
              >
                Cẩm Nang Nội Thất &amp; Không Gian Sống
              </h2>
            </EditorialTextReveal>
            <p className="text-[15px] text-[#565D58] mt-2 max-w-2xl">
              Kinh nghiệm phân biệt gỗ Óc Chó loại 1, bố trí chuẩn thước Lỗ Ban
              và bảo dưỡng bề mặt dầu thực vật từ nghệ nhân Mộc Gia An.
            </p>
          </div>
          <GoldHairline className="mt-5" />
        </Reveal>

        <StaggerGroup
          stagger={0.09}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {JOURNAL_ARTICLES.map((article) => (
            <StaggerItem key={article.id} className="flex">
              <motion.article
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group w-full bg-white rounded-2xl border border-[#143326]/10 hover:border-[#B88A44]/50 overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-[0_20px_38px_-24px_rgba(20,51,38,0.28)]"
              >
                <button
                  type="button"
                  onClick={() => onReadArticle(article)}
                  aria-label={`Đọc bài viết: ${article.title}`}
                  className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE3] block cursor-pointer"
                >
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[#8A6123] font-semibold mb-2">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="text-[#99A09B]">·</span>
                    <span className="font-normal text-[#616964]">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#14201A] leading-snug mb-2.5">
                    <button
                      type="button"
                      onClick={() => onReadArticle(article)}
                      className="text-left hover:text-[#8A6123] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                  </h3>

                  <p className="text-sm text-[#565D58] leading-relaxed mb-5 line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>

                  <button
                    type="button"
                    onClick={() => onReadArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#143326] hover:text-[#8A6123] self-start cursor-pointer transition-colors"
                  >
                    <span>Đọc chi tiết</span>
                    <span
                      className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
