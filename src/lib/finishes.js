// Each finish is a ramp: deep shadow, main colour, highlight.
export const FINISHES = {
  red: { name: "Red", ramp: ["#5f0612", "#c21f30", "#ff9d97"] },
  cobalt: { name: "Cobalt", ramp: ["#0a2260", "#2358c7", "#a3c5ff"] },
  brass: { name: "Brass", ramp: ["#5a3c05", "#c6921f", "#ffebad"] },
  emerald: { name: "Emerald", ramp: ["#053b2b", "#128460", "#97ebc8"] },
  violet: { name: "Violet", ramp: ["#2f115e", "#6e40c0", "#d0b9ff"] },
  steel: { name: "Steel", ramp: ["#39414a", "#87929d", "#f4f7f9"] },
};

export const FINISH_IDS = Object.keys(FINISHES);
