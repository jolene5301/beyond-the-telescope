import { useState } from "react";
import { HighlightCarousel } from "@/components/highlightcarousel";
import { SearchBar } from "@/components/searchbar";
import { CategoryCard } from "@/components/categorycard";
import { FactGenerator } from "@/components/factgenerator";
import { solarSystemCategories, beyondCategories } from "@/data/categorydata";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filterCategories = (categories: typeof solarSystemCategories) => {
    if (!searchQuery) return categories;
    return categories.filter(category =>
      category.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredSolarSystem = filterCategories(solarSystemCategories);
  const filteredBeyond = filterCategories(beyondCategories);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Section with Title */}
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 gradient-nebula opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold glow-text mb-4 font-balsamiq">
            Beyond the Telescope
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-kalam">
            Journey through the universe and discover the wonders of space
          </p>
        </div>
      </section>

      {/* Highlight Carousel */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <HighlightCarousel />
      </section>

      {/* Search Bar */}
      <section className="max-w-7xl mx-auto px-6 mb-8">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </section>

      {/* Main Categories */}
      <main className="max-w-7xl mx-auto px-6">
        {/* Solar System Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-primary font-balsamiq">
            Solar System
          </h2>
          {filteredSolarSystem.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {filteredSolarSystem.map((category) => (
                <CategoryCard key={category.id} {...category} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No results found for "{searchQuery}"
            </p>
          )}
        </section>

        {/* Beyond the Heliosphere Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-primary font-balsamiq">
            Beyond the Heliosphere
          </h2>
          {filteredBeyond.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {filteredBeyond.map((category) => (
                <CategoryCard key={category.id} {...category} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No results found for "{searchQuery}"
            </p>
          )}
        </section>
      </main>

      {/* Fun Fact Widget - Fixed at Bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur border-t border-border shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <FactGenerator />
        </div>
      </div>
    </div>
  );
};

export default Index;
