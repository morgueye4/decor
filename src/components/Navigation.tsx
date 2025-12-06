import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, Plus, Zap, HelpCircle, User, LogOut, Languages } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { useTranslations } from "@/lib/i18n-context";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { data: session } = useSession();
  const t = useTranslations('Navigation');
  const tCommon = useTranslations('Common');

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };
  
  return (
    <nav className="border-b bg-gradient-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-sm">SD</span>
              </div>
              <span className="font-semibold text-lg">Decor</span>
            </Link>
            
            <div className="flex space-x-4">
              <Button
                variant={isActive("/") ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/" className="flex items-center gap-2">
                  {t('home')}
                </Link>
              </Button>

              <Button
                variant={isActive("/gallery") ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/gallery" className="flex items-center gap-2">
                  {t('apps')}
                </Link>
              </Button>
              
              <Button
                variant={isActive("/dashboard") ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/dashboard" className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  {t('dashboard')}
                </Link>
              </Button>

              <Button
                variant={isActive("/deploy") ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/deploy" className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  {t('deploy')}
                </Link>
              </Button>

              <Button
                variant={isActive("/automation") ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/automation" className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  {t('automation')}
                </Link>
              </Button>

              <Button
                variant={isActive("/help") ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/help" className="flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  {t('help')}
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Languages className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>{tCommon('language')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="p-2">
                  <LanguageSwitcher />
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {session ? (
              <>
                <Badge variant="secondary" className="hidden sm:flex">
                  {session.user.name || session.user.email}
                </Badge>

                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/login">{tCommon('login')}</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/signup">{tCommon('signup')}</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}