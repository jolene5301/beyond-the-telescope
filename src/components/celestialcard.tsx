import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface CelestialCardProps {
  name: string;
  description: string;
  facts: string[];
  image: string;
}

export const CelestialCard = ({ name, description, facts, image }: CelestialCardProps) => {
  return (
    <Card className="gradient-card border-border hover:glow-cosmic transition-all duration-300 group overflow-hidden">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
      </div>
      
      <CardHeader>
        <CardTitle className="text-2xl text-primary glow-text">{name}</CardTitle>
        <CardDescription className="text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <h3 className="text-lg font-semibold mb-3 text-cosmic-cyan">Key Facts:</h3>
        <ul className="space-y-2">
          {facts.map((fact, index) => (
            <li key={index} className="text-sm text-foreground flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
