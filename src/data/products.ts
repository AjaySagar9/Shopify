export interface ProductVariant {
  id: number;
  title: string;
  option1: string | null;
  option2: string | null;
  price: number;
  compareAtPrice: number | null;
  available: boolean;
  image: string;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface Product {
  id: number;
  handle: string;
  title: string;
  vendor: string;
  descriptionHtml: string;
  shortDescription: string;
  price: number;
  compareAtPrice: number | null;
  discountPercent: number | null;
  images: string[];
  options: ProductOption[];
  variants: ProductVariant[];
  hasMarquee: boolean;
  countdown: string | null;
  collections: string[];
}

export const SWATCH_COLOR_MAP: Record<string, string> = {
  "Gold": "#d4af37",
  "Silver": "#c0c0c0",
  "Multicolor": "linear-gradient(135deg, #e8b4b8, #d4af37, #89b0ae)",
  "Floral": "#e8b4b8",
  "Animal": "#8b6f47",
  "Blue": "#4a7c9b",
  "Black": "#1c1c1c",
  "Green": "#4f7942"
};

export const PRODUCTS: Product[] = [
  {
    "id": 8336340648106,
    "handle": "zirthstone-annex-link-pendant",
    "title": "Zirthstone Annex Link Pendant",
    "vendor": "Baublebar",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 43,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-3-2.webp",
      "/media/product-3-1.webp",
      "/media/product-3.webp",
      "/media/product-3-3.webp"
    ],
    "options": [
      {
        "name": "Size",
        "values": [
          "M",
          "L",
          "S"
        ]
      }
    ],
    "variants": [
      {
        "id": 47882743218346,
        "title": "M",
        "option1": "M",
        "option2": null,
        "price": 43,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-3-2.webp"
      },
      {
        "id": 47882743251114,
        "title": "L",
        "option1": "L",
        "option2": null,
        "price": 43,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-3-2.webp"
      },
      {
        "id": 47882743283882,
        "title": "S",
        "option1": "S",
        "option2": null,
        "price": 43,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-3-2.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336309158058,
    "handle": "vermeil-serene-lotus",
    "title": "Vermeil Serene Lotus",
    "vendor": "Foundre",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 30,
    "compareAtPrice": 80,
    "discountPercent": 63,
    "images": [
      "/media/product-19.webp",
      "/media/product-19-1.webp",
      "/media/product-19-2.webp",
      "/media/product-19-3.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831751360682,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 30,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-19.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336305979562,
    "handle": "vermeil-live-in-love",
    "title": "Vermeil Live in Love",
    "vendor": "Baublebar",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 75,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-18.webp",
      "/media/product-18-1.webp",
      "/media/product-18-2.webp",
      "/media/product-18-3.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831733371050,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 75,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-18.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "earings",
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336302768298,
    "handle": "vermeil-entwined-with-you",
    "title": "Vermeil Entwined With You",
    "vendor": "Baublebar",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 60,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-17.webp",
      "/media/product-17-1.webp",
      "/media/product-17-2.webp",
      "/media/product-17-3.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831712563370,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 60,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-17.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "earings",
      "rings"
    ]
  },
  {
    "id": 8336298639530,
    "handle": "vermeil-endless-devotion",
    "title": "Vermeil Endless Devotion",
    "vendor": "Baublebar",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 55,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-16.webp",
      "/media/product-16-1.webp",
      "/media/product-16-2.webp",
      "/media/product-16-3.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831684907178,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 55,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-16.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "earings",
      "rings"
    ]
  },
  {
    "id": 8336292118698,
    "handle": "vermeil-depth-of-you",
    "title": "Vermeil Depth of You",
    "vendor": "Mejuri",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 50,
    "compareAtPrice": 80,
    "discountPercent": 38,
    "images": [
      "/media/product-14.webp",
      "/media/product-14-1.webp",
      "/media/product-14-2.webp"
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Gold",
          "Silver"
        ]
      },
      {
        "name": "Size",
        "values": [
          "4",
          "6",
          "8"
        ]
      }
    ],
    "variants": [
      {
        "id": 47831643914410,
        "title": "Gold / 4",
        "option1": "Gold",
        "option2": "4",
        "price": 50,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-14.webp"
      },
      {
        "id": 47831643947178,
        "title": "Gold / 6",
        "option1": "Gold",
        "option2": "6",
        "price": 40,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-14.webp"
      },
      {
        "id": 47831643979946,
        "title": "Gold / 8",
        "option1": "Gold",
        "option2": "8",
        "price": 40,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-14.webp"
      },
      {
        "id": 47831644012714,
        "title": "Silver / 4",
        "option1": "Silver",
        "option2": "4",
        "price": 40,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-14.webp"
      },
      {
        "id": 47831644045482,
        "title": "Silver / 6",
        "option1": "Silver",
        "option2": "6",
        "price": 40,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-14.webp"
      },
      {
        "id": 47831644078250,
        "title": "Silver / 8",
        "option1": "Silver",
        "option2": "8",
        "price": 40,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-14.webp"
      }
    ],
    "hasMarquee": true,
    "countdown": "2026-12-17",
    "collections": [
      "frontpage",
      "earings",
      "rings"
    ]
  },
  {
    "id": 8336281895082,
    "handle": "vermeil-bloom-within",
    "title": "Vermeil Bloom Within",
    "vendor": "Tiffany",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 70,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-13.webp",
      "/media/product-13-5.webp",
      "/media/product-13-6.webp",
      "/media/product-13-2.webp",
      "/media/product-13-3.webp",
      "/media/product-13-4.webp",
      "/media/product-13-1.webp"
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Multicolor",
          "Floral",
          "Animal"
        ]
      }
    ],
    "variants": [
      {
        "id": 47831592272042,
        "title": "Multicolor",
        "option1": "Multicolor",
        "option2": null,
        "price": 70,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-13-6.webp"
      },
      {
        "id": 47831592206506,
        "title": "Floral",
        "option1": "Floral",
        "option2": null,
        "price": 50,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-13.webp"
      },
      {
        "id": 47831592239274,
        "title": "Animal",
        "option1": "Animal",
        "option2": null,
        "price": 60,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-13-5.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336270950570,
    "handle": "vermeil-bloom-with-grace",
    "title": "Vermeil Bloom With Grace",
    "vendor": "Mejuri",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 10,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-12.webp",
      "/media/product-12-1.webp",
      "/media/product-12-2.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831518216362,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 10,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-12.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "earings",
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336268689578,
    "handle": "vermeil-awaken-necklace",
    "title": "Vermeil Awaken Necklace",
    "vendor": "Tiffany",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 69,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-11.webp",
      "/media/product-11-1.webp",
      "/media/product-11-2.webp",
      "/media/product-11-3.webp",
      "/media/product-11-4.webp",
      "/media/product-11-5.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831499669674,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 69,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-11.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "earings",
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336265183402,
    "handle": "vermeil-awaken-cuff",
    "title": "Vermeil Awaken Cuff",
    "vendor": "Ippolita",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 80,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-10-4.webp",
      "/media/product-10-1.webp",
      "/media/product-10-6.webp",
      "/media/product-10-2.webp",
      "/media/product-10-3.webp",
      "/media/product-10-5.webp",
      "/media/product-10-7.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831479287978,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 80,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-10-4.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "earings",
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336232349866,
    "handle": "sterling-silver-bloom",
    "title": "Sterling Silver Bloom",
    "vendor": "Baublebar",
    "descriptionHtml": "<p>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 50,
    "compareAtPrice": 100,
    "discountPercent": 50,
    "images": [
      "/media/product-7-2.webp",
      "/media/product-7-1.webp",
      "/media/product-7.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831272849578,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 50,
        "compareAtPrice": 100,
        "available": true,
        "image": "/media/product-7-2.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "rings"
    ]
  },
  {
    "id": 8336224125098,
    "handle": "bloom-enamel-ring-1",
    "title": "Bloom Enamel Ring",
    "vendor": "Tiffany",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 47,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-8.webp",
      "/media/product-8-1.webp",
      "/media/product-8-2.webp",
      "/media/product-8-3.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831241556138,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 47,
        "compareAtPrice": null,
        "available": false,
        "image": "/media/product-8.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "necklaces",
      "rings"
    ]
  },
  {
    "id": 8336219078826,
    "handle": "18k-gold-vermeil-no-rain",
    "title": "18k Gold Vermeil No Rain",
    "vendor": "Mejuri",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 45,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-6-2.webp",
      "/media/product-6-1.webp",
      "/media/product-6.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831225434282,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 45,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-6-2.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "rings"
    ]
  },
  {
    "id": 8336202465450,
    "handle": "18k-gold-vermeil-cosmos-october",
    "title": "18k Gold Vermeil Cosmos October",
    "vendor": "Tiffany",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 25,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-5-2.webp",
      "/media/product-5-1.webp",
      "/media/product-5.webp",
      "/media/product-5-3.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47831165862058,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 25,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-5-2.webp"
      }
    ],
    "hasMarquee": true,
    "countdown": "2026-10-16",
    "collections": [
      "frontpage",
      "charms",
      "rings"
    ]
  },
  {
    "id": 8335659761834,
    "handle": "vermeil-no-rain",
    "title": "Vermeil No Rain",
    "vendor": "Ippolita",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 40,
    "compareAtPrice": 80,
    "discountPercent": 50,
    "images": [
      "/media/product-4-2.webp",
      "/media/product-4-1.webp",
      "/media/product-4.webp",
      "/media/product-4-3.webp"
    ],
    "options": [
      {
        "name": "Color",
        "values": [
          "Blue",
          "Black",
          "Green"
        ]
      }
    ],
    "variants": [
      {
        "id": 47882744397994,
        "title": "Blue",
        "option1": "Blue",
        "option2": null,
        "price": 40,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-4-2.webp"
      },
      {
        "id": 47882744430762,
        "title": "Black",
        "option1": "Black",
        "option2": null,
        "price": 45,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-4-2.webp"
      },
      {
        "id": 47882744463530,
        "title": "Green",
        "option1": "Green",
        "option2": null,
        "price": 42,
        "compareAtPrice": 80,
        "available": true,
        "image": "/media/product-4-2.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "earings",
      "rings"
    ]
  },
  {
    "id": 8335651602602,
    "handle": "sterling-silver-entwined",
    "title": "Sterling Silver Entwined",
    "vendor": "Baublebar",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 30,
    "compareAtPrice": 50,
    "discountPercent": 40,
    "images": [
      "/media/product-2-2.webp",
      "/media/product-2-3.webp",
      "/media/product-2.webp",
      "/media/product-2-1.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47828698792106,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 30,
        "compareAtPrice": 50,
        "available": true,
        "image": "/media/product-2-2.webp"
      }
    ],
    "hasMarquee": false,
    "countdown": null,
    "collections": [
      "frontpage",
      "earings",
      "rings"
    ]
  },
  {
    "id": 8335631712426,
    "handle": "18k-gold-vermeil-lotus-birthstone",
    "title": "18k Gold Vermeil Lotus Birthstone",
    "vendor": "Mejuri",
    "descriptionHtml": "<p><span>Get a fresh 'fit for spring with the Free People Love Letter Ivory Floral Jacquard Cropped Cami Top! Stretchy jacquard fabric, with a textured floral design throughout, shapes this cami top that has wide straps, a high square neckline, and a fitted bodice that ends at a cropped hem with lettuce-edge trim.</span></p>",
    "shortDescription": "Curabitur egestas malesuada volutpat. Nunc vel vestibulum odio, ac pellentesque lacus. Pellentesque dapibus nunc nec est imperdiet, a malesuada sem rutrum",
    "price": 60,
    "compareAtPrice": null,
    "discountPercent": null,
    "images": [
      "/media/product-1.webp",
      "/media/product-1-3.webp",
      "/media/product-1-2.webp",
      "/media/product-1-1.webp"
    ],
    "options": [],
    "variants": [
      {
        "id": 47828669923498,
        "title": "Default Title",
        "option1": "Default Title",
        "option2": null,
        "price": 60,
        "compareAtPrice": null,
        "available": true,
        "image": "/media/product-1.webp"
      }
    ],
    "hasMarquee": true,
    "countdown": null,
    "collections": [
      "frontpage",
      "charms",
      "earings",
      "necklaces",
      "rings"
    ]
  }
];

export const PRODUCT_TABS = [
  {
    id: 'top-rating',
    label: 'Top rating',
    handles: [
      '18k-gold-vermeil-lotus-birthstone',
      '18k-gold-vermeil-no-rain',
      'bloom-enamel-ring-1',
      'sterling-silver-bloom',
      '18k-gold-vermeil-cosmos-october',
    ],
  },
  {
    id: 'best-sellers',
    label: 'Best sellers',
    handles: [
      'vermeil-entwined-with-you',
      'vermeil-endless-devotion',
      'vermeil-depth-of-you',
      'vermeil-bloom-within',
      'vermeil-bloom-with-grace',
    ],
  },
  {
    id: 'featured-products',
    label: 'Featured products',
    handles: [
      'vermeil-live-in-love',
      'vermeil-entwined-with-you',
      'vermeil-endless-devotion',
      'vermeil-depth-of-you',
      'vermeil-bloom-with-grace',
    ],
  },
] as const;

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getProductsByHandles(handles: readonly string[]): Product[] {
  return handles
    .map((h) => PRODUCTS.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p));
}
