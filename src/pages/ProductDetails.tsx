import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, Star } from "lucide-react";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useSEO } from "@/hooks/useSEO";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <div className="container py-24 text-center">
        <h2 className="text-2xl font-semibold">Product not found</h2>
        <Link to="/" className="text-primary underline mt-4 block">
          Go back to home
        </Link>
      </div>
    );
  }

  // ✅ SEO (Dynamic per product)
  useSEO({
    title: `${product.name} | AKKIKBD`,
    description: `${product.name} by ${product.brand}. ${product.description.slice(
      0,
      140
    )}`,
  });

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="container py-16">
      <div className="grid md:grid-cols-2 gap-12">
        {/* IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl overflow-hidden bg-secondary"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* DETAILS SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-sm uppercase tracking-wider text-muted-foreground">
            {product.brand}
          </p>

          <h1 className="text-3xl font-bold mt-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-3">
            <Star className="w-5 h-5 fill-warning text-warning" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground text-sm">
              ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mt-5">
            <span className="text-2xl font-bold">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Description (Human written style) */}
          <p className="mt-6 text-muted-foreground leading-relaxed">
            {product.name} is built for everyday comfort with a focus on clean
            design and long-lasting quality. The material feels premium to the
            touch and performs well during regular use, making it a reliable
            choice for daily wear.
          </p>

          {/* WHY YOU’LL LIKE IT */}
          <div className="mt-8">
            <h3 className="font-semibold mb-3">Why you’ll like it</h3>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Comfortable fit for long daily wear</li>
              <li>Minimal design that works with multiple outfits</li>
              <li>Durable fabric with premium finishing</li>
              <li>Designed keeping modern lifestyle in mind</li>
            </ul>
          </div>

          {/* Meta Info */}
          <div className="mt-8 text-sm text-muted-foreground space-y-1">
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Availability:</strong>{" "}
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </p>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-4 mt-10">
            <Button
              className="flex-1"
              onClick={() =>
                addToCart(
                  product,
                  product.sizes[0],
                  product.colors[0].name
                )
              }
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>

            <Button
              variant="secondary"
              onClick={() =>
                inWishlist
                  ? removeFromWishlist(product.id)
                  : addToWishlist(product)
              }
            >
              <Heart
                className={`w-4 h-4 mr-2 ${
                  inWishlist ? "fill-primary text-primary" : ""
                }`}
              />
              {inWishlist ? "Saved" : "Wishlist"}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetails;
