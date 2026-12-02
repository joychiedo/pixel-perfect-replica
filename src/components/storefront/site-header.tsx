import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Minus, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DEMO_WHATSAPP_LABEL,
  DEMO_WHATSAPP_NUMBER,
} from "@/data/storefront";
import { formatNaira } from "@/lib/storefront-utils";
import { useStorefront } from "@/components/storefront/storefront-context";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "Shop", to: "/shop" as const },
  { label: "Categories", to: "/" as const, hash: "categories" },
  { label: "Our story", to: "/" as const, hash: "our-story" },
  { label: "Contact", to: "/" as const, hash: "contact" },
];

export function SiteHeader() {
  const { entries, itemCount, subtotal, addToCart, changeQuantity, removeFromCart } = useStorefront();
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const startWhatsAppOrder = () => {
    const lines = entries
      .map(({ product, quantity }) => `${product.name} × ${quantity} — ${formatNaira(product.price * quantity)}`)
      .join("\n");
    const message = [
      "Hello Helen Easy Wear, I'd like to ask about this order:",
      "",
      lines,
      "",
      `Subtotal: ${formatNaira(subtotal)}`,
      "This request is from the storefront demo.",
    ].join("\n");
    window.open(
      `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <>
      <div className="announcement-bar">
        <p>Step into style — find your next favourite pair.</p>
        <span>Thoughtful comfort, beautifully considered</span>
      </div>
      <header className="store-header">
        <div className="store-header__inner">
          <div className="store-header__mobile-menu">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu aria-hidden="true" />
            </Button>
          </div>
          <Link to="/" className="wordmark" aria-label="Helen Easy Wear home">
            <span className="wordmark__name">HELEN</span>
            <span className="wordmark__sub">EASY WEAR</span>
          </Link>
          <nav className="store-header__navigation" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                {...(item.hash ? { hash: item.hash } : {})}
                className="store-header__link"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="store-header__actions">
            <Button asChild variant="ghost" size="icon" aria-label="Search styles">
              <Link to="/shop">
                <Search aria-hidden="true" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              className="header-cart-button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag, ${itemCount} items`}
            >
              <ShoppingBag aria-hidden="true" />
              <span className="header-cart-button__label">Bag</span>
              <span className="header-cart-count" aria-live="polite">{itemCount}</span>
            </Button>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="mobile-menu-sheet">
          <SheetHeader className="mobile-menu-sheet__header">
            <SheetTitle className="font-display text-3xl font-medium">HELEN</SheetTitle>
            <SheetDescription className="eyebrow">Easy Wear</SheetDescription>
          </SheetHeader>
          <nav className="mobile-menu-sheet__navigation" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <SheetClose asChild key={item.label}>
                <Link
                  to={item.to}
                  {...(item.hash ? { hash: item.hash } : {})}
                  className="mobile-menu-sheet__link"
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
          </nav>
          <p className="mobile-menu-sheet__note">Everyday ease, with a little more intention.</p>
        </SheetContent>
      </Sheet>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent className="cart-sheet">
          <SheetHeader className="cart-sheet__header">
            <SheetTitle className="font-display text-3xl font-medium">Your bag</SheetTitle>
            <SheetDescription>
              {itemCount === 1 ? "1 pair, considered." : `${itemCount} pairs, considered.`}
            </SheetDescription>
          </SheetHeader>
          {entries.length ? (
            <>
              <div className="cart-sheet__items">
                {entries.map(({ product, quantity }) => (
                  <article className="cart-line" key={product.id}>
                    <img className="cart-line__image" src={product.image} alt={product.name} />
                    <div className="cart-line__details">
                      <p className="cart-line__category">{product.category}</p>
                      <h3 className="cart-line__name">{product.name}</h3>
                      <p className="cart-line__price">{formatNaira(product.price)}</p>
                      <div className="cart-line__controls">
                        <div className="quantity-control" aria-label={`${quantity} of ${product.name}`}>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="quantity-control__button"
                            aria-label={`Remove one ${product.name}`}
                            onClick={() => changeQuantity(product.id, -1)}
                          >
                            <Minus aria-hidden="true" />
                          </Button>
                          <span aria-live="polite">{quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="quantity-control__button"
                            aria-label={`Add one ${product.name}`}
                            onClick={() => addToCart(product.id)}
                          >
                            <Plus aria-hidden="true" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="cart-line__remove"
                          aria-label={`Remove ${product.name} from bag`}
                          onClick={() => removeFromCart(product.id)}
                        >
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                    <span className="cart-line__total">{formatNaira(product.price * quantity)}</span>
                  </article>
                ))}
              </div>
              <div className="cart-sheet__summary">
                <div className="cart-sheet__subtotal">
                  <span>Subtotal</span>
                  <strong>{formatNaira(subtotal)}</strong>
                </div>
                <p>Delivery details can be confirmed when you message us.</p>
                <Button className="w-full" onClick={startWhatsAppOrder}>
                  Continue with WhatsApp
                </Button>
                <p className="cart-sheet__demo-note">
                  Demo only. WhatsApp {DEMO_WHATSAPP_LABEL} is a placeholder and must be replaced before launch.
                </p>
              </div>
            </>
          ) : (
            <div className="cart-empty">
              <ShoppingBag aria-hidden="true" />
              <h3>Your bag is taking a little break.</h3>
              <p>Find a pair that feels like you.</p>
              <SheetClose asChild>
                <Button asChild variant="outline">
                  <Link to="/shop">Explore the collection</Link>
                </Button>
              </SheetClose>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}