import { useEffect, useMemo, useState } from 'react';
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

const CART_STORAGE_KEY = 'mocgiaan_quote_cart_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<SpaceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured'
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(
    null
  );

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
    if (found) setSelectedProduct(found);
  };

  return (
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
          onSelectProduct={setSelectedProduct}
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

      {/* Interactive Modals & Drawers */}
      <ProductConfigModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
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
        onSelectProduct={setSelectedProduct}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onConsult={() => scrollToSection('tu-van-3d')}
      />
    </div>
  );
}
