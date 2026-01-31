import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { useSEO } from "@/hooks/useSEO";

const Products = () => {
  // 🔍 Filters state
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // ✅ SEO for listing page
  useSEO({
    title: "Shop All Products | AKKIKBD",
    description:
      "Explore premium fashion, footwear, and accessories. Curated collections with modern design and quality materials.",
  });

  // 🔄 Filter + Sort Logic
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    // Price filter
    if (priceRange === "low") {
      list = list.filter((p) => p.price < 150);
    } else if (priceRange === "mid") {
      list = list.filter((p) => p.price >= 150 && p.price <= 300);
    } else if (priceRange === "high") {
      list = list.filter((p) => p.price > 300);
    }

    // Sorting
    if (sortBy === "price-low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [category, priceRange, sortBy]);

  return (
    <div className="container py-16">
      {/* PAGE HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold">All Products</h1>
        <p className="text-muted-foreground mt-2 max-w-xl">
          Browse our complete collection designed for comfort, performance, and
          everyday style.
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        {/* Category */}
        <select
          className="border rounded-lg px-3 py-2"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="tops">Tops</option>
          <option value="bottoms">Bottoms</option>
          <option value="shoes">Shoes</option>
          <option value="accessories">Accessories</option>
        </select>

        {/* Price */}
        <select
          className="border rounded-lg px-3 py-2"
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
        >
          <option value="all">All Prices</option>
          <option value="low">Below ₹150</option>
          <option value="mid">₹150 – ₹300</option>
          <option value="high">Above ₹300</option>
        </select>

        {/* Sort */}
        <select
          className="border rounded-lg px-3 py-2"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* PRODUCT GRID */}
      {filteredProducts.length === 0 ? (
        <p className="text-muted-foreground">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
