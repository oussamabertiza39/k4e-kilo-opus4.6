import { Link, Outlet } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";

export default function Layout() {
  const { itemCount } = useCart();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold tracking-tight">
            Kit4Elite
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              to="/"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Home
            </Link>
            <Link
              to="/cart"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Cart
            </Link>
            <Link
              to="/checkout"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Checkout
            </Link>
          </nav>

          {/* Cart Icon */}
          <Link to="/cart" className="relative flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-3 h-5 w-5 flex items-center justify-center rounded-full p-0 text-xs"
              >
                {itemCount}
              </Badge>
            )}
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Kit4Elite. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
