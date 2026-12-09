export interface Collection {
  id: number;
  handle: string;
  title: string;
  image: string;
  productsCount: number;
  productHandles: string[];
}

export const COLLECTIONS: Collection[] = [
  {
    "id": 346799866026,
    "handle": "frontpage",
    "title": "Bracelets",
    "image": "/media/ctg-3.jpg",
    "productsCount": 13,
    "productHandles": [
      "vermeil-entwined-with-you",
      "vermeil-endless-devotion",
      "vermeil-depth-of-you",
      "vermeil-bloom-within",
      "vermeil-bloom-with-grace",
      "vermeil-awaken-necklace",
      "vermeil-awaken-cuff",
      "sterling-silver-entwined",
      "sterling-silver-bloom",
      "bloom-enamel-ring-1",
      "18k-gold-vermeil-no-rain",
      "18k-gold-vermeil-cosmos-october",
      "18k-gold-vermeil-lotus-birthstone"
    ]
  },
  {
    "id": 346801373354,
    "handle": "charms",
    "title": "Charms",
    "image": "/media/ctg-4.jpg",
    "productsCount": 10,
    "productHandles": [
      "vermeil-awaken-cuff",
      "vermeil-awaken-necklace",
      "vermeil-bloom-within",
      "vermeil-endless-devotion",
      "vermeil-entwined-with-you",
      "18k-gold-vermeil-cosmos-october",
      "18k-gold-vermeil-lotus-birthstone",
      "18k-gold-vermeil-no-rain",
      "sterling-silver-bloom",
      "bloom-enamel-ring-1"
    ]
  },
  {
    "id": 346801406122,
    "handle": "earings",
    "title": "Earrings",
    "image": "/media/ctg-5.jpg",
    "productsCount": 10,
    "productHandles": [
      "vermeil-live-in-love",
      "vermeil-entwined-with-you",
      "vermeil-endless-devotion",
      "vermeil-depth-of-you",
      "vermeil-bloom-with-grace",
      "vermeil-awaken-necklace",
      "vermeil-awaken-cuff",
      "18k-gold-vermeil-lotus-birthstone",
      "sterling-silver-entwined",
      "vermeil-no-rain"
    ]
  },
  {
    "id": 346801307818,
    "handle": "necklaces",
    "title": "Necklaces",
    "image": "/media/ctg-2.jpg",
    "productsCount": 9,
    "productHandles": [
      "18k-gold-vermeil-lotus-birthstone",
      "bloom-enamel-ring-1",
      "vermeil-awaken-cuff",
      "vermeil-bloom-within",
      "zirthstone-annex-link-pendant",
      "vermeil-serene-lotus",
      "vermeil-live-in-love",
      "vermeil-awaken-necklace",
      "vermeil-bloom-with-grace"
    ]
  },
  {
    "id": 346801438890,
    "handle": "rings",
    "title": "Rings",
    "image": "/media/ctg-1.jpg",
    "productsCount": 17,
    "productHandles": [
      "18k-gold-vermeil-cosmos-october",
      "18k-gold-vermeil-lotus-birthstone",
      "18k-gold-vermeil-no-rain",
      "bloom-enamel-ring-1",
      "sterling-silver-bloom",
      "sterling-silver-entwined",
      "vermeil-awaken-cuff",
      "vermeil-awaken-necklace",
      "vermeil-bloom-with-grace",
      "vermeil-bloom-within",
      "vermeil-depth-of-you",
      "vermeil-endless-devotion",
      "vermeil-entwined-with-you",
      "vermeil-live-in-love",
      "vermeil-no-rain",
      "vermeil-serene-lotus",
      "zirthstone-annex-link-pendant"
    ]
  }
];

export function getCollectionByHandle(handle: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.handle === handle);
}
