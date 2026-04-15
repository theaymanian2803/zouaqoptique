import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, User, Menu, X, LogOut } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
  const { itemCount, setIsOpen } = useCart();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-foreground" aria-label="Menu">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/products?category=sunglasses" className="text-xs font-sans tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">Sunglasses</Link>
            <Link to="/products?category=bluelight" className="text-xs font-sans tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">Blue Light</Link>
            <Link to="/products?category=prescription" className="text-xs font-sans tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors">Prescription</Link>
          </nav>

          <Link to="/" className="font-serif text-xl md:text-2xl tracking-tight text-foreground">Optic Modern</Link>

          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" className="text-foreground hover:text-muted-foreground transition-colors">
              <Search size={18} />
            </button>
            {user ? (
              <button onClick={handleSignOut} className="hidden md:block text-foreground hover:text-muted-foreground transition-colors" aria-label="Sign out">
                <LogOut size={18} />
              </button>
            ) : (
              <Link to="/auth" className="hidden md:block text-foreground hover:text-muted-foreground transition-colors">
                <User size={18} />
              </Link>
            )}
            <button onClick={() => setIsOpen(true)} className="relative text-foreground hover:text-muted-foreground transition-colors" aria-label="Cart">
              <ShoppingBag size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-foreground text-background text-[10px] flex items-center justify-center font-sans">{itemCount}</span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <form onSubmit={handleSearch} className="pb-4 animate-fade-up">
            <input type="text" placeholder="Search frames..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} autoFocus className="w-full bg-transparent border-b border-border py-2 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors" />
          </form>
        )}

        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-3 animate-fade-up">
            <Link to="/products?category=sunglasses" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-sans tracking-widest uppercase text-muted-foreground">Sunglasses</Link>
            <Link to="/products?category=bluelight" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-sans tracking-widest uppercase text-muted-foreground">Blue Light</Link>
            <Link to="/products?category=prescription" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-sans tracking-widest uppercase text-muted-foreground">Prescription</Link>
            {user ? (
              <button onClick={() => { handleSignOut(); setMobileMenuOpen(false); }} className="block text-xs font-sans tracking-widest uppercase text-muted-foreground">Sign Out</button>
            ) : (
              <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="block text-xs font-sans tracking-widest uppercase text-muted-foreground">Account</Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
