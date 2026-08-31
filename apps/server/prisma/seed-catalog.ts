/**
 * Catalog expansion seed — adds ~44 products (reaching 50 total with the base seed)
 * across the 4 existing categories so recommendation/similar-product features have
 * enough data to test against.
 *
 * Image policy (per product owner):
 *  - Products whose type matches a vetted, brand-free Unsplash image use that exact image.
 *  - Every other product uses /products/placeholder.jpg until a real photo is added.
 *  - No image is reused for a product it does not depict.
 *
 * Run automatically at the end of prisma/seed.ts (see import there), or standalone.
 */
import { PrismaClient } from '../generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const PLACEHOLDER = '/products/placeholder.jpg';

type CatalogItem = {
  name: string;
  slug: string;
  description: string;
  shortDesc: string;
  price: number;
  comparePrice?: number;
  sku: string;
  categorySlug: 'electronics' | 'clothing' | 'books' | 'home-garden';
  /** filename in /products that depicts THIS product, or undefined -> placeholder */
  image?: string;
  alt?: string;
  tags?: string[];
  keywords: string[];
};

// ── The catalog ─────────────────────────────────────────────────────────────
// Only products whose real image genuinely matches get a real image; the rest
// fall back to the placeholder.
export const CATALOG: CatalogItem[] = [
  // ── ELECTRONICS ────────────────────────────────────────────────────────────
  { name: 'Mechanical Keyboard', slug: 'mechanical-keyboard', description: 'Tactile mechanical keyboard with hot-swappable switches, per-key backlighting, and a durable aluminium frame.', shortDesc: 'Hot-swappable mechanical keyboard', price: 119.99, comparePrice: 149.99, sku: 'ELEC-101', categorySlug: 'electronics', image: '/products/mechanical-keyboard.jpg', alt: 'Mechanical keyboard', tags: ['best-seller'], keywords: ['keyboard', 'mechanical', 'typing', 'gaming'] },
  { name: 'Wireless Mouse', slug: 'wireless-mouse', description: 'Ergonomic wireless mouse with silent clicks, adjustable DPI, and a rechargeable battery lasting up to 70 days.', shortDesc: 'Silent ergonomic wireless mouse', price: 34.99, sku: 'ELEC-102', categorySlug: 'electronics', image: '/products/computer-mouse.jpg', alt: 'Wireless computer mouse', keywords: ['mouse', 'wireless', 'ergonomic'] },
  { name: 'Portable Bluetooth Speaker', slug: 'portable-bluetooth-speaker', description: 'Compact Bluetooth speaker with 360° sound, deep bass, IPX7 waterproofing, and 20 hours of playtime.', shortDesc: 'Waterproof 360° Bluetooth speaker', price: 59.99, comparePrice: 79.99, sku: 'ELEC-103', categorySlug: 'electronics', image: '/products/bluetooth-speaker.jpg', alt: 'Bluetooth speaker', tags: ['featured'], keywords: ['speaker', 'bluetooth', 'audio', 'portable'] },
  { name: 'Desk Lamp', slug: 'led-desk-lamp', description: 'Dimmable LED desk lamp with adjustable color temperature, touch controls, and a USB charging port.', shortDesc: 'Dimmable LED desk lamp', price: 39.99, sku: 'ELEC-104', categorySlug: 'electronics', keywords: ['lamp', 'desk', 'led', 'lighting'] },
  { name: 'Portable Power Bank', slug: 'portable-power-bank', description: '20,000 mAh power bank with fast charging, dual USB-C ports, and a digital charge display.', shortDesc: '20,000 mAh fast-charge power bank', price: 44.99, sku: 'ELEC-105', categorySlug: 'electronics', keywords: ['power bank', 'charger', 'battery', 'portable'] },
  { name: 'USB-C Charging Cable', slug: 'usb-c-charging-cable', description: 'Braided USB-C to USB-C cable rated for 100W charging and 480 Mbps data, 2 metres long.', shortDesc: 'Braided 100W USB-C cable', price: 14.99, sku: 'ELEC-106', categorySlug: 'electronics', keywords: ['cable', 'usb-c', 'charging'] },
  { name: 'HD Webcam', slug: 'hd-webcam', description: '1080p webcam with autofocus, dual noise-reducing microphones, and a privacy shutter.', shortDesc: '1080p webcam with privacy shutter', price: 54.99, sku: 'ELEC-107', categorySlug: 'electronics', keywords: ['webcam', 'video', 'camera'] },
  { name: 'Wireless Earbuds', slug: 'wireless-earbuds', description: 'True wireless earbuds with active noise cancellation, transparency mode, and a wireless charging case.', shortDesc: 'ANC true wireless earbuds', price: 89.99, comparePrice: 119.99, sku: 'ELEC-108', categorySlug: 'electronics', tags: ['sale'], keywords: ['earbuds', 'wireless', 'audio', 'anc'] },
  { name: 'Smart Plug', slug: 'smart-plug', description: 'Wi-Fi smart plug with energy monitoring, scheduling, and voice-assistant support.', shortDesc: 'Wi-Fi smart plug with scheduling', price: 19.99, sku: 'ELEC-109', categorySlug: 'electronics', keywords: ['smart plug', 'smart home', 'wifi'] },
  { name: 'Laptop Stand', slug: 'aluminium-laptop-stand', description: 'Adjustable aluminium laptop stand that raises your screen to eye level and improves airflow.', shortDesc: 'Adjustable aluminium laptop stand', price: 42.99, sku: 'ELEC-110', categorySlug: 'electronics', keywords: ['laptop stand', 'ergonomic', 'desk'] },
  { name: 'Cable Organizer Set', slug: 'cable-organizer-set', description: 'Reusable cable management set with clips, sleeves, and ties to keep your desk tidy.', shortDesc: 'Reusable cable management set', price: 12.99, sku: 'ELEC-111', categorySlug: 'electronics', keywords: ['cable', 'organizer', 'desk'] },

  // ── CLOTHING ─────────────────────────────────────────────────────────────
  { name: 'Pullover Hoodie', slug: 'pullover-hoodie', description: 'Heavyweight fleece pullover hoodie with a double-lined hood and kangaroo pocket.', shortDesc: 'Heavyweight fleece hoodie', price: 49.99, sku: 'CLTH-101', categorySlug: 'clothing', image: '/products/hoodie.jpg', alt: 'Pullover hoodie', tags: ['best-seller'], keywords: ['hoodie', 'fleece', 'casual'] },
  { name: 'Knit Beanie', slug: 'knit-beanie', description: 'Soft ribbed-knit beanie made from a warm acrylic-wool blend. One size fits most.', shortDesc: 'Ribbed-knit warm beanie', price: 18.99, sku: 'CLTH-102', categorySlug: 'clothing', image: '/products/beanie.jpg', alt: 'Knit beanie', keywords: ['beanie', 'hat', 'winter', 'knit'] },
  { name: 'Wool Scarf', slug: 'wool-scarf', description: 'Oversized wool-blend scarf that is soft, warm, and generously sized for wrapping.', shortDesc: 'Oversized wool-blend scarf', price: 29.99, sku: 'CLTH-103', categorySlug: 'clothing', image: '/products/wool-scarf.jpg', alt: 'Wool scarf', keywords: ['scarf', 'wool', 'winter'] },
  { name: 'Canvas Tote Bag', slug: 'canvas-tote-bag', description: 'Sturdy natural-canvas tote bag with reinforced handles and an interior pocket.', shortDesc: 'Reinforced natural-canvas tote', price: 22.99, sku: 'CLTH-104', categorySlug: 'clothing', image: '/products/tote-bag.jpg', alt: 'Canvas tote bag', tags: ['featured'], keywords: ['tote', 'bag', 'canvas'] },
  { name: 'Denim Jacket', slug: 'denim-jacket', description: 'Classic mid-wash denim jacket with a tailored fit and button-flap chest pockets.', shortDesc: 'Classic mid-wash denim jacket', price: 69.99, comparePrice: 89.99, sku: 'CLTH-105', categorySlug: 'clothing', tags: ['sale'], keywords: ['denim', 'jacket', 'casual'] },
  { name: 'Merino Wool Socks', slug: 'merino-wool-socks', description: 'Cushioned merino wool socks that regulate temperature and resist odour. Pack of three.', shortDesc: 'Merino wool socks (3-pack)', price: 24.99, sku: 'CLTH-106', categorySlug: 'clothing', keywords: ['socks', 'wool', 'merino'] },
  { name: 'Leather Belt', slug: 'leather-belt', description: 'Full-grain leather belt with a brushed-metal buckle. Ages beautifully with wear.', shortDesc: 'Full-grain leather belt', price: 34.99, sku: 'CLTH-107', categorySlug: 'clothing', keywords: ['belt', 'leather', 'accessory'] },
  { name: 'Chino Trousers', slug: 'chino-trousers', description: 'Stretch-cotton chino trousers with a clean, versatile cut for work or weekends.', shortDesc: 'Stretch-cotton chinos', price: 54.99, sku: 'CLTH-108', categorySlug: 'clothing', keywords: ['chinos', 'trousers', 'pants'] },
  { name: 'Flannel Shirt', slug: 'flannel-shirt', description: 'Brushed-cotton flannel shirt in a classic check. Soft, warm, and hard-wearing.', shortDesc: 'Brushed-cotton flannel shirt', price: 44.99, sku: 'CLTH-109', categorySlug: 'clothing', keywords: ['flannel', 'shirt', 'check'] },
  { name: 'Baseball Cap', slug: 'baseball-cap', description: 'Six-panel cotton baseball cap with an adjustable strap and pre-curved brim.', shortDesc: 'Adjustable cotton cap', price: 19.99, sku: 'CLTH-110', categorySlug: 'clothing', keywords: ['cap', 'hat', 'baseball'] },
  { name: 'Linen Shirt', slug: 'linen-shirt', description: 'Breathable pure-linen shirt, ideal for warm days. Relaxed fit with a soft collar.', shortDesc: 'Breathable pure-linen shirt', price: 49.99, sku: 'CLTH-111', categorySlug: 'clothing', keywords: ['linen', 'shirt', 'summer'] },
  { name: 'Jogger Sweatpants', slug: 'jogger-sweatpants', description: 'Tapered fleece-back joggers with ribbed cuffs and a drawstring waist.', shortDesc: 'Tapered fleece joggers', price: 39.99, sku: 'CLTH-112', categorySlug: 'clothing', keywords: ['joggers', 'sweatpants', 'lounge'] },
  { name: 'Rain Jacket', slug: 'rain-jacket', description: 'Lightweight packable rain jacket with taped seams and a stowable hood.', shortDesc: 'Packable waterproof rain jacket', price: 74.99, sku: 'CLTH-113', categorySlug: 'clothing', keywords: ['rain jacket', 'waterproof', 'outdoor'] },

  // ── BOOKS ────────────────────────────────────────────────────────────────
  { name: 'Hardcover Sketchbook', slug: 'hardcover-sketchbook', description: 'Hardcover sketchbook with 120 gsm acid-free paper, an elastic closure, and a ribbon marker.', shortDesc: 'Hardcover 120gsm sketchbook', price: 16.99, sku: 'BOOK-101', categorySlug: 'books', image: '/products/sketchbook.jpg', alt: 'Hardcover sketchbook', keywords: ['sketchbook', 'drawing', 'art', 'paper'] },
  { name: 'Spiral Notebook', slug: 'spiral-notebook', description: 'A5 wire-bound notebook with dotted pages that lie flat, perfect for notes and bullet journaling.', shortDesc: 'A5 dotted spiral notebook', price: 9.99, sku: 'BOOK-102', categorySlug: 'books', image: '/products/spiral-notebook.jpg', alt: 'Spiral notebook', tags: ['best-seller'], keywords: ['notebook', 'spiral', 'stationery'] },
  { name: 'Leather Journal', slug: 'leather-journal', description: 'Refillable journal with a soft vegan-leather cover, lined pages, and a wrap-around tie.', shortDesc: 'Refillable vegan-leather journal', price: 21.99, sku: 'BOOK-103', categorySlug: 'books', image: '/products/journal.jpg', alt: 'Journal with pen', keywords: ['journal', 'diary', 'writing'] },
  { name: 'Everyday Cookbook', slug: 'everyday-cookbook', description: 'A hardcover cookbook with 150 approachable recipes for weeknight dinners and weekend cooking.', shortDesc: '150 everyday recipes, hardcover', price: 27.99, comparePrice: 34.99, sku: 'BOOK-104', categorySlug: 'books', image: '/products/cookbook.jpg', alt: 'Open cookbook', tags: ['featured'], keywords: ['cookbook', 'recipes', 'cooking'] },
  { name: 'Daily Planner', slug: 'daily-planner', description: 'Undated daily planner with hourly schedules, habit trackers, and monthly overviews.', shortDesc: 'Undated daily planner', price: 18.99, sku: 'BOOK-105', categorySlug: 'books', keywords: ['planner', 'productivity', 'stationery'] },
  { name: 'Contemporary Novel', slug: 'contemporary-novel', description: 'A gripping contemporary novel exploring family, memory, and second chances. Paperback.', shortDesc: 'Bestselling contemporary novel', price: 13.99, sku: 'BOOK-106', categorySlug: 'books', keywords: ['novel', 'fiction', 'paperback'] },
  { name: "Children's Picture Book", slug: 'childrens-picture-book', description: 'A beautifully illustrated picture book for ages 3–6 about a small adventure with big lessons.', shortDesc: 'Illustrated picture book (ages 3–6)', price: 11.99, sku: 'BOOK-107', categorySlug: 'books', keywords: ['children', 'picture book', 'kids'] },
  { name: 'World Atlas', slug: 'world-atlas', description: 'A comprehensive illustrated world atlas with detailed maps, flags, and country profiles.', shortDesc: 'Illustrated world atlas', price: 32.99, sku: 'BOOK-108', categorySlug: 'books', keywords: ['atlas', 'maps', 'geography', 'reference'] },
  { name: 'Coloring Book', slug: 'adult-coloring-book', description: 'An intricate coloring book with 60 stress-relieving patterns printed on single-sided pages.', shortDesc: '60-pattern coloring book', price: 10.99, sku: 'BOOK-109', categorySlug: 'books', keywords: ['coloring', 'art', 'relaxation'] },
  { name: 'Puzzle & Logic Book', slug: 'puzzle-logic-book', description: 'A collection of 200 crosswords, sudoku, and logic puzzles graded from easy to expert.', shortDesc: '200 mixed puzzles', price: 9.99, sku: 'BOOK-110', categorySlug: 'books', keywords: ['puzzles', 'sudoku', 'crossword'] },
  { name: 'Recipe Card Box', slug: 'recipe-card-box', description: 'A wooden recipe box with 50 blank cards and category dividers to organise family favourites.', shortDesc: 'Recipe box with 50 cards', price: 24.99, sku: 'BOOK-111', categorySlug: 'books', keywords: ['recipe cards', 'kitchen', 'organizer'] },

  // ── HOME & GARDEN ──────────────────────────────────────────────────────────
  { name: 'Scented Soy Candle', slug: 'scented-soy-candle', description: 'Hand-poured soy candle with a cotton wick and a 45-hour burn time. Warm amber and vanilla notes.', shortDesc: 'Hand-poured soy candle', price: 22.99, sku: 'HOME-101', categorySlug: 'home-garden', image: '/products/scented-candle.jpg', alt: 'Scented candle', tags: ['best-seller'], keywords: ['candle', 'soy', 'home fragrance'] },
  { name: 'Ceramic Coffee Mug', slug: 'ceramic-coffee-mug', description: 'Stoneware coffee mug with a comfortable handle and a matte glaze. Holds 350 ml.', shortDesc: 'Stoneware 350ml mug', price: 14.99, sku: 'HOME-102', categorySlug: 'home-garden', image: '/products/coffee-mug.jpg', alt: 'Coffee mug', keywords: ['mug', 'coffee', 'ceramic'] },
  { name: 'Ceramic Vase', slug: 'ceramic-vase', description: 'Minimalist ceramic vase with a hand-finished matte surface. A quiet centerpiece for any room.', shortDesc: 'Matte minimalist ceramic vase', price: 34.99, comparePrice: 44.99, sku: 'HOME-103', categorySlug: 'home-garden', image: '/products/ceramic-vase.jpg', alt: 'Ceramic vase', tags: ['featured'], keywords: ['vase', 'ceramic', 'decor'] },
  { name: 'Potted Plant', slug: 'potted-plant', description: 'A low-maintenance potted evergreen in a ceramic planter — instant greenery for desk or shelf.', shortDesc: 'Evergreen in ceramic planter', price: 27.99, sku: 'HOME-104', categorySlug: 'home-garden', image: '/products/potted-plant.jpg', alt: 'Potted plant', keywords: ['plant', 'potted', 'greenery', 'decor'] },
  { name: 'Throw Blanket', slug: 'throw-blanket', description: 'Ultra-soft knitted throw blanket that adds warmth and texture to sofas and beds.', shortDesc: 'Soft knitted throw blanket', price: 39.99, sku: 'HOME-105', categorySlug: 'home-garden', image: '/products/throw-blanket.jpg', alt: 'Throw blanket', keywords: ['blanket', 'throw', 'cozy'] },
  { name: 'Watering Can', slug: 'watering-can', description: 'A 2-litre powder-coated steel watering can with a long spout for precise indoor watering.', shortDesc: '2L steel watering can', price: 26.99, sku: 'HOME-106', categorySlug: 'home-garden', keywords: ['watering can', 'garden', 'plants'] },
  { name: 'Wooden Cutting Board', slug: 'wooden-cutting-board', description: 'An end-grain acacia cutting board with a juice groove and carved side handles.', shortDesc: 'End-grain acacia board', price: 32.99, sku: 'HOME-107', categorySlug: 'home-garden', keywords: ['cutting board', 'kitchen', 'wood'] },
  { name: 'Cotton Bath Towel', slug: 'cotton-bath-towel', description: 'Plush 600 gsm Turkish-cotton bath towel that is highly absorbent and quick-drying.', shortDesc: 'Plush 600gsm cotton towel', price: 21.99, sku: 'HOME-108', categorySlug: 'home-garden', keywords: ['towel', 'bath', 'cotton'] },
  { name: 'Storage Basket', slug: 'woven-storage-basket', description: 'A handwoven seagrass storage basket with handles — tidy, natural, and versatile.', shortDesc: 'Handwoven seagrass basket', price: 29.99, sku: 'HOME-109', categorySlug: 'home-garden', keywords: ['basket', 'storage', 'woven'] },
  { name: 'Picture Frame', slug: 'wooden-picture-frame', description: 'A solid-oak picture frame with museum-grade glass, for 8x10" prints. Wall or tabletop.', shortDesc: 'Solid-oak 8x10 frame', price: 17.99, sku: 'HOME-110', categorySlug: 'home-garden', keywords: ['picture frame', 'photo', 'decor'] },
  { name: 'Table Runner', slug: 'linen-table-runner', description: 'A stonewashed linen table runner with a relaxed drape and frayed edges.', shortDesc: 'Stonewashed linen runner', price: 23.99, sku: 'HOME-111', categorySlug: 'home-garden', keywords: ['table runner', 'linen', 'dining'] },
  { name: 'Coaster Set', slug: 'cork-coaster-set', description: 'A set of six natural cork coasters that protect surfaces and absorb condensation.', shortDesc: 'Natural cork coasters (6)', price: 12.99, sku: 'HOME-112', categorySlug: 'home-garden', keywords: ['coasters', 'cork', 'dining'] },
  { name: 'Wall Clock', slug: 'minimal-wall-clock', description: 'A silent-sweep minimalist wall clock with a matte face and slim metal hands.', shortDesc: 'Silent-sweep wall clock', price: 28.99, sku: 'HOME-113', categorySlug: 'home-garden', keywords: ['clock', 'wall', 'decor'] },
];

export async function seedCatalog(prisma: PrismaClient) {
  console.log('\n📦 Seeding expanded catalog...');

  // Look up categories and tags once.
  const categories = await prisma.category.findMany();
  const catBySlug = new Map(categories.map((c) => [c.slug, c.id]));
  const tags = await prisma.tag.findMany();
  const tagBySlug = new Map(tags.map((t) => [t.slug, t.id]));

  let created = 0;
  let withImage = 0;
  let withPlaceholder = 0;

  for (const item of CATALOG) {
    const categoryId = catBySlug.get(item.categorySlug);
    if (!categoryId) {
      console.warn(`  ⚠️  Skipping ${item.slug}: category ${item.categorySlug} not found`);
      continue;
    }

    const product = await prisma.product.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        name: item.name,
        slug: item.slug,
        description: item.description,
        shortDesc: item.shortDesc,
        price: item.price,
        comparePrice: item.comparePrice,
        sku: item.sku,
        status: 'ACTIVE',
        trackInventory: true,
        stock: 25 + Math.floor(Math.random() * 100),
        lowStockAlert: 10,
        weight: 0.5,
        metaKeywords: item.keywords,
      },
    });
    created++;

    // Image (real matching image, or placeholder)
    const url = item.image ?? PLACEHOLDER;
    if (item.image) withImage++;
    else withPlaceholder++;
    const existingImg = await prisma.productImage.findFirst({ where: { productId: product.id } });
    if (!existingImg) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url,
          alt: item.alt ?? item.name,
          sortOrder: 1,
          isPrimary: true,
        },
      });
    }

    // Category link
    await prisma.productCategory.createMany({
      data: [{ productId: product.id, categoryId, isPrimary: true }],
      skipDuplicates: true,
    });

    // Tag links
    if (item.tags?.length) {
      const tagRows = item.tags
        .map((t) => tagBySlug.get(t))
        .filter((id): id is string => Boolean(id))
        .map((tagId) => ({ productId: product.id, tagId }));
      if (tagRows.length) {
        await prisma.productTag.createMany({ data: tagRows, skipDuplicates: true });
      }
    }
  }

  console.log(`✅ Catalog seeded: ${created} products (${withImage} with real images, ${withPlaceholder} with placeholder)`);
}

// Allow running standalone: `tsx prisma/seed-catalog.ts`
if (process.argv[1] && process.argv[1].endsWith('seed-catalog.ts')) {
  const connectionString =
    process.env.DIRECT_URL || process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });
  seedCatalog(prisma)
    .then(async () => {
      await prisma.$disconnect();
      await pool.end();
    })
    .catch(async (e) => {
      console.error('\n❌ Error seeding catalog:', e);
      await prisma.$disconnect();
      await pool.end();
      process.exit(1);
    });
}
