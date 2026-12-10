import { useEffect, useMemo, useState } from 'react';
import { ArrowUp, CheckCircle2, Scale, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PRODUCTS } from './data/catalog';
import type {
  CartItem,
  ConsultationSubmission,
  JournalArticle,
  Product,
  SpaceCategory,
} from './types/store';
import { calculateCartTotals, filterProducts } from './utils/storeLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpaceQuickBar } from './components/SpaceQuickBar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { LoBanInteractiveSection } from './components/LoBanInteractiveSection';
import { DualSpotlightSection } from './components/DualSpotlightSection';
import { ConsultationSection } from './components/ConsultationSection';
import { CraftScrollytellingSection } from './components/CraftScrollytellingSection';
import { ShowcaseAndGuaranteeSection } from './components/ShowcaseAndGuaranteeSection';
import { JournalSection } from './components/JournalSection';
import { Footer } from './components/Footer';
import { ProductConfigModal } from './components/ProductConfigModal';
import { CartDrawer } from './components/CartDrawer';
import { FengShuiAdvisorModal } from './components/FengShuiAdvisorModal';
import { ArticleModal } from './components/ArticleModal';
import { CompareModal } from './components/CompareModal';
import { EASE_ARCHITECTURAL } from './components/MotionPrimitives';

const CART_STORAGE_KEY = 'mocgiaan_quote_cart_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SpaceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured'
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedWoodId, setSelectedWoodId] = useState<string | undefined>(
    undefined
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as CartItem[];
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    return [];
  });

  const [consultations, setConsultations] = useState<ConsultationSubmission[]>(
    []
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 620);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category: activeCategory,
        query: searchQuery,
        sortBy,
      }),
    [activeCategory, searchQuery, sortBy]
  );

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [compareIds]
  );

  const cartTotals = useMemo(() => calculateCartTotals(cartItems), [cartItems]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSpace = (category: SpaceCategory) => {
    setActiveCategory(category);
    scrollToSection('san-pham');
  };

  const handleSelectProduct = (product: Product, woodId?: string) => {
    setSelectedWoodId(woodId);
    setSelectedProduct(product);
  };

  const handleToggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) return prev;
      return [...prev, productId];
    });
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === newItem.key);
      if (existing) {
        return prev.map((i) =>
          i.key === newItem.key
            ? { ...i, quantity: Math.min(10, i.quantity + newItem.quantity) }
            : i
        );
      }
      return [...prev, newItem];
    });
    setToastMessage(`Đã thêm ${newItem.sku} (${newItem.sizeLabel}) vào giỏ báo giá`);
    setCartOpen(true);
  };

  const handleUpdateCartQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOpenProductById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) handleSelectProduct(found);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1E1B]">
        <Header
          cartCount={cartTotals.totalItems}
          onOpenCart={() => setCartOpen(true)}
          onOpenAdvisor={() => setAdvisorOpen(true)}
          onScrollToSection={scrollToSection}
        />

        <main className="flex-1">
          <HeroSection
            onExploreCatalog={() => scrollToSection('san-pham')}
            onRequestConsultation={() => scrollToSection('tu-van-3d')}
            onOpenProductById={handleOpenProductById}
          />

          <SpaceQuickBar
            activeCategory={activeCategory}
            onSelectCategory={handleSelectSpace}
            onOpenAdvisor={() => setAdvisorOpen(true)}
          />

          <ProductCatalogSection
            products={filteredProducts}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
            compareIds={compareIds}
            onCategoryChange={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onSelectProduct={handleSelectProduct}
            onToggleCompare={handleToggleCompare}
          />

          <LoBanInteractiveSection onSelectProduct={handleSelectProduct} />

          <DualSpotlightSection
            onOpenAdvisor={() => setAdvisorOpen(true)}
            onScrollToConsult={() => scrollToSection('tu-van-3d')}
          />

          <ConsultationSection
            submissions={consultations}
            onSubmitSuccess={(sub) => setConsultations((prev) => [sub, ...prev])}
          />

          <CraftScrollytellingSection
            onScrollToConsult={() => scrollToSection('tu-van-3d')}
          />

          <ShowcaseAndGuaranteeSection
            onOpenProductById={handleOpenProductById}
            onExploreCatalog={() => scrollToSection('san-pham')}
            onScrollToConsult={() => scrollToSection('tu-van-3d')}
          />

          <JournalSection onReadArticle={setActiveArticle} />
        </main>

        <Footer
          onSelectCategory={handleSelectSpace}
          onOpenAdvisor={() => setAdvisorOpen(true)}
          onScrollToSection={scrollToSection}
        />

        {/* Kinetic Add-to-Cart Confirmation Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              key="cart-toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
              className="fixed top-20 right-4 sm:right-6 z-40 max-w-sm rounded-2xl bg-[#10221A] text-[#FAF9F6] border border-[#B88A44]/55 px-4 py-3 shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#E3C184] shrink-0"
                aria-hidden="true"
              />
              <span className="leading-snug">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Floating Product Comparison Dock (only when >=1 product selected) */}
        <AnimatePresence>
          {comparedProducts.length > 0 && (
            <motion.div
              key="compare-dock"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
              data-testid="compare-dock"
              className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-[#10221A]/95 backdrop-blur-md text-white border border-[#B88A44]/55 px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Scale
                  className="w-4 h-4 text-[#E3C184] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-sm font-medium truncate">
                  Đang chọn{' '}
                  <strong className="text-[#E3C184] tabular-nums">
                    {comparedProducts.length}/3
                  </strong>{' '}
                  mẫu để so sánh
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  data-testid="open-compare-btn"
                  onClick={() => setCompareOpen(true)}
                  className="px-3.5 py-1.5 rounded-full bg-[#B88A44] text-[#0E1B14] text-xs font-semibold hover:bg-[#D2A65D] transition-colors cursor-pointer whitespace-nowrap"
                >
                  So sánh ngay
                </button>
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  aria-label="Xóa danh sách so sánh"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet Scroll-to-Top Floating Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.9 }}
              transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => scrollToSection('hero')}
              aria-label="Cuộn lên đầu trang"
              className="fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[#143326] text-[#E3C184] border border-[#B88A44]/50 shadow-lg flex items-center justify-center hover:bg-[#1D4735] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Interactive Modals & Drawers */}
        <ProductConfigModal
          product={selectedProduct}
          initialWoodId={selectedWoodId}
          onClose={() => {
            setSelectedProduct(null);
            setSelectedWoodId(undefined);
          }}
          onAddToCart={handleAddToCart}
        />

        <CompareModal
          open={compareOpen}
          products={comparedProducts}
          onClose={() => setCompareOpen(false)}
          onRemoveProduct={(id) =>
            setCompareIds((prev) => prev.filter((item) => item !== id))
          }
          onSelectProduct={(p) => handleSelectProduct(p)}
        />

        <CartDrawer
          open={cartOpen}
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateCartQty}
          onRemoveItem={handleRemoveCartItem}
          onCheckoutComplete={() => setCartItems([])}
        />

        <FengShuiAdvisorModal
          open={advisorOpen}
          onClose={() => setAdvisorOpen(false)}
          onSelectProduct={(p) => handleSelectProduct(p)}
        />

        <ArticleModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
          onConsult={() => scrollToSection('tu-van-3d')}
        />
      </div>
    </MotionConfig>
  );
}

