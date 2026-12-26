import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Brain, Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
  DrawerHeader,
  DrawerFooter,
} from "@/components/ui/drawer";
import { MegaMenu } from "@/components/navigation/MegaMenu";
import { MobileNav } from "@/components/navigation/MobileNav";
import { mainNavigation, mobileNavigation } from "@/config/navigation";

const Navbar = () => {
  const { user, profile } = useAuth();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Esconde o chat flutuante (AlgoBot) quando o menu mobile está aberto.
  useEffect(() => {
    document.body.classList.toggle("nav-mobile-open", isDrawerOpen);
    return () => document.body.classList.remove("nav-mobile-open");
  }, [isDrawerOpen]);

  const getDashboardLink = () => {
    if (!user || !profile) return "/dashboard";
    return profile.role === "admin" ? "/dashboard" : "/dashboard/aluno";
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Link
            to="/home"
            className="inline-flex items-center gap-2 group transition-transform hover:scale-105"
          >
            <div className="relative">
              <img src="/brand-logo.png" alt="AlgoMaster" style={{ height: "var(--logo-site, 1.75rem)", width: "var(--logo-site, 1.75rem)" }} className="rounded-lg object-contain transition-transform group-hover:rotate-12" />
              <div className="absolute -inset-1 bg-primary/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              AlgoMaster
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {mainNavigation.map((route) => (
            <MegaMenu key={route.label} route={route} />
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle - visible on all screens */}
          <ThemeToggle />

          {user ? (
            <Link to={getDashboardLink()}>
              <Button className="hidden sm:inline-flex">
                Dashboard
              </Button>
              <Button size="sm" className="sm:hidden">
                Dashboard
              </Button>
            </Link>
          ) : (
            <Link to="/login">
              <Button variant="outline" className="hidden sm:inline-flex">
                Login
              </Button>
              <Button variant="outline" size="sm" className="sm:hidden">
                Login
              </Button>
            </Link>
          )}

          {/* Mobile Navigation */}
          <div className="lg:hidden">
            <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
              <DrawerTrigger asChild>
                <button className="p-2 rounded-md hover:bg-muted/60 transition-colors">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Menu</span>
                </button>
              </DrawerTrigger>

              <DrawerContent className="inset-0 mt-0 flex h-dvh max-h-dvh flex-col rounded-none">
                <DrawerHeader className="border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="/brand-logo.png" alt="AlgoMaster" className="h-6 w-6 rounded object-contain" />
                      <span className="font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        AlgoMaster
                      </span>
                    </div>
                    <DrawerClose asChild>
                      <button className="p-2 rounded-md hover:bg-muted/60 transition-colors">
                        <X className="h-5 w-5" />
                        <span className="sr-only">Fechar</span>
                      </button>
                    </DrawerClose>
                  </div>
                </DrawerHeader>

                <div className="flex-1 overflow-y-auto px-4 py-2">
                  <MobileNav
                    routes={mobileNavigation}
                    onNavigate={() => setIsDrawerOpen(false)}
                  />
                </div>

                <DrawerFooter className="border-t">
                  <div className="text-sm text-muted-foreground text-center w-full">
                    © {new Date().getFullYear()} AlgoMaster. Todos os direitos reservados.
                  </div>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
