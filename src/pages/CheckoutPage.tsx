import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    delivery: "pickup",
    payment: "pix",
  });

  const set = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ title: "Faça login", description: "Você precisa estar logado para finalizar a compra.", variant: "destructive" });
      navigate("/auth");
      return;
    }

    setLoading(true);
    try {
      // Create orders for each cart item
      const orderInserts = items.map((item) => ({
        buyer_id: user.id,
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        unit_price: Number(item.product.price),
        total_price: Number(item.product.price) * item.quantity,
        status: "pending" as const,
        payment_method: form.payment,
      }));

      const { error } = await supabase.from("orders").insert(orderInserts);
      if (error) throw error;

      toast({ title: "Pedido criado!", description: "Seu pedido foi registrado com sucesso." });
      clearCart();
      navigate("/dashboard");
    } catch (error: any) {
      toast({ title: "Erro", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate("/carrinho");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container-catalog py-12 max-w-2xl">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">Finalizar Compra</h1>

        {/* Order summary */}
        <div className="bg-card border border-border rounded-lg p-4 mb-8">
          <h2 className="font-display font-semibold text-foreground mb-3">Resumo do Pedido</h2>
          {items.map((item) => (
            <div key={item.product.id} className="flex justify-between text-sm font-body py-1">
              <span className="text-foreground">{item.quantity}x {item.product.name}</span>
              <span className="text-muted-foreground">R$ {(Number(item.product.price) * item.quantity).toFixed(2).replace(".", ",")}</span>
            </div>
          ))}
          <div className="border-t border-border mt-2 pt-2 flex justify-between font-display font-bold text-foreground">
            <span>Total</span>
            <span>R$ {total.toFixed(2).replace(".", ",")}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nome completo</Label>
              <Input value={form.name} onChange={(e) => set("name", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label>Telefone</Label>
              <Input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Endereço completo</Label>
            <Input value={form.address} onChange={(e) => set("address", e.target.value)} required />
          </div>

          <div className="space-y-3">
            <Label className="text-base font-display">Entrega</Label>
            <RadioGroup value={form.delivery} onValueChange={(v) => set("delivery", v)}>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="pickup" id="pickup" />
                <Label htmlFor="pickup" className="font-body cursor-pointer">Buscar na loja</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="delivery" id="delivery" />
                <Label htmlFor="delivery" className="font-body cursor-pointer">Entrega</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label className="text-base font-display">Forma de pagamento</Label>
            <RadioGroup value={form.payment} onValueChange={(v) => set("payment", v)}>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="pix" id="pix" />
                <Label htmlFor="pix" className="font-body cursor-pointer">Pix</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="font-body cursor-pointer">Cartão</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="font-body cursor-pointer">Dinheiro</Label>
              </div>
            </RadioGroup>
          </div>

          <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/80" disabled={loading}>
            {loading ? "Processando..." : "Confirmar Pedido"}
          </Button>
        </form>
      </main>
    </div>
  );
};

export default CheckoutPage;
