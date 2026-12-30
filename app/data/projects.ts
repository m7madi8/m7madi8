import imageOmino from "../../img/omino-s26-ultra-poster-1440x1800.png";
import type { StaticImageData } from "next/image";
import image99 from "../../img/99.webp";
import imageSehamLatino from "../../img/seham-latino-cover.webp";
import imageSamarammar from "../../img/samar-ammar-cover.webp";

import image04 from "../../img/04.webp";
import imageAngela from "../../img/angila.png";
import image88 from "../../img/88.webp";
import image8 from "../../img/8.webp";
import imageDarna from "../../img/darna.webp";
import imageHealthyMama from "../../img/healthy-mama.webp";
import imageOdArchitects from "../../img/od-architects.webp";
import imageWolveStore from "../../img/wolve-store.webp";
import imageBasharHroub from "../../img/bashar-hroub.webp";
import imageSamSkin from "../../img/samskin.png";
import nanasUiChicken from "../../img/nanas-biets/ui-dumplings-chicken.webp";
import nanasUiDates from "../../img/nanas-biets/ui-date-balls.webp";
import nanasUiMeat from "../../img/nanas-biets/ui-dumplings-meat.webp";
import nanasUiCart from "../../img/nanas-biets/ui-cart.webp";
import nanasUiCheckout from "../../img/nanas-biets/ui-checkout.webp";
import cafeUiHome from "../../img/99cafe/ui-home.webp";
import cafeUiIntroMenu from "../../img/99cafe/ui-intro-menu.webp";
import cafeUiFranchise from "../../img/99cafe/ui-franchise.webp";
import cafeUiFranchiseApply from "../../img/99cafe/ui-franchise-apply.webp";
import cafeUiRewards from "../../img/99cafe/ui-rewards.webp";
import cafeUiLocations from "../../img/99cafe/ui-locations.webp";
import cafeUiNavigation from "../../img/99cafe/ui-navigation.webp";
import cafeUiMenu from "../../img/99cafe/ui-menu.webp";
import cafeUiDrinks from "../../img/99cafe/ui-drinks.webp";

export type ProjectStatus = "live" | "coming-soon" | "launching" | "concept";

export type ProjectGalleryItem = {
  src: StaticImageData;
  alt: string;
  label?: string;
};

export type Project = {
  slug: string;
  title: string;
  context: string;
  summary: string;
  image?: StaticImageData;
  /** Portrait device posters should not be cropped in landscape frames */
  coverLayout?: "poster";
  gallery?: ProjectGalleryItem[];
  galleryTitle?: string;
  galleryDescription?: string;
  url?: string;
  status?: ProjectStatus;
  /** Visible label when a cover image shows illustrative figures */
  figureNote?: string;
  /** Editorial line under the case-study title */
  lede?: string;
  /** Short category label for showcase cards */
  category?: string;
  /** Technology / craft stack shown on showcase cards */
  stack?: string[];
  goal: string;
  build: string;
  work: string[];
  result: string;
  overview: string;
};

export function isComingSoon(project: Project): boolean {
  return project.status === "coming-soon" || project.status === "launching";
}

export function projectStatusLabel(project: Project): string {
  if (project.status === "launching") return "Launching";
  if (project.status === "coming-soon") return "In development";
  if (project.status === "concept") return "Concept";
  return "Live";
}

/** Sites a visitor can open. In-development, launching, and entries without a URL are excluded. */
export function getLiveProjects(): Project[] {
  return projects.filter(
    (p) => p.status !== "concept" && !isComingSoon(p) && Boolean(p.url)
  );
}

// Complete archive; only the explicitly selected slugs below are public.
const projectArchive: Project[] = [
  {
    slug: "omino",
    title: "OMINO",
    status: "launching",
    image: imageOmino,
    coverLayout: "poster",
    category: "Operational System · Founder",
    context: "AI Business OS",
    summary:
      "The shop already has the numbers. OMINO gives them a place to live — and a voice that tells the owner what to do next.",
    overview:
      "Small businesses run on fragments: WhatsApp, Instagram, cash, and a store that never talks to the counter. OMINO is the operating layer behind the business — one system, one picture, the owner still in control.",
    goal:
      "Stop asking the owner to be the glue. Unify the shop, the store, and the books — then explain what changed in language they already use.",
    build:
      "A full business OS: sales at the counter and online, stock, customers, money in and out, and a quiet intelligence layer that recommends the next move. Arabic and English, built RTL-native, with the same inventory in both worlds.",
    work: [
      "A product language for owners — not another dashboard of charts they will ignore.",
      "One inventory for the physical counter and the online store, so the business never splits in two.",
      "An intelligence layer that reads what happened and suggests what to do — without taking the wheel.",
    ],
    result: "Built and ready. Launching early 2027.",
    figureNote:
      "The revenue and order figures on this poster are sample interface data, not verified business results.",
  },
  {
    slug: "seham-latino",
    title: "Seham Latino",
    status: "live",
    url: "https://www.sehamlatino.co/",
    image: imageSehamLatino,
    coverLayout: "poster",
    category: "Dance · Digital Academy",
    stack: [],
    context: "Dance, movement & a bilingual digital academy",
    summary:
      "A digital home for Seham Latino — where dance, personal expression, and learning come together.",
    overview:
      "Movement is Seham’s language. A digital experience that carries her personality into every step, from discovering her practice to learning at your own pace.",
    goal:
      "Translate Seham’s artistic identity into an online experience that feels personal, refined, and alive — while making learning and registration effortless.",
    build:
      "A bilingual brand experience and online dance academy, bringing recorded courses, in-person programs, private lessons, registration, and payments into one place, with a dedicated space for managing the academy.",
    work: [
      "An editorial visual direction inspired by movement, fabric, and rich burgundy tones.",
      "Clear journeys from discovering a class to registration, payment, and personal learning.",
      "A private learning space for students, with structured lessons and progress tracking.",
      "One cohesive experience for the audience and the team behind the academy.",
    ],
    result:
      "A live digital academy that reflects Seham’s identity and brings her classes, students, and day-to-day operations together.",
  },
  {
    slug: "99cafe",
    title: "99cafe",
    context: "Cafe brand website",
    summary: "Modern cafe website with a clean menu flow.",
    image: image99,
    url: "https://99cafe.com",
    galleryTitle: "Mobile experience",
    galleryDescription:
      "Home, menu, rewards, franchise, and locations — a premium brand system built for mobile.",
    gallery: [
      {
        src: cafeUiHome,
        alt: "99cafe — home hero with brand message",
        label: "Home",
      },
      {
        src: cafeUiNavigation,
        alt: "99cafe — premium navigation menu",
        label: "Navigation",
      },
      {
        src: cafeUiIntroMenu,
        alt: "99cafe — menu introduction screen",
        label: "Menu intro",
      },
      {
        src: cafeUiMenu,
        alt: "99cafe — menu categories overview",
        label: "Menu",
      },
      {
        src: cafeUiDrinks,
        alt: "99cafe — drinks category and product detail",
        label: "Drinks",
      },
      {
        src: cafeUiRewards,
        alt: "99cafe — rewards membership program",
        label: "Rewards",
      },
      {
        src: cafeUiFranchise,
        alt: "99cafe — franchise overview page",
        label: "Franchise",
      },
      {
        src: cafeUiFranchiseApply,
        alt: "99cafe — franchise application form",
        label: "Apply",
      },
      {
        src: cafeUiLocations,
        alt: "99cafe — locations and store finder",
        label: "Locations",
      },
    ],
    goal: "Present the brand clearly and highlight the menu.",
    build: "A clean, responsive site with focused sections.",
    work: ["Structured the content flow.", "Optimized for mobile speed."],
    result: "A clear, reliable site that supports the cafe’s presence.",
    overview:
      "A cafe brand that needed to look as sharp online as the space does — fast pages, a clear menu, no friction between browsing and visiting.",
  },
  {
    slug: "nawal-omar-yoga",
    title: "Nawal Omar",
    context: "Yoga, workshops & retreats — bilingual wellness brand",
    url: "https://nawalyoga.com",
    image: image04,
    summary:
      "A calm, bilingual (Arabic / English) site for yoga classes, workshops, and retreats.",
    goal: "Communicate Nawal Omar’s practice clearly in two languages and make bookings and information easy to find.",
    build:
      "A bilingual marketing site with clear paths for classes, workshops, and retreat offerings.",
    work: [
      "Bilingual structure and copy flow for Arabic and English audiences.",
      "Sections tailored to yoga sessions, workshops, and retreat programs.",
      "Responsive layout with a soft, wellness-focused visual tone.",
    ],
    result:
      "A trustworthy, easy-to-navigate presence that reflects the brand’s calm, professional approach.",
    overview:
      "A yoga practice serving English and Arabic-speaking clients needed one site that works cleanly in both — not a translated afterthought.",
  },
  {
    slug: "interior-landscape-elegance",
    title: 'Samar Ammar Interior Design',
    context: "Interior, exterior & garden design",
    summary: "Showcasing refined interior, exterior, and garden designs.",
    image: imageSamarammar,
    url: "https://www.samarammar.com/",
    status: "coming-soon",
    goal: "Present refined interior, exterior, and garden design work.",
    build: "A portfolio showcasing elegant spaces and landscapes.",
    work: [
      "Interior and exterior design showcases.",
      "Garden and landscape visualizations.",
    ],
    result: "The linked website is still under development.",
    overview: "Refined interior, exterior, and garden design portfolio.",
  },
  {
    slug: "od-architects",
    title: "OD ARCHITECTS",
    url: "https://od-architects.com",
    image: imageOdArchitects,
    context: "Interior, exterior & landscape design studio",
    summary:
      "Design studio for interior, exterior, and garden projects — from concept through supervision and on-site execution.",
    goal: "Present full-service design capabilities and build trust with residential and commercial clients.",
    build:
      "A brand-led website with portfolio galleries, clear service tiers, and straightforward inquiry paths.",
    work: [
      "Interior, exterior, and landscape project showcases.",
      "Supervision and execution narrative for end-to-end delivery.",
      "Responsive layout tuned for large-format visuals and case studies.",
    ],
    result:
      "A brand-led studio site that communicates full-service design and builds client trust.",
    overview:
      "An architecture studio needed a site that read as considered as their buildings. Rebuilt section by section around their actual projects, not a template gallery.",
  },
  {
    slug: "shape-up",
    title: "Shape Up by Linda",
    status: "coming-soon",
    image: image88,
    context: "Women's fitness studio",
    summary:
      "Studio experience for women-only training — diverse classes, sports programs, and a motivating brand presence.",
    goal: "Help members discover class types, understand the studio's focus, and prepare for seamless booking.",
    build:
      "An energetic marketing site with class categories, studio story, and scheduling-ready structure.",
    work: [
      "Women-focused brand tone and visual identity on the web.",
      "Class and sport category pages for varied training offerings.",
      "Mobile-first layout built for schedules and future booking flows.",
    ],
    result:
      "In active development — publishing soon.",
    overview:
      "Women's fitness studio — varied classes and sports in one clear digital home.",
  },
  {
    slug: "healthy-mama",
    title: "Healthy Mama",
    status: "coming-soon",
    image: imageHealthyMama,
    context: "Women's postpartum wellness platform",
    summary:
      "A platform for every mother — postpartum assessments, trusted guidance, and curated books to support real lifestyle change.",
    goal: "Give women a structured way to understand postpartum health and access personalized tips and resources.",
    build:
      "A member-oriented platform with assessment flows, educational content, and recommended reading paths.",
    work: [
      "Assessment UX tailored to postpartum wellness checkpoints.",
      "Advice and content library architecture for ongoing support.",
      "Book and resource recommendations aligned to each user's journey.",
    ],
    result:
      "In active development — publishing soon.",
    overview:
      "Postpartum assessments, guidance, and curated resources — built for every mother.",
  },
  {
    slug: "angela-maria",
    title: "Angela-Maria",
    status: "coming-soon",
    image: imageAngela,
    context: "Yoga, gatherings, and The Art of Stillness",
    summary:
      "A quiet personal site for Angela-Maria — in-person gatherings, online practice, and handmade pieces — where the next step is a conversation.",
    goal: "Make three ways of meeting her work obvious: a workshop in the room, a session online, or a piece for a quiet corner. Then let the visitor ask.",
    build:
      "One editorial site for the practice and the atelier. Workshops, online courses, and 1:1 sessions sit beside The Art of Stillness. There is no cart and no checkout — price, availability, and details are confirmed together.",
    work: [
      "Set the paths in plain sight: in-person gatherings (yoga, cacao ceremony, women's circles), online courses at a personal pace, and 1:1 sessions.",
      "Shaped the shop as an atelier — materials, dimensions, and care — with price on request.",
      "Pointed every inquiry to a message that matches the context: a workshop, a course, or a piece.",
    ],
    result:
      "In preparation for a full launch with Angela-Maria. The site can be previewed while workshop logistics and some piece prices are still being set with her.",
    overview:
      "Movement and handmade work in one quiet place. You read, then you write — nothing is added to a cart.",
  },
  {
    slug: "nanas-biets",
    title: "Nana's Biets",
    url: "https://cheffarahammar.com",
    image: image8,
    galleryTitle: "Mobile experience",
    galleryDescription:
      "Key flows across product, cart, and checkout — designed for conversion on small screens.",
    gallery: [
      {
        src: nanasUiChicken,
        alt: "Nana's Biets — Dumplings Chicken product page on mobile",
        label: "Product · Dumplings Chicken",
      },
      {
        src: nanasUiDates,
        alt: "Nana's Biets — Date balls product page with size options",
        label: "Product · Date balls",
      },
      {
        src: nanasUiMeat,
        alt: "Nana's Biets — Dumplings Meat product detail on mobile",
        label: "Product · Dumplings Meat",
      },
      {
        src: nanasUiCart,
        alt: "Nana's Biets — shopping cart interface",
        label: "Cart",
      },
      {
        src: nanasUiCheckout,
        alt: "Nana's Biets — checkout and order summary",
        label: "Checkout",
      },
    ],
    context: "Premium bakery & chef brand store",
    summary:
      "E-commerce for Chef Farah Ammar — premium, indulgent products with a luxury food-brand feel.",
    goal: "Launch a distinctive storefront that matches premium positioning and supports online orders.",
    build:
      "A product-focused shop with rich imagery, clear categories, and commerce-ready checkout structure.",
    work: [
      "Brand storytelling around Chef Farah Ammar and her product line.",
      "Product showcase and catalog UX for premium treats.",
      "Mobile commerce layout optimized for discovery and conversion.",
    ],
    result:
      "A premium storefront that matches Chef Farah Ammar's brand and supports online orders.",
    overview:
      "Chef Farah Ammar was taking orders over Instagram DMs. Built a dedicated store with a real ordering flow for her dumplings, date balls, and sauces.",
  },
  {
    slug: "darna",
    title: "DARNA",
    url: "https://darna-wine.vercel.app/",
    image: imageDarna,
    context: "Restaurant · Lounge · Catering — venue booking platform",
    summary:
      "A booking platform for one venue that unites dining, lounge evenings, and catering — guests choose the experience first, then reserve with ease.",
    goal: "Replace a simple contact form with a full booking journey — from experience selection to confirmation — while the team manages tables and reservations in real time.",
    build:
      "Guest-facing flows for restaurant tables, lounge nights, and catering events, paired with a live operations view for the venue team through to reception.",
    work: [
      "Experience-first booking paths for Restaurant, Lounge, and Catering.",
      "Real-time reservation and table management for the venue team.",
      "End-to-end journey from choice through confirmation, tuned for a polished guest arrival.",
    ],
    result:
      "A public site is available, with separate paths for the restaurant, lounge, and catering.",
    overview:
      "Smarter venue booking — not just a contact form, but a complete experience from selection to confirmation.",
  },
  {
    slug: "wolve-store",
    title: "Wolve Store",
    status: "coming-soon",
    image: imageWolveStore,
    context: "Phones & original accessories e-commerce",
    summary:
      "An e-commerce store for phones and original accessories — a clear, fast shopping experience from first glance to order completion.",
    goal: "Make it easy for customers to find a device or accessory by category and brand, explore products, save favorites, and check out without friction.",
    build:
      "A premium storefront with browse and filter flows, product detail pages, cart and wishlist, and a mobile-first checkout path.",
    work: [
      "Category and brand-based browsing with clear product discovery.",
      "Product details, cart, and wishlist for a smooth purchase journey.",
      "Elegant, mobile-ready storefront UI tuned for speed and clarity.",
    ],
    result: "In active development — publishing soon.",
    overview:
      "Phones and accessories e-commerce focused on a smooth buy flow — browse, filter, product details, and cart in a polished mobile-friendly UI.",
  },
  {
    slug: "bashar-hroub",
    title: "Bashar Hroub",
    status: "coming-soon",
    image: imageBasharHroub,
    context: "Contemporary artist portfolio",
    summary:
      "A night-black gallery experience for Bashar Hroub — animated typography, artwork detail pages, and a commission inquiry flow.",
    goal: "Give the artist's work a quiet, cinematic stage online — easy to explore pieces, open details, and start a commission conversation.",
    build:
      "A React + Vite portfolio with Framer Motion, a night-black gallery UI, artwork detail routes, and a commission inquiry path.",
    work: [
      "Night-black gallery grid with refined typography and motion.",
      "Artwork detail pages for deeper viewing of each piece.",
      "Commission inquiry flow for collectors and collaborators.",
    ],
    result: "In active development — publishing soon.",
    overview:
      "Contemporary artist portfolio — gallery, motion, and commission inquiry, built with React, Vite, and Framer Motion.",
  },
  {
    slug: "veyro",
    title: "VÉYRO",
    status: "concept",
    lede: "FORM. WITHOUT NOISE.",
    context: "Contemporary Fashion — Brand Concept",
    summary:
      "A study in modern fashion, visual restraint, and editorial expression.",
    goal: "VÉYRO explores a contemporary fashion identity built on clarity, confident composition, and visual restraint. It is a way of looking — a concept, not a house with a history.",
    build:
      "The direction is monochrome, editorial, and spare. Photography leads. Type sits in the space it leaves. A digital presentation would follow the same rules: a homepage that feels like a campaign, collections found without noise, and a product page where the garment is the page.",
    work: [
      "Monochromatic contrast, held to a few tones.",
      "Editorial typography — widely tracked, never decorative.",
      "Fashion-led photography with room around the figure.",
      "Negative space treated as part of the composition.",
      "Interactions kept minimal and precise.",
    ],
    result:
      "A concept for how a fashion identity can appear online without raising its voice. No campaign has been published, and no shop is claimed as live.",
    overview:
      "A study in modern fashion, visual restraint, and editorial expression.",
  },
  {
    slug: "sam-skin",
    title: "SAM SKIN",
    status: "concept",
    lede: "THE ART OF SKIN.",
    url: "https://samskin.vercel.app/",
    image: imageSamSkin,
    context: "Skincare — Brand Concept",
    summary:
      "A quiet gallery of four pieces, and one short morning ritual.",
    goal: "SAM SKIN is a display concept for a contemporary care house — not a real brand, and not a crowded shop. Skin is shaped by attention, not corrected. The site holds four pieces inside one simple routine.",
    build:
      "An editorial walk: a campaign opening, the four objects, a short philosophy, an interactive ritual, and a closing image. A bag and a product view stay quiet. Nothing asks the visitor to hurry.",
    work: [
      "Four pieces, one sequence: Pure Form to cleanse, Dew Elixir to hydrate, Velvet Skin to moisturize, Solar Veil to protect.",
      "A morning suggestion, not a medical protocol.",
      "Philosophy set against correction — skin deserves to be understood.",
      "A collection gallery with room around each piece.",
    ],
    result:
      "A viewable concept. No house, no clients, and no claim about skin. The site is there to show the idea.",
    overview:
      "A quiet gallery of four pieces, and one short morning ritual.",
  },
];

/** Public portfolio order. Archived: VÉYRO, Wolve Store, Shape Up, Bashar Hroub.
 * Temporarily hidden until launch: Healthy Mama, Angela-Maria.
 * Re-add a slug here to restore its public case study and listing. */
const publicProjectSlugs = [
  "seham-latino",
  "omino",
  "od-architects",
  "nawal-omar-yoga",
  "99cafe",
  "interior-landscape-elegance",
  "darna",
  "nanas-biets",
  "sam-skin",
] as const;

export const projects: Project[] = publicProjectSlugs.map((slug) => {
  const project = projectArchive.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing public portfolio project: ${slug}`);
  return project;
});
