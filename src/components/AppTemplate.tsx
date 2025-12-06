import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AppTemplateProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  popular?: boolean;
  onClick?: () => void;
}

export function AppTemplate({
  id,
  name,
  description,
  icon,
  category,
  popular = false,
  onClick
}: AppTemplateProps) {
  return (
    <Card 
      className="hover:shadow-elevated transition-all duration-200 cursor-pointer bg-gradient-card relative group"
      onClick={onClick}
    >
      {popular && (
        <div className="absolute -top-2 -right-2 bg-gradient-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
          Popular
        </div>
      )}
      
      <CardHeader className="text-center pb-2">
        <div className="mx-auto w-16 h-16 flex items-center justify-center mb-2">
          <img 
            src={icon} 
            alt={`${name} icon`} 
            className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-200" 
          />
        </div>
        <CardTitle className="text-lg">{name}</CardTitle>
      </CardHeader>
      
      <CardContent className="text-center">
        <p className="text-sm text-muted-foreground mb-2">{description}</p>
        <div className="text-xs text-primary font-medium">{category}</div>
      </CardContent>
    </Card>
  );
}