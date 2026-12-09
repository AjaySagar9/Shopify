export interface HeroSlide {
  id: string;
  titleLines: [string, string];
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
}

export interface PromoBanner {
  id: string;
  title: string;
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
  alignButton?: 'center' | 'left';
}

export interface LookbookHotspot {
  id: number;
  top: string;
  left: string;
  productHandle: string;
  image: string;
}

export interface VideoGiftItem {
  id: string;
  videoSrc: string;
  productHandle: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  rating: number;
  title: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  productHandle: string;
  productImage: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  category: string;
  image: string;
  alt: string;
  paragraphs: string[];
}

export interface InstagramItem {
  id: string;
  image: string;
  alt: string;
  productHandle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    titleLines: ['Earrings For A', 'Touch'],
    subtitle: 'High quality materials, diverse designs',
    ctaLabel: 'Shop now',
    ctaHref: '/collections/earings',
    image: '/media/slider-1.jpg',
    alt: 'Slider 1',
  },
  {
    id: 'slide-2',
    titleLines: ['Discover Timeless', 'Elegance'],
    subtitle: 'Featuring bold and beautiful designs',
    ctaLabel: 'Shop now',
    ctaHref: '/collections/all',
    image: '/media/slider-1-1.jpg',
    alt: 'Slider 1 1',
  },
  {
    id: 'slide-3',
    titleLines: ['Elegance With', 'Classic'],
    subtitle: 'Hunted for its unique excessive beauty',
    ctaLabel: 'Shop now',
    ctaHref: '/collections/necklaces',
    image: '/media/slider-1-2.jpg',
    alt: 'Slider 1 2',
  },
];

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: 'banner-1',
    title: 'Limited Time Deals',
    ctaLabel: 'Shop now',
    href: '/collections/all',
    image: '/media/banner-29.jpg',
    alt: 'Banner 29',
    alignButton: 'center',
  },
  {
    id: 'banner-2',
    title: 'Susan and Gosée',
    ctaLabel: 'Shop now',
    href: '/collections/rings',
    image: '/media/banner-30.jpg',
    alt: 'Banner 30',
    alignButton: 'center',
  },
  {
    id: 'banner-3',
    title: 'Enchanted Lotus',
    ctaLabel: 'Shop now',
    href: '/collections/necklaces',
    image: '/media/banner-31.jpg',
    alt: 'Banner 31',
    alignButton: 'center',
  },
  {
    id: 'banner-4',
    title: '20% Off',
    ctaLabel: 'Shop now',
    href: '/collections/charms',
    image: '/media/banner-28.jpg',
    alt: 'Banner 28',
    alignButton: 'center',
  },
];

export const MARQUEE_PHRASES = [
  'Store Without Appointment',
  'Expert Advice',
  'Juwelier Breda',
  'Your Sparkle is waiting',
];

export const LOOKBOOK_DATA = {
  image: '/media/hotspot-7.jpg',
  alt: 'Hotspot 7',
  title: 'Curated Looks for You',
  description: 'Explore matching styles that bring your outfit together seamlessly',
  ctaLabel: 'See All',
  ctaHref: '/collections/all',
  hotspots: [
    {
      id: 1,
      top: '48%',
      left: '37%',
      productHandle: 'vermeil-bloom-with-grace',
      image: '/media/product-12.webp',
    },
    {
      id: 2,
      top: '36%',
      left: '66%',
      productHandle: '18k-gold-vermeil-no-rain',
      image: '/media/product-6-2.webp',
    },
    {
      id: 3,
      top: '41%',
      left: '75%',
      productHandle: 'vermeil-awaken-cuff',
      image: '/media/product-10-4.webp',
    },
  ] satisfies LookbookHotspot[],
};

export const HOLIDAY_GIFT_GUIDE = {
  title: 'The Holiday Gift Guide',
  items: [
    {
      id: 'gift-1',
      videoSrc: '/media/fb6b6cbce4854ce8973b9f89b0ac5642.mp4',
      productHandle: 'vermeil-entwined-with-you',
      image: '/media/product-17.webp',
    },
    {
      id: 'gift-2',
      videoSrc: '/media/fb6b6cbce4854ce8973b9f89b0ac5642.mp4',
      productHandle: '18k-gold-vermeil-lotus-birthstone',
      image: '/media/product-1.webp',
    },
    {
      id: 'gift-3',
      videoSrc: '/media/fb6b6cbce4854ce8973b9f89b0ac5642.mp4',
      productHandle: '18k-gold-vermeil-no-rain',
      image: '/media/product-6-2.webp',
    },
    {
      id: 'gift-4',
      videoSrc: '/media/fb6b6cbce4854ce8973b9f89b0ac5642.mp4',
      productHandle: 'vermeil-awaken-necklace',
      image: '/media/product-11.webp',
    },
  ] satisfies VideoGiftItem[],
};

export const HAPPY_CUSTOMERS = {
  title: 'Happy Customers',
  items: [
    {
      id: 'test-1',
      rating: 5,
      title: 'Best Online Fashion Site',
      quote: '“I always find something stylish and affordable onthis web fashion site”',
      name: 'Charlotte',
      role: 'Verified Buyer',
      avatar: '/media/test-1.jpg',
      productHandle: 'sterling-silver-bloom',
      productImage: '/media/product-7-2.webp',
    },
    {
      id: 'test-2',
      rating: 4,
      title: 'Best Online Fashion Site',
      quote: '“I always find something stylish and affordable onthis web fashion site”',
      name: 'Aurora',
      role: 'Verified Buyer',
      avatar: '/media/test-2.jpg',
      productHandle: 'vermeil-awaken-cuff',
      productImage: '/media/product-10-4.webp',
    },
  ] satisfies TestimonialItem[],
};

export const JOURNAL_SECTION = {
  title: 'From the journal',
  articles: [
    {
      slug: 'the-ultimate-jewelry-gift-guide-for-every-occasion',
      title: 'The Ultimate Jewelry Gift Guide for Every Occasion',
      date: 'January 07 2026',
      isoDate: '2026-01-07T05:09:22Z',
      category: 'Uncategorized',
      image: '/media/blog-3_bfa0fbf4-6ec3-4a94-a33c-a8414328c816.jpg',
      alt: 'The ultimate jewelry gift guide for every occasion',
      paragraphs: [
        'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.',
        'Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.',
      ],
    },
    {
      slug: 'the-one-piece-of-jewelry-that-instantly-elevates-any-outfit',
      title: 'The One Piece of Jewelry That Instantly Elevates Any Outfit',
      date: 'January 07 2026',
      isoDate: '2026-01-07T05:08:12Z',
      category: 'Uncategorized',
      image: '/media/blog-2_6007b64f-9199-4330-8b2e-1af6bf2f271d.jpg',
      alt: 'The one piece of jewelry that instantly elevates any outfit',
      paragraphs: [
        'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.',
        'Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.',
      ],
    },
    {
      slug: 'how-to-choose-the-perfect-earrings-for-your-face-shape',
      title: 'How to Choose the Perfect Earrings for Your Face Shape',
      date: 'January 07 2026',
      isoDate: '2026-01-07T05:04:50Z',
      category: 'Uncategorized',
      image: '/media/blog-1_acdaef42-3ce4-46e5-96f9-18e8bc90fa52.jpg',
      alt: 'How to choose the perfect earrings for your face shape',
      paragraphs: [
        'Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Aenean commodo ligula eget dolor. Nulla facilisi. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam libero, non adipiscing dolor urna a orci. Duis arcu tortor, suscipit eget, imperdiet nec, imperdiet iaculis, ipsum.',
        'Proin sapien ipsum, porta a, auctor quis, euismod ut, mi. Nulla neque dolor, sagittis eget, iaculis quis, molestie non, velit. Etiam rhoncus. Nunc interdum lacus sit amet orci. Phasellus leo dolor, tempus non, auctor et, hendrerit quis, nisi.',
      ],
    },
  ] satisfies JournalArticle[],
};

export const INSTAGRAM_SECTION = {
  title: 'Get Inspired',
  items: [
    { id: 'ig-1', image: '/media/ig-1.jpg', alt: 'Ig 1', productHandle: '18k-gold-vermeil-lotus-birthstone' },
    { id: 'ig-2', image: '/media/ig-2.jpg', alt: 'Ig 2', productHandle: 'vermeil-entwined-with-you' },
    { id: 'ig-3', image: '/media/ig-3.jpg', alt: 'Ig 3', productHandle: '18k-gold-vermeil-no-rain' },
    { id: 'ig-4', image: '/media/ig-4.jpg', alt: 'Ig 4', productHandle: 'vermeil-awaken-cuff' },
    { id: 'ig-5', image: '/media/ig-5.jpg', alt: 'Ig 5', productHandle: 'sterling-silver-bloom' },
    { id: 'ig-6', image: '/media/ig-6.jpg', alt: 'Ig 6', productHandle: 'vermeil-awaken-necklace' },
  ] satisfies InstagramItem[],
};
