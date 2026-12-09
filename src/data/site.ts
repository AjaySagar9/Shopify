export interface NavLink {
  label: string;
  href: string;
  badge?: 'Hot' | 'New';
}

export interface MegaMenuColumn {
  heading: string;
  items: NavLink[];
}

export const SITE_CONFIG = {
  name: 'Lamora – Jewelry Shopify Theme OS 3.0 (Theme Block)',
  brand: 'Lamora',
  description:
    'Lamora Jewelry Store – Timeless fine jewelry, 18k gold vermeil, sterling silver rings, earrings, necklaces, bracelets, and curated gifts.',
  logoWhite: '/media/logo-white.png',
  logoDark: '/media/logo.png',
  paymentImage: '/media/payment.png',
  newsletterImage: '/media/Rectangle_755.jpg',
  leaveImage: '/media/Rectangle_758.jpg',
  copyright: '© 2026 Lamora. All rights reserved.',
  contact: {
    title: 'Business Contact',
    address: '15 Yarran St, Punchbowl 2198 NSW, Australia',
    phone: '(64) 8342 1245',
    email: 'support@example.com',
    directionLabel: 'Get direction',
    directionHref: '/pages/contact',
  },
  newsletter: {
    title: 'Subscribe Newsletter',
    description:
      'We invite you to register to read the latest news, offers and events about our company. We promise not spam your inbox.',
    placeholder: 'Email address',
    submitLabel: 'Subscribe',
  },
};

export const HOME_DROPDOWN_LINKS: NavLink[] = [
  { label: 'Home 1', href: '/?home=1' },
  { label: 'Home 2', href: '/?home=2' },
  { label: 'Home 3', href: '/?home=3' },
  { label: 'Home 4', href: '/?home=4' },
  { label: 'Home 5', href: '/?home=5' },
  { label: 'Home 6', href: '/?home=6' },
  { label: 'Home 7', href: '/?home=7' },
  { label: 'Home 8', href: '/?home=8' },
];

export const SHOP_MEGA_BANNERS = [
  {
    title: 'New Arrivals',
    image: '/media/Rectangle_756.jpg',
    href: '/collections/all?sort=newest',
  },
  {
    title: 'Best Sellers',
    image: '/media/Rectangle_757.jpg',
    href: '/collections/all?sort=best-selling',
  },
];

export const SHOP_MEGA_COLUMNS: MegaMenuColumn[] = [
  {
    heading: 'Layout',
    items: [
      { label: 'Standard', href: '/collections/all' },
      { label: 'Standard With Banner', href: '/collections/all' },
      { label: 'Categories Image 1', href: '/collections/frontpage' },
      { label: 'Categories Image 2', href: '/collections/earings' },
      { label: 'Fullwidth', href: '/collections/rings' },
      { label: 'List view', href: '/collections/necklaces' },
      { label: 'Simple', href: '/collections/charms' },
      { label: 'Mansonry', href: '/collections/all', badge: 'Hot' },
      { label: 'Overlay Header', href: '/collections/all' },
      { label: 'Collection List 1', href: '/collections/frontpage' },
      { label: 'Collection List 2', href: '/collections/rings' },
      { label: 'Collection Slider', href: '/collections/necklaces', badge: 'New' },
    ],
  },
  {
    heading: 'Filter',
    items: [
      { label: 'On top', href: '/collections/all' },
      { label: 'Dropdown', href: '/collections/all' },
      { label: 'Side out', href: '/collections/all' },
      { label: 'Drawer', href: '/collections/all' },
      { label: 'Sidebar Style 1', href: '/collections/all' },
      { label: 'Sidebar Style 2', href: '/collections/all', badge: 'Hot' },
      { label: 'Sidebar Style 3', href: '/collections/all' },
      { label: 'Sidebar Style 4', href: '/collections/all', badge: 'Hot' },
      { label: 'Filter Scroll', href: '/collections/all' },
    ],
  },
  {
    heading: 'Loader & Cart',
    items: [
      { label: 'Shop Paggination', href: '/collections/all' },
      { label: 'Shop Load more button', href: '/collections/all' },
      { label: 'Shop Infinite scrolling', href: '/collections/all' },
      { label: 'Cart Dropdown', href: '/cart' },
      { label: 'Cart Side out', href: '/cart' },
      { label: 'Cart Page', href: '/cart' },
    ],
  },
];

export const PRODUCT_MEGA_COLUMNS: MegaMenuColumn[] = [
  {
    heading: 'Product Layout',
    items: [
      { label: 'Grid 1 columns', href: '/products/vermeil-depth-of-you' },
      { label: 'Grid 2 columns', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Grid modern', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Grid sticky', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Slider full-width', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Bottom Thumbnails', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Left Thumbnails', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Right Thumbnails', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Without Thumbnails', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Left Sidebar', href: '/products/vermeil-depth-of-you' },
      { label: 'Right Sidebar', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Group Product', href: '/products/vermeil-no-rain' },
      { label: 'Tab information', href: '/products/vermeil-no-rain' },
      { label: 'Collapsible tabs information', href: '/products/vermeil-depth-of-you' },
      { label: 'Full Content information', href: '/products/vermeil-depth-of-you' },
      { label: 'Vertical information', href: '/products/vermeil-depth-of-you' },
    ],
  },
  {
    heading: 'Featured',
    items: [
      { label: 'Product Upsell Features', href: '/products/18k-gold-vermeil-cosmos-october' },
      { label: 'Product pickup', href: '/products/18k-gold-vermeil-lotus-birthstone', badge: 'New' },
      { label: 'Shipping info', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Ask a Question', href: '/products/18k-gold-vermeil-lotus-birthstone' },
      { label: 'Product Variable Image', href: '/products/vermeil-bloom-within' },
      { label: 'Product Variable Color', href: '/products/vermeil-depth-of-you' },
      { label: 'Product Variable Color and Check Box', href: '/products/vermeil-depth-of-you', badge: 'New' },
      { label: 'Product Variable Dropdown', href: '/products/vermeil-depth-of-you' },
      { label: 'Product Variable Color and Dropdown', href: '/products/vermeil-depth-of-you', badge: 'New' },
      { label: 'Product Variable Box', href: '/products/vermeil-depth-of-you' },
      { label: 'Product Variable Check Box', href: '/products/vermeil-depth-of-you' },
    ],
  },
  {
    heading: 'Featured',
    items: [
      { label: 'Pre-order product', href: '/products/vermeil-bloom-with-grace', badge: 'Hot' },
      { label: 'Sticky add to cart', href: '/products/vermeil-bloom-with-grace' },
      { label: 'Video', href: '/products/zirthstone-annex-link-pendant' },
      { label: '3D, AR models', href: '/products/vermeil-no-rain' },
      { label: 'Product 360', href: '/products/18k-gold-vermeil-no-rain' },
      { label: 'Countdown Timer', href: '/products/18k-gold-vermeil-cosmos-october' },
      { label: 'Frequently Bought Together v1', href: '/products/sterling-silver-entwined' },
      { label: 'Frequently Bought Together v2', href: '/products/sterling-silver-entwined', badge: 'New' },
      { label: 'Buy more save more', href: '/products/sterling-silver-entwined' },
      { label: 'Real-time visitors', href: '/products/sterling-silver-entwined' },
      { label: 'Stock countdown', href: '/products/vermeil-awaken-necklace' },
      { label: 'Back in stock notification', href: '/products/bloom-enamel-ring-1', badge: 'New' },
      { label: 'Dynamic checkout button', href: '/products/vermeil-awaken-necklace' },
      { label: 'Trust badge', href: '/products/vermeil-awaken-necklace' },
      { label: 'Delivery information', href: '/products/vermeil-awaken-necklace' },
    ],
  },
  {
    heading: 'Product Card',
    items: [
      { label: 'Scale hover', href: '/collections/all' },
      { label: 'Slider hover', href: '/collections/all' },
      { label: 'Fadein hover', href: '/collections/all' },
      { label: 'Zoom hover', href: '/collections/all' },
      { label: 'Icons on hover', href: '/collections/all' },
      { label: 'Icon & add to cart', href: '/collections/all' },
      { label: 'Quick view button', href: '/collections/all' },
      { label: 'Add to cart button', href: '/collections/all' },
      { label: 'Wishlist on the bottom', href: '/collections/all' },
      { label: 'Dual Button', href: '/collections/all' },
      { label: 'Slider up', href: '/collections/all' },
      { label: 'Info on hover', href: '/collections/all' },
      { label: 'Quick shop button', href: '/collections/all', badge: 'Hot' },
    ],
  },
];

export const BLOG_MEGA_COLUMNS: MegaMenuColumn[] = [
  {
    heading: 'Layout & Post',
    items: [
      { label: 'Blog Standard', href: '/blogs/uncategorized' },
      { label: 'Blog Grid', href: '/blogs/uncategorized' },
      { label: 'Blog Grid Mix', href: '/blogs/uncategorized' },
      { label: 'List', href: '/blogs/uncategorized' },
      { label: 'Post Sidebar', href: '/blogs/uncategorized/the-one-piece-of-jewelry-that-instantly-elevates-any-outfit' },
      { label: 'Post One Column', href: '/blogs/uncategorized/the-one-piece-of-jewelry-that-instantly-elevates-any-outfit' },
      { label: 'Post Prallax Image', href: '/blogs/uncategorized/the-one-piece-of-jewelry-that-instantly-elevates-any-outfit' },
      { label: 'Post Sticky', href: '/blogs/uncategorized/the-one-piece-of-jewelry-that-instantly-elevates-any-outfit' },
      { label: 'Post Simple Title', href: '/blogs/uncategorized/the-one-piece-of-jewelry-that-instantly-elevates-any-outfit' },
    ],
  },
];

export const FEATURED_MEGA_COLUMNS: MegaMenuColumn[] = [
  {
    heading: 'Page',
    items: [
      { label: 'About Us', href: '/pages/about-us' },
      { label: 'Contact', href: '/pages/contact' },
      { label: 'Faqs', href: '/pages/faqs' },
      { label: 'Faqs2', href: '/pages/faqs' },
      { label: 'Wishlist', href: '/pages/wishlist' },
      { label: '404 Error', href: '/not-found' },
    ],
  },
  {
    heading: 'Portfolio',
    items: [
      { label: '2 Columns', href: '/blogs/uncategorized' },
      { label: '3 Columns', href: '/blogs/uncategorized' },
      { label: '4 Columns', href: '/blogs/uncategorized' },
      { label: 'Masonry Layout', href: '/blogs/uncategorized', badge: 'New' },
    ],
  },
  {
    heading: 'Featured',
    items: [
      { label: 'Popup Newsletter', href: '#newsletter' },
      { label: 'Popup Compare', href: '#compare', badge: 'New' },
      { label: 'Cookies law info', href: '#cookies' },
      { label: 'RTL Layout', href: '/' },
    ],
  },
  {
    heading: 'Lookbook',
    items: [
      { label: 'Lookbook Single', href: '/#lookbook' },
      { label: 'Lookbook In Page', href: '/#lookbook' },
      { label: 'Lookbook Product', href: '/#lookbook' },
    ],
  },
  {
    heading: 'Instagram Shop',
    items: [
      { label: 'Instagram Shop in Page', href: '/#instagram-shop' },
      { label: 'Instagram Shop Grid modern', href: '/#instagram-shop' },
    ],
  },
];

export const FOOTER_INFORMATION_LINKS: NavLink[] = [
  { label: 'My Account', href: '/pages/account' },
  { label: 'Order History', href: '/pages/account' },
  { label: 'Wishlist', href: '/pages/wishlist' },
  { label: 'Specials', href: '/collections/all' },
  { label: 'Press', href: '/blogs/uncategorized' },
];

export const FOOTER_ABOUT_LINKS: NavLink[] = [
  { label: 'About Us', href: '/pages/about-us' },
  { label: 'The Rewards Stack', href: '/pages/about-us#rewards' },
  { label: 'Sustainability', href: '/pages/about-us#sustainability' },
  { label: 'Careers', href: '/pages/contact' },
  { label: 'Blog', href: '/blogs/uncategorized' },
];
