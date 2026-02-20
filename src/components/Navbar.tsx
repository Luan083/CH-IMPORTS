import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { LogOut, User, LayoutDashboard, Menu, X, ShoppingCart } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, role, signOut } = useAuth();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container-catalog flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-display font-bold tracking-wider text-foreground">
          CH IMPORTS
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors">
            Catálogo
          </Link>
          <Link to="/carrinho" className="relative text-sm font-body text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
            <ShoppingCart className="h-4 w-4" />
            Carrinho
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-body">
                {itemCount}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                <LayoutDashboard className="h-4 w-4" />
                Painel
              </Link>
              {role === "admin" && (
                <Link to="/admin" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                  Admin
                </Link>
              )}
              {role === "employee" && (
                <Link to="/vendedor" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                  Produtos
                </Link>
              )}
              <Link to="/conta" className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                <User className="h-4 w-4" />
                Conta
              </Link>
              <Button variant="ghost" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4 mr-1" /> Sair
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button variant="outline" size="sm">Entrar</Button>
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <Link to="/carrinho" className="relative">
            <ShoppingCart className="h-5 w-5 text-foreground" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center font-body">
                {itemCount}
              </span>
            )}
          </Link>
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-3">
          <Link to="/" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>Catálogo</Link>
          <Link to="/carrinho" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>Carrinho</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>Painel</Link>
              {role === "admin" && (
                <Link to="/admin" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>Admin</Link>
              )}
              {role === "employee" && (
                <Link to="/vendedor" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>Produtos</Link>
              )}
              <Link to="/conta" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>Conta</Link>
              <button className="text-sm text-destructive" onClick={() => { signOut(); setMobileOpen(false); }}>Sair</button>
            </>
          ) : (
            <Link to="/auth" className="block text-sm text-accent" onClick={() => setMobileOpen(false)}>Entrar</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
