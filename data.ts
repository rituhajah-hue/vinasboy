export type Category =
  | 'Branding'
  | 'Poster Design'
  | 'Product Advertisement'
  | 'Social Media Design'
  | 'Advertising'
  | 'Product'
  | 'Social Media'
  | 'Sports'
  | 'Beauty'
  | 'Technology'
  | 'Experimental';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  tags: string[];
  images: string[];
  coverImage: string;
  /** portrait = tall, landscape = wide, square = 1:1 */
  aspectRatio: 'portrait' | 'landscape' | 'square';
  description: string;
  featured?: boolean;
}

const NEXITA_YELLOW = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%281%29.png-SB1e3Fdh6FQHbziydAFtkzHi5Nz7Ih.jpeg';
const NEXITA_BLUE   = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%282%29.png-fy0ZvZE1GoGcSUq1FMDewJQki62J8a.jpeg';
const PORSCHE       = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%283%29.png-SZ7tp7D6fZu1y4q62oX0vGEUyP3Cpy.jpeg';
const BURGER        = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%284%29.png-yYX1L2lX2DTIXY1iaR3gUrhCPnv6BQ.jpeg';
const GFX_SVC       = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%285%29.png-OoKDA1Sd2kJvxQDB6A1Xp1SjfBTA4D.jpeg';
const SALON         = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%286%29.png-YgB6QuCu8SheZvHGaG4719qfL3zEie.jpeg';
const DOG_COLLAR    = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%287%29.png-luYp0P6by8sFHGV81tYgELOSIrmuhp.jpeg';
const GULSHAN       = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%288%29.png-vhpjMtBksyr9TlKYywlKldSWX4Kivd.jpeg';
const CAMERA        = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%289%29.png-PQvHsS2XwghIw3U6rU8nKSd96Z8QgC.jpeg';
const IPHONE_CASE   = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%2810%29.png-OKENtDKivQJxj7TiawKdLzCHEaNcpo.jpeg';
const MESSI         = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%2811%29.png-lSXz8nTB2yQCEb9v0xIKwv28NY6MjD.jpeg';
const FASHION       = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%2812%29.png-h09bwmTGD89gtflT84g20cDV474hWb.jpeg';
const AIR_JORDAN    = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%2813%29.png-EyN664mMIAOdjHL6qCHJRsgW1bHDT7.jpeg';
const AMNESIA       = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%2814%29.png-dRXxf6ff1byyxU5rOBqRJMiwaxzu9X.jpeg';
const ASTUTE        = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%2815%29.png-fsoj7QhoUnQSa3UIXFp9j3BVEAOzBg.jpeg';
const STEAM_DECK    = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1%20%281%29-wMH5nqaQ0QLt2vNDKnamiwCd4ubAkm.jpg';

export const projects: Project[] = [
  {
    id: 'nexita-technology',
    title: 'NEXITA',
    subtitle: 'Technology Brand System',
    category: 'Branding',
    tags: ['Brand Identity', 'Technology', 'Logo Design'],
    images: [NEXITA_YELLOW],
    coverImage: NEXITA_YELLOW,
    aspectRatio: 'square',
    description:
      'Complete technology brand identity system — logo design, product packaging, website UI, mobile UI, wireless earbuds, smartwatch, retail storefront, employee ID and office branding.',
    featured: true,
  },
  {
    id: 'nexita-software',
    title: 'NEXITA',
    subtitle: 'Software Company Identity',
    category: 'Branding',
    tags: ['Corporate Identity', 'Technology', 'Branding'],
    images: [NEXITA_BLUE],
    coverImage: NEXITA_BLUE,
    aspectRatio: 'square',
    description:
      'Corporate identity for Nexita Software Company Limited. Office signage, website design, business cards, employee IDs, glass office branding, notebook and full corporate system.',
    featured: true,
  },
  {
    id: 'air-jordan',
    title: 'AIR JORDAN 1 RETRO',
    subtitle: 'Sneaker Advertising / Product Poster',
    category: 'Advertising',
    tags: ['Product Advertising', 'Sneaker', 'Commercial'],
    images: [AIR_JORDAN],
    coverImage: AIR_JORDAN,
    aspectRatio: 'portrait',
    description:
      'Commercial advertising poster for the Air Jordan 1 Retro. Bold typographic composition, product presentation, color hierarchy, shadows and premium advertising layout.',
    featured: true,
  },
  {
    id: 'steam-deck',
    title: 'STEAM DECK',
    subtitle: 'Technology / Product Advertising',
    category: 'Technology',
    tags: ['Product Advertising', 'Technology', 'Specification Layout'],
    images: [STEAM_DECK],
    coverImage: STEAM_DECK,
    aspectRatio: 'portrait',
    description:
      'Product advertisement for the Steam Deck portable gaming console. Specification layout, information hierarchy, editorial typography and technical UI-style design.',
    featured: true,
  },
  {
    id: 'porsche',
    title: 'PORSCHE MOTORSPORT',
    subtitle: 'Automotive / Sports Poster',
    category: 'Sports',
    tags: ['Sports Graphic', 'Automotive', 'Poster'],
    images: [PORSCHE],
    coverImage: PORSCHE,
    aspectRatio: 'portrait',
    description:
      'Racing poster for Porsche Motorsport #91 — WEC / Manthey / EMA. Bold editorial typography, dynamic composition and strong visual identity.',
    featured: true,
  },
  {
    id: 'messi',
    title: 'MESSI',
    subtitle: 'Sports Graphic Design / Football Poster',
    category: 'Sports',
    tags: ['Sports Graphic', 'Football Poster'],
    images: [MESSI],
    coverImage: MESSI,
    aspectRatio: 'portrait',
    description:
      'Football sports poster for Messi #10 Argentina. Large typographic number overlay with editorial sports design and AFA branding.',
  },
  {
    id: 'burger',
    title: 'BURGER CAMPAIGN',
    subtitle: 'Food Advertising / Promotional Poster',
    category: 'Food',
    tags: ['Food Advertising', 'Promotional Poster'],
    images: [BURGER],
    coverImage: BURGER,
    aspectRatio: 'portrait',
    description:
      'High-impact food advertising poster. Product photography composition, bold typographic hierarchy and promotional layout.',
  },
  {
    id: 'dog-collar',
    title: 'DOG COLLAR CAMPAIGN',
    subtitle: 'Product Advertising / Pet Product',
    category: 'Product',
    tags: ['Product Advertising', 'Pet Product'],
    images: [DOG_COLLAR],
    coverImage: DOG_COLLAR,
    aspectRatio: 'portrait',
    description:
      'Premium product advertising for PetaZoo genuine leather dog collar. Dark product photography with UI-style annotation callouts.',
  },
  {
    id: 'camera',
    title: 'CAMERA PRODUCT CAMPAIGN',
    subtitle: 'Technology / Product Advertising',
    category: 'Technology',
    tags: ['Technology', 'Product Advertising'],
    images: [CAMERA],
    coverImage: CAMERA,
    aspectRatio: 'portrait',
    description:
      'Product advertising for a Nikon camera system. Technical specification layout, feature callouts, photography-focused editorial typography.',
  },
  {
    id: 'iphone-case',
    title: 'IPHONE CASE CAMPAIGN',
    subtitle: 'Technology / Product Advertising',
    category: 'Product',
    tags: ['Technology', 'Product Advertising'],
    images: [IPHONE_CASE],
    coverImage: IPHONE_CASE,
    aspectRatio: 'portrait',
    description:
      'Product advertising for a transparent silicone iPhone case. Feature icon callouts, specification layout and product composition.',
  },
  {
    id: 'fashion',
    title: 'FASHION COLLECTION',
    subtitle: 'Fashion Advertising / Banner Design',
    category: 'Advertising',
    tags: ['Fashion Advertising', 'Banner Design'],
    images: [FASHION],
    coverImage: FASHION,
    aspectRatio: 'landscape',
    description:
      'Fashion advertising banner for Fashion Collection. Menswear, Kids Wear and Sports Wear promotional creative in landscape format.',
  },
  {
    id: 'gfx-services',
    title: 'GRAPHIC DESIGN SERVICES',
    subtitle: 'Service Advertising / Social Media',
    category: 'Social Media',
    tags: ['Service Advertising', 'Social Media'],
    images: [GFX_SVC],
    coverImage: GFX_SVC,
    aspectRatio: 'square',
    description:
      'Social media advertising creative for graphic design services — logo design, business cards, brochures, flyers, social media posts and more.',
  },
  {
    id: 'salon',
    title: 'BEAUTY & SALON CREATIVE',
    subtitle: 'Beauty / Promotional Design',
    category: 'Beauty',
    tags: ['Beauty', 'Promotional Design'],
    images: [SALON],
    coverImage: SALON,
    aspectRatio: 'portrait',
    description:
      'Promotional creative for a beauty and hair salon featuring bridal makeup and hair styling visual composition.',
  },
  {
    id: 'gulshan',
    title: 'GULSHAN COSMETIC',
    subtitle: 'Beauty / Cosmetic Advertising',
    category: 'Beauty',
    tags: ['Beauty', 'Cosmetic Advertising'],
    images: [GULSHAN],
    coverImage: GULSHAN,
    aspectRatio: 'portrait',
    description:
      'Cosmetics promotional design for Gulshan Cosmetic featuring makeup, bangles, eye makeup and beauty product range.',
  },
  {
    id: 'astute',
    title: 'ASTUTE ACADEMY',
    subtitle: 'Education Advertising / Social Media Creative',
    category: 'Social Media',
    tags: ['Education Advertising', 'Social Media Creative'],
    images: [ASTUTE],
    coverImage: ASTUTE,
    aspectRatio: 'portrait',
    description:
      'Promotional social media creative for Astute Academy beginner courses. Bold magenta design with instructor portrait.',
  },
  {
    id: 'amnesia',
    title: 'AMNESIA',
    subtitle: 'Experimental Poster / Conceptual Design',
    category: 'Experimental',
    tags: ['Experimental Poster', 'Conceptual Design'],
    images: [AMNESIA],
    coverImage: AMNESIA,
    aspectRatio: 'portrait',
    description:
      'Experimental conceptual poster. A portrait with repeated "error" typography overlaid across the face — exploring identity, recognition and memory.',
  },
];

export const ALL_CATEGORIES: (Category | 'All')[] = [
  'All',
  'Branding',
  'Advertising',
  'Product',
  'Social Media',
  'Sports',
  'Food',
  'Beauty',
  'Technology',
  'Experimental',
];

export const services = [
  'Brand Identity',
  'Logo Design',
  'Social Media Creatives',
  'Advertising Design',
  'Poster Design',
  'Product Advertising',
  'Business Card Design',
  'Brochure Design',
  'Flyer Design',
  'Banner Design',
  'Photo Manipulation',
  'Marketing Creatives',
];

export const skills = [
  'Brand Identity',
  'Logo Design',
  'Advertising Design',
  'Social Media Design',
  'Poster Design',
  'Product Advertising',
  'Typography',
  'Photo Manipulation',
  'Layout Design',
  'Marketing Creatives',
];

export const tools = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Adobe InDesign',
  'CorelDRAW',
];
