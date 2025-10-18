import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ApodData {
  title: string;
  url: string;
  explanation: string;
  date: string;
}

export const HighlightCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [apod, setApod] = useState<ApodData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApod = async () => {
      try {
        const response = await fetch(
          "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
        );
        const data = await response.json();
        setApod(data);
      } catch (error) {
        console.error("Failed to fetch APOD:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApod();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2);
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % 2);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + 2) % 2);

  return (
    <div className="relative w-full max-w-6xl mx-auto mb-12 overflow-hidden rounded-lg border border-border">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {/* Slide 1: NASA APOD */}
        <div className="min-w-full p-8 bg-gradient-to-br from-cosmic-purple/20 to-cosmic-pink/20">
          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-3/4 mx-auto" />
              <div className="h-64 bg-muted rounded" />
              <div className="h-4 bg-muted rounded w-1/2 mx-auto" />
            </div>
          ) : apod ? (
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-cosmic-pink text-center font-balsamiq">
                NASA Picture of the Day
              </h2>
              <p className="text-lg text-foreground text-center">{apod.title}</p>
              <p className="text-sm text-muted-foreground text-center">{apod.date}</p>
              {apod.url && (
                <img
                  src={apod.url}
                  alt={apod.title}
                  className="w-full max-h-96 object-cover rounded-lg"
                />
              )}
              <p className="text-sm text-muted-foreground line-clamp-4">
                {apod.explanation}
              </p>
            </div>
          ) : null}
        </div>

        {/* Slide 2: 3D Solar System Placeholder */}
        <div className="min-w-full p-8 bg-gradient-to-br from-cosmic-purple/20 to-cosmic-pink/20">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-cosmic-pink text-center font-balsamiq">
              3D Solar System Map
            </h2>
            <div className="flex items-center justify-center h-96 bg-background/30 rounded-lg border border-cosmic-pink/30">
              <p className="text-xl text-muted-foreground">Interactive 3D Model Coming Soon</p>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Explore planetary orbits in an immersive 3D visualization
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="outline"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
        onClick={prevSlide}
      >
        <ChevronLeft className="w-4 h-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
        onClick={nextSlide}
      >
        <ChevronRight className="w-4 h-4" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {[0, 1].map((index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${
              currentSlide === index ? "bg-cosmic-pink w-6" : "bg-muted"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};
