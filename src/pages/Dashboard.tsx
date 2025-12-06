import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { Plus, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { useTranslations } from "@/lib/i18n-context";

// Mock data for demonstration
const mockServices = [
  {
    id: "1",
    name: "My Blog",
    status: "live" as const,
    url: "https://myblog.example.com",
    uptime: "99.9%",
    daysActive: 15,
    lastBackup: "2 hours ago"
  },
  {
    id: "2", 
    name: "Online Store",
    status: "live" as const,
    url: "https://store.example.com",
    uptime: "98.7%",
    daysActive: 8,
    lastBackup: "6 hours ago"
  },
  {
    id: "3",
    name: "Learning Platform",
    status: "deploying" as const,
    url: "https://learn.example.com",
    uptime: "—",
    daysActive: 0
  }
];

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const t = useTranslations('Dashboard');

  const filteredServices = mockServices.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleServiceClick = (serviceId: string) => {
    navigate(`/service/${serviceId}`);
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">{t('title')}</h1>
            <p className="text-muted-foreground mt-1">
              {t('description')}
            </p>
          </div>

          <Button asChild variant="gradient" size="lg">
            <Link to="/deploy" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              {t('deployNewApp')}
            </Link>
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">{t('noServicesFound')}</h2>
              <p className="text-muted-foreground mb-6">
                {searchTerm ? t('adjustSearch') : t('getStarted')}
              </p>
              {!searchTerm && (
                <Button asChild variant="gradient">
                  <Link to="/deploy">{t('deployFirstApp')}</Link>
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                {...service}
                onClick={() => handleServiceClick(service.id)}
              />
            ))}
          </div>
        )}

        {/* Quick Stats */}
        {filteredServices.length > 0 && (
          <div className="mt-12 bg-gradient-card rounded-lg p-6">
            <h3 className="font-semibold mb-4">{t('quickOverview')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">{mockServices.filter(s => s.status === 'live').length}</div>
                <div className="text-sm text-muted-foreground">{t('servicesLive')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">{mockServices.filter(s => s.status === 'deploying').length}</div>
                <div className="text-sm text-muted-foreground">{t('currentlyDeploying')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">99.1%</div>
                <div className="text-sm text-muted-foreground">{t('averageUptime')}</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}