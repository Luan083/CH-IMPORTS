import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type AuthView = "login" | "signup" | "forgot";

const AuthPage = () => {
  const [view, setView] = useState<AuthView>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [selectedRole, setSelectedRole] = useState<"client" | "employee">("client");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (view === "login") {
        await signIn(email, password);
        navigate("/");
      } else if (view === "signup") {
        await signUp(email, password, fullName, selectedRole);
        toast({
          title: "Conta criada!",
          description: "Verifique seu email para confirmar sua conta.",
        });
      } else if (view === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast({
          title: "Email enviado!",
          description: "Verifique sua caixa de entrada para redefinir sua senha.",
        });
      }
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl tracking-tight font-bold font-serif text-accent">
            CH IMPORTS
          </h1>
          <p className="mt-2 text-muted-foreground font-body">
            {view === "login" && "Entre na sua conta"}
            {view === "signup" && "Crie sua conta"}
            {view === "forgot" && "Recuperar senha"}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-card p-8 rounded-lg border border-border shadow-sm"
        >
          {view === "signup" && (
            <div className="space-y-2">
              <Label htmlFor="fullName">Nome completo</Label>
              <Input
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Seu nome"
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
            />
          </div>

          {view !== "forgot" && (
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
          )}

          {view === "signup" && (
            <div className="space-y-3">
              <Label>Tipo de conta</Label>
              <RadioGroup
                value={selectedRole}
                onValueChange={(v) => setSelectedRole(v as "client" | "employee")}
                className="flex gap-6"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="client" id="role-client" />
                  <Label htmlFor="role-client" className="cursor-pointer font-body">
                    Cliente
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="employee" id="role-employee" />
                  <Label htmlFor="role-employee" className="cursor-pointer font-body">
                    Vendedor
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading
              ? "Carregando..."
              : view === "login"
              ? "Entrar"
              : view === "signup"
              ? "Criar conta"
              : "Enviar link"}
          </Button>

          {view === "login" && (
            <button
              type="button"
              onClick={() => setView("forgot")}
              className="block w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Esqueceu a senha?
            </button>
          )}

          <p className="text-center text-sm text-muted-foreground">
            {view === "login" ? "Não tem conta?" : "Já tem conta?"}{" "}
            <button
              type="button"
              onClick={() => setView(view === "login" ? "signup" : "login")}
              className="underline text-accent hover:text-accent/80"
            >
              {view === "login" ? "Cadastre-se" : "Faça login"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
