import { useCart } from "@/contexts/CartContext";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { items, updateQuantity, removeItem, total } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container-catalog py-12 max-w-3xl">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">Carrinho</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-body text-lg mb-4">Seu carrinho está vazio.</p>
            <Link to="/">
              <Button>Continuar comprando</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 items-center bg-card border border-border rounded-lg p-4">
                  <div className="h-20 w-20 rounded overflow-hidden bg-secondary flex-shrink-0">
                    {item.product.image_url ? (
                      <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">Sem img</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-medium text-foreground truncate">{item.product.name}</h3>
                    <p className="text-sm text-muted-foreground font-body">
                      R$ {Number(item.product.price).toFixed(2).replace(".", ",")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-body text-foreground">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <p className="font-body font-semibold text-foreground w-24 text-right">
                    R$ {(Number(item.product.price) * item.quantity).toFixed(2).replace(".", ",")}
                  </p>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(item.product.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-border pt-6 flex items-center justify-between">
              <p className="text-xl font-display font-bold text-foreground">
                Total: R$ {total.toFixed(2).replace(".", ",")}
              </p>
              <Link to="/checkout">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-gold-dark">
                  Finalizar Compra
                </Button>
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default CartPage;
