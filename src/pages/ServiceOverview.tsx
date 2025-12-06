import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  ExternalLink,
  Copy,
  RefreshCw,
  Trash2,
  Globe,
  Shield,
  Clock,
  Database,
  Settings
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslations } from "@/lib/i18n-context";

// Mock service data
const mockServiceData = {
  "1": {
    id: "1",
    name: "My Blog",
    status: "live" as const,
    url: "https://myblog.example.com",
    uptime: "99.9%",
    daysActive: 15,
    lastBackup: "2 hours ago",
    template: "WordPress",
    region: "Europe – Paris",
    customDomain: "myblog.com",
    credentials: {
      username: "admin",
      password: "••••••••••••"
    },
    events: [
      { id: 1, type: "deployed", message: "Service deployed successfully", timestamp: "2 hours ago" },
      { id: 2, type: "backup", message: "Automatic backup completed", timestamp: "6 hours ago" },
      { id: 3, type: "update", message: "System update applied", timestamp: "1 day ago" },
    ]
  },
  "2": {
    id: "2",
    name: "Online Store", 
    status: "live" as const,
    url: "https://store.example.com",
    uptime: "98.7%",
    daysActive: 8,
    lastBackup: "6 hours ago",
    template: "PrestaShop",
    region: "US East – Virginia",
    customDomain: null,
    credentials: {
      username: "storeowner",
      password: "••••••••••••"
    },
    events: [
      { id: 1, type: "deployed", message: "Service deployed successfully", timestamp: "8 days ago" },
      { id: 2, type: "backup", message: "Automatic backup completed", timestamp: "6 hours ago" },
    ]
  }
};

export default function ServiceOverview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const t = useTranslations('ServiceOverview');

  const service = id ? mockServiceData[id as keyof typeof mockServiceData] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">{t('serviceNotFound')}</h1>
            <Button onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t('backToDashboard')}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: t('copiedTitle', { label }),
      description: t('copiedDescription', { label: label.toLowerCase() }),
    });
  };

  const openService = () => {
    window.open(service.url, "_blank");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "success";
      case "deploying":
        return "warning";
      case "attention":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case "deployed":
        return "🚀";
      case "backup":
        return "💾";
      case "update":
        return "⚡";
      default:
        return "📋";
    }
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4" />
              {t('backToDashboard')}
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{service.name}</h1>
                <Badge variant={getStatusColor(service.status)}>
                  {service.status === "live" ? t('statusLive') : service.status}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Globe className="h-4 w-4" />
                <span className="font-mono">{service.url}</span>
                <Button size="sm" variant="ghost" onClick={() => copyToClipboard(service.url, "URL")}>
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={openService}>
                <ExternalLink className="h-4 w-4 mr-2" />
                {t('openApp')}
              </Button>
              <Button variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                {t('regenerateAccess')}
              </Button>
              <Button variant="outline" className="text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                {t('removeService')}
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">{t('tabOverview')}</TabsTrigger>
            <TabsTrigger value="access">{t('tabAccess')}</TabsTrigger>
            <TabsTrigger value="events">{t('tabEvents')}</TabsTrigger>
            <TabsTrigger value="domain">{t('tabDomain')}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t('uptime')}</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-success">{service.uptime}</div>
                  <p className="text-xs text-muted-foreground">
                    {service.daysActive} {t('daysActive')}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t('lastBackup')}</CardTitle>
                  <Database className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{service.lastBackup}</div>
                  <p className="text-xs text-muted-foreground">
                    {t('automaticBackups')}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{t('region')}</CardTitle>
                  <Globe className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{service.region}</div>
                  <p className="text-xs text-muted-foreground">
                    {t('lowLatency')}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>{t('serviceInformation')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">{t('template')}</Label>
                    <div className="text-lg">{service.template}</div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">{t('status')}</Label>
                    <div className="text-lg capitalize">{service.status}</div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">{t('deployed')}</Label>
                    <div className="text-lg">{service.daysActive} {t('daysAgo')}</div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">{t('serviceURL')}</Label>
                    <div className="text-lg font-mono">{service.url}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Access Tab */}
          <TabsContent value="access" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  {t('accessCredentials')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{t('username')}</Label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 p-2 bg-muted rounded font-mono">
                        {service.credentials.username}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(service.credentials.username, t('username'))}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>{t('password')}</Label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 p-2 bg-muted rounded font-mono">
                        {showPassword ? "secure-password-123" : service.credentials.password}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? t('hide') : t('show')}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard("secure-password-123", t('password'))}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    {t('credentialsWarning', { template: service.template })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('recentEvents')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {service.events.map((event) => (
                    <div key={event.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                      <div className="text-lg">{getEventIcon(event.type)}</div>
                      <div className="flex-1">
                        <div className="font-medium">{event.message}</div>
                        <div className="text-sm text-muted-foreground">{event.timestamp}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Domain Tab */}
          <TabsContent value="domain" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  {t('customDomain')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {service.customDomain ? (
                  <div>
                    <div className="flex items-center gap-2 p-3 bg-success/10 rounded-lg border border-success/20">
                      <div className="w-3 h-3 bg-success rounded-full"></div>
                      <div className="flex-1">
                        <div className="font-medium">{service.customDomain}</div>
                        <div className="text-sm text-muted-foreground">{t('domainActive')}</div>
                      </div>
                    </div>

                    <div className="mt-4 p-4 bg-muted rounded-lg">
                      <h4 className="font-medium mb-2">{t('dnsConfiguration')}</h4>
                      <div className="space-y-2 text-sm font-mono">
                        <div>A Record: @ → 185.158.133.1</div>
                        <div>CNAME Record: www → {service.url}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="p-4 bg-muted rounded-lg text-center">
                      <h4 className="font-medium mb-2">{t('noCustomDomain')}</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        {t('currentlyAccessible', { url: service.url })}
                      </p>
                      <Button variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        {t('configureDomain')}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

// Add Label component import if needed
function Label({ children, className = "", ...props }: { children: React.ReactNode; className?: string; [key: string]: any }) {
  return (
    <label className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`} {...props}>
      {children}
    </label>
  );
}