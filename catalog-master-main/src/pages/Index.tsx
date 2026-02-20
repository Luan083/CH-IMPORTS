import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import heroBanner from "@/assets/hero-banner.jpg";

const categories = [
  { value: "all", label: "Todos" },
  { value: "roupas", label: "Roupas" },
  { value: "relogios", label: "Relógios" },
  { value: "acessorios", label: "Acessórios" },
] as const;

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const { data: products, isLoading } = useQuery({
    queryKey: ["products", activeCategory],
    queryFn: async () => {
      let query = supabase.from("products").select("*").order("created_at", { ascending: false });
      if (activeCategory !== "all") {
        query = query.eq("category", activeCategory as any);
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img src={heroBanner} alt="Catálogo de moda luxo" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground tracking-tight">
              CH IMPORTS
            </h1>
            <p className="mt-3 text-lg text-primary-foreground/80 font-body tracking-wide">
              Moda Masculina · Relógios · Acessórios
            </p>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <main className="container-catalog py-12">
        <div className="flex items-center justify-center gap-4 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2 rounded-full text-sm font-body tracking-wide transition-colors border ${
                activeCategory === cat.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:border-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-muted rounded-lg mb-3" />
                <div className="h-3 bg-muted rounded w-1/3 mb-2" />
                <div className="h-4 bg-muted rounded w-2/3 mb-1" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-body text-lg">
              Nenhum produto encontrado.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container-catalog text-center">
          <p className="text-sm text-muted-foreground font-body">
            © 2026 CH Imports – Moda Masculina. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
