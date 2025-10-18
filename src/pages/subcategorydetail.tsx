import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryCard } from "@/components/categorycard";
import { cometCards, asteroidCards, meteoriteCards } from "@/data/solarsystemdata";
import { earthLikeCards, gasGiantCards, extremeWorldCards, nearbyCards } from "@/data/beyonddata";

export const SubcategoryDetail = () => {
  const { section, subcategory } = useParams();
  
  const getSubcategoryTitle = () => {
    const titles: Record<string, string> = {
      "comets": "Famous Comets",
      "asteroids": "Famous Asteroids",
      "meteorites": "Famous Meteorites",
      "earth-like": "Earth-like Exoplanets",
      "gas-giants": "Gas Giant Exoplanets",
      "extreme-worlds": "Extreme World Exoplanets",
      "nearby": "Nearby Interesting Exoplanets",
    };
    return titles[subcategory || ""] || "Subcategory";
  };

  const getCards = () => {
    switch (subcategory) {
      case "comets": return cometCards;
      case "asteroids": return asteroidCards;
      case "meteorites": return meteoriteCards;
      case "earth-like": return earthLikeCards;
      case "gas-giants": return gasGiantCards;
      case "extreme-worlds": return extremeWorldCards;
      case "nearby": return nearbyCards;
      default: return [];
    }
  };

  const cards = getCards();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 glow-text font-balsamiq">
          {getSubcategoryTitle()}
        </h1>
        <p className="text-xl text-muted-foreground mb-12 font-kalam">
          Discover {getSubcategoryTitle().toLowerCase()}
        </p>

        {cards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => (
              <CategoryCard 
                key={card.id} 
                title={card.name}
                description={card.hook}
                image={card.image}
                link={card.link}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground mb-4">
              Content for this section is coming soon!
            </p>
          </div>
        )}
      </main>
    </div>
  );
};
