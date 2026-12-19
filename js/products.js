// BRISTLE product catalogue, local image paths and categories.
const products = [
  {
    "id": 1,
    "slug": "90-proof-matte-pomade",
    "name": "90 Proof Matte Pomade",
    "brand": "BRISTLE",
    "cat": "hair",
    "label": "Hair care",
    "price": 1490,
    "badge": "Signature",
    "desc": "Strong styling hold with a natural matte finish — a BRISTLE signature concept.",
    "detail": "Strong styling hold with a natural matte finish — a BRISTLE signature concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Hair care",
      "BRISTLE concept range"
    ],
    "shape": "jar",
    "color": "#33352f",
    "source": ""
  },
  {
    "id": 3,
    "slug": "cedarwood-beard-elixir",
    "name": "Cedarwood Beard Elixir",
    "brand": "BRISTLE",
    "cat": "beard",
    "label": "Beard care",
    "price": 1390,
    "badge": "Signature",
    "desc": "A lightweight cedarwood-scented beard conditioning oil — a BRISTLE signature concept.",
    "detail": "A lightweight cedarwood-scented beard conditioning oil — a BRISTLE signature concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Beard care",
      "BRISTLE concept range"
    ],
    "shape": "dropper",
    "color": "#805537",
    "source": ""
  },
  {
    "id": 4,
    "slug": "charcoal-daily-face-wash",
    "name": "Charcoal Daily Face Wash",
    "brand": "BRISTLE",
    "cat": "skin",
    "label": "Skin care",
    "price": 750,
    "badge": "Signature",
    "desc": "A simple daily charcoal cleanser for your grooming routine — a BRISTLE signature concept.",
    "detail": "A simple daily charcoal cleanser for your grooming routine — a BRISTLE signature concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Skin care",
      "BRISTLE concept range"
    ],
    "shape": "tube",
    "color": "#3d403e",
    "source": ""
  },
  {
    "id": 10,
    "slug": "charcoal-deep-cleanse",
    "name": "Charcoal Deep Cleanse",
    "brand": "BRISTLE",
    "cat": "skin",
    "label": "Skin care",
    "price": 500,
    "badge": "BRISTLE Essentials",
    "desc": "A charcoal-inspired facial cleanser concept for a fresh-feeling routine.",
    "detail": "A charcoal-inspired facial cleanser concept for a fresh-feeling routine. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Skin care",
      "BRISTLE concept range"
    ],
    "shape": "tube",
    "color": "#323b3c",
    "source": ""
  },
  {
    "id": 11,
    "slug": "hydra-glow-gel",
    "name": "Hydra Glow Gel",
    "brand": "BRISTLE",
    "cat": "skin",
    "label": "Skin care",
    "price": 800,
    "badge": "BRISTLE Essentials",
    "desc": "A lightweight daily moisturizing gel concept for a simple skincare routine.",
    "detail": "A lightweight daily moisturizing gel concept for a simple skincare routine. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Skin care",
      "BRISTLE concept range"
    ],
    "shape": "jar",
    "color": "#647a6e",
    "source": ""
  },
  {
    "id": 12,
    "slug": "daily-shield-face-lotion",
    "name": "Daily Shield Face Lotion",
    "brand": "BRISTLE",
    "cat": "skin",
    "label": "Skin care",
    "price": 450,
    "badge": "BRISTLE Essentials",
    "desc": "A lightweight daytime facial lotion concept. SPF performance has not been established.",
    "detail": "A lightweight daytime facial lotion concept. SPF performance has not been established. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Skin care",
      "BRISTLE concept range"
    ],
    "shape": "tube",
    "color": "#b88b53",
    "source": ""
  },
  {
    "id": 13,
    "slug": "botanic-face-wash",
    "name": "Botanic Face Wash",
    "brand": "BRISTLE",
    "cat": "skin",
    "label": "Skin care",
    "price": 500,
    "badge": "BRISTLE Essentials",
    "desc": "A tea tree and neem-inspired facial cleanser concept.",
    "detail": "A tea tree and neem-inspired facial cleanser concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Skin care",
      "BRISTLE concept range"
    ],
    "shape": "tube",
    "color": "#5a7053",
    "source": ""
  },
  {
    "id": 14,
    "slug": "onion-hair-oil",
    "name": "Onion Hair Oil",
    "brand": "BRISTLE",
    "cat": "hair",
    "label": "Hair care",
    "price": 560,
    "badge": "BRISTLE Essentials",
    "desc": "An onion-inspired hair oil concept for a pre-wash routine.",
    "detail": "An onion-inspired hair oil concept for a pre-wash routine. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Hair care",
      "BRISTLE concept range"
    ],
    "shape": "bottle",
    "color": "#a05d40",
    "source": ""
  },
  {
    "id": 15,
    "slug": "root-renew-shampoo",
    "name": "Root & Renew Shampoo",
    "brand": "BRISTLE",
    "cat": "hair",
    "label": "Hair care",
    "price": 450,
    "badge": "BRISTLE Essentials",
    "desc": "A nourishing shampoo concept for regular cleansing.",
    "detail": "A nourishing shampoo concept for regular cleansing. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Hair care",
      "BRISTLE concept range"
    ],
    "shape": "bottle",
    "color": "#8b7950",
    "source": ""
  },
  {
    "id": 16,
    "slug": "matte-texture-clay",
    "name": "Matte Texture Clay",
    "brand": "BRISTLE",
    "cat": "hair",
    "label": "Hair care",
    "price": 1499,
    "badge": "BRISTLE Essentials",
    "desc": "A hair styling clay concept for shaping and adding texture.",
    "detail": "A hair styling clay concept for shaping and adding texture. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Hair care",
      "BRISTLE concept range"
    ],
    "shape": "jar",
    "color": "#4d4b42",
    "source": ""
  },
  {
    "id": 17,
    "slug": "daily-beard-wash",
    "name": "Daily Beard Wash",
    "brand": "BRISTLE",
    "cat": "beard",
    "label": "Beard care",
    "price": 799,
    "badge": "BRISTLE Essentials",
    "desc": "A dedicated daily-wash concept for facial hair.",
    "detail": "A dedicated daily-wash concept for facial hair. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Beard care",
      "BRISTLE concept range"
    ],
    "shape": "bottle",
    "color": "#4f5b53",
    "source": ""
  },
  {
    "id": 18,
    "slug": "citrus-beard-oil",
    "name": "Citrus Beard Oil",
    "brand": "BRISTLE",
    "cat": "beard",
    "label": "Beard care",
    "price": 949,
    "badge": "BRISTLE Essentials",
    "desc": "A citrus-scented conditioning beard oil concept.",
    "detail": "A citrus-scented conditioning beard oil concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Beard care",
      "BRISTLE concept range"
    ],
    "shape": "dropper",
    "color": "#a27143",
    "source": ""
  },
  {
    "id": 19,
    "slug": "beard-sculpt-balm",
    "name": "Beard Sculpt Balm",
    "brand": "BRISTLE",
    "cat": "beard",
    "label": "Beard care",
    "price": 999,
    "badge": "BRISTLE Essentials",
    "desc": "A beard balm concept for a neat, groomed finish.",
    "detail": "A beard balm concept for a neat, groomed finish. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Beard care",
      "BRISTLE concept range"
    ],
    "shape": "jar",
    "color": "#53463d",
    "source": ""
  },
  {
    "id": 20,
    "slug": "everyday-body-wash",
    "name": "Everyday Body Wash",
    "brand": "BRISTLE",
    "cat": "body",
    "label": "Body care",
    "price": 999,
    "badge": "BRISTLE Essentials",
    "desc": "A daily body cleanser concept for a refreshed shower routine.",
    "detail": "A daily body cleanser concept for a refreshed shower routine. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Body care",
      "BRISTLE concept range"
    ],
    "shape": "bottle",
    "color": "#565e61",
    "source": ""
  },
  {
    "id": 21,
    "slug": "shea-body-lotion",
    "name": "Shea Body Lotion",
    "brand": "BRISTLE",
    "cat": "body",
    "label": "Body care",
    "price": 350,
    "badge": "BRISTLE Essentials",
    "desc": "A shea butter-inspired body lotion concept.",
    "detail": "A shea butter-inspired body lotion concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Body care",
      "BRISTLE concept range"
    ],
    "shape": "bottle",
    "color": "#c4a586",
    "source": ""
  },
  {
    "id": 22,
    "slug": "aloe-body-lotion",
    "name": "Aloe Body Lotion",
    "brand": "BRISTLE",
    "cat": "body",
    "label": "Body care",
    "price": 320,
    "badge": "BRISTLE Essentials",
    "desc": "An aloe-inspired body lotion concept for everyday moisturising.",
    "detail": "An aloe-inspired body lotion concept for everyday moisturising. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Body care",
      "BRISTLE concept range"
    ],
    "shape": "bottle",
    "color": "#859175",
    "source": ""
  },
  {
    "id": 23,
    "slug": "amber-noir",
    "name": "Amber Noir",
    "brand": "BRISTLE",
    "cat": "fragrance",
    "label": "Fragrance",
    "price": 4990,
    "badge": "BRISTLE Essentials",
    "desc": "A warm amber-inspired fragrance concept.",
    "detail": "A warm amber-inspired fragrance concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Fragrance",
      "BRISTLE concept range"
    ],
    "shape": "perfume",
    "color": "#655241",
    "source": ""
  },
  {
    "id": 24,
    "slug": "midnight-oud",
    "name": "Midnight Oud",
    "brand": "BRISTLE",
    "cat": "fragrance",
    "label": "Fragrance",
    "price": 4490,
    "badge": "BRISTLE Essentials",
    "desc": "A deep oud-inspired fragrance concept.",
    "detail": "A deep oud-inspired fragrance concept. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Fragrance",
      "BRISTLE concept range"
    ],
    "shape": "perfume",
    "color": "#77534e",
    "source": ""
  },
  {
    "id": 25,
    "slug": "wooden-beard-comb",
    "name": "Wooden Beard Comb",
    "brand": "BRISTLE",
    "cat": "tools",
    "label": "Grooming tools",
    "price": 449,
    "badge": "BRISTLE Essentials",
    "desc": "A compact wooden comb concept for tidying and shaping facial hair.",
    "detail": "A compact wooden comb concept for tidying and shaping facial hair. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Grooming tools",
      "BRISTLE concept range"
    ],
    "shape": "comb",
    "color": "#846649",
    "source": ""
  },
  {
    "id": 26,
    "slug": "precision-scissors",
    "name": "Precision Scissors",
    "brand": "BRISTLE",
    "cat": "tools",
    "label": "Grooming tools",
    "price": 499,
    "badge": "BRISTLE Essentials",
    "desc": "A grooming scissors concept for precision beard styling.",
    "detail": "A grooming scissors concept for precision beard styling. This is a proposed product concept; final ingredients, specifications and instructions will need to be confirmed before retail launch.",
    "benefits": [
      "Grooming tools",
      "BRISTLE concept range"
    ],
    "shape": "scissors",
    "color": "#6c6b67",
    "source": ""
  }
];

const productPhotos = {
  "1": "images/90-proof-matte-pomade.webp",
  "3": "images/cedarwood-beard-elixir.webp",
  "4": "images/charcoal-daily-face-wash.webp",
  "10": "images/charcoal-deep-cleanse.webp",
  "11": "images/hydra-glow-gel.webp",
  "12": "images/daily-shield-face-lotion.webp",
  "13": "images/botanic-face-wash.webp",
  "14": "images/onion-hair-oil.webp",
  "15": "images/root-renew-shampoo.webp",
  "16": "images/matte-texture-clay.webp",
  "17": "images/daily-beard-wash.webp",
  "18": "images/citrus-beard-oil.webp",
  "19": "images/beard-sculpt-balm.webp",
  "20": "images/everyday-body-wash.webp",
  "21": "images/shea-body-lotion.webp",
  "22": "images/aloe-body-lotion.webp",
  "23": "images/amber-noir.webp",
  "24": "images/midnight-oud.webp",
  "25": "images/wooden-beard-comb.webp",
  "26": "images/precision-scissors.webp"
};

const categories=[['all','All products','The complete edit'],['skin','Skin','Cleanse, hydrate, protect'],['hair','Hair','Wash, condition, style'],['beard','Beard','Shape and soften'],['body','Body','Everyday care'],['fragrance','Fragrance','Your finishing touch'],['tools','Tools','The grooming kit']];
