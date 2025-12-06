import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AppTemplate } from "@/components/AppTemplate";
import { ArrowLeft, ArrowRight, Search, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useTranslations } from "@/lib/i18n-context";
import wordpressIcon from "@/assets/wordpress-icon.png";
import ghostIcon from "@/assets/ghost-icon.png";
import moodleIcon from "@/assets/moodle-icon.png";

// Mock app templates
const appTemplates = [
  {
    id: "wordpress",
    name: "WordPress",
    description: "Create a beautiful website or blog",
    icon: wordpressIcon,
    category: "Content Management",
    popular: true
  },
  {
    id: "ghost",
    name: "Ghost",
    description: "Modern publishing platform",
    icon: ghostIcon,
    category: "Blogging",
    popular: true
  },
  {
    id: "moodle",
    name: "Moodle",
    description: "Online learning platform",
    icon: moodleIcon,
    category: "Education"
  },
  {
    id: "prestashop",
    name: "PrestaShop",
    description: "E-commerce platform",
    icon: "/placeholder.svg",
    category: "E-commerce"
  },
  {
    id: "nextcloud",
    name: "Nextcloud",
    description: "File storage and collaboration",
    icon: "/placeholder.svg",
    category: "Productivity"
  },
  {
    id: "gitlab",
    name: "GitLab",
    description: "Git repository and CI/CD",
    icon: "/placeholder.svg",
    category: "Development"
  }
];

type DeployStep = "template" | "setup" | "review";

export default function Deploy() {
  const [currentStep, setCurrentStep] = useState<DeployStep>("template");
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [serviceName, setServiceName] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isDeploying, setIsDeploying] = useState(false);

  const navigate = useNavigate();
  const { toast } = useToast();
  const t = useTranslations('Deploy');

  const filteredTemplates = appTemplates.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedApp = appTemplates.find(app => app.id === selectedTemplate);

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = appTemplates.find(t => t.id === templateId);
    if (template) {
      setServiceName(`My ${template.name}`);
    }
  };

  const handleNext = () => {
    if (currentStep === "template" && selectedTemplate) {
      setCurrentStep("setup");
    } else if (currentStep === "setup" && serviceName && selectedRegion) {
      setCurrentStep("review");
    }
  };

  const handleBack = () => {
    if (currentStep === "setup") {
      setCurrentStep("template");
    } else if (currentStep === "review") {
      setCurrentStep("setup");
    }
  };

  const handleDeploy = async () => {
    setIsDeploying(true);
    
    // Simulate deployment process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    toast({
      title: "Deployment started!",
      description: `${serviceName} is being deployed. You'll be redirected to your dashboard.`,
    });
    
    navigate("/");
  };

  const canProceed = () => {
    switch (currentStep) {
      case "template":
        return !!selectedTemplate;
      case "setup":
        return !!(serviceName && selectedRegion);
      case "review":
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Steps */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4" />
              {t('backToDashboard')}
            </Button>
          </div>

          <h1 className="text-3xl font-bold mb-2">{t('title')}</h1>
          <p className="text-muted-foreground">{t('description')}</p>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4 mt-6">
            <div className={`flex items-center gap-2 ${currentStep === "template" ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                currentStep === "template" ? "bg-primary text-primary-foreground" : "bg-muted"
              }`}>1</div>
              <span className="text-sm font-medium">{t('steps.chooseTemplate')}</span>
            </div>

            <div className="h-px bg-border flex-1 max-w-16" />

            <div className={`flex items-center gap-2 ${currentStep === "setup" ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                currentStep === "setup" ? "bg-primary text-primary-foreground" : "bg-muted"
              }`}>2</div>
              <span className="text-sm font-medium">{t('steps.basicSetup')}</span>
            </div>

            <div className="h-px bg-border flex-1 max-w-16" />

            <div className={`flex items-center gap-2 ${currentStep === "review" ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                currentStep === "review" ? "bg-primary text-primary-foreground" : "bg-muted"
              }`}>3</div>
              <span className="text-sm font-medium">{t('steps.reviewLaunch')}</span>
            </div>
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>
              {currentStep === "template" && t('template.title')}
              {currentStep === "setup" && t('setup.title')}
              {currentStep === "review" && t('review.title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">

            {/* Template Selection */}
            {currentStep === "template" && (
              <>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder={t('template.search')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTemplates.map((template) => (
                    <div
                      key={template.id}
                      className={`${
                        selectedTemplate === template.id 
                          ? "ring-2 ring-primary" 
                          : ""
                      }`}
                    >
                      <AppTemplate
                        {...template}
                        onClick={() => handleTemplateSelect(template.id)}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Setup Form */}
            {currentStep === "setup" && (
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                  <img src={selectedApp?.icon} alt="" className="w-12 h-12" />
                  <div>
                    <h3 className="font-semibold">{selectedApp?.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedApp?.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="serviceName">{t('setup.serviceName')}</Label>
                    <Input
                      id="serviceName"
                      value={serviceName}
                      onChange={(e) => setServiceName(e.target.value)}
                      placeholder={t('setup.serviceNamePlaceholder')}
                    />
                    <p className="text-xs text-muted-foreground">
                      {t('setup.serviceNameHelp')}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region">{t('setup.region')}</Label>
                    <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                      <SelectTrigger>
                        <SelectValue placeholder={t('setup.regionPlaceholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us-east">{t('regions.usEast')}</SelectItem>
                        <SelectItem value="us-west">{t('regions.usWest')}</SelectItem>
                        <SelectItem value="eu-west">{t('regions.euWest')}</SelectItem>
                        <SelectItem value="ap-south">{t('regions.apSouth')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="domain">{t('setup.customDomain')}</Label>
                  <Input
                    id="domain"
                    value={customDomain}
                    onChange={(e) => setCustomDomain(e.target.value)}
                    placeholder={t('setup.customDomainPlaceholder')}
                  />
                  <p className="text-xs text-muted-foreground">
                    {t('setup.customDomainHelp')}
                  </p>
                </div>
              </div>
            )}

            {/* Review */}
            {currentStep === "review" && (
              <div className="space-y-6">
                <div className="p-6 bg-gradient-card rounded-lg space-y-4">
                  <h3 className="font-semibold text-lg">{t('review.title')}</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">{t('review.template')}</h4>
                      <div className="flex items-center gap-3">
                        <img src={selectedApp?.icon} alt="" className="w-8 h-8" />
                        <div>
                          <div className="font-medium">{selectedApp?.name}</div>
                          <div className="text-sm text-muted-foreground">{selectedApp?.category}</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">{t('setup.title')}</h4>
                      <div className="space-y-1 text-sm">
                        <div><span className="text-muted-foreground">{t('review.serviceName')}:</span> {serviceName}</div>
                        <div><span className="text-muted-foreground">{t('review.region')}:</span> {selectedRegion}</div>
                        {customDomain && (
                          <div><span className="text-muted-foreground">{t('review.domain')}:</span> {customDomain}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-sm text-muted-foreground">{t('review.deploymentTime')}</p>
                    <p className="text-sm font-medium mt-2">{t('review.readyToDeploy')}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === "template"}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t('buttons.back')}
          </Button>

          <div className="space-x-2">
            {currentStep !== "review" ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                variant="gradient"
              >
                {t('buttons.next')}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleDeploy}
                disabled={!canProceed() || isDeploying}
                variant="gradient"
                size="lg"
              >
                {isDeploying ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {t('buttons.deploying')}
                  </>
                ) : (
                  t('buttons.deploy')
                )}
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}