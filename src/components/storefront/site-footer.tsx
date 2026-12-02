import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DEMO_EMAIL, DEMO_WHATSAPP_LABEL, DEMO_WHATSAPP_NUMBER } from "@/data/storefront";

export function SiteFooter() {
  return (
    <footer id="contact" className="store-footer">
      <div className="store-footer__main">
        <div className="store-footer__brand">
          <Link to="/" className="wordmark wordmark--footer" aria-label="Helen Easy Wear home">
            <span className="wordmark__name">HELEN</span>
            <span className="wordmark__sub">EASY WEAR</span>
          </Link>
          <p>Beautifully considered shoes for the way you move through life.</p>
        </div>
        <div className="store-footer__column">
          <h2>Explore</h2>
          <Link to="/shop">Shop all</Link>
          <Link to="/" hash="categories">Categories</Link>
          <Link to="/" hash="our-story">Our story</Link>
        </div>
        <div className="store-footer__column store-footer__contact">
          <h2>Say hello</h2>
          <a href={`mailto:${DEMO_EMAIL}`}>{DEMO_EMAIL}</a>
          <a href={`https://wa.me/${DEMO_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            WhatsApp · {DEMO_WHATSAPP_LABEL}
          </a>
          <p>Contact details shown are placeholders for this demo.</p>
        </div>
        <div className="store-footer__social">
          <Button asChild variant="outline" size="icon" aria-label="Instagram placeholder">
            <Link to="/" hash="contact">
              <Instagram aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="icon" aria-label="WhatsApp placeholder">
            <a href={`https://wa.me/${DEMO_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" />
            </a>
          </Button>
          <span>Social links are placeholders.</span>
        </div>
      </div>
      <div className="store-footer__bottom">
        <span>© {new Date().getFullYear()} Helen Easy Wear</span>
        <span>Style made for every step.</span>
      </div>
    </footer>
  );
}