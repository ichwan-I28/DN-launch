// Placeholder trait pool for test metadata generation.
// Replace with real trait categories/values before a real launch.
export const TRAITS = {
  Background: ['Coral', 'Slate', 'Mint', 'Sand', 'Violet'],
  Shape: ['Circle', 'Square', 'Triangle', 'Hexagon'],
  Accent: ['Gold', 'Silver', 'Bronze', 'None'],
};

export function randomTraits(rng = Math.random) {
  return Object.entries(TRAITS).map(([trait_type, values]) => ({
    trait_type,
    value: values[Math.floor(rng() * values.length)],
  }));
}

const BACKGROUND_HEX = {
  Coral: '#ff7f6b',
  Slate: '#5b6b7a',
  Mint: '#6bd8a0',
  Sand: '#e0c68c',
  Violet: '#9b7bd8',
};

export function backgroundHex(traits) {
  const bg = traits.find((t) => t.trait_type === 'Background');
  return bg ? BACKGROUND_HEX[bg.value] : '#cccccc';
}
