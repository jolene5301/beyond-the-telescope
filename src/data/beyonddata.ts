import starSun from "@/assets/star-sun.jpg";
import starBetelgeuse from "@/assets/star-sun.jpg";
import starSirius from "@/assets/star-sun.jpg";
import heroSpace from "@/assets/star-sun.jpg";

export interface SubcategoryCard {
  id: string;
  name: string;
  hook: string;
  image: string;
  link: string;
}

// Stars
export const starCards: SubcategoryCard[] = [
  {
    id: "types-of-stars",
    name: "Types of Stars",
    hook: "Stars are primarily divided into seven different types: O, B, A, F, G, K, and M",
    image: heroSpace,
    link: "/object/types-of-stars",
  },
  {
    id: "sun-star",
    name: "Sun",
    hook: "Our home star, a middle-aged yellow dwarf that will shine for another 5 billion years",
    image: starSun,
    link: "/object/sun",
  },
  {
    id: "alpha-centauri",
    name: "Alpha Centauri",
    hook: "The closest star system to Earth at 4.37 light-years, actually a triple star system",
    image: heroSpace,
    link: "/object/alpha-centauri",
  },
  {
    id: "sirius",
    name: "Sirius",
    hook: "The brightest star in our night sky, a binary system with a white dwarf companion",
    image: starSirius,
    link: "/object/sirius",
  },
  {
    id: "vega",
    name: "Vega",
    hook: "The star that will replace Polaris as Earth's North Star in 12,000 years due to axial precession",
    image: heroSpace,
    link: "/object/vega",
  },
  {
    id: "aquila",
    name: "Aquila",
    hook: "Home to some of the brightest Cepheid variable stars used to measure cosmic distances",
    image: heroSpace,
    link: "/object/aquila",
  },
  {
    id: "auriga",
    name: "Auriga",
    hook: "Contains Capella, the sixth brightest star and actually four stars orbiting in two pairs",
    image: heroSpace,
    link: "/object/auriga",
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse",
    hook: "A dying red supergiant that could explode as a supernova any day now—or in 100,000 years",
    image: starBetelgeuse,
    link: "/object/betelgeuse",
  },
  {
    id: "bootes",
    name: "Bootes",
    hook: "Contains Arcturus, the brightest star in the northern celestial hemisphere",
    image: heroSpace,
    link: "/object/bootes",
  },
  {
    id: "canis-major",
    name: "Canis Major",
    hook: "Home to Sirius and VY Canis Majoris, one of the largest known stars",
    image: heroSpace,
    link: "/object/canis-major",
  },
  {
    id: "carina",
    name: "Carina",
    hook: "Contains Eta Carinae, a supermassive star system prone to violent eruptions",
    image: heroSpace,
    link: "/object/carina",
  },
  {
    id: "rigel",
    name: "Rigel",
    hook: "A blue supergiant so luminous it shines with the power of 120,000 suns",
    image: heroSpace,
    link: "/object/rigel",
  },
  {
    id: "tabbys-star",
    name: "Tabby's Star",
    hook: "The most mysterious star in the galaxy with unexplained dimming patterns that puzzled scientists",
    image: heroSpace,
    link: "/object/tabbys-star",
  },
  {
    id: "barnards-star",
    name: "Barnard's Star",
    hook: "The fastest-moving star in our night sky, traveling at 500,000 km/h relative to the Sun",
    image: heroSpace,
    link: "/object/barnards-star",
  },
  {
    id: "hd140283",
    name: "HD140283",
    hook: "The 'Methuselah Star'—older than the universe itself according to early measurements",
    image: heroSpace,
    link: "/object/hd140283",
  },
  {
    id: "lyra",
    name: "Lyra",
    hook: "Home to Vega and the famous Ring Nebula, a dying star's ghostly remains",
    image: heroSpace,
    link: "/object/lyra",
  },
  {
    id: "p-cygni",
    name: "P Cygni",
    hook: "A luminous blue variable star that exploded in 1600 and remains unstable to this day",
    image: heroSpace,
    link: "/object/p-cygni",
  },
  {
    id: "psr-j1719-1438-b",
    name: "PSR J1719-1438 b",
    hook: "A planet made entirely of diamond, orbiting a pulsar in just 2 hours",
    image: heroSpace,
    link: "/object/psr-j1719-1438-b",
  },
];

// Exoplanets 
export const exoplanetCategories: SubcategoryCard[] = [
  {
    id: "earth-like",
    name: "Earth-like Exoplanets",
    hook: "Worlds in the habitable zone that could potentially support life as we know it",
    image: heroSpace,
    link: "/category/exoplanets/earth-like",
  },
  {
    id: "gas-giants",
    name: "Gas Giant Exoplanets",
    hook: "Massive worlds of swirling gases, many orbiting dangerously close to their stars",
    image: heroSpace,
    link: "/category/exoplanets/gas-giants",
  },
  {
    id: "extreme-worlds",
    name: "Extreme World Exoplanets",
    hook: "The most bizarre and hostile planets imaginable, from lava worlds to ice giants",
    image: heroSpace,
    link: "/category/exoplanets/extreme-worlds",
  },
  {
    id: "nearby",
    name: "Nearby Interesting Exoplanets",
    hook: "The closest exoplanets to Earth that we can study in detail",
    image: heroSpace,
    link: "/category/exoplanets/nearby",
  },
];

// Earth-like exoplanets
export const earthLikeCards: SubcategoryCard[] = [
  {
    id: "proxima-centauri-b",
    name: "Proxima Centauri b",
    hook: "The closest exoplanet to Earth at 4.2 light-years, potentially habitable but bathed in deadly stellar flares",
    image: heroSpace,
    link: "/object/proxima-centauri-b",
  },
  {
    id: "trappist-1e",
    name: "TRAPPIST-1e",
    hook: "One of seven Earth-sized planets orbiting an ultra-cool dwarf star, the best candidate for alien life",
    image: heroSpace,
    link: "/object/trappist-1e",
  },
  {
    id: "kepler-452b",
    name: "Kepler-452b",
    hook: "Earth's 'older cousin,' orbiting a Sun-like star in the habitable zone for 6 billion years",
    image: heroSpace,
    link: "/object/kepler-452b",
  },
  {
    id: "kepler-186f",
    name: "Kepler-186f",
    hook: "The first Earth-sized planet discovered in another star's habitable zone",
    image: heroSpace,
    link: "/object/kepler-186f",
  },
  {
    id: "lhs-1140-b",
    name: "LHS 1140 b",
    hook: "A super-Earth that might be entirely covered by a global ocean beneath an icy shell",
    image: heroSpace,
    link: "/object/lhs-1140-b",
  },
  {
    id: "toi-700-d",
    name: "TOI-700 d",
    hook: "An Earth-sized world discovered by TESS, potentially covered in water or ice",
    image: heroSpace,
    link: "/object/toi-700-d",
  },
  {
    id: "ross-128-b",
    name: "Ross 128 b",
    hook: "A temperate exoplanet orbiting a quiet red dwarf, ideal for life but tidally locked",
    image: heroSpace,
    link: "/object/ross-128-b",
  },
];

// Gas giant exoplanets
export const gasGiantCards: SubcategoryCard[] = [
  {
    id: "51-pegasi-b",
    name: "51 Pegasi b",
    hook: "The first exoplanet ever discovered around a Sun-like star, revolutionizing astronomy in 1995",
    image: heroSpace,
    link: "/object/51-pegasi-b",
  },
  {
    id: "hd-209458-b",
    name: "HD 209458 b",
    hook: "The first exoplanet caught transiting its star, with an evaporating atmosphere streaming into space",
    image: heroSpace,
    link: "/object/hd-209458-b",
  },
  {
    id: "hd-189733-b",
    name: "HD 189733 b",
    hook: "A deep blue planet where it rains molten glass sideways at 8,700 km/h",
    image: heroSpace,
    link: "/object/hd-189733-b",
  },
  {
    id: "wasp-17b",
    name: "WASP-17b",
    hook: "The first planet discovered orbiting backward around its star, puffed up to twice Jupiter's size",
    image: heroSpace,
    link: "/object/wasp-17b",
  },
  {
    id: "wasp-12b",
    name: "WASP-12b",
    hook: "The hottest gas giant known, being slowly devoured by its star and will be consumed in 10 million years",
    image: heroSpace,
    link: "/object/wasp-12b",
  },
  {
    id: "kepler-17b",
    name: "Kepler-17b",
    hook: "A hot Jupiter with one of the most precisely measured masses and radii of any exoplanet",
    image: heroSpace,
    link: "/object/kepler-17b",
  },
  {
    id: "hat-p-7b",
    name: "HAT-P-7b",
    hook: "A planet with winds that blow clouds of corundum—the mineral that forms rubies and sapphires",
    image: heroSpace,
    link: "/object/hat-p-7b",
  },
  {
    id: "corot-2b",
    name: "CoRoT-2b",
    hook: "A bloated hot Jupiter orbiting an extremely active star that bombards it with stellar flares",
    image: heroSpace,
    link: "/object/corot-2b",
  },
];

// Extreme world exoplanets
export const extremeWorldCards: SubcategoryCard[] = [
  {
    id: "wasp-121b",
    name: "WASP-121b",
    hook: "So hot that heavy metals like iron and magnesium rain from the sky and water molecules are ripped apart",
    image: heroSpace,
    link: "/object/wasp-121b",
  },
  {
    id: "kelt-16b",
    name: "KELT-16b",
    hook: "Orbits so close to its star it completes a year in less than one Earth day",
    image: heroSpace,
    link: "/object/kelt-16b",
  },
  {
    id: "k2-141b",
    name: "K2-141b",
    hook: "A lava planet with a magma ocean, rock vapor atmosphere, and supersonic winds of vaporized rock",
    image: heroSpace,
    link: "/object/k2-141b",
  },
  {
    id: "gliese-436-b",
    name: "Gliese 436 b",
    hook: "The 'hot ice' planet where water exists as exotic 'ice VII' despite 400°C temperatures",
    image: heroSpace,
    link: "/object/gliese-436-b",
  },
  {
    id: "hd-80606-b",
    name: "HD 80606 b",
    hook: "Has the most eccentric orbit, temperature swinging from 500°C to 1,200°C in just 6 hours",
    image: heroSpace,
    link: "/object/hd-80606-b",
  },
  {
    id: "ogle-2005-blg-390lb",
    name: "OGLE-2005-BLG-390Lb",
    hook: "A frozen super-Earth at -220°C, one of the coldest known planets",
    image: heroSpace,
    link: "/object/ogle-2005-blg-390lb",
  },
  {
    id: "kepler-70b",
    name: "Kepler-70b",
    hook: "Orbits the exposed core of a dead star at just 240,000 km, closer than the Moon is to Earth",
    image: heroSpace,
    link: "/object/kepler-70b",
  },
  {
    id: "toi-849b",
    name: "TOI-849b",
    hook: "A naked planetary core—the exposed rocky heart of a giant planet stripped of all its gas",
    image: heroSpace,
    link: "/object/toi-849b",
  },
];

// Nearby interesting exoplanets
export const nearbyCards: SubcategoryCard[] = [
  {
    id: "gliese-581-system",
    name: "Gliese 581 System",
    hook: "A red dwarf with multiple planets, including candidates in the habitable zone just 20 light-years away",
    image: heroSpace,
    link: "/object/gliese-581-system",
  },
  {
    id: "gj-1214-b",
    name: "GJ 1214 b",
    hook: "A 'water world' super-Earth possibly covered by a deep global ocean or thick steamy atmosphere",
    image: heroSpace,
    link: "/object/gj-1214-b",
  },
  {
    id: "barnards-star-b",
    name: "Barnard's Star b",
    hook: "Orbits the fastest-moving star in our sky, a frozen super-Earth at -170°C",
    image: heroSpace,
    link: "/object/barnards-star-b",
  },
  {
    id: "kapteyn-b",
    name: "Kapteyn b",
    hook: "One of the oldest known potentially habitable planets at 11 billion years old",
    image: heroSpace,
    link: "/object/kapteyn-b",
  },
  {
    id: "tau-ceti-e-f",
    name: "Tau Ceti e & f",
    hook: "Two potentially habitable super-Earths orbiting one of the Sun's nearest stellar neighbors",
    image: heroSpace,
    link: "/object/tau-ceti-e-f",
  },
  {
    id: "wolf-1061c",
    name: "Wolf 1061c",
    hook: "One of the closest potentially habitable planets at just 14 light-years away",
    image: heroSpace,
    link: "/object/wolf-1061c",
  },
  {
    id: "gj-357-d",
    name: "GJ 357 d",
    hook: "A super-Earth in the habitable zone that could have liquid water if it has the right atmosphere",
    image: heroSpace,
    link: "/object/gj-357-d",
  },
];

// Black Holes 
export const blackHoleCards: SubcategoryCard[] = [
  {
    id: "sagittarius-a-star",
    name: "Sagittarius A*",
    hook: "The supermassive black hole at the center of our galaxy, 4 million times the mass of the Sun",
    image: heroSpace,
    link: "/object/sagittarius-a-star",
  },
  {
    id: "cygnus-x-1",
    name: "Cygnus X-1",
    hook: "The first black hole ever discovered, feeding on a blue supergiant companion star",
    image: heroSpace,
    link: "/object/cygnus-x-1",
  },
  {
    id: "v404-cygni",
    name: "V404 Cygni",
    hook: "A black hole caught in the act of devouring its companion star in violent outbursts",
    image: heroSpace,
    link: "/object/v404-cygni",
  },
  {
    id: "a0620-00",
    name: "A0620-00",
    hook: "The closest known black hole to Earth at about 3,000 light-years",
    image: heroSpace,
    link: "/object/a0620-00",
  },
  {
    id: "gro-j1655-40",
    name: "GRO J1655-40",
    hook: "A black hole with relativistic jets moving at 92% the speed of light",
    image: heroSpace,
    link: "/object/gro-j1655-40",
  },
  {
    id: "m87-star",
    name: "M87*",
    hook: "The first black hole ever photographed, 6.5 billion times the mass of the Sun",
    image: heroSpace,
    link: "/object/m87-star",
  },
  {
    id: "ngc-1277",
    name: "NGC 1277",
    hook: "Home to one of the most massive black holes known—17 billion solar masses",
    image: heroSpace,
    link: "/object/ngc-1277",
  },
  {
    id: "oj-287",
    name: "OJ 287",
    hook: "A binary black hole system with one of the largest black holes ever discovered at 18 billion solar masses",
    image: heroSpace,
    link: "/object/oj-287",
  },
  {
    id: "hlx-1",
    name: "HLX-1",
    hook: "An intermediate-mass black hole, the missing link between stellar and supermassive black holes",
    image: heroSpace,
    link: "/object/hlx-1",
  },
  {
    id: "ton-618",
    name: "TON 618",
    hook: "The most massive black hole known—66 billion times the mass of the Sun, defying theories of black hole growth",
    image: heroSpace,
    link: "/object/ton-618",
  },
];

// Others 
export const othersCards: SubcategoryCard[] = [
  {
    id: "white-holes",
    name: "White Holes",
    hook: "The theoretical opposite of black holes that expel matter instead of consuming it—if they exist at all",
    image: heroSpace,
    link: "/object/white-holes",
  },
  {
    id: "wormholes",
    name: "Wormholes",
    hook: "Hypothetical tunnels through spacetime that could enable faster-than-light travel and time travel",
    image: heroSpace,
    link: "/object/wormholes",
  },
  {
    id: "multiverse-theory",
    name: "Multiverse Theory",
    hook: "The mind-bending idea that our universe is just one of infinitely many parallel universes",
    image: heroSpace,
    link: "/object/multiverse-theory",
  },
  {
    id: "cosmic-strings",
    name: "Cosmic Strings",
    hook: "Theoretical one-dimensional defects in spacetime left over from the Big Bang with incredible density",
    image: heroSpace,
    link: "/object/cosmic-strings",
  },
  {
    id: "time-dilation",
    name: "Time Dilation",
    hook: "The mind-bending reality that time passes differently depending on gravity and velocity",
    image: heroSpace,
    link: "/object/time-dilation",
  },
  {
    id: "arrow-of-time",
    name: "Arrow of Time",
    hook: "Why time only moves forward and entropy always increases—the unsolved mystery of temporal direction",
    image: heroSpace,
    link: "/object/arrow-of-time",
  },
  {
    id: "block-universe-theory",
    name: "Block Universe Theory",
    hook: "The idea that past, present, and future all exist simultaneously in a four-dimensional 'block' of spacetime",
    image: heroSpace,
    link: "/object/block-universe-theory",
  },
  {
    id: "time-travel-paradoxes",
    name: "Time Travel Paradoxes",
    hook: "The logical contradictions that arise from traveling to the past—grandfather paradoxes and bootstrap loops",
    image: heroSpace,
    link: "/object/time-travel-paradoxes",
  },
  {
    id: "speed-of-light-vs-dark",
    name: "Speed of Light vs Dark",
    hook: "Why the cosmic speed limit is 299,792 km/s and what happens at the edge of this fundamental barrier",
    image: heroSpace,
    link: "/object/speed-of-light-vs-dark",
  },
  {
    id: "warp-drive",
    name: "Warp Drive",
    hook: "The theoretical technology that could bend spacetime to achieve faster-than-light travel",
    image: heroSpace,
    link: "/object/warp-drive",
  },
  {
    id: "dark-flow",
    name: "Dark Flow",
    hook: "Mysterious galaxy clusters moving toward an unknown cosmic structure beyond the observable universe",
    image: heroSpace,
    link: "/object/dark-flow",
  },
  {
    id: "dark-matter",
    name: "Dark Matter",
    hook: "The invisible substance that makes up 85% of all matter but has never been directly detected",
    image: heroSpace,
    link: "/object/dark-matter",
  },
  {
    id: "dark-energy",
    name: "Dark Energy",
    hook: "The mysterious force accelerating the universe's expansion and making up 68% of all energy",
    image: heroSpace,
    link: "/object/dark-energy",
  },
  {
    id: "phantom-energy-big-rip",
    name: "Phantom Energy and Big Rip",
    hook: "The terrifying scenario where dark energy tears apart galaxies, stars, atoms, and even spacetime itself",
    image: heroSpace,
    link: "/object/phantom-energy-big-rip",
  },
  {
    id: "big-bang-white-hole",
    name: "The Big Bang as a White Hole",
    hook: "The radical theory that our universe's birth was actually matter erupting from a white hole",
    image: heroSpace,
    link: "/object/big-bang-white-hole",
  },
  {
    id: "cyclic-universe",
    name: "Cyclic Universe",
    hook: "The ancient and modern idea that the universe endlessly cycles through Big Bangs and Big Crunches",
    image: heroSpace,
    link: "/object/cyclic-universe",
  },
  {
    id: "heat-death",
    name: "Heat Death of the Universe",
    hook: "The ultimate fate where the universe reaches maximum entropy and all stars die in eternal darkness",
    image: heroSpace,
    link: "/object/heat-death",
  },
  {
    id: "simulation-hypothesis",
    name: "Simulation Hypothesis",
    hook: "The philosophical question: are we living in an elaborate computer simulation created by advanced beings?",
    image: heroSpace,
    link: "/object/simulation-hypothesis",
  },
];
 