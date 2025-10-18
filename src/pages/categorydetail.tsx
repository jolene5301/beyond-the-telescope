import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryCard } from "@/components/categorycard";
import { 
  sunCards, 
  planetCards, 
  dwarfPlanetCards, 
  moonCards, 
  smallBodiesCards, 
  barrierCards 
} from "@/data/solarsystemdata";
import { 
  starCards, 
  exoplanetCategories, 
  blackHoleCards, 
  othersCards 
} from "@/data/beyonddata";

export const CategoryDetail = () => {
  const { mainCategory, section } = useParams();
  
  const getCategoryTitle = () => {
    const titles: Record<string, string> = {
      "sun": "The Sun",
      "planets": "Planets",
      "dwarf-planets": "Dwarf Planets",
      "moons": "Moons",
      "small-bodies": "Comets, Asteroids & Meteorites",
      "barriers": "Barriers of the Solar System",
      "stars": "Stars",
      "exoplanets": "Exoplanets",
      "black-holes": "Black Holes",
      "others": "Others",
    };
    return titles[section || ""] || "Category";
  };

  const getCards = () => {
    if (mainCategory === "solar-system") {
      switch (section) {
        case "sun": return sunCards;
        case "planets": return planetCards;
        case "dwarf-planets": return dwarfPlanetCards;
        case "moons": return moonCards;
        case "small-bodies": return smallBodiesCards;
        case "barriers": return barrierCards;
        default: return [];
      }
    } else if (mainCategory === "beyond") {
      switch (section) {
        case "stars": return starCards;
        case "exoplanets": return exoplanetCategories;
        case "black-holes": return blackHoleCards;
        case "others": return othersCards;
        default: return [];
      }
    }
    return [];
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
          {getCategoryTitle()}
        </h1>
        <p className="text-xl text-muted-foreground mb-12 font-kalam">
          Explore {getCategoryTitle().toLowerCase()}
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
