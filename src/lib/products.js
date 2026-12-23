// Sample catalogue, used until the backend is connected.
export const PRODUCTS = [
  { id: "robot", name: "Marching Robot", category: "Wind-ups", priceCents: 3400, finish: "cobalt", blurb: "Walks, swings its arms and turns at the table edge." },
  { id: "rocket", name: "Moon Rocket", category: "Space", priceCents: 4200, finish: "red", blurb: "Stands on three fins. The nose cone twists off." },
  { id: "racer", name: "Salt Flat Racer", category: "Vehicles", priceCents: 2800, finish: "brass", blurb: "Free-rolling wheels and a very long bonnet." },
  { id: "engine", name: "Little Shunter", category: "Vehicles", priceCents: 4600, finish: "emerald", blurb: "A stout steam engine with a moving coupling rod." },
  { id: "top", name: "Humming Top", category: "Classics", priceCents: 1900, finish: "violet", blurb: "Pump the handle and it hums as it spins." },
  { id: "submarine", name: "Bathtub Submarine", category: "Vehicles", priceCents: 3100, finish: "brass", blurb: "Three portholes, one propeller, fully sealed." },
  { id: "duck", name: "Clockwork Duck", category: "Wind-ups", priceCents: 2400, finish: "steel", blurb: "Waddles for about a minute on a full wind." },
  { id: "saucer", name: "Flying Saucer", category: "Space", priceCents: 3600, finish: "violet", blurb: "Glides on hidden wheels under a clear dome." },
  { id: "yoyo", name: "Heavy Yo-yo", category: "Classics", priceCents: 1600, finish: "red", blurb: "Weighted rims for a long, steady sleep." },
];

export const CATEGORIES = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
