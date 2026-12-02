import { ArrowUpRight, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatNaira } from "@/lib/storefront-utils";
import type { Product } from "@/data/storefront";

type ProductCardProps = {
  product: Product;
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onOpen, onAdd }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <Button
          variant="ghost"
          className="product-card__image-button h-auto w-full rounded-none p-0 hover:bg-transparent"
          onClick={() => onOpen(product)}
          aria-label={`View ${product.name} details`}
        >
          <img className="product-card__image" src={product.image} alt={product.name} loading="lazy" />
        </Button>
        {product.badge ? <span className="product-card__badge">{product.badge}</span> : null}
        <Button
          className="product-card__quick-add"
          variant="secondary"
          size="icon"
          onClick={() => onAdd(product)}
          disabled={!product.available}
          aria-label={`Add ${product.name} to bag`}
        >
          <Plus aria-hidden="true" />
        </Button>
      </div>
      <div className="product-card__info">
        <div>
          <p className="product-card__category">{product.category}</p>
          <Button
            variant="link"
            className="product-card__name h-auto p-0 text-left text-foreground"
            onClick={() => onOpen(product)}
          >
            {product.name}
          </Button>
        </div>
        <span className="product-card__price">{formatNaira(product.price)}</span>
      </div>
      <Button
        variant="outline"
        className="product-card__add-button"
        onClick={() => onAdd(product)}
        disabled={!product.available}
      >
        {product.available ? "Add to bag" : "Sold out"}
        <ArrowUpRight aria-hidden="true" />
      </Button>
    </article>
  );
}

export function ProductQuickView({
  product,
  onClose,
  onAdd,
}: {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product) => void;
}) {
  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      {product ? (
        <DialogContent className="product-dialog max-w-3xl border-border p-0">
          <div className="product-dialog__layout">
            <img className="product-dialog__image" src={product.image} alt={product.name} />
            <div className="product-dialog__copy">
              <p className="eyebrow">{product.category}</p>
              <DialogHeader className="product-dialog__heading">
                <DialogTitle className="font-display text-4xl font-medium leading-tight">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="product-dialog__price">
                  {formatNaira(product.price)}
                </DialogDescription>
              </DialogHeader>
              <p className="product-dialog__description">{product.description}</p>
              <p className="product-dialog__availability">
                <span className="product-dialog__availability-dot" />
                {product.available ? "Available in this demo" : "Currently unavailable"}
              </p>
              <Button
                className="w-full"
                onClick={() => onAdd(product)}
                disabled={!product.available}
              >
                Add to bag · {formatNaira(product.price)}
              </Button>
              <p className="product-dialog__note">Demo item · product details and availability are illustrative.</p>
            </div>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}