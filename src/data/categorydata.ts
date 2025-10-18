import starSun from "@/assets/star-sun.jpg";
import planetEarth from "@/assets/planet-earth.jpg";
import planetMars from "@/assets/planet-mars.jpg";
import cometHalley from "@/assets/star-sun.jpg";
import starBetelgeuse from "@/assets/star-sun.jpg";
import planetJupiter from "@/assets/planet-jupiter.jpg";
import heroSpace from "@/assets/planet-planets.jpg";

export interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

export const solarSystemCategories: Category[] = [
  {
    id: "sun",
    title: "The Sun",
    description: "Our star, the center and powerhouse of the solar system",
    image: starSun,
    link: "/category/solar-system/sun",
  },
  {
    id: "planets",
    title: "Planets",
    description: "Eight worlds orbiting our Sun, each unique and fascinating",
    image: planetEarth,
    link: "/category/solar-system/planets",
  },
  {
    id: "dwarf-planets",
    title: "Dwarf Planets",
    description: "Small worlds that don't quite qualify as full planets",
    image: heroSpace,
    link: "/category/solar-system/dwarf-planets",
  },
  {
    id: "moons",
    title: "Moons",
    description: "Natural satellites orbiting planets, from tiny to massive",
    image: planetJupiter,
    link: "/category/solar-system/moons",
  },
  {
    id: "small-bodies",
    title: "Comets, Asteroids & Meteorites",
    description: "Small celestial bodies that tell the story of our solar system's formation",
    image: cometHalley,
    link: "/category/solar-system/small-bodies",
  },
  {
    id: "barriers",
    title: "Barriers of the Solar System",
    description: "Asteroid Belt, Kuiper Belt, Oort Cloud, and the Heliopause",
    image: heroSpace,
    link: "/category/solar-system/barriers",
  },
];

export const beyondCategories: Category[] = [
  {
    id: "stars",
    title: "Stars",
    description: "Massive balls of burning gas that light up the cosmos",
    image: starBetelgeuse,
    link: "/category/beyond/stars",
  },
  {
    id: "exoplanets",
    title: "Exoplanets",
    description: "Planets orbiting stars beyond our solar system",
    image: planetMars,
    link: "/category/beyond/exoplanets",
  },
  {
    id: "black-holes",
    title: "Black Holes",
    description: "The most mysterious and extreme objects in the universe",
    image: heroSpace,
    link: "/category/beyond/black-holes",
  },
  {
    id: "others",
    title: "Others",
    description: "Wormholes, Multiverse, Time Travel, Dark Energy, and more",
    image: heroSpace,
    link: "/category/beyond/others",
  },
];
