import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

import Index from "@/pages/Index";
import ProductDetails from "@/pages/ProductDetails";
import PrivacyPolicy from "@/pages/legal/PrivacyPolicy";
import TermsConditions from "@/pages/legal/TermsConditions";
import RefundPolicy from "@/pages/legal/RefundPolicy";

function App() {
  return (
    <Router>
      <TooltipProvider delayDuration={100}>
        <CartProvider>
          <WishlistProvider>

            {/* Toasts */}
            <Toaster />
            <Sonner />

            {/* Routes */}
            <Routes>
              {/* Home */}
              <Route path="/" element={<Index />} />

              {/* Product */}
              <Route path="/product/:id" element={<ProductDetails />} />

              {/* Legal Pages */}
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />
              <Route path="/refund" element={<RefundPolicy />} />

              {/* Fallback */}
              <Route
                path="*"
                element={
                  <div className="container py-20 text-center">
                    <h1 className="text-3xl font-bold">404</h1>
                    <p className="text-muted-foreground mt-2">
                      Page not found
                    </p>
                  </div>
                }
              />
            </Routes>

          </WishlistProvider>
        </CartProvider>
      </TooltipProvider>
    </Router>
  );
}

export default App;
