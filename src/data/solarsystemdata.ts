import starSun from "@/assets/star-sun.jpg";
import planetEarth from "@/assets/planet-earth.jpg";
import planetMars from "@/assets/planet-mars.jpg";
import planetJupiter from "@/assets/planet-jupiter.jpg";
import planetSaturn from "@/assets/planet-saturn.jpg";
import cometHalley from "@/assets/planet-planets.jpg";
import cometNeowise from "@/assets/planet-planets.jpg";
import heroSpace from "@/assets/planet-planets.jpg";

export interface SubcategoryCard {
  id: string;
  name: string;
  hook: string;
  image: string;
  link: string;
}

// Sun section
export const sunCards: SubcategoryCard[] = [
  {
    id: "sun",
    name: "The Sun",
    hook: "Our star contains 99.86% of all mass in the solar system and burns 600 million tons of hydrogen every second",
    image: starSun,
    link: "/object/sun",
  },
];

// Planets section
export const planetCards: SubcategoryCard[] = [
  {
    id: "mercury",
    name: "Mercury",
    hook: "The smallest planet with the most extreme temperature swings: 430°C day, -180°C night",
    image: heroSpace,
    link: "/object/mercury",
  },
  {
    id: "venus",
    name: "Venus",
    hook: "Earth's evil twin with surface temperatures hot enough to melt lead and acid rain clouds",
    image: heroSpace,
    link: "/object/venus",
  },
  {
    id: "earth",
    name: "Earth",
    hook: "The only known world harboring life, with 70% of its surface covered in liquid water",
    image: planetEarth,
    link: "/object/earth",
  },
  {
    id: "mars",
    name: "Mars",
    hook: "Home to Olympus Mons, the tallest mountain in the solar system at 21 km high",
    image: planetMars,
    link: "/object/mars",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    hook: "A planet so massive it could contain all other planets inside it, with a storm larger than Earth",
    image: planetJupiter,
    link: "/object/jupiter",
  },
  {
    id: "saturn",
    name: "Saturn",
    hook: "The only planet light enough to float in water, adorned with spectacular rings of ice",
    image: planetSaturn,
    link: "/object/saturn",
  },
  {
    id: "uranus",
    name: "Uranus",
    hook: "The tilted ice giant that rolls on its side, possibly knocked over by a massive collision",
    image: heroSpace,
    link: "/object/uranus",
  },
  {
    id: "neptune",
    name: "Neptune",
    hook: "The windiest planet with supersonic storms reaching 2,100 km/h",
    image: heroSpace,
    link: "/object/neptune",
  },
];

// Dwarf Planets
export const dwarfPlanetCards: SubcategoryCard[] = [
  {
    id: "pluto",
    name: "Pluto",
    hook: "The famous ex-planet with a heart-shaped glacier and five moons",
    image: heroSpace,
    link: "/object/pluto",
  },
  {
    id: "ceres",
    name: "Ceres",
    hook: "The largest object in the asteroid belt, containing one-third of all asteroid mass",
    image: heroSpace,
    link: "/object/ceres",
  },
  {
    id: "eris",
    name: "Eris",
    hook: "The dwarf planet that dethroned Pluto by being more massive",
    image: heroSpace,
    link: "/object/eris",
  },
  {
    id: "haumea",
    name: "Haumea",
    hook: "A spinning football-shaped world with two moons and its own ring system",
    image: heroSpace,
    link: "/object/haumea",
  },
  {
    id: "makemake",
    name: "Makemake",
    hook: "A frigid world covered in methane ice beyond Neptune's orbit",
    image: heroSpace,
    link: "/object/makemake",
  },
];

// Moons
export const moonCards: SubcategoryCard[] = [
  {
    id: "earth-moon",
    name: "Earth's Moon",
    hook: "The fifth-largest moon in the solar system, gradually drifting away from Earth at 3.8 cm per year",
    image: heroSpace,
    link: "/object/earth-moon",
  },
  {
    id: "mars-moons",
    name: "Mars' Moons",
    hook: "Phobos and Deimos: tiny potato-shaped moons that may be captured asteroids",
    image: heroSpace,
    link: "/object/mars-moons",
  },
  {
    id: "jupiter-moons",
    name: "Jupiter's Moons",
    hook: "95 moons including Europa's hidden ocean and Io's volcanic hell",
    image: planetJupiter,
    link: "/object/jupiter-moons",
  },
  {
    id: "saturn-moons",
    name: "Saturn's Moons",
    hook: "146 moons including Titan with rain and rivers, and Enceladus with geysers",
    image: planetSaturn,
    link: "/object/saturn-moons",
  },
  {
    id: "uranus-moons",
    name: "Uranus' Moons",
    hook: "27 moons named after Shakespeare and Pope characters",
    image: heroSpace,
    link: "/object/uranus-moons",
  },
  {
    id: "neptune-moons",
    name: "Neptune's Moons",
    hook: "14 moons led by Triton, which orbits backward and will one day be torn apart",
    image: heroSpace,
    link: "/object/neptune-moons",
  },
  {
    id: "pluto-moons",
    name: "Pluto's Moons",
    hook: "5 moons including Charon, so large that Pluto and Charon orbit each other",
    image: heroSpace,
    link: "/object/pluto-moons",
  },
];

// Small Bodies - Main
export const smallBodiesCards: SubcategoryCard[] = [
  {
    id: "small-bodies-overview",
    name: "Comets, Asteroids & Meteorites",
    hook: "Understanding the difference between space rocks: comets have tails, asteroids don't, and meteorites reach Earth",
    image: cometHalley,
    link: "/object/small-bodies-overview",
  },
  {
    id: "famous-comets",
    name: "Famous Comets",
    hook: "Icy wanderers from the outer solar system that develop spectacular tails",
    image: cometHalley,
    link: "/category/small-bodies/comets",
  },
  {
    id: "famous-asteroids",
    name: "Famous Asteroids",
    hook: "Rocky remnants from the solar system's formation",
    image: heroSpace,
    link: "/category/small-bodies/asteroids",
  },
  {
    id: "famous-meteorites",
    name: "Famous Meteorites",
    hook: "Space rocks that survived the journey through Earth's atmosphere",
    image: heroSpace,
    link: "/category/small-bodies/meteorites",
  },
];

// Famous Comets
export const cometCards: SubcategoryCard[] = [
  {
    id: "halley",
    name: "Halley's Comet",
    hook: "The most famous comet, returning every 76 years since before recorded history",
    image: cometHalley,
    link: "/object/halley",
  },
  {
    id: "hale-bopp",
    name: "Comet Hale-Bopp",
    hook: "Visible to the naked eye for a record 18 months in 1996-1997",
    image: heroSpace,
    link: "/object/hale-bopp",
  },
  {
    id: "hyakutake",
    name: "Comet Hyakutake",
    hook: "Came within 15 million km of Earth with one of the longest tails ever seen",
    image: heroSpace,
    link: "/object/hyakutake",
  },
  {
    id: "shoemaker-levy-9",
    name: "Comet Shoemaker-Levy 9",
    hook: "Broke into 21 pieces and crashed into Jupiter in 1994 in a spectacular cosmic collision",
    image: heroSpace,
    link: "/object/shoemaker-levy-9",
  },
  {
    id: "neowise",
    name: "Comet NEOWISE",
    hook: "The brightest comet in years, discovered in 2020 and won't return for 6,800 years",
    image: cometNeowise,
    link: "/object/neowise",
  },
  {
    id: "encke",
    name: "Comet Encke",
    hook: "The comet with the shortest known orbital period at just 3.3 years",
    image: heroSpace,
    link: "/object/encke",
  },
  {
    id: "tempel-1",
    name: "Comet Tempel 1",
    hook: "The comet NASA deliberately smashed with the Deep Impact probe in 2005",
    image: heroSpace,
    link: "/object/tempel-1",
  },
];

// Famous Asteroids
export const asteroidCards: SubcategoryCard[] = [
  {
    id: "ceres-asteroid",
    name: "Ceres",
    hook: "Both an asteroid and a dwarf planet with mysterious bright spots",
    image: heroSpace,
    link: "/object/ceres",
  },
  {
    id: "vesta",
    name: "Vesta",
    hook: "The brightest asteroid visible from Earth with a giant crater from ancient impact",
    image: heroSpace,
    link: "/object/vesta",
  },
  {
    id: "pallas",
    name: "Pallas",
    hook: "The third-largest asteroid with one of the most tilted orbits",
    image: heroSpace,
    link: "/object/pallas",
  },
  {
    id: "hygiea",
    name: "Hygiea",
    hook: "The fourth-largest asteroid, nearly spherical enough to be a dwarf planet",
    image: heroSpace,
    link: "/object/hygiea",
  },
  {
    id: "433-eros",
    name: "433 Eros",
    hook: "The first asteroid orbited by a spacecraft and landed upon",
    image: heroSpace,
    link: "/object/433-eros",
  },
  {
    id: "243-ida",
    name: "243 Ida",
    hook: "The first asteroid found to have its own moon, Dactyl",
    image: heroSpace,
    link: "/object/243-ida",
  },
  {
    id: "bennu",
    name: "Bennu",
    hook: "Target of NASA's OSIRIS-REx mission, returned samples to Earth in 2023",
    image: heroSpace,
    link: "/object/bennu",
  },
  {
    id: "ryugu",
    name: "Ryugu",
    hook: "Diamond-shaped asteroid successfully sampled by Japan's Hayabusa2",
    image: heroSpace,
    link: "/object/ryugu",
  },
  {
    id: "apophis",
    name: "Apophis",
    hook: "Will pass closer to Earth than satellites in 2029, visible to the naked eye",
    image: heroSpace,
    link: "/object/apophis",
  },
];

// Famous Meteorites
export const meteoriteCards: SubcategoryCard[] = [
  {
    id: "hoba",
    name: "Hoba Meteorite",
    hook: "The largest meteorite ever found at 60 tons, still lying where it fell in Namibia",
    image: heroSpace,
    link: "/object/hoba",
  },
  {
    id: "allende",
    name: "Allende Meteorite",
    hook: "Contains material older than the Sun and the building blocks of life",
    image: heroSpace,
    link: "/object/allende",
  },
  {
    id: "sikhote-alin",
    name: "Sikhote-Alin",
    hook: "Iron meteorite that fell in 1947 Russia, creating 120 craters",
    image: heroSpace,
    link: "/object/sikhote-alin",
  },
  {
    id: "chelyabinsk",
    name: "Chelyabinsk Meteor",
    hook: "Exploded over Russia in 2013 with 30 times the energy of Hiroshima, injuring 1,500",
    image: heroSpace,
    link: "/object/chelyabinsk",
  },
  {
    id: "tunguska",
    name: "Tunguska Event",
    hook: "Flattened 2,000 square km of Siberian forest in 1908, but left no crater",
    image: heroSpace,
    link: "/object/tunguska",
  },
  {
    id: "murchison",
    name: "Murchison Meteorite",
    hook: "Contains amino acids and may hold clues to the origin of life",
    image: heroSpace,
    link: "/object/murchison",
  },
];

// Solar System Barriers
export const barrierCards: SubcategoryCard[] = [
  {
    id: "asteroid-belt",
    name: "Asteroid Belt",
    hook: "Millions of rocky bodies between Mars and Jupiter, remnants of a planet that never formed",
    image: heroSpace,
    link: "/object/asteroid-belt",
  },
  {
    id: "kuiper-belt",
    name: "Kuiper Belt",
    hook: "Home to Pluto and billions of icy bodies beyond Neptune",
    image: heroSpace,
    link: "/object/kuiper-belt",
  },
  {
    id: "scattered-disc",
    name: "Scattered Disc",
    hook: "A chaotic region of icy objects with wildly eccentric orbits",
    image: heroSpace,
    link: "/object/scattered-disc",
  },
  {
    id: "heliopause",
    name: "Heliopause",
    hook: "The boundary where the Sun's influence ends and interstellar space begins",
    image: heroSpace,
    link: "/object/heliopause",
  },
  {
    id: "oort-cloud",
    name: "Oort Cloud",
    hook: "A vast sphere of trillions of comets surrounding the solar system up to 2 light-years away",
    image: heroSpace,
    link: "/object/oort-cloud",
  },
];
