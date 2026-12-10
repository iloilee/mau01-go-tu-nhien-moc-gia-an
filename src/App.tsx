import { useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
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
import { DualSpotlightSection } from './components/DualSpotlightSection';
import { ConsultationSection } from './components/ConsultationSection';
import { ShowcaseAndGuaranteeSection } from './components/ShowcaseAndGuaranteeSection';
import { JournalSection } from './components/JournalSection';
import { Footer } from './components/Footer';
import { ProductConfigModal } from './components/ProductConfigModal';
import { CartDrawer } from './components/CartDrawer';
import { FengShuiAdvisorModal } from './components/FengShuiAdvisorModal';
import { ArticleModal } from './components/ArticleModal';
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

  const filteredProducts = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        category: activeCategory,
        query: searchQuery,
        sortBy,
      }),
    [activeCategory, searchQuery, sortBy]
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
            onCategoryChange={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSortChange={setSortBy}
            onSelectProduct={handleSelectProduct}
          />

          <DualSpotlightSection
            onOpenAdvisor={() => setAdvisorOpen(true)}
            onScrollToConsult={() => scrollToSection('tu-van-3d')}
          />

          <ConsultationSection
            submissions={consultations}
            onSubmitSuccess={(sub) => setConsultations((prev) => [sub, ...prev])}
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
