import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export const CategoryCard = ({ title, description, image, link }: CategoryCardProps) => {
  return (
    <Link to={link} className="block group">
      <Card className="overflow-hidden border-border hover:border-cosmic-cyan transition-all duration-300 h-full">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
        </div>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2 text-cosmic-cyan group-hover:text-cosmic-pink transition-colors">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {description}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-cosmic-cyan group-hover:translate-x-1 transition-transform flex-shrink-0" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
