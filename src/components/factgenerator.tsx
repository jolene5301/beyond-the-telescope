import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const spaceFacts = [
  "One day on Venus is longer than one year on Venus.",
  "Neutron stars can spin 600 times per second.",
  "A teaspoonful of neutron star would weigh 6 billion tons.",
  "The Sun accounts for 99.86% of the mass in our solar system.",
  "Light from the Sun takes 8 minutes to reach Earth.",
  "Jupiter's Great Red Spot is a giant storm that has been raging for at least 400 years.",
  "Saturn's rings are made mostly of ice particles with traces of rocky material.",
  "A day on Mercury lasts 176 Earth days.",
  "There are more stars in the universe than grains of sand on all Earth's beaches.",
  "The Milky Way galaxy is on a collision course with the Andromeda galaxy.",
  "Space is completely silent because there is no medium for sound to travel through.",
  "The footprints on the Moon will last for 100 million years.",
  "Olympus Mons on Mars is the tallest mountain in the solar system at 21 km high.",
  "A year on Neptune lasts 165 Earth years.",
  "The center of a comet is called a nucleus and can be up to 40 km across.",
];

export const FactGenerator = () => {
  const [currentFact, setCurrentFact] = useState(spaceFacts[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  const generateNewFact = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * spaceFacts.length);
      setCurrentFact(spaceFacts[randomIndex]);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-cosmic-cyan animate-glow" />
          <h3 className="font-semibold text-cosmic-cyan">Did You Know?</h3>
        </div>
        <p className={`text-sm text-foreground transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          {currentFact}
        </p>
      </div>
      <Button
        onClick={generateNewFact}
        size="sm"
        className="bg-primary hover:bg-primary/90 flex-shrink-0"
      >
        Another Fact
      </Button>
    </div>
  );
};
