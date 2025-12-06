import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, Plus, Languages, Menu, X } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { useTranslations } from "@/lib/i18n-context";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function StickyHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const { data: session } = useSession();
  const t = useTranslations('Navigation');
  const tCommon = useTranslations('Common');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    await signOut();
    navigate("/");
    setMobileMenuOpen(false);
  };

  // Public navigation links (when NOT logged in)
  const publicLinks = [
    { path: "/", label: t('home'), icon: null },
    { path: "/gallery", label: t('apps'), icon: null },
  ];

  // Authenticated navigation links (when logged in)
  const authenticatedLinks = [
    { path: "/", label: t('home'), icon: null },
    { path: "/gallery", label: t('apps'), icon: null },
    { path: "/dashboard", label: t('dashboard'), icon: Home },
    { path: "/deploy", label: t('deploy'), icon: Plus },
    // TODO: Implement automation features later
    // { path: "/automation", label: t('automation'), icon: Zap },
  ];

  const navLinks = session ? authenticatedLinks : publicLinks;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-300 ease-in-out">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-primary rounded-md flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
              <span className="text-white font-bold text-sm">SD</span>
            </div>
            <span className="font-semibold text-lg hidden sm:inline transition-colors duration-200 group-hover:text-primary">{t('decor')}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Button
                key={link.path}
                variant={isActive(link.path) ? "default" : "ghost"}
                size="sm"
                asChild
                className="transition-all duration-200 hover:scale-105"
              >
                <Link to={link.path} className="flex items-center gap-2">
                  {link.icon && <link.icon className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12" />}
                  {link.label}
                </Link>
              </Button>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-2">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="hidden sm:flex transition-all duration-200 hover:scale-105">
                  <Languages className="h-4 w-4 transition-transform duration-200 hover:rotate-12" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 animate-in fade-in-0 zoom-in-95 slide-in-from-top-2">
                <DropdownMenuLabel>{tCommon('language')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="p-2">
                  <LanguageSwitcher />
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Auth Actions */}
            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden md:flex transition-all duration-200 hover:scale-105">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center transition-transform duration-200 hover:scale-110">
                        <span className="text-white text-xs font-semibold">
                          {(session.user.name || session.user.email || 'U').charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-sm">{session.user.name || session.user.email}</span>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 animate-in fade-in-0 zoom-in-95 slide-in-from-top-2">
                  <DropdownMenuLabel>
                    {session.user.name || session.user.email}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer transition-colors duration-150">
                    {tCommon('logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild className="transition-all duration-200 hover:scale-105">
                  <Link to="/login">{tCommon('login')}</Link>
                </Button>
                <Button size="sm" asChild className="transition-all duration-200 hover:scale-105 hover:shadow-lg">
                  <Link to="/signup">{tCommon('signup')}</Link>
                </Button>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden transition-all duration-200 hover:scale-105">
                  <Menu className="h-5 w-5 transition-transform duration-200 hover:rotate-90" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] animate-in slide-in-from-right duration-300">
                <SheetHeader>
                  <SheetTitle>{t('decor')}</SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col space-y-4">
                  {/* Mobile Navigation Links */}
                  {navLinks.map((link) => (
                    <Button
                      key={link.path}
                      variant={isActive(link.path) ? "default" : "ghost"}
                      className="justify-start"
                      asChild
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Link to={link.path} className="flex items-center gap-2">
                        {link.icon && <link.icon className="h-4 w-4" />}
                        {link.label}
                      </Link>
                    </Button>
                  ))}

                  <div className="pt-4 border-t">
                    {/* Language Switcher in Mobile */}
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">{tCommon('language')}</p>
                      <LanguageSwitcher />
                    </div>

                    {/* Auth Actions in Mobile */}
                    {session ? (
                      <div className="space-y-2">
                        <div className="p-3 bg-muted rounded-md">
                          <p className="text-sm font-medium">{session.user.name || session.user.email}</p>
                        </div>
                        <Button variant="outline" className="w-full" onClick={handleLogout}>
                          {tCommon('logout')}
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full" asChild onClick={() => setMobileMenuOpen(false)}>
                          <Link to="/login">{tCommon('login')}</Link>
                        </Button>
                        <Button className="w-full" asChild onClick={() => setMobileMenuOpen(false)}>
                          <Link to="/signup">{tCommon('signup')}</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

