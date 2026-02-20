import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import { Navigate } from "react-router-dom";
import { DollarSign, ShoppingBag, TrendingUp } from "lucide-react";

const DashboardPage = () => {
  const { user, role, loading } = useAuth();

  const { data: orders, isLoading } = useQuery({
    queryKey: ["my-orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;

  const paidOrders = orders?.filter((o) => o.status === "paid") ?? [];
  const totalSales = paidOrders.length;
  const totalBalance = paidOrders.reduce((sum, o) => sum + Number(o.total_price), 0);
  const pendingOrders = orders?.filter((o) => o.status === "pending") ?? [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container-catalog py-12">
        <h1 className="text-3xl font-display font-bold text-foreground mb-8">
          {role === "admin" ? "Dashboard Admin" : "Meu Painel"}
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-card border border-border rounded-lg p-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">Vendas Concluídas</p>
              <p className="text-2xl font-display font-bold text-foreground">{totalSales}</p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">Saldo Total</p>
              <p className="text-2xl font-display font-bold text-foreground">
                R$ {totalBalance.toFixed(2).replace(".", ",")}
              </p>
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">Pedidos Pendentes</p>
              <p className="text-2xl font-display font-bold text-foreground">{pendingOrders.length}</p>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <h2 className="text-xl font-display font-semibold text-foreground mb-4">Histórico de Pedidos</h2>
        {isLoading ? (
          <p className="text-muted-foreground font-body">Carregando...</p>
        ) : orders && orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-3 pr-4 text-muted-foreground font-medium">Produto</th>
                  <th className="py-3 pr-4 text-muted-foreground font-medium hidden sm:table-cell">Qtd</th>
                  <th className="py-3 pr-4 text-muted-foreground font-medium">Valor</th>
                  <th className="py-3 pr-4 text-muted-foreground font-medium">Status</th>
                  <th className="py-3 text-muted-foreground font-medium hidden md:table-cell">Data</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border">
                    <td className="py-3 pr-4 text-foreground">{order.product_name}</td>
                    <td className="py-3 pr-4 text-muted-foreground hidden sm:table-cell">{order.quantity}</td>
                    <td className="py-3 pr-4 text-foreground">
                      R$ {Number(order.total_price).toFixed(2).replace(".", ",")}
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        order.status === "paid"
                          ? "bg-green-100 text-green-800"
                          : order.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}>
                        {order.status === "paid" ? "Pago" : order.status === "pending" ? "Pendente" : "Cancelado"}
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground hidden md:table-cell">
                      {new Date(order.created_at).toLocaleDateString("pt-BR")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center py-10 text-muted-foreground font-body">Nenhum pedido encontrado.</p>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
