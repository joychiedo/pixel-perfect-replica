import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpDown, Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard, ProductQuickView } from "@/components/storefront/product-card";
import { SiteFooter } from "@/components/storefront/site-footer";
import { SiteHeader } from "@/components/storefront/site-header";
import { useStorefront } from "@/components/storefront/storefront-context";
import { categories, products, type Product, type ProductCategory } from "@/data/storefront";
import { formatNaira } from "@/lib/storefront-utils";

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>) => {
    const candidate = search["category"];
    const category = typeof candidate === "string"
      ? categories.find((item) => item === candidate)
      : undefined;
    return category ? { category } : {};
  },
  head: () => ({
    meta: [
      { title: "Shop the Collection | Helen Easy Wear" },
      {
        name: "description",
        content: "Explore sandals, flats, heels, sneakers and slippers from the Helen Easy Wear collection.",
      },
      { property: "og:title", content: "Shop the Collection | Helen Easy Wear" },
      {
        property: "og:description",
        content: "Explore sandals, flats, heels, sneakers and slippers from the Helen Easy Wear collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { category: initialCategory } = Route.useSearch();
  const { addToCart } = useStorefront();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "All">(initialCategory ?? "All");
  const [searchText, setSearchText] = useState("");
  const [sortOrder, setSortOrder] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const visibleProducts = useMemo(() => {
    const search = searchText.trim().toLowerCase();
    const results = products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = !search || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });
    if (sortOrder === "newest") return [...results].sort((a, b) => b.newestRank - a.newestRank);
    if (sortOrder === "price-low") return [...results].sort((a, b) => a.price - b.price);
    if (sortOrder === "price-high") return [...results].sort((a, b) => b.price - a.price);
    return results;
  }, [searchText, selectedCategory, sortOrder]);

  const addProduct = (product: Product) => {
    addToCart(product.id);
    setSelectedProduct(null);
  };

  return (
    <div className="storefront-page">
      <SiteHeader />
      <main>
        <section className="shop-intro">
          <div className="section-shell">
            <p className="eyebrow">The Helen Easy Wear collection</p>
            <h1>Find your new favourite.</h1>
            <p>Considered styles for everyday plans and the moments that call for a little more.</p>
            <span className="shop-intro__total">{products.length} styles · prices in Nigerian Naira</span>
          </div>
        </section>

        <section id="collection" className="shop-collection content-section">
          <div className="section-shell">
            <div className="shop-toolbar">
              <div className="shop-toolbar__search">
                <Search aria-hidden="true" />
                <label className="sr-only" htmlFor="product-search">Search the collection</label>
                <Input
                  id="product-search"
                  type="search"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="Search styles"
                  aria-label="Search styles"
                />
              </div>
              <div className="shop-toolbar__sort">
                <ArrowUpDown aria-hidden="true" />
                <label className="sr-only" htmlFor="sort-products">Sort products</label>
                <Select value={sortOrder} onValueChange={setSortOrder}>
                  <SelectTrigger id="sort-products" aria-label="Sort products">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="newest">Newest first</SelectItem>
                    <SelectItem value="price-low">Price: low to high</SelectItem>
                    <SelectItem value="price-high">Price: high to low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="shop-filter-row">
              <div className="shop-filter-row__label"><SlidersHorizontal aria-hidden="true" /> Browse by</div>
              <div className="category-filters" role="group" aria-label="Filter by category">
                <Button
                  variant={selectedCategory === "All" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("All")}
                  aria-pressed={selectedCategory === "All"}
                >
                  All styles
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="shop-results-heading">
              <p>{visibleProducts.length} {visibleProducts.length === 1 ? "style" : "styles"}</p>
              <span>{selectedCategory === "All" ? "All categories" : selectedCategory} · shown in Nigerian Naira</span>
            </div>
            {visibleProducts.length ? (
              <div className="product-grid shop-product-grid">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={setSelectedProduct}
                    onAdd={addProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="shop-empty-state">
                <p className="eyebrow">No styles found</p>
                <h2>Let's try a different search.</h2>
                <p>Try another name or browse all of the collection.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchText("");
                    setSelectedCategory("All");
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </section>

        <section className="shop-note-band">
          <div className="section-shell">
            <p>Every pair is part of a client-facing demonstration. Product details, availability and order contact are illustrative.</p>
            <strong>From {formatNaira(Math.min(...products.map((product) => product.price)))} to {formatNaira(Math.max(...products.map((product) => product.price)))}</strong>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={addProduct}
      />
    </div>
  );
}