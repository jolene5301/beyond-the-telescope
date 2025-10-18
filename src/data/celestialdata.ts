import planetEarth from "@/assets/planet-earth.jpg";
import planetMars from "@/assets/planet-mars.jpg";
import planetJupiter from "@/assets/planet-jupiter.jpg";
import planetSaturn from "@/assets/planet-saturn.jpg";
import starSun from "@/assets/star-sun.jpg";
import starBetelgeuse from "@/assets/star-sun.jpg";
import starSirius from "@/assets/star-sun.jpg";
import cometHalley from "@/assets/planet-planets.jpg";
import cometNeowise from "@/assets/planet-planets.jpg";

export interface CelestialObject {
  id: string;
  name: string;
  description: string;
  facts: string[];
  image: string;
  type: "planet" | "star" | "comet";
}

export const celestialObjects: CelestialObject[] = [
  // Planets
  {
    id: "earth",
    name: "Earth",
    type: "planet",
    description: "Our home planet, the only known world to harbor life.",
    facts: [
      "Age: 4.5 billion years",
      "Distance from Sun: 149.6 million km",
      "Diameter: 12,742 km",
      "Moons: 1 (The Moon)",
      "One rotation (day): 24 hours",
      "70% of surface is covered by water",
    ],
    image: planetEarth,
  },
  {
    id: "mars",
    name: "Mars",
    type: "planet",
    description: "The Red Planet, named after the Roman god of war.",
    facts: [
      "Distance from Sun: 227.9 million km",
      "Diameter: 6,779 km",
      "Moons: 2 (Phobos and Deimos)",
      "One rotation: 24.6 hours",
      "Home to Olympus Mons, the tallest mountain in the solar system",
      "Has polar ice caps made of water and carbon dioxide",
    ],
    image: planetMars,
  },
  {
    id: "jupiter",
    name: "Jupiter",
    type: "planet",
    description: "The largest planet in our solar system, a gas giant.",
    facts: [
      "Distance from Sun: 778.5 million km",
      "Diameter: 139,820 km",
      "Moons: 95 known moons",
      "One rotation: 9.9 hours",
      "The Great Red Spot is a storm larger than Earth",
      "Could fit all other planets inside it",
    ],
    image: planetJupiter,
  },
  {
    id: "saturn",
    name: "Saturn",
    type: "planet",
    description: "Famous for its spectacular ring system.",
    facts: [
      "Distance from Sun: 1.4 billion km",
      "Diameter: 116,460 km",
      "Moons: 146 known moons",
      "One rotation: 10.7 hours",
      "Rings are made mostly of ice particles",
      "Could float in water (if there was a bathtub big enough)",
    ],
    image: planetSaturn,
  },
  // Stars
  {
    id: "sun",
    name: "The Sun",
    type: "star",
    description: "Our star, the center of our solar system.",
    facts: [
      "Age: 4.6 billion years",
      "Temperature: 5,500°C (surface)",
      "Contains 99.86% of the solar system's mass",
      "Light takes 8 minutes to reach Earth",
      "Could fit 1.3 million Earths inside it",
      "Burns 600 million tons of hydrogen per second",
    ],
    image: starSun,
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse",
    type: "star",
    description: "A red supergiant star in the constellation Orion.",
    facts: [
      "Distance: 642.5 light-years from Earth",
      "Temperature: 3,500°C (surface)",
      "Diameter: About 1,000 times larger than the Sun",
      "Will eventually explode as a supernova",
      "One of the brightest stars visible to the naked eye",
      "If it were in the Sun's place, it would extend past Mars",
    ],
    image: starBetelgeuse,
  },
  {
    id: "sirius",
    name: "Sirius",
    type: "star",
    description: "The brightest star in Earth's night sky, also known as the Dog Star.",
    facts: [
      "Distance: 8.6 light-years from Earth",
      "Temperature: 9,940°C",
      "Actually a binary star system",
      "25 times more luminous than the Sun",
      "Part of the constellation Canis Major",
      "Has a white dwarf companion star",
    ],
    image: starSirius,
  },
  // Comets
  {
    id: "halley",
    name: "Halley's Comet",
    type: "comet",
    description: "The most famous periodic comet, visible from Earth every 75-76 years.",
    facts: [
      "Orbital period: 75-76 years",
      "Nucleus: About 15 km long",
      "Last perihelion: 1986",
      "Next perihelion: 2061",
      "Named after astronomer Edmond Halley",
      "Records of sightings date back to 240 BC",
    ],
    image: cometHalley,
  },
  {
    id: "neowise",
    name: "NEOWISE",
    type: "comet",
    description: "A bright comet discovered in 2020 that was visible to the naked eye.",
    facts: [
      "Discovered: March 27, 2020",
      "Orbital period: About 6,800 years",
      "Nucleus: Approximately 5 km in diameter",
      "Peak brightness: July 2020",
      "Next return: Around year 8800",
      "One of the brightest comets in recent decades",
    ],
    image: cometNeowise,
  },
];
