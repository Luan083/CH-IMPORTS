import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";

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
          <div>
            <p className="text-sm text-muted-foreground font-body">Email</p>
            <p className="font-body text-foreground">{user?.email}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-body">Tipo de conta</p>
            <Badge variant="secondary" className="mt-1 font-body">
              {role ? roleLabels[role] : "Carregando..."}
            </Badge>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AccountPage;
