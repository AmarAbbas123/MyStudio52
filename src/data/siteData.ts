import generatedData from "./generatedData.json";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  icon: "frame" | "chart-line" | "picture-in-picture";
  title: string;
  description: string;
  image: string;
  features: string[];
  link: string;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  profilePhotoUrl: string;
  relativePublishTimeDescription: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export interface ArtForSaleItem {
  id: string;
  title: string;
  details: string;
  image: string;
  tag: string;
}

export const SITE_INFO = {
  name: "Mystudio52",
  shortLocation: "Arbroath, United Kingdom",
  tagline: "Bespoke picture framing, based in Arbroath, United Kingdom.",
  phone: "+44 7531 906141",
  phoneDashed: "+44 7531 906141",
  phoneHref: "+447531906141",
  altPhone: "+44 7531 906141",
  email: "dnkirk01@gmail.com",
  address: "12 Princes St, Arbroath, United Kingdom",
  addressShort: "12 Princes St, Arbroath, United Kingdom",
  addressNote: "Mon 10am–2pm · Tue–Sat 10am–6pm",
  mapQuery: "12 Princes St, Arbroath, United Kingdom",
  logoUrl: "/images/mystudio52-logo.png",
  logoSmallUrl: "/images/mystudio52-logo.png",
  heroImageUrl:
    "https://mystudio52.com/wp-content/uploads/2024/08/455716783_1098679788407377_1855168800942141422_n.jpg",
  whyChooseUsImageUrl:
    "https://mystudio52.com/wp-content/uploads/2024/08/122168327_3689005184457113_4030906886606073161_n.jpg",
  galleryHeroImageUrl:
    "https://mystudio52.com/wp-content/uploads/2024/08/117672262_3456541361036831_3410074664148916019_n.jpg",
  facebookUrl: "https://www.facebook.com/mystudio52/",
  instagramUrl: "https://www.instagram.com/mystudio52/",
  copyrightYear: 2026,
};

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/our-work" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact" },
  { label: "Services", href: "/services" },
];

export const FOOTER_SEO_LINKS: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  {
    label: "Custom Framing in Newcastle Upon Tyne",
    href: "/custom-framing-in-newcastle-upon-tyne",
  },
  {
    label: "Art Mounting in Newcastle Upon Tyne",
    href: "/art-mounting-in-newcastle-upon-tyne",
  },
  {
    label: "Canvas Stretching in Newcastle Upon Tyne",
    href: "/canvas-stretching-in-newcastle-upon-tyne",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "traditional-contemporary-framing",
    number: "01",
    icon: "frame",
    title: "Traditional & Contemporary Framing",
    description:
      "Whether you prefer a classic or modern look, our expert framers excel in both traditional and contemporary framing techniques, ensuring your artwork is elegantly presented in a style that suits your taste.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/122168327_3689005184457113_4030906886606073161_n.jpg",
    features: [
      "Classic and modern moulding styles",
      "Photographs, posters & original paintings",
      "Needlework & football memorabilia framing",
      "Tailored advice for every piece",
    ],
    link: "/services",
  },
  {
    id: "mount-board-cutting",
    number: "02",
    icon: "chart-line",
    title: "Mount Board Cutting",
    description:
      "With precision mount board cutting, we create flawless borders that not only enhance your artwork but also offer protection, keeping your cherished pieces safe for years to come.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/117672262_3456541361036831_3410074664148916019_n.jpg",
    features: [
      "Precision bevel-cut window mounts",
      "100% acid-free conservation boards",
      "Protects artwork for generations",
      "Museum-standard presentation",
    ],
    link: "/services",
  },
  {
    id: "canvas-stretched",
    number: "03",
    icon: "picture-in-picture",
    title: "Canvas Stretched",
    description:
      "Remember the canvas you bought several holidays ago and never got round to having it stretched — we have the solution. Experienced in stretching canvas up to 2 metres in length, and finishing off in a tray frame.",
    image:
      "https://mystudio52.com/wp-content/uploads/2026/01/photo.jpg",
    features: [
      "Stretched up to 2 metres in length",
      "Finished in bespoke tray frames",
      "Taut, gallery-ready canvas tension",
      "Ideal for original oils & holiday prints",
    ],
    link: "/services",
  },
  {
    id: "turnaround-advice",
    number: "04",
    icon: "frame",
    title: "Turnaround",
    description:
      "Operating a bespoke framing service, our turnaround times for your framing requirements vary depending on product being in stock. We endeavour to offer a first-class service — quality will never be compromised.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-02-at-4.32.53-PM.jpeg",
    features: [
      "In-person project & condition assessment",
      "Stock-matched bespoke lead times",
      "First-class craftsmanship guaranteed",
      "Direct communication throughout",
    ],
    link: "/services",
  },
  {
    id: "bespoke-memorabilia",
    number: "05",
    icon: "chart-line",
    title: "Bespoke Memorabilia & Art",
    description:
      "At Mystudio52, we offer bespoke solutions in framing all types of art, including photographs, posters, original canvas oil paintings, needlework and football memorabilia with the utmost care.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/444125785_18353526334096004_6254361298334012795_n.jpg",
    features: [
      "Football shirts & sporting memorabilia",
      "Textiles & delicate needlework",
      "Custom shadow boxes & contours",
      "Conservation-grade protection",
    ],
    link: "/services",
  },
];

export const HERO_TRUST_AVATARS = [
  {
    name: "Framed Artwork 1",
    url: "https://mystudio52.com/wp-content/uploads/2024/08/122168327_3689005184457113_4030906886606073161_n.jpg",
  },
  {
    name: "Framed Artwork 2",
    url: "https://mystudio52.com/wp-content/uploads/2024/08/117672262_3456541361036831_3410074664148916019_n.jpg",
  },
  {
    name: "Framed Artwork 3",
    url: "https://mystudio52.com/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-02-at-4.32.53-PM.jpeg",
  },
  {
    name: "Framed Artwork 4",
    url: "https://mystudio52.com/wp-content/uploads/2024/08/444125785_18353526334096004_6254361298334012795_n.jpg",
  },
];

export const ART_FOR_SALE: ArtForSaleItem[] = [
  {
    id: "sophie-tea-nude",
    title: "Sophie Tea Art — Original Nude",
    details:
      "Oil on canvas, tray mounted. Letter of authenticity attached. Measures 45 × 35 cm.",
    image: "https://mystudio52.com/wp-content/uploads/2026/01/photo.jpg",
    tag: "Oil on Canvas · Tray Mounted",
  },
  {
    id: "gh-jalland-single",
    title: "G H Jalland circa 1900 — Humours of the Chase",
    details:
      "Presented in original frames and wooden mount. Call for pricing and dimensions.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/444125785_18353526334096004_6254361298334012795_n.jpg",
    tag: "Circa 1900 · Original Frame",
  },
  {
    id: "luskintyre-jay-nottingham",
    title: "Luskintyre — Jay Nottingham",
    details:
      "Limited edition signed copy, mounted and framed in high-quality black contoured moulding.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/08/431097013_18342677701096004_348311783238399567_n.jpg",
    tag: "Signed Limited Edition",
  },
  {
    id: "gh-jallard-chromolithographs",
    title: "G H Jallard circa 1900 — Humours of the Chase (×4)",
    details:
      "Set of 4 chromolithographs with faux wooden mount and original oak frames.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-23-at-16.27.56-3.jpeg",
    tag: "Set of 4 · Original Oak Frames",
  },
  {
    id: "s-tushingham-etchings",
    title: "S Tushingham circa 1920 — Drypoint Etchings (×4)",
    details:
      "Set of 4 original circa 1920 drypoint etchings, conserved and framed.",
    image:
      "https://mystudio52.com/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-23-at-16.33.35.jpeg",
    tag: "Set of 4 · Drypoint Etchings",
  },
  {
    id: "bespoke-studio-collection",
    title: "Framed Photographs & Prints Collection",
    details:
      "Local delivery and collection within a 30-mile radius, or worldwide via UPS and FedEx.",
    image:
      "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.36-PM.jpeg",
    tag: "Worldwide Shipping · UPS & FedEx",
  },
];

export const REVIEWS: ReviewItem[] = generatedData.reviews as ReviewItem[];
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "mystudio52-work-01",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.36-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 1",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-02",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.36-PM-1.jpeg",
    alt: "Mystudio52 bespoke framed artwork 2",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-03",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.35-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 3",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-04",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.35-PM-2.jpeg",
    alt: "Mystudio52 bespoke framed artwork 4",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-05",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.35-PM-1.jpeg",
    alt: "Mystudio52 bespoke framed artwork 5",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-06",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.34-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 6",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-07",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.34-PM-1.jpeg",
    alt: "Mystudio52 bespoke framed artwork 7",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-08",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.33-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 8",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-09",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.33-PM-1.jpeg",
    alt: "Mystudio52 bespoke framed artwork 9",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-10",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.32-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 10",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-11",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.32-PM-1.jpeg",
    alt: "Mystudio52 bespoke framed artwork 11",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-12",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.31-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 12",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-13",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.31-PM-1.jpeg",
    alt: "Mystudio52 bespoke framed artwork 13",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-14",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.30-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 14",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-15",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.30-PM-1.jpeg",
    alt: "Mystudio52 bespoke framed artwork 15",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
  {
    id: "mystudio52-work-16",
    src: "https://mystudio52.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-24-at-8.55.37-PM.jpeg",
    alt: "Mystudio52 bespoke framed artwork 16",
    caption: "Bespoke Picture Framing — Mystudio52",
    category: "Our Work",
  },
];
export const SEO_PAGES = generatedData.seoPages;
