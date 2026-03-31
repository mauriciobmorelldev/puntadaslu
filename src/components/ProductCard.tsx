import ProductTagCard from "@/components/ProductTagCard";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <ProductTagCard
      category={product.category}
      name={product.name}
      price={formatPrice(product.price)}
      badge={product.tag}
      image={product.image}
      href={`/producto/${product.slug}`}
    />
  );
}
