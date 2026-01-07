import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/currency";
import { Badge, Button } from "@/components/ui";

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
  price: number;
  salePrice?: number | null;
  rating?: number;
  reviewCount?: number;
  category?: string;
  attributes?: Record<string, string | number | boolean>;
  inStock?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

export function ProductCard({
  id,
  name,
  slug,
  image,
  price,
  salePrice,
  rating = 0,
  reviewCount = 0,
  category,
  attributes,
  inStock = true,
  isNew = false,
  isFeatured = false,
}: ProductCardProps) {
  const discount = salePrice ? Math.round(((price - salePrice) / price) * 100) : 0;
  
  return (
    <div className="group relative rounded-xl border border-gray-200 bg-white transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
      {/* Badges */}
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-1">
        {isNew && (
          <Badge variant="primary">New</Badge>
        )}
        {discount > 0 && (
          <Badge variant="danger">-{discount}%</Badge>
        )}
        {!inStock && (
          <Badge variant="secondary">Out of Stock</Badge>
        )}
      </div>

      {/* Wishlist Button */}
      <button className="absolute right-3 top-3 z-10 rounded-full bg-white/80 p-2 opacity-0 shadow-md backdrop-blur-sm transition-all hover:bg-white hover:text-red-500 group-hover:opacity-100 dark:bg-gray-800/80 dark:hover:bg-gray-800">
        <Heart className="h-4 w-4" />
      </button>

      {/* Image */}
      <Link href={`/products/${slug}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-t-xl bg-gray-100 dark:bg-gray-800">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-6xl text-gray-300">💎</div>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        {category && (
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-amber-600">
            {category}
          </p>
        )}

        {/* Name */}
        <Link href={`/products/${slug}`}>
          <h3 className="line-clamp-2 font-semibold text-gray-900 transition-colors hover:text-amber-600 dark:text-white dark:hover:text-amber-500">
            {name}
          </h3>
        </Link>

        {/* Attributes (e.g., Gold Purity, Weight) */}
        {attributes && (
          <div className="mt-2 flex flex-wrap gap-1">
            {attributes.gold_purity && (
              <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                {String(attributes.gold_purity)}
              </span>
            )}
            {attributes.weight && (
              <span className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                {String(attributes.weight)}g
              </span>
            )}
          </div>
        )}

        {/* Rating */}
        {rating > 0 && (
          <div className="mt-2 flex items-center gap-1">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    "h-3.5 w-3.5",
                    star <= rating
                      ? "fill-amber-400 text-amber-400"
                      : "fill-gray-200 text-gray-200"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviewCount})</span>
          </div>
        )}

        {/* Price */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {formatPrice(salePrice || price)}
          </span>
          {salePrice && (
            <span className="text-sm text-gray-500 line-through">
              {formatPrice(price)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <Button
          variant="gold"
          size="sm"
          className="mt-3 w-full"
          disabled={!inStock}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {inStock ? "Add to Cart" : "Out of Stock"}
        </Button>
      </div>
    </div>
  );
}

// Category Card
interface CategoryCardProps {
  name: string;
  slug: string;
  image?: string;
  productCount?: number;
}

export function CategoryCard({ name, slug, image, productCount }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${slug}`}
      className="group relative overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800"
    >
      <div className="aspect-square">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-800/30">
            <span className="text-4xl">💍</span>
          </div>
        )}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 text-center">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        {productCount !== undefined && (
          <p className="text-sm text-gray-300">{productCount} Products</p>
        )}
      </div>
    </Link>
  );
}
