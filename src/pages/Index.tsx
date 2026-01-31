import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { PromoBanner } from "@/components/home/PromoBanner";
import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductModal } from "@/components/products/ProductModal";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Product } from "@/types/product";

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleCloseProductModal = () => {
    setIsProductModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Promo Banner */}
      <PromoBanner />

      {/* Navigation */}
      <Navbar 
        onCartClick={() => setIsCartOpen(true)} 
        onSearchClick={() => setIsSearchOpen(true)}
      />

      {/* Main Content */}
      <main className="pt-16 md:pt-20">
        {/* Hero Section */}
        <HeroBanner />

        {/* Features */}
        <FeaturesSection />

        {/* Products */}
        <ProductGrid onProductClick={handleProductClick} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={handleCloseProductModal}
      />
      
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
};

export default Index;

