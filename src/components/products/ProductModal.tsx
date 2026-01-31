import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag, Star, Truck, Shield, RotateCcw, Minus, Plus } from "lucide-react";
import { Product } from "@/types/product";
import { reviews } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");
  
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  if (!product) return null;

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, selectedColor);
    }
    onClose();
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-4 bottom-4 top-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl md:h-auto md:max-h-[90vh] bg-card border border-border rounded-2xl overflow-hidden z-50 shadow-2xl"
          >
            <div className="h-full overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-secondary/80 backdrop-blur-sm flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-2 min-h-full">
                {/* Image */}
                <div className="relative aspect-square md:aspect-auto bg-secondary">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.isSale && product.originalPrice && (
                    <span className="absolute top-4 left-4 px-4 py-2 text-sm font-bold bg-primary text-primary-foreground rounded-full">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex flex-col">
                  {/* Header */}
                  <div className="mb-6">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">
                      {product.brand}
                    </p>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                      {product.name}
                    </h2>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "w-4 h-4",
                              i < Math.floor(product.rating)
                                ? "fill-warning text-warning"
                                : "text-muted"
                            )}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {product.rating} ({product.reviewCount} reviews)
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl font-bold text-foreground">RS{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        RS{product.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Color Selection */}
                  <div className="mb-6">
                    <p className="text-sm font-medium text-foreground mb-3">
                      Color: <span className="text-muted-foreground">{selectedColor || "Select"}</span>
                    </p>
                    <div className="flex gap-2">
                      {product.colors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          className={cn(
                            "w-10 h-10 rounded-full border-2 transition-all",
                            selectedColor === color.name
                              ? "border-primary scale-110"
                              : "border-transparent hover:scale-105"
                          )}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Size Selection */}
                  <div className="mb-6">
                    <p className="text-sm font-medium text-foreground mb-3">
                      Size: <span className="text-muted-foreground">{selectedSize || "Select"}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            "min-w-[48px] h-12 px-4 rounded-lg font-medium transition-all",
                            selectedSize === size
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="mb-6">
                    <p className="text-sm font-medium text-foreground mb-3">Quantity</p>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mb-6">
                    <Button
                      size="lg"
                      className="flex-1"
                      onClick={handleAddToCart}
                      disabled={!selectedSize || !selectedColor}
                    >
                      <ShoppingBag className="w-5 h-5 mr-2" />
                      Add to Cart
                    </Button>
                    <Button
                      size="lg"
                      variant="secondary"
                      onClick={handleWishlistToggle}
                    >
                      <Heart
                        className={cn(
                          "w-5 h-5",
                          inWishlist && "fill-primary text-primary"
                        )}
                      />
                    </Button>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-border">
                    <div className="flex flex-col items-center text-center">
                      <Truck className="w-5 h-5 text-primary mb-2" />
                      <span className="text-xs text-muted-foreground">Free Shipping</span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <RotateCcw className="w-5 h-5 text-primary mb-2" />
                      <span className="text-xs text-muted-foreground">30-Day Returns</span>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <Shield className="w-5 h-5 text-primary mb-2" />
                      <span className="text-xs text-muted-foreground">2-Year Warranty</span>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="mt-auto pt-6 border-t border-border">
                    <div className="flex gap-6 mb-4">
                      <button
                        onClick={() => setActiveTab("description")}
                        className={cn(
                          "text-sm font-medium pb-2 border-b-2 transition-colors",
                          activeTab === "description"
                            ? "border-primary text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        )}
                      >
                        Description
                      </button>
                      <button
                        onClick={() => setActiveTab("reviews")}
                        className={cn(
                          "text-sm font-medium pb-2 border-b-2 transition-colors",
                          activeTab === "reviews"
                            ? "border-primary text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        )}
                      >
                        Reviews ({productReviews.length})
                      </button>
                    </div>

                    {activeTab === "description" ? (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {product.description}
                      </p>
                    ) : (
                      <div className="space-y-4 max-h-40 overflow-y-auto">
                        {productReviews.length > 0 ? (
                          productReviews.map((review) => (
                            <div key={review.id} className="pb-4 border-b border-border last:border-0">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={cn(
                                        "w-3 h-3",
                                        i < review.rating
                                          ? "fill-warning text-warning"
                                          : "text-muted"
                                      )}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm font-medium">{review.userName}</span>
                                {review.verified && (
                                  <span className="text-xs text-success">Verified</span>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{review.comment}</p>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground">No reviews yet</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

