import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Copy, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ServiceCardProps {
  id: string;
  name: string;
  status: "live" | "deploying" | "attention";
  url: string;
  uptime?: string;
  daysActive?: number;
  lastBackup?: string;
  onClick?: () => void;
}

export function ServiceCard({
  id,
  name,
  status,
  url,
  uptime = "99.9%",
  daysActive = 15,
  lastBackup,
  onClick
}: ServiceCardProps) {
  const { toast } = useToast();

  const getStatusVariant = (status: string) => {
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

  const getStatusText = (status: string) => {
    switch (status) {
      case "live":
        return "Live";
      case "deploying":
        return "Deploying";
      case "attention":
        return "Needs Attention";
      default:
        return "Unknown";
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(url);
    toast({
      title: "URL copied!",
      description: "The service URL has been copied to your clipboard.",
    });
  };

  const openService = () => {
    window.open(url, "_blank");
  };

  return (
    <Card className="hover:shadow-elevated transition-all duration-200 cursor-pointer bg-gradient-card" onClick={onClick}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">{name}</CardTitle>
          <Badge variant={getStatusVariant(status)}>
            {getStatusText(status)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
            <span className="text-sm font-mono text-muted-foreground flex-1 truncate">
              {url}
            </span>
            <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); copyUrl(); }}>
              <Copy className="h-3 w-3" />
            </Button>
            <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); openService(); }}>
              <ExternalLink className="h-3 w-3" />
            </Button>
          </div>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <span>Uptime: {uptime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{daysActive} days active</span>
            </div>
          </div>
          
          {lastBackup && (
            <div className="text-xs text-muted-foreground">
              Last backup: {lastBackup}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}