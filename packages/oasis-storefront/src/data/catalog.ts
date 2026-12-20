export interface ProductImage {
  url: string;
  thumbUrl: string;
}

export interface ProductOption {
  id: string;
  label: string;
  price?: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  hasVariablePrice: boolean;
  available: boolean;
  categoryId: string;
  categoryName: string;
  images: ProductImage[];
  variationName: string | null;
  options: ProductOption[];
  promoTag?: string;
}

export interface Category {
  id: string;
  label: string;
}

export const STORE_INFO = {
  name: "Oásis Lounge",
  tagline: "Essências, narguiles, carvão, alumínio e acessórios com pedido direto pelo WhatsApp.",
  logoUrl: "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c771d4f19ba000708a745/25RRaMMyS-original-logo.webp",
  primaryColor: "#ff5722",
  whatsappNumber: "5516996143653",
  whatsappDisplay: "(16) 99614-3653",
};

export const CATEGORIES: Category[] = [
  {
    "id": "essencias",
    "label": "Essências"
  },
  {
    "id": "narguiles",
    "label": "Narguiles"
  },
  {
    "id": "rosh",
    "label": "Rosh"
  },
  {
    "id": "mangueiras",
    "label": "Mangueiras"
  },
  {
    "id": "carvao",
    "label": "Carvão"
  },
  {
    "id": "aluminio",
    "label": "Alumínio"
  },
  {
    "id": "fogareiro",
    "label": "Fogareiro"
  },
  {
    "id": "acessorios",
    "label": "Acessórios"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "691cc0d54f19ba0008da11ac",
    "title": "Al Fakher",
    "description": "",
    "price": 10,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/3GkF0gV-5-original-CBDADCFADFDEDDE.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/uzpK2w0sCy-thumb-CBDADCFADFDEDDE.webp"
      }
    ],
    "variationName": "Sabores Al Fakher",
    "options": [
      {
        "id": "691cc0944f19ba0008da11ab",
        "label": "Mango flavour",
        "price": 10
      }
    ]
  },
  {
    "id": "684d843c4f19ba000708c57f",
    "title": "Boombastic - Essência em gel (Sem nicotina)",
    "description": "",
    "price": 18,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/IEqzC0upO-original-DDCCBAAACAFBAE.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/2UDPOztW-H-thumb-DDCCBAAACAFBAE.webp"
      }
    ],
    "variationName": "Sabores Boombastic",
    "options": [
      {
        "id": "684d83c44f19ba000708c565",
        "label": "Green Apple (Maçã Verde)",
        "price": 18
      },
      {
        "id": "684d83cd4f19ba000708c567",
        "label": "Nana Banana",
        "price": 18
      },
      {
        "id": "684d83f34f19ba000708c576",
        "label": "Sky Mint",
        "price": 18
      }
    ],
    "promoTag": "Sem nicotina"
  },
  {
    "id": "68dfcf3d4f19ba000901afe5",
    "title": "Desvall 50g",
    "description": "",
    "price": 15,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/m1kcPU1RN-original-AEBFBBFAAEF.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/fYMbXGeAQH-thumb-AEBFBBFAAEF.webp"
      }
    ],
    "variationName": "Sabores Desvall",
    "options": [
      {
        "id": "68dfcef64f19ba000901afdf",
        "label": "Ice",
        "price": 15
      },
      {
        "id": "68dfcefc4f19ba000901afe0",
        "label": "Zero",
        "price": 15
      },
      {
        "id": "68dfcf204f19ba000901afe2",
        "label": "Joker (Pistache, Abacate e Menta)",
        "price": 15
      },
      {
        "id": "693dade24f19ba000864a31a",
        "label": "Dulce de leche",
        "price": 15
      }
    ]
  },
  {
    "id": "684d834d4f19ba000708c53a",
    "title": "Essência Adalya 50g",
    "description": "",
    "price": 16,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/43TGnM2hC-original-FEFEFAABECEFB.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/bqEm5J1lBu-thumb-FEFEFAABECEFB.webp"
      }
    ],
    "variationName": "Sabores Adalya",
    "options": [
      {
        "id": "684d82484f19ba000708c50c",
        "label": "Banana Milk",
        "price": 16
      },
      {
        "id": "684d82b64f19ba000708c51b",
        "label": "Mango Tango (Manga e Maracujá)",
        "price": 16
      },
      {
        "id": "684d82d64f19ba000708c524",
        "label": "Seven Seas (Amora,laranja e Menta)",
        "price": 16
      },
      {
        "id": "684d82ed4f19ba000708c527",
        "label": "Swiss Bonbon (Menta gelada com creme)",
        "price": 16
      },
      {
        "id": "686e9a3d4f19ba000760c838",
        "label": "Blue Horse The Perfect Storm",
        "price": 16
      },
      {
        "id": "68aa08604f19ba000821f799",
        "label": "Jungle jungle",
        "price": 16
      },
      {
        "id": "68dfd1094f19ba000901b03e",
        "label": "Big Rat - Manga, Laranja e Menta",
        "price": 16
      },
      {
        "id": "68dfd1404f19ba000901b04b",
        "label": "Blue Melon - Blueberry e Melão",
        "price": 16
      },
      {
        "id": "68dfd16b4f19ba000901b04c",
        "label": "Caipirinha Brazil",
        "price": 16
      },
      {
        "id": "68dfd1754f19ba000901b050",
        "label": "Black Cane Mint",
        "price": 16
      },
      {
        "id": "68dfd19b4f19ba000901b054",
        "label": "Cocojumbo - Coco e Limão",
        "price": 16
      },
      {
        "id": "68dfd1bc4f19ba000901b05e",
        "label": "Charly - Manga Cítrica",
        "price": 16
      },
      {
        "id": "68dfd1e24f19ba000901b066",
        "label": "Double Melon Ice - Melão,Melancia e Menta",
        "price": 16
      },
      {
        "id": "68dfd2034f19ba000901b069",
        "label": "Don - Pitaya e Menta",
        "price": 16
      },
      {
        "id": "68dfd2244f19ba000901b074",
        "label": "El Colombia - Coca-Cola com baunilha",
        "price": 16
      },
      {
        "id": "68dfd23d4f19ba000901b07e",
        "label": "Ice Candy - Picolé de Groselha",
        "price": 16
      },
      {
        "id": "68dfd2514f19ba000901b085",
        "label": "Ice Watermelon - Melancia e Menta",
        "price": 16
      },
      {
        "id": "68dfd2694f19ba000901b095",
        "label": "Maracujá",
        "price": 16
      },
      {
        "id": "68dfd2884f19ba000901b09e",
        "label": "Melona - Melão, Limão Siciliano e Menta",
        "price": 16
      },
      {
        "id": "68dfd2a54f19ba000901b09f",
        "label": "Power Pink - Tutti Frutti com Cereja e Menta",
        "price": 16
      },
      {
        "id": "68dfd2be4f19ba000901b0a3",
        "label": "Pump - Maracujá, Framboesa e Limão",
        "price": 16
      },
      {
        "id": "68dfd2fa4f19ba000901b0b6",
        "label": "Squeleto - Frutas Vermelhas com Cítrico",
        "price": 16
      },
      {
        "id": "68dfd3194f19ba000901b0c1",
        "label": "Strongst - Cereja Gelada",
        "price": 16
      },
      {
        "id": "68dfd3514f19ba000901b0c6",
        "label": "Sweet Lps - Framboesa, Melão e Menta",
        "price": 16
      }
    ]
  },
  {
    "id": "68dae29d4f19ba0008eb14ae",
    "title": "Essência factory",
    "description": "",
    "price": 8.5,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/U5xjW-DDS-original-DECBBBEABDFABD.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/e4EmB6vj9B-thumb-DECBBBEABDFABD.webp"
      }
    ],
    "variationName": "Sabores Factory",
    "options": [
      {
        "id": "68dae0fc4f19ba0008eb140e",
        "label": "Blast Green - Menta Verde",
        "price": 8.5
      },
      {
        "id": "68dae1354f19ba0008eb141d",
        "label": "Candy Love - Bala de Manga e Pêssego",
        "price": 8.5
      },
      {
        "id": "68dae1544f19ba0008eb1424",
        "label": "Coco Bongo - Banana e Coco",
        "price": 8.5
      },
      {
        "id": "68dae20d4f19ba0008eb1456",
        "label": "Picolé de Milho",
        "price": 8.5
      },
      {
        "id": "68dae2264f19ba0008eb1461",
        "label": "Snow Mint - Menta Gelada",
        "price": 8.5
      },
      {
        "id": "697e238a4f19ba000819db7f",
        "label": "Cherry fusion - cereja",
        "price": 8.5
      },
      {
        "id": "697e23a24f19ba000819db80",
        "label": "Twist passion - maracujá",
        "price": 8.5
      }
    ]
  },
  {
    "id": "684c82b44f19ba000708ac2c",
    "title": "Essência Gold Smoke 50g",
    "description": "",
    "price": 12,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Sg5w2Je1R-original-AEEBBFAEC.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/U5L3MG_9Dg-thumb-AEEBBFAEC.webp"
      }
    ],
    "variationName": "Sabores Gold Smoke",
    "options": [
      {
        "id": "684c81cc4f19ba000708abf2",
        "label": "Big Bomb Tutti Frutti",
        "price": 12
      },
      {
        "id": "684c81eb4f19ba000708abfa",
        "label": "Big Bomb Purple (Chiclete de Uva)",
        "price": 12
      },
      {
        "id": "684c820f4f19ba000708ac02",
        "label": "Cherry Bomb (Cereja)",
        "price": 12
      },
      {
        "id": "684c82284f19ba000708ac06",
        "label": "Extreme Cherry Bomb (Cereja Gelada)",
        "price": 12
      },
      {
        "id": "684c823f4f19ba000708ac0a",
        "label": "Extreme Mint (Menta Gelada)",
        "price": 12
      },
      {
        "id": "684c82594f19ba000708ac0f",
        "label": "Passion Bomb (Maracujá)",
        "price": 12
      },
      {
        "id": "684c82604f19ba000708ac19",
        "label": "X Mint",
        "price": 12
      },
      {
        "id": "684c82734f19ba000708ac1c",
        "label": "Watermelon Bomb (Halls de Melancia)",
        "price": 12
      }
    ]
  },
  {
    "id": "684c8a864f19ba000708ae6a",
    "title": "Essência Haze 50g",
    "description": "",
    "price": 20,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/e0RSIINq4-original-FBAFDAFAB.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/xU9QU5-wO4-thumb-FBAFDAFAB.webp"
      }
    ],
    "variationName": "Sabores Haze",
    "options": [
      {
        "id": "684c89aa4f19ba000708ae48",
        "label": "Cucumberita (Drink de Pepino)",
        "price": 20
      },
      {
        "id": "684c89cd4f19ba000708ae4e",
        "label": "Double Bubble Gum (Chiclete de Menta e Canela)",
        "price": 20
      },
      {
        "id": "684c89ee4f19ba000708ae53",
        "label": "Mint Supreme",
        "price": 20
      },
      {
        "id": "684c8a244f19ba000708ae61",
        "label": "Purple Krush (Uva)",
        "price": 20
      },
      {
        "id": "684c8a364f19ba000708ae62",
        "label": "Sifu Mint (Menta com Canela)",
        "price": 20
      },
      {
        "id": "684c8a4d4f19ba000708ae65",
        "label": "Ultimint",
        "price": 20
      },
      {
        "id": "684c8a654f19ba000708ae66",
        "label": "What A Mint (Menta com Creme)",
        "price": 20
      },
      {
        "id": "68aa0dcd4f19ba000821f868",
        "label": "Twice the love",
        "price": 20
      },
      {
        "id": "6936fdbc4f19ba0008e16f0d",
        "label": "Bananarama",
        "price": 20
      },
      {
        "id": "6936fdc44f19ba0008e16f0e",
        "label": "Frozen watermelon",
        "price": 20
      },
      {
        "id": "6936fdcc4f19ba0008e16f0f",
        "label": "Mango twist",
        "price": 20
      },
      {
        "id": "6936fdd34f19ba0008e16f10",
        "label": "Orange cream",
        "price": 20
      }
    ]
  },
  {
    "id": "684d85254f19ba000708c5b2",
    "title": "Essência Magic 50g",
    "description": "",
    "price": 15,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/zooDmZROP-original-CABCAAEBADED.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/_F3KK8BiHp-thumb-CABCAAEBADED.webp"
      }
    ],
    "variationName": "Sabores Magic",
    "options": [
      {
        "id": "684d84a54f19ba000708c58e",
        "label": "Space Green Grape (Uva Verde)",
        "price": 15
      },
      {
        "id": "684d84dd4f19ba000708c5a3",
        "label": "Pear Strawberry (Pera e Morango)",
        "price": 15
      },
      {
        "id": "686e9b474f19ba000760c8b2",
        "label": "Space Pineapple Redfruit (Abacaxi com frutas vermelhas)",
        "price": 15
      }
    ]
  },
  {
    "id": "684c893f4f19ba000708ae43",
    "title": "Essência Nay 50g",
    "description": "",
    "price": 14,
    "hasVariablePrice": true,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/JpmYBAmaw-original-EBADBEADBEFFDF.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/63nI6Ka01u-thumb-EBADBEADBEFFDF.webp"
      }
    ],
    "variationName": "Sabores Nay",
    "options": [
      {
        "id": "684c88474f19ba000708ae07",
        "label": "Bubble Blend (Chiclete de Tutti Frutti)",
        "price": 14
      },
      {
        "id": "684c88554f19ba000708ae0b",
        "label": "Bubble Grape (Chiclete de Uva)",
        "price": 14
      },
      {
        "id": "684c887e4f19ba000708ae10",
        "label": "Cereja Blend",
        "price": 14
      },
      {
        "id": "684c888b4f19ba000708ae11",
        "label": "Chiclete de Canela",
        "price": 14
      },
      {
        "id": "684c88a24f19ba000708ae1b",
        "label": "Manga Banana",
        "price": 14
      },
      {
        "id": "684c88af4f19ba000708ae1f",
        "label": "Maracujá Blend",
        "price": 14
      },
      {
        "id": "684c88b74f19ba000708ae20",
        "label": "Maracujá Goiaba",
        "price": 14
      },
      {
        "id": "684c88c44f19ba000708ae21",
        "label": "Melancia",
        "price": 14
      },
      {
        "id": "684c88d94f19ba000708ae29",
        "label": "Mint",
        "price": 14
      },
      {
        "id": "684c88f54f19ba000708ae36",
        "label": "Soda Blend (Refri de Limão)",
        "price": 14
      },
      {
        "id": "684c890d4f19ba000708ae3f",
        "label": "Snow (Menta com Baunilha)",
        "price": 14
      },
      {
        "id": "684c891e4f19ba000708ae41",
        "label": "Vanilla (Baunilha)",
        "price": 14
      },
      {
        "id": "685459964f19ba00070480b8",
        "label": "Mango Melon",
        "price": 14
      },
      {
        "id": "6854599f4f19ba00070480b9",
        "label": "Limão e Goiaba",
        "price": 14
      },
      {
        "id": "685c4f5f4f19ba00073d9b64",
        "label": "Shadow Mint",
        "price": 14
      },
      {
        "id": "68681c0c4f19ba0007b0354c",
        "label": "Banana melon",
        "price": 14
      },
      {
        "id": "686e99dc4f19ba000760c82f",
        "label": "Melon Blend",
        "price": 14
      },
      {
        "id": "68aa0ade4f19ba000821f7c6",
        "label": "Strawberry Blast",
        "price": 14
      },
      {
        "id": "68aa0b4c4f19ba000821f7d7",
        "label": "Gummy blend",
        "price": 14
      },
      {
        "id": "68dfd3fe4f19ba000901b0ea",
        "label": "Biscoito de Morango",
        "price": 14
      },
      {
        "id": "68dfd4214f19ba000901b0ee",
        "label": "Eclipse - Manga e Melão",
        "price": 14
      },
      {
        "id": "68dfd43f4f19ba000901b0f5",
        "label": "Nectar Blend - Pêssego e Toranja",
        "price": 14
      },
      {
        "id": "68dfd4514f19ba000901b0fa",
        "label": "Soda Blend - Refri de Limão",
        "price": 14
      },
      {
        "id": "68dfd4664f19ba000901b0fc",
        "label": "Yogurt",
        "price": 14
      },
      {
        "id": "68dfd4784f19ba000901b101",
        "label": "Fresh Tanger",
        "price": 14
      },
      {
        "id": "68dfd47f4f19ba000901b104",
        "label": "Fresh Peach",
        "price": 14
      },
      {
        "id": "68dfd4964f19ba000901b105",
        "label": "Strawberry Blend",
        "price": 14
      },
      {
        "id": "68dfd4a34f19ba000901b107",
        "label": "Pine Blend - Abacaxi",
        "price": 14
      },
      {
        "id": "68ffca004f19ba00076efb86",
        "label": "Cherry Mint",
        "price": 14
      },
      {
        "id": "693d674e4f19ba000866737a",
        "label": "Pineapple Twist (abacaxi c limão)",
        "price": 14
      },
      {
        "id": "693d675c4f19ba000866737b",
        "label": "Pineapple grape (abacaxi com uva)",
        "price": 14
      },
      {
        "id": "693d67754f19ba0008667385",
        "label": "Vision (coca com limão)",
        "price": 14
      },
      {
        "id": "693d67874f19ba0008667386",
        "label": "Berries blend ( Frutas vermelhas)",
        "price": 14
      },
      {
        "id": "693d67954f19ba0008667388",
        "label": "Cinnamon blend",
        "price": 14
      },
      {
        "id": "693d679c4f19ba0008667390",
        "label": "Floresta negra",
        "price": 14
      },
      {
        "id": "693d67af4f19ba0008667398",
        "label": "Lemon blend",
        "price": 14
      },
      {
        "id": "6946ecba4f19ba0008d995d4",
        "label": "Spell (Melão e melancia)",
        "price": 14
      },
      {
        "id": "697e218a4f19ba000819da61",
        "label": "Love 66 (R$16,00)",
        "price": 16
      },
      {
        "id": "697e21ad4f19ba000819db47",
        "label": "Pineapple mint",
        "price": 14
      },
      {
        "id": "697e21b44f19ba000819db4d",
        "label": "Green Apple mint",
        "price": 14
      },
      {
        "id": "697e21be4f19ba000819db4e",
        "label": "Lemon Mint",
        "price": 14
      },
      {
        "id": "69920f074f19ba0008f3b054",
        "label": "Blue blend (blueberry)",
        "price": 14
      }
    ]
  },
  {
    "id": "684d86e04f19ba000708c603",
    "title": "Essência Onix 50g",
    "description": "",
    "price": 15,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Ma9w8aiCm-original-ABADDEBBDABDEFDA.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/xyrM8fgyEH-thumb-ABADDEBBDABDEFDA.webp"
      }
    ],
    "variationName": "Sabores Onix",
    "options": [
      {
        "id": "684d85754f19ba000708c5cb",
        "label": "Danon (Danone)",
        "price": 15
      },
      {
        "id": "684d858c4f19ba000708c5ce",
        "label": "High Cherry (Cereja)",
        "price": 15
      },
      {
        "id": "684d85e94f19ba000708c5e7",
        "label": "High Fusion (Laranja,Manga,Maracujá,Melão e Banana)",
        "price": 15
      },
      {
        "id": "684d86084f19ba000708c5e8",
        "label": "High Tutti (Tutti Frutti)",
        "price": 15
      },
      {
        "id": "684d861a4f19ba000708c5e9",
        "label": "Ice Corn (Milho gelado)",
        "price": 15
      },
      {
        "id": "684d86264f19ba000708c5ea",
        "label": "Koke (Coca Cola)",
        "price": 15
      },
      {
        "id": "684d86624f19ba000708c5ef",
        "label": "Red Drops (Morango,Cereja e Tutti Frutti)",
        "price": 15
      },
      {
        "id": "684d869d4f19ba000708c5f3",
        "label": "Yellow Drops (Manga, Abacaxi e Maracujá)",
        "price": 15
      },
      {
        "id": "685c4d794f19ba00073d9aa9",
        "label": "Apple (maça verde)",
        "price": 15
      },
      {
        "id": "685c4d844f19ba00073d9ac7",
        "label": "Banana",
        "price": 15
      },
      {
        "id": "685c4d9a4f19ba00073d9aca",
        "label": "Chiclete Canela",
        "price": 15
      },
      {
        "id": "685c4dae4f19ba00073d9ace",
        "label": "Drops",
        "price": 15
      },
      {
        "id": "685c4dbc4f19ba00073d9ad0",
        "label": "Goiaba Morango",
        "price": 15
      },
      {
        "id": "685c4dc04f19ba00073d9ad1",
        "label": "Grape",
        "price": 15
      },
      {
        "id": "685c4dd34f19ba00073d9b00",
        "label": "High Lemon",
        "price": 15
      },
      {
        "id": "685c4ddc4f19ba00073d9b04",
        "label": "High Mint",
        "price": 15
      },
      {
        "id": "685c4de64f19ba00073d9b05",
        "label": "High Passion",
        "price": 15
      },
      {
        "id": "685c4def4f19ba00073d9b06",
        "label": "Mango",
        "price": 15
      },
      {
        "id": "685c4df64f19ba00073d9b07",
        "label": "Mint",
        "price": 15
      },
      {
        "id": "685c4e0b4f19ba00073d9b0c",
        "label": "Pear",
        "price": 15
      },
      {
        "id": "685c4e1e4f19ba00073d9b11",
        "label": "Star Coffe",
        "price": 15
      },
      {
        "id": "68cd9c584f19ba0007c6d1cb",
        "label": "Purple Drops (Framboesa e Uva)",
        "price": 15
      }
    ]
  },
  {
    "id": "684d89124f19ba000708c661",
    "title": "Essência Smyrna 50g",
    "description": "",
    "price": 15,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/rKZUOADP9-original-AAEECABFDACFECF.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/KBflN8HZyi-thumb-AAEECABFDACFECF.webp"
      }
    ],
    "variationName": "Sabores Smyrna",
    "options": [
      {
        "id": "684d88564f19ba000708c641",
        "label": "Red Mint",
        "price": 15
      },
      {
        "id": "684d88c24f19ba000708c653",
        "label": "Zeus Absolut Zero",
        "price": 15
      },
      {
        "id": "694988ed4f19ba000855cdfb",
        "label": "Vovó disse (paçoca)",
        "price": 15
      },
      {
        "id": "694988fc4f19ba000855ce04",
        "label": "Vovó disse (pistache)",
        "price": 15
      }
    ]
  },
  {
    "id": "684c87df4f19ba000708adf2",
    "title": "Essência Yeah 50g",
    "description": "",
    "price": 12,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Jd0h8cJ6d-original-EAECCACBACAFAD.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Fxo6JFSLfW-thumb-EAECCACBACAFAD.webp"
      }
    ],
    "variationName": "Sabores Yeah",
    "options": [
      {
        "id": "684c87c44f19ba000708adea",
        "label": "Star Berry (Frutas Vermelhas)",
        "price": 12
      },
      {
        "id": "684c87ca4f19ba000708adeb",
        "label": "Mixirica",
        "price": 12
      },
      {
        "id": "68dfcf784f19ba000901aff6",
        "label": "Bubba Purple (Babalu de Uva)",
        "price": 12
      }
    ]
  },
  {
    "id": "684c7c114f19ba000708aa4a",
    "title": "Essência Ziggy 50g",
    "description": "",
    "price": 14,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/AjHyOTphJ-original-FDAAEDEBAEFCF.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/FHLD9Lk-qr-thumb-FDAAEDEBAEFCF.webp"
      }
    ],
    "variationName": "Sabores Ziggy",
    "options": [
      {
        "id": "684c80844f19ba000708ab82",
        "label": "Banana Tropical",
        "price": 14
      },
      {
        "id": "684c808e4f19ba000708ab85",
        "label": "Berry (7belo)",
        "price": 14
      },
      {
        "id": "684c80974f19ba000708ab86",
        "label": "Burley Mint",
        "price": 14
      },
      {
        "id": "684c80a44f19ba000708ab87",
        "label": "Caju Tropical",
        "price": 14
      },
      {
        "id": "684c80b24f19ba000708ab8e",
        "label": "Cherry (Cereja)",
        "price": 14
      },
      {
        "id": "684c80c34f19ba000708aba6",
        "label": "Duas Goiabas",
        "price": 14
      },
      {
        "id": "684c80cd4f19ba000708aba7",
        "label": "Duas Maçãs Verdes",
        "price": 14
      },
      {
        "id": "684c80d74f19ba000708aba8",
        "label": "Fresh Lemon",
        "price": 14
      },
      {
        "id": "684c80dd4f19ba000708abaa",
        "label": "Fresh Melon",
        "price": 14
      },
      {
        "id": "684c80e14f19ba000708abab",
        "label": "Frutti",
        "price": 14
      },
      {
        "id": "684c80ef4f19ba000708abb0",
        "label": "Frutas Roxas",
        "price": 14
      },
      {
        "id": "684c80fe4f19ba000708abb8",
        "label": "Frutas Verdes",
        "price": 14
      },
      {
        "id": "684c810b4f19ba000708abb9",
        "label": "Grape (Uva)",
        "price": 14
      },
      {
        "id": "684c81154f19ba000708abba",
        "label": "Manga Tropical",
        "price": 14
      },
      {
        "id": "684c81224f19ba000708abbe",
        "label": "Morango e Laranja",
        "price": 14
      },
      {
        "id": "684c81354f19ba000708abc6",
        "label": "Tropical",
        "price": 14
      },
      {
        "id": "684c81434f19ba000708abca",
        "label": "Watermelon Bomb (Melancia)",
        "price": 14
      },
      {
        "id": "684c814a4f19ba000708abcb",
        "label": "Yogurt",
        "price": 14
      },
      {
        "id": "685c34b54f19ba00073d94c0",
        "label": "Coco Tropical",
        "price": 14
      },
      {
        "id": "685c34c84f19ba00073d94c3",
        "label": "Yellow (maracuja)",
        "price": 14
      },
      {
        "id": "685c34d64f19ba00073d94c7",
        "label": "Hapocalyx Mint",
        "price": 14
      },
      {
        "id": "685c4f3f4f19ba00073d9b5d",
        "label": "Frutas Amarelas",
        "price": 14
      },
      {
        "id": "686462c14f19ba0007fd5b6b",
        "label": "Corn magic (milho)",
        "price": 14
      },
      {
        "id": "68aa0cc24f19ba000821f828",
        "label": "Macchiato",
        "price": 14
      },
      {
        "id": "68d805d94f19ba000708565f",
        "label": "Abacaxi Tropical",
        "price": 14
      },
      {
        "id": "68d8062a4f19ba000708566d",
        "label": "Jabuticaba Tropical",
        "price": 14
      },
      {
        "id": "68d806314f19ba0007085672",
        "label": "Sorvete de Pistache",
        "price": 14
      },
      {
        "id": "68d806454f19ba0007085673",
        "label": "Red Lemonade (Sakamoto)",
        "price": 14
      },
      {
        "id": "68e2e8834f19ba0007ae4b9c",
        "label": "Tanger Bomb",
        "price": 14
      }
    ]
  },
  {
    "id": "684c875a4f19ba000708addd",
    "title": "Essência Zomo 50g",
    "description": "",
    "price": 12,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/hGQlrHtiX-original-CDFBAFBAAABF.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/bEHsxZ--RN-thumb-CDFBAFBAAABF.webp"
      }
    ],
    "variationName": "Sabores Zomo",
    "options": [
      {
        "id": "68d8074d4f19ba00070856cb",
        "label": "Abacaloco",
        "price": 12
      },
      {
        "id": "68d807594f19ba00070856d4",
        "label": "Açaí Cream",
        "price": 12
      },
      {
        "id": "68d8075d4f19ba00070856d5",
        "label": "Alfajor",
        "price": 12
      },
      {
        "id": "68d807774f19ba00070856d8",
        "label": "Banana Cinnamon (Banana e Canela)",
        "price": 12
      },
      {
        "id": "68d807824f19ba00070856dd",
        "label": "Bala de Morango",
        "price": 12
      },
      {
        "id": "68d8078c4f19ba00070856de",
        "label": "Blueberry",
        "price": 12
      },
      {
        "id": "68d8079b4f19ba00070856e0",
        "label": "Hungria Brabo (Nesquik de Morango)",
        "price": 12
      },
      {
        "id": "68d807e64f19ba00070856f3",
        "label": "Blue Caribean (Manga, Goiaba e Limão)",
        "price": 12
      },
      {
        "id": "68d807fc4f19ba00070856f8",
        "label": "Dulce de Leche",
        "price": 12
      },
      {
        "id": "68d8080a4f19ba00070856fa",
        "label": "Cherry Gum (Chiclete de Cereja)",
        "price": 12
      },
      {
        "id": "68d808134f19ba00070856fb",
        "label": "Chiclete de Tutti Frutti",
        "price": 12
      },
      {
        "id": "68d808264f19ba0007085705",
        "label": "España (Gengibre com Limão)",
        "price": 12
      },
      {
        "id": "68d8084a4f19ba000708570b",
        "label": "Four Seasons (Laranja, Lima, Limão e Toranja)",
        "price": 12
      },
      {
        "id": "68d808614f19ba000708570e",
        "label": "Framboera (Framboesa e Pera)",
        "price": 12
      },
      {
        "id": "68d809804f19ba000708572a",
        "label": "Fresh Aruba (Maçã Verde)",
        "price": 12
      },
      {
        "id": "68d8098d4f19ba0007085736",
        "label": "Guava Crush (Kiwi e Goiaba)",
        "price": 12
      },
      {
        "id": "68d8099d4f19ba0007085737",
        "label": "Green Blast (Kiwi e Maçã Verde)",
        "price": 12
      },
      {
        "id": "68d809ab4f19ba000708573a",
        "label": "Gum Mint (Chiclete de Menta)",
        "price": 12
      },
      {
        "id": "68d809b34f19ba000708573b",
        "label": "Gum (Chiclete)",
        "price": 12
      },
      {
        "id": "68d809bd4f19ba000708573e",
        "label": "Guava (Goiaba)",
        "price": 12
      },
      {
        "id": "68d809e64f19ba000708574b",
        "label": "Kiwi",
        "price": 12
      },
      {
        "id": "68d809ed4f19ba000708574c",
        "label": "Laranja Peach",
        "price": 12
      },
      {
        "id": "68d809f94f19ba000708574d",
        "label": "Lemon Cake (Torta de Limão)",
        "price": 12
      },
      {
        "id": "68d80a004f19ba000708574e",
        "label": "Lemon Mint",
        "price": 12
      },
      {
        "id": "68d80a114f19ba000708574f",
        "label": "Mansão Maromba Energy Passion - Maracujá",
        "price": 12
      },
      {
        "id": "68d80a264f19ba0007085758",
        "label": "Mansão Maromba Forest Mint",
        "price": 12
      },
      {
        "id": "68d80a394f19ba0007085762",
        "label": "Machu Picchu - Melão",
        "price": 12
      },
      {
        "id": "68d80a424f19ba0007085766",
        "label": "Maçã Verde",
        "price": 12
      },
      {
        "id": "68d80a4e4f19ba0007085778",
        "label": "Melon (Melão)",
        "price": 12
      },
      {
        "id": "68d80a554f19ba000708577a",
        "label": "Melancia Atômica",
        "price": 12
      },
      {
        "id": "68d80a584f19ba000708577b",
        "label": "Mint",
        "price": 12
      },
      {
        "id": "68d80a7b4f19ba0008016f36",
        "label": "Mint Mix (Drink de Menta com Especiarias)",
        "price": 12
      },
      {
        "id": "68d80aa44f19ba00078f5bfe",
        "label": "Mix Berries Mint",
        "price": 12
      },
      {
        "id": "68d80ab44f19ba00078f5c11",
        "label": "Milkshake de Banana",
        "price": 12
      },
      {
        "id": "68d80abc4f19ba00078f5c15",
        "label": "Passion Lemonade",
        "price": 12
      },
      {
        "id": "68d80ac84f19ba0007048e9d",
        "label": "Passion Fruit With Mint",
        "price": 12
      },
      {
        "id": "68d80acc4f19ba0007048ea2",
        "label": "Pera",
        "price": 12
      },
      {
        "id": "68d80ad94f19ba0007048ea3",
        "label": "Pink Berries (Framboesa e Morango)",
        "price": 12
      },
      {
        "id": "68d80aeb4f19ba00087433f9",
        "label": "RefriLoko (Sprite)",
        "price": 12
      },
      {
        "id": "68d80b0e4f19ba0008743401",
        "label": "Scotland (Framboesa, Amora e Blueberry)",
        "price": 12
      },
      {
        "id": "68d80b174f19ba0008743405",
        "label": "Sorvetuva",
        "price": 12
      },
      {
        "id": "68d80b204f19ba000874340d",
        "label": "Strong Drops Cereja",
        "price": 12
      },
      {
        "id": "68d80b294f19ba0008743414",
        "label": "Strong Drops Menthol",
        "price": 12
      },
      {
        "id": "68d80b324f19ba000874341b",
        "label": "Strong Drops Uva",
        "price": 12
      },
      {
        "id": "68d80b414f19ba000874341d",
        "label": "Strong Choco",
        "price": 12
      },
      {
        "id": "68d80b484f19ba0008743423",
        "label": "Strong Cherry",
        "price": 12
      },
      {
        "id": "68d80b504f19ba000874342c",
        "label": "Strong Lemon",
        "price": 12
      },
      {
        "id": "68d80b594f19ba0008743436",
        "label": "Strong Melon",
        "price": 12
      },
      {
        "id": "68d80b6d4f19ba000874344b",
        "label": "Strong Mint Buzz",
        "price": 12
      },
      {
        "id": "68d80b784f19ba000874344c",
        "label": "Strong Mint Stone",
        "price": 12
      },
      {
        "id": "68d80b834f19ba0008743456",
        "label": "Splash Tanger",
        "price": 12
      },
      {
        "id": "68d80b874f19ba000874345e",
        "label": "Swiss Alps",
        "price": 12
      },
      {
        "id": "68d80b9b4f19ba000874345f",
        "label": "Taj Mahal (Chocolate, Cravo e Canela)",
        "price": 12
      },
      {
        "id": "68d80b9f4f19ba0008743460",
        "label": "Tequila",
        "price": 12
      },
      {
        "id": "68d80ba84f19ba0008743473",
        "label": "Tangerica",
        "price": 12
      },
      {
        "id": "68d80bdb4f19ba000874347f",
        "label": "Thailand (Pirulito de Morango)",
        "price": 12
      },
      {
        "id": "68d80be64f19ba0008743485",
        "label": "Tibet (Chá de Limão)",
        "price": 12
      },
      {
        "id": "68d80c064f19ba000874348d",
        "label": "Tropicano (Laranja, Coco e Abacaxi)",
        "price": 12
      },
      {
        "id": "68d80c124f19ba0008743498",
        "label": "Two Apple",
        "price": 12
      },
      {
        "id": "68d80c2b4f19ba000874349a",
        "label": "Two Apple Bahraini (Duas Maçãs Árabe)",
        "price": 12
      },
      {
        "id": "68d80c2e4f19ba000874349b",
        "label": "Uva",
        "price": 12
      },
      {
        "id": "68d80c3b4f19ba000874349c",
        "label": "Watermelon Mint (Melancia com Menta)",
        "price": 12
      }
    ]
  },
  {
    "id": "691cb5884f19ba0008da0f47",
    "title": "FM",
    "description": "",
    "price": 12,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/8ZJ-TtdDu-original-cddadcadccbe.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/_OKe1OxPl8-thumb-cddadcadccbe.webp"
      }
    ],
    "variationName": "Sabores FM",
    "options": [
      {
        "id": "691cb1a04f19ba0008da0e02",
        "label": "Al Caçuz",
        "price": 12
      },
      {
        "id": "691cb1b64f19ba0008da0e10",
        "label": "Perfect Peach",
        "price": 12
      },
      {
        "id": "691cb2494f19ba0008da0e33",
        "label": "Red Gummy Bear (Cereja com framboesa)",
        "price": 12
      },
      {
        "id": "691cb2664f19ba0008da0e48",
        "label": "White Gummy Bear (Abacaxi com toque citricos)",
        "price": 12
      },
      {
        "id": "691cb27f4f19ba0008da0e52",
        "label": "Frost Ice (menta gelada intensa)",
        "price": 12
      },
      {
        "id": "691cb29c4f19ba0008da0e5a",
        "label": "Viserion (Chiclete de Menta)",
        "price": 12
      },
      {
        "id": "691cb2d84f19ba0008da0e66",
        "label": "Malbec (uva, vinho argentino)",
        "price": 12
      },
      {
        "id": "697e22654f19ba000819db66",
        "label": "Amorawi",
        "price": 12
      },
      {
        "id": "697e22744f19ba000819db67",
        "label": "Peanut",
        "price": 12
      },
      {
        "id": "697e22ad4f19ba000819db68",
        "label": "Morangie (Manga, amora e laranja)",
        "price": 12
      },
      {
        "id": "697e22bc4f19ba000819db69",
        "label": "Lemon mint",
        "price": 12
      }
    ]
  },
  {
    "id": "68aa0d904f19ba000821f865",
    "title": "Pimp",
    "description": "",
    "price": 12,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/ZTc5sTd0H-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/nutp8RpV15-thumb-.webp"
      }
    ],
    "variationName": "Sabores Pimp",
    "options": [
      {
        "id": "68d804f74f19ba000708562f",
        "label": "Banana Papaya",
        "price": 12
      },
      {
        "id": "68d805144f19ba0007085634",
        "label": "Cinnamon Fire (Canela)",
        "price": 12
      },
      {
        "id": "68d805214f19ba000708563c",
        "label": "Explosion Grapes (Uva)",
        "price": 12
      },
      {
        "id": "68d805314f19ba000708563f",
        "label": "Explosion Nuts (Avelã)",
        "price": 12
      },
      {
        "id": "68d805474f19ba0007085641",
        "label": "Moranguete (Morango com Chocolate)",
        "price": 12
      },
      {
        "id": "68d805554f19ba0007085645",
        "label": "Artic Cherry (Cereja)",
        "price": 12
      },
      {
        "id": "68d805a24f19ba0007085654",
        "label": "Pure Mint",
        "price": 12
      },
      {
        "id": "68d805aa4f19ba0007085655",
        "label": "Tutti Frutti",
        "price": 12
      }
    ]
  },
  {
    "id": "68aa081b4f19ba000821f796",
    "title": "Sense",
    "description": "",
    "price": 14,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/mp6ruTCkl-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/vgKq_1Ev1-thumb-.webp"
      }
    ],
    "variationName": "Sabores Sense",
    "options": [
      {
        "id": "688d06194f19ba0007ea76a9",
        "label": "Absolut mint",
        "price": 14
      },
      {
        "id": "688d06214f19ba0007ea76ab",
        "label": "Banana",
        "price": 14
      },
      {
        "id": "688d06334f19ba0007ea76ba",
        "label": "Candy strawberry ice",
        "price": 14
      },
      {
        "id": "688d063a4f19ba0007ea76bb",
        "label": "Melancia e Framboesa",
        "price": 14
      },
      {
        "id": "688d06424f19ba0007ea76bc",
        "label": "Morango e melancia Ice",
        "price": 14
      },
      {
        "id": "688d06474f19ba0007ea76bd",
        "label": "Pera Ice",
        "price": 14
      },
      {
        "id": "68aa078b4f19ba000821f780",
        "label": "Mangonana",
        "price": 14
      }
    ]
  },
  {
    "id": "691cbf284f19ba0008da116e",
    "title": "VGOD",
    "description": "",
    "price": 10,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/iWCvrVol6-original-AEAECFABCEDCD.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/R5nLMJHKQV-thumb-AEAECFABCEDCD.webp"
      }
    ],
    "variationName": "Sabores VGOD",
    "options": [
      {
        "id": "691cbeb44f19ba0008da114b",
        "label": "Berry bomb",
        "price": 10
      },
      {
        "id": "691cbeba4f19ba0008da114c",
        "label": "Polar Ice",
        "price": 10
      },
      {
        "id": "691cbebe4f19ba0008da114d",
        "label": "Mints",
        "price": 10
      },
      {
        "id": "697e22064f19ba000819db5a",
        "label": "Peppermint",
        "price": 10
      },
      {
        "id": "697e22244f19ba000819db5c",
        "label": "Lush ice (melancia gelada)",
        "price": 10
      },
      {
        "id": "697e222e4f19ba000819db5d",
        "label": "Vanilla Cream",
        "price": 10
      },
      {
        "id": "697e22334f19ba000819db5e",
        "label": "Peach bomb",
        "price": 10
      },
      {
        "id": "697e22384f19ba000819db62",
        "label": "Mango bomb",
        "price": 10
      },
      {
        "id": "697e223f4f19ba000819db63",
        "label": "Cinnamon bomb",
        "price": 10
      }
    ]
  },
  {
    "id": "68dfd0b14f19ba000901b02e",
    "title": "Volker 50g",
    "description": "",
    "price": 14,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/EBWEUY2JC-original-CABDEBCDABBCB.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/cukymU_oy3-thumb-CABDEBCDABBCB.webp"
      }
    ],
    "variationName": "Sabores Volker",
    "options": [
      {
        "id": "68dfcfee4f19ba000901b005",
        "label": "Cinna Gum - Chiclete de Canela",
        "price": 14
      },
      {
        "id": "68dfd0374f19ba000901b00b",
        "label": "Ice Blue - Menta Refrescante",
        "price": 14
      },
      {
        "id": "68dfd0604f19ba000901b019",
        "label": "Ummy Bears - Balinhas de Urso Doce/Azeda",
        "price": 14
      },
      {
        "id": "68dfd0744f19ba000901b01a",
        "label": "Corsário - Laranja e Manga",
        "price": 14
      },
      {
        "id": "68dfd0844f19ba000901b01c",
        "label": "Tutti Gum - Chiclete de Tutti Fruti",
        "price": 14
      }
    ]
  },
  {
    "id": "68e2e9ed4f19ba0007ae4bfa",
    "title": "YEAH tobacco",
    "description": "",
    "price": 14,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "essencias",
    "categoryName": "Essências",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/ribH_A4n5-original-bdfeced.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/DHvDWn842-thumb-bdfeced.webp"
      }
    ],
    "variationName": "Sabores Yeah",
    "options": [
      {
        "id": "68e2e93b4f19ba0007ae4bd6",
        "label": "Mixirica",
        "price": 14
      },
      {
        "id": "68e2e9554f19ba0007ae4bd7",
        "label": "Star berry (frutas vermelhas)",
        "price": 14
      },
      {
        "id": "68e2e95e4f19ba0007ae4bdb",
        "label": "Bubba purple",
        "price": 14
      },
      {
        "id": "697e22db4f19ba000819db6c",
        "label": "Bubba Purple (chiclete de uva)",
        "price": 14
      },
      {
        "id": "697e22eb4f19ba000819db6d",
        "label": "Bubba fruit (tutti frutti)",
        "price": 14
      }
    ]
  },
  {
    "id": "68b248724f19ba00083d6a73",
    "title": "Alfarid Storm",
    "description": "Consultar cores disponíveis",
    "price": 400,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "narguiles",
    "categoryName": "Narguiles",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Sk04RzgkC-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/BQ_6AJTspo-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/M4FIzIA7E-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/hMJVgNED_-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/nMIggJhSli-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/_99uSqHhxp-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/BHguUjHJcB-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/O60Vk5qZ63-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/MpDrU4A-Li-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Dsbm6lDJOn-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/gAvoTSyrkj-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/zGzBlzYvb4-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/ELAEcLqfC-original-cbecaffceaccebcadbbb.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/-x7fVnHq6-thumb-cbecaffceaccebcadbbb.webp"
      }
    ],
    "variationName": "Alfarid Storm",
    "options": [
      {
        "id": "68b247154f19ba00083d6a49",
        "label": "Roxo",
        "price": 400
      },
      {
        "id": "68b247194f19ba00083d6a4a",
        "label": "Dourado",
        "price": 400
      },
      {
        "id": "68b247224f19ba00083d6a4b",
        "label": "Cinza",
        "price": 400
      },
      {
        "id": "68b247274f19ba00083d6a4d",
        "label": "Rosa",
        "price": 400
      },
      {
        "id": "68b2474a4f19ba00083d6a51",
        "label": "Vermelho",
        "price": 400
      },
      {
        "id": "68b2476e4f19ba00083d6a55",
        "label": "Azul",
        "price": 400
      }
    ]
  },
  {
    "id": "68b24f544f19ba00083d6bb7",
    "title": "Alfarid Setop",
    "description": "",
    "price": 220,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "narguiles",
    "categoryName": "Narguiles",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/eH90CZwbb-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/En34uCRYcC-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/si67B-zfc6-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Sb1dNURNPu-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/2pwnHfPmpV-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/1JfbRD5SBm-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Oj6hzqudW-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/CbAdvjZ3T-thumb-.webp"
      },
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/9-bE-NLzyS-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/ZFupm82m-N-thumb-.webp"
      }
    ],
    "variationName": "Alfarid Setop",
    "options": [
      {
        "id": "68b24a684f19ba00083d6aec",
        "label": "Roxo",
        "price": 220
      },
      {
        "id": "68b24a6b4f19ba00083d6af0",
        "label": "Rosa",
        "price": 220
      },
      {
        "id": "68b24a6f4f19ba00083d6af1",
        "label": "Preto",
        "price": 220
      },
      {
        "id": "68b24a734f19ba00083d6af2",
        "label": "Dourado",
        "price": 220
      },
      {
        "id": "68b24a784f19ba00083d6af7",
        "label": "Vermelho",
        "price": 220
      },
      {
        "id": "68b24a7f4f19ba00083d6af8",
        "label": "Azul",
        "price": 220
      }
    ]
  },
  {
    "id": "68b343164f19ba000948700d",
    "title": "Rosh Blend",
    "description": "5 por R$80,00",
    "price": 20,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "rosh",
    "categoryName": "Rosh",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/QdQkKNB0u-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/HTERomvrY-thumb-.webp"
      }
    ],
    "variationName": "Rosh Blend",
    "options": [
      {
        "id": "68b342804f19ba0009486fed",
        "label": "Rosa",
        "price": 20
      },
      {
        "id": "68b342844f19ba0009486fee",
        "label": "Azul",
        "price": 20
      },
      {
        "id": "68b3428a4f19ba0009486fef",
        "label": "Preto Fosco",
        "price": 20
      },
      {
        "id": "68b3428f4f19ba0009486ff0",
        "label": "Branco",
        "price": 20
      },
      {
        "id": "68b3429b4f19ba0009486ff1",
        "label": "Preto Caveira",
        "price": 20
      },
      {
        "id": "68b3429f4f19ba0009486ff2",
        "label": "Laranja",
        "price": 20
      },
      {
        "id": "68b342a44f19ba0009486ff3",
        "label": "Verde",
        "price": 20
      },
      {
        "id": "68b342a84f19ba0009486ff4",
        "label": "Vermelho",
        "price": 20
      },
      {
        "id": "68b342cb4f19ba0009487000",
        "label": "Amarelo",
        "price": 20
      }
    ],
    "promoTag": "5 por R$ 80,00"
  },
  {
    "id": "68b3458e4f19ba0009487091",
    "title": "Kit Mangueira de Silicone Alfarid",
    "description": "Consultar cores disponíveis em loja.",
    "price": 50,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "mangueiras",
    "categoryName": "Mangueiras",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/IUSKiZgAA-original-.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/Wx3GyUwmy-thumb-.webp"
      }
    ],
    "variationName": "Kit Mangueira de silicone",
    "options": [
      {
        "id": "68b345464f19ba0009487086",
        "label": "Azul",
        "price": 50
      },
      {
        "id": "68b3454c4f19ba0009487088",
        "label": "Preto",
        "price": 50
      },
      {
        "id": "68b345534f19ba000948708a",
        "label": "Preto com piteira dourada",
        "price": 50
      },
      {
        "id": "68b3455f4f19ba000948708b",
        "label": "Dourada",
        "price": 50
      }
    ]
  },
  {
    "id": "68a9fd134f19ba000821f5bf",
    "title": "Carvão",
    "description": "",
    "price": 10,
    "hasVariablePrice": true,
    "available": true,
    "categoryId": "carvao",
    "categoryName": "Carvão",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/pugZiJFvT-original-eddfdd.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/oWihx04Dj-thumb-eddfdd.webp"
      }
    ],
    "variationName": "Carvão",
    "options": [
      {
        "id": "684d8b3c4f19ba000708c6e2",
        "label": "Zomo 1 kg (R$45,00)",
        "price": 45
      },
      {
        "id": "684d8b8f4f19ba000708c704",
        "label": "Fumax 1 kg (R$45,00)",
        "price": 45
      },
      {
        "id": "684d8bf44f19ba000708c723",
        "label": "Fumax 500g (R$25,00)",
        "price": 25
      },
      {
        "id": "684d8c074f19ba000708c724",
        "label": "Zomo 500g (R$25,00)",
        "price": 25
      },
      {
        "id": "684d8c344f19ba000708c72f",
        "label": "Ace 500g (R$18,00)",
        "price": 18
      },
      {
        "id": "684d8c6d4f19ba000708c739",
        "label": "Zomo 250g (R$13,00)",
        "price": 13
      },
      {
        "id": "684d8c934f19ba000708c742",
        "label": "Ace 250g (R$10,00)",
        "price": 10
      },
      {
        "id": "68aa18364f19ba000821f915",
        "label": "Rainbow 1kg (R$50,00)",
        "price": 50
      },
      {
        "id": "68fcaff64f19ba0008113784",
        "label": "Unicoco 1kg (R$50,00)",
        "price": 50
      },
      {
        "id": "68fcb0054f19ba0008113785",
        "label": "Sigma 1kg (R$25,00)",
        "price": 25
      },
      {
        "id": "6916281e4f19ba000882fc71",
        "label": "Fumax 250g (R$13,00)",
        "price": 13
      },
      {
        "id": "6945521e4f19ba00087bef1d",
        "label": "Rainbow 500g (R$30,00)",
        "price": 30
      },
      {
        "id": "697e210e4f19ba000819da54",
        "label": "Rainbow 9 peças (R$13,00)",
        "price": 13
      }
    ]
  },
  {
    "id": "684d8e124f19ba000708c7a2",
    "title": "Papel Alumínio",
    "description": "",
    "price": 18,
    "hasVariablePrice": true,
    "available": true,
    "categoryId": "aluminio",
    "categoryName": "Alumínio",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/H-nH67IRy-original-CDBBBBBEBECFA.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/n0xvCHKv2A-thumb-CDBBBBBEBECFA.webp"
      }
    ],
    "variationName": "Alumínio",
    "options": [
      {
        "id": "68e801144f19ba00084b2074",
        "label": "Stan Alto Relevo 10 folhas R$7,00",
        "price": 7
      },
      {
        "id": "68e801294f19ba00084b2082",
        "label": "Stan Liso 25 Folhas R$10,00",
        "price": 10
      },
      {
        "id": "68e801404f19ba00084b2083",
        "label": "Stan Alto Relevo 50 folhas R$18,00",
        "price": 18
      },
      {
        "id": "68e801564f19ba00084b208f",
        "label": "Stan Liso 50 folhas R$16,00",
        "price": 16
      },
      {
        "id": "68e8016a4f19ba00084b2093",
        "label": "Predator Skin 50 folhas R$20,00",
        "price": 20
      },
      {
        "id": "68e801794f19ba00084b209a",
        "label": "Predator Liso 50 Folhas R$18,00",
        "price": 18
      }
    ]
  },
  {
    "id": "684d8fb14f19ba000708c8f7",
    "title": "Fogareiros (Acendedor panelinha)",
    "description": "Selecione o modelo para ver o valor",
    "price": 40,
    "hasVariablePrice": true,
    "available": true,
    "categoryId": "fogareiro",
    "categoryName": "Fogareiro",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/aXSl-P2Vk-original-EAEEBDBADADD.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/8rKDVqBi_x-thumb-EAEEBDBADADD.webp"
      }
    ],
    "variationName": "Fogareiro",
    "options": [
      {
        "id": "684d8ee54f19ba000708c7cb",
        "label": "Panelinha Pequena (R$40,00)",
        "price": 40
      },
      {
        "id": "684d8f014f19ba000708c7cf",
        "label": "Panelinha Grande (R$60,00)",
        "price": 60
      },
      {
        "id": "68aa04b94f19ba000821f6f5",
        "label": "Fogareiro a gás (120,00)",
        "price": 120
      }
    ]
  },
  {
    "id": "684d92df4f19ba000708c999",
    "title": "Telinha de Rosh Safe Screen",
    "description": "",
    "price": 30,
    "hasVariablePrice": false,
    "available": true,
    "categoryId": "acessorios",
    "categoryName": "Acessórios",
    "images": [
      {
        "url": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/rE8P8ZeXn-original-EAFCDCBDCFAEEC.webp",
        "thumbUrl": "https://mycatalog.sfo3.digitaloceanspaces.com/uploads/684c77804f19ba000708a75c/UsJA8HWW96-thumb-EAFCDCBDCFAEEC.webp"
      }
    ],
    "variationName": null,
    "options": []
  }
];
