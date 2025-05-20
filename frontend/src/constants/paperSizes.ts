import type { Paper } from "../types/paper";

export const PAPER_SIZES : Record<string, Paper> = {
  'A4': {
    name: 'A4 (210 × 297 mm)',
    width: 210,
    height: 297,
    ratio: 210 / 297,
    description: 'Most common international standard'
  },
  'A3': {
    name: 'A3 (297 × 420 mm)',
    width: 297,
    height: 420,
    ratio: 297 / 420,
    description: 'Larger format, good for posters'
  },
  'A5': {
    name: 'A5 (148 × 210 mm)',
    width: 148,
    height: 210,
    ratio: 148 / 210,
    description: 'Smaller format, good for flashcards'
  },
  'Letter': {
    name: 'Letter (8.5 × 11 in)',
    width: 216,
    height: 279,
    ratio: 216 / 279,
    description: 'US standard letter size'
  },
  'Legal': {
    name: 'Legal (8.5 × 14 in)',
    width: 216,
    height: 356,
    ratio: 216 / 356,
    description: 'US legal document size'
  },
  'Tabloid': {
    name: 'Tabloid (11 × 17 in)',
    width: 279,
    height: 432,
    ratio: 279 / 432,
    description: 'Large format for charts'
  },
  'Index Card': {
    name: 'Index Card (3 × 5 in)',
    width: 76,
    height: 127,
    ratio: 76 / 127,
    description: 'Perfect for flashcards'
  },
  'Business Card': {
    name: 'Business Card (3.5 × 2 in)',
    width: 89,
    height: 51,
    ratio: 89 / 51,
    description: 'Compact reference cards'
  }
};