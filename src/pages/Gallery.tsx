import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AppTemplate } from "@/components/AppTemplate";
import { Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslations } from "@/lib/i18n-context";

const appTemplates = [
  {
    id: "wordpress",
    name: "WordPress",
    description: "Create beautiful websites and blogs with the world's most popular CMS",
    icon: "/src/assets/wordpress-icon.png",
    category: "CMS",
    popular: true
  },
  {
    id: "ghost",
    name: "Ghost",
    description: "Professional publishing platform for modern creators and publishers",
    icon: "/src/assets/ghost-icon.png",
    category: "CMS",
    popular: true
  },
  {
    id: "moodle",
    name: "Moodle",
    description: "Powerful learning management system for online education",
    icon: "/src/assets/moodle-icon.png",
    category: "Education",
    popular: false
  },
  {
    id: "nextcloud",
    name: "Nextcloud",
    description: "Self-hosted file sync and collaboration platform",
    icon: "/src/assets/wordpress-icon.png",
    category: "Productivity",
    popular: true
  },
  {
    id: "prestashop",
    name: "PrestaShop",
    description: "Complete e-commerce solution for online stores",
    icon: "/src/assets/ghost-icon.png", 
    category: "E-commerce",
    popular: false
  },
  {
    id: "discourse",
    name: "Discourse",
    description: "Modern forum and community platform",
    icon: "/src/assets/moodle-icon.png",
    category: "Community",
    popular: false
  }
];

const categories = ["All", "CMS", "E-commerce", "Education", "Productivity", "Community"];

export default function Gallery() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const t = useTranslations('Gallery');

  const filteredTemplates = appTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 pt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "secondary"}
                className="cursor-pointer"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-6">
          <p className="text-muted-foreground">
            {t('showing')} {filteredTemplates.length} {filteredTemplates.length !== 1 ? t('applications') : t('application')}
          </p>
        </div>

        {/* App Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredTemplates.map((template) => (
            <AppTemplate
              key={template.id}
              {...template}
              onClick={() => {
                // For non-logged users, redirect to login/signup
                window.location.href = "/dashboard";
              }}
            />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-card p-8 rounded-xl max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">{t('readyToDeploy')}</h2>
            <p className="text-muted-foreground mb-6">
              {t('ctaDescription')}
            </p>
            <Button size="lg" asChild>
              <Link to="/dashboard">{t('getStartedFree')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}