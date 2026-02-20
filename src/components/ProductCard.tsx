import { Tables } from "@/integrations/supabase/types";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  product: Tables<"products">;
}

const categoryLabels: Record<string, string> = {
  roupas: "Roupas",
  relogios: "Relógios",
  acessorios: "Acessórios",
};

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <div className="group animate-fade-in">
      <div className="aspect-[3/4] overflow-hidden rounded-lg bg-secondary mb-3 relative">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            Sem imagem
          </div>
        )}
        <Button
          size="sm"
          className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-accent text-accent-foreground hover:bg-gold-dark"
          onClick={() => addItem(product)}
        >
          <ShoppingCart className="h-4 w-4 mr-1" /> Adicionar
        </Button>
      </div>
      <div className="space-y-1">
        <span className="text-xs font-body text-accent uppercase tracking-widest">
          {categoryLabels[product.category] || product.category}
        </span>
        <h3 className="font-display text-lg font-medium text-foreground leading-tight">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 font-body">
            {product.description}
          </p>
        )}
        <p className="text-base font-body font-semibold text-foreground">
          R$ {Number(product.price).toFixed(2).replace(".", ",")}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
