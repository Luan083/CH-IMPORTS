import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Shirt } from "lucide-react";

const roleLabels: Record<string, string> = {
  admin: "Administrador",
  employee: "Funcionário",
  client: "Cliente",
};

const AccountPage = () => {
  const { user, role } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container-catalog py-12 max-w-lg">
        <h1 className="text-3xl font-display font-bold text-foreground mb-6">Minha Conta</h1>
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
              <Shirt className="h-8 w-8 text-accent" />
            </div>
            <div>
              <p className="font-display text-xl font-bold text-foreground">{user?.user_metadata?.full_name || user?.email?.split("@")[0]}</p>
              <Badge variant="secondary" className="mt-1 font-body">
                {role ? roleLabels[role] : "Carregando..."}
              </Badge>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-body">Email</p>
            <p className="font-body text-foreground">{user?.email}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AccountPage;
