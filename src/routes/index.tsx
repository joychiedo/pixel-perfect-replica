import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductCard, ProductQuickView } from "@/components/storefront/product-card";
import { SiteFooter } from "@/components/storefront/site-footer";
import { SiteHeader } from "@/components/storefront/site-header";
import { useStorefront } from "@/components/storefront/storefront-context";
import { categoryHighlights, products, type Product } from "@/data/storefront";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Helen Easy Wear | Style made for every step" },
      {
        name: "description",
        content: "Discover elegant women's shoes that bring together everyday comfort and effortless style at Helen Easy Wear.",
      },
      { property: "og:title", content: "Helen Easy Wear | Style made for every step" },
      {
        property: "og:description",
        content: "Discover elegant women's shoes that bring together everyday comfort and effortless style at Helen Easy Wear.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { addToCart } = useStorefront();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const featuredProducts = products.filter((product) => product.featured).slice(0, 8);

  const addProduct = (product: Product) => {
    addToCart(product.id);
    setSelectedProduct(null);
  };

  return (
    <div className="storefront-page">
      <SiteHeader />
      <main>
        <section className="hero-stage" aria-labelledby="hero-title">
          <img
            className="hero-stage__image"
            src="/images/helen-hero-editorial.webp"
            alt="A woman in a flowing ivory dress wearing elegant caramel sandals"
            fetchPriority="high"
          />
          <div className="hero-stage__inner">
            <div className="hero-stage__copy">
              <p className="eyebrow">A softer step, a stronger sense of style</p>
              <h1 id="hero-title">Style made for every step.</h1>
              <p className="hero-stage__description">
                Discover shoes that bring together effortless style, comfort and confidence.
              </p>
              <div className="hero-stage__actions">
                <Button asChild size="lg">
                  <Link to="/shop">
                    Shop collection <ArrowUpRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="hero-stage__secondary">
                  <Link to="/" hash="categories">
                    Explore styles <ArrowDownRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="hero-stage__caption">
            <span>HELEN EASY WEAR</span>
            <span>Comfort, considered.</span>
          </div>
        </section>

        <section id="categories" className="content-section category-section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Find your feeling</p>
                <h2>Shop by category</h2>
              </div>
              <Link to="/shop" className="text-link">
                View all styles <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="category-grid">
              {categoryHighlights.map((item, index) => (
                <Link
                  key={item.category}
                  to="/shop"
                  search={{ category: item.category }}
                  className={`category-tile category-tile--${index + 1}`}
                >
                  <div className="category-tile__image-wrap">
                    <img src={item.image} alt={`${item.category} collection`} loading="lazy" />
                    <span className="category-tile__arrow"><ArrowUpRight aria-hidden="true" /></span>
                  </div>
                  <div className="category-tile__copy">
                    <h3>{item.category}</h3>
                    <p>{item.note}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="featured" className="content-section featured-section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Picked for your everyday</p>
                <h2>Little favourites</h2>
              </div>
              <Link to="/shop" className="text-link">
                Shop the collection <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="product-grid">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={setSelectedProduct}
                  onAdd={addProduct}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="our-story" className="brand-story-section">
          <div className="brand-story-section__image-wrap">
            <img src="/images/helen-product-05.webp" alt="A pair of clean, comfortable white sneakers" loading="lazy" />
          </div>
          <div className="brand-story-section__copy">
            <p className="eyebrow">A little more ease in every day</p>
            <h2>Comfort doesn't have to compromise style.</h2>
            <p>
              Helen Easy Wear is made for women who want to feel like themselves, wherever the day takes them. Thoughtful shapes, wearable details and a comfortable step — without waiting for a special occasion.
            </p>
            <Button asChild variant="outline">
              <Link to="/shop">Meet your next favourite <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>

        <section className="editorial-banner">
          <img src="/images/helen-product-08.webp" alt="Luna strappy sandals in a soft ivory finish" loading="lazy" />
          <div className="editorial-banner__copy">
            <p className="eyebrow">The little details, noticed</p>
            <h2>Every step deserves a little style.</h2>
            <Button asChild variant="secondary">
              <Link to="/shop">Shop now <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>

        <section className="content-section testimonial-section">
          <div className="section-shell">
            <div className="section-heading section-heading--center">
              <div>
                <p className="eyebrow">A note from the fitting room</p>
                <h2>Made for real days</h2>
              </div>
            </div>
            <p className="demo-label">Demo testimonial placeholders — not customer reviews</p>
            <div className="testimonial-grid">
              {[
                { quote: "The kind of pair that makes a long day feel a little lighter.", name: "A happy customer" },
                { quote: "So easy to style, and even easier to wear from morning to evening.", name: "A style lover" },
                { quote: "A lovely little detail that makes an everyday outfit feel finished.", name: "A Helen friend" },
              ].map((item) => (
                <figure className="testimonial-note" key={item.name}>
                  <span className="testimonial-note__mark" aria-hidden="true">“</span>
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>{item.name} <span>· demo placeholder</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section style-gallery-section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">The Helen edit</p>
                <h2>Small moments, good shoes</h2>
              </div>
              <p className="style-gallery-section__note">Concept imagery for the Helen Easy Wear storefront</p>
            </div>
            <div className="style-gallery">
              {[
                { image: "/images/helen-product-01.webp", alt: "Woven caramel sandals" },
                { image: "/images/helen-product-03.webp", alt: "Deep berry block heels" },
                { image: "/images/helen-product-09.webp", alt: "Classic tan loafers" },
                { image: "/images/helen-product-10.webp", alt: "Rosé slingback flats" },
              ].map((item) => (
                <div className="style-gallery__image" key={item.image}>
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="newsletter-section">
          <div className="newsletter-section__content">
            <p className="eyebrow">A little note from us</p>
            <h2>Good things, once in a while.</h2>
            <p>New arrivals, thoughtful finds and a little inspiration for your next step.</p>
            {newsletterSubmitted ? (
              <p className="newsletter-success" role="status">
                <Check aria-hidden="true" /> Thank you for trying this demo. Email addresses are not saved.
              </p>
            ) : (
              <form
                className="newsletter-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  setNewsletterSubmitted(true);
                }}
              >
                <label className="sr-only" htmlFor="newsletter-email">Email address</label>
                <input id="newsletter-email" type="email" placeholder="Your email address" required />
                <Button type="submit">Join the list <ArrowUpRight aria-hidden="true" /></Button>
              </form>
            )}
            <p className="newsletter-section__fine-print">Demo form only — no subscription is stored.</p>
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