import { useState, useEffect } from "react";
import heroSpaceImg from "@/assets/hero-space.jpg";

interface ApodData {
  title: string;
  url: string;
  explanation: string;
  date: string;
}

export const Hero = () => {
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

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${heroSpaceImg})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-nebula" />
      
      {/* Animated Stars */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-glow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="mb-6 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold glow-text font-balsamiq">
            Beyond the Telescope
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in font-kalam" style={{ animationDelay: "0.2s" }}>
          Journey through the universe and discover the wonders of space
        </p>

        {/* NASA APOD Section */}
        {loading ? (
          <div className="mt-12 p-6 gradient-card rounded-lg border border-border animate-pulse">
            <div className="h-6 bg-muted rounded w-3/4 mx-auto mb-4" />
            <div className="h-4 bg-muted rounded w-1/2 mx-auto" />
          </div>
        ) : apod ? (
          <div className="mt-12 p-6 gradient-card rounded-lg border border-border glow-cosmic animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-2xl font-semibold mb-2 text-cosmic-pink">
              NASA Picture of the Day
            </h2>
            <p className="text-lg text-foreground mb-2">{apod.title}</p>
            <p className="text-sm text-muted-foreground mb-4">{apod.date}</p>
            {apod.url && (
              <img
                src={apod.url}
                alt={apod.title}
                className="w-full max-h-96 object-cover rounded-lg mb-4"
              />
            )}
            <p className="text-sm text-muted-foreground line-clamp-3">
              {apod.explanation}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
};
