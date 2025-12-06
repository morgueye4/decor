import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { Zap, Shield, Users, ArrowRight, Play, FileText, Cloud, ShoppingCart, GraduationCap, Package } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { useTranslations } from "@/lib/i18n-context";

export default function Landing() {
  const { data: session } = useSession();
  const t = useTranslations('Landing');
  const tCommon = useTranslations('Common');
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const softwareExamples = [
    {
      id: "wordpress",
      name: "WordPress",
      description: "The world's most popular CMS for blogs and websites",
      icon: FileText,
      category: "CMS",
      color: "text-blue-500"
    },
    {
      id: "nextcloud",
      name: "Nextcloud",
      description: "Self-hosted file sync and collaboration platform",
      icon: Cloud,
      category: "Productivity",
      color: "text-cyan-500"
    },
    {
      id: "woocommerce",
      name: "WooCommerce",
      description: "Powerful e-commerce platform built on WordPress",
      icon: ShoppingCart,
      category: "E-commerce",
      color: "text-purple-500"
    },
    {
      id: "odoo",
      name: "Odoo",
      description: "Complete business management suite (ERP, CRM, and more)",
      icon: Package,
      category: "Business",
      color: "text-green-500"
    },
    {
      id: "moodle",
      name: "Moodle",
      description: "Leading open-source learning management system",
      icon: GraduationCap,
      category: "Education",
      color: "text-orange-500"
    },
    {
      id: "ghost",
      name: "Ghost",
      description: "Modern publishing platform for professional bloggers",
      icon: FileText,
      category: "CMS",
      color: "text-gray-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 pt-16">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            {t('hero.title')}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            {t('hero.description')}
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/gallery" className="flex items-center gap-2">
                {t('hero.browseApps')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to={session ? "/dashboard" : "/signup"}>{t('hero.getStarted')}</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="bg-gradient-card border-0">
            <CardHeader className="text-center">
              <Zap className="h-12 w-12 mx-auto mb-4 text-primary" />
              <CardTitle>{t('features.oneClick.title')}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                {t('features.oneClick.description')}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0">
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 mx-auto mb-4 text-primary" />
              <CardTitle>{t('features.managed.title')}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                {t('features.managed.description')}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0">
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
              <CardTitle>{t('features.noSkills.title')}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">
                {t('features.noSkills.description')}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Video Demo Section */}
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto bg-gradient-card border-0 overflow-hidden">
          <div
            onClick={() => setIsVideoOpen(true)}
            className="relative aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group cursor-pointer hover:from-primary/30 hover:to-primary/10 transition-all"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all"></div>
                <div className="relative bg-white rounded-full p-6 shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="h-12 w-12 text-primary fill-primary" />
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/80 to-transparent">
              <h3 className="text-2xl font-bold text-center">{t('videoDemo.title')}</h3>
              <p className="text-center text-muted-foreground mt-2">{t('videoDemo.description')}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Video Modal */}
      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="max-w-4xl p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>{t('videoDemo.title')}</DialogTitle>
          </DialogHeader>
          <div className="relative aspect-video bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Demo Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Software Examples Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t('softwareExamples.title')}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('softwareExamples.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {softwareExamples.map((software) => {
            const Icon = software.icon;
            return (
              <Card key={software.id} className="bg-gradient-card border-0 hover:shadow-elevated transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg bg-background ${software.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{software.name}</CardTitle>
                        <p className="text-xs text-muted-foreground">{software.category}</p>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="mt-3">
                    {software.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    className="w-full"
                    variant="outline"
                    asChild
                  >
                    <Link to={session ? "/deploy" : "/signup"}>
                      {session ? t('softwareExamples.deployNow') : t('softwareExamples.signupToDeploy')}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link to="/gallery" className="flex items-center gap-2">
              {t('softwareExamples.viewAll')} <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-gradient-primary rounded-2xl p-12 text-center text-white max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">{t('cta.title')}</h2>
          <p className="text-xl mb-8 opacity-90">
            {t('cta.description')}
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/gallery">{t('cta.explore')}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}