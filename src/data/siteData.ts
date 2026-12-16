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

export const SITE_INFO = {
  name: "Team Valley Picture Framing",
  shortLocation: "Newcastle Upon Tyne",
  tagline: "Picture Framing , based in Newcastle Upon Tyne .",
  phone: "01914913913",
  phoneDashed: "0191-4913913",
  altPhone: "07900426201",
  email: "info@teamvalleypictureframing.co.uk",
  address:
    "5/6 Douglas Court, Eleventh Avenue, Team Valley Trading Estate, Gateshead, NE11 0JY",
  addressShort: "5/6 Douglas Court, Eleventh Avenue,Team Valley Trading Estate, NE11 0JY",
  addressNote: "(Behind Sainsbury’s)",
  mapQuery:
    "5/6 Douglas Court, Eleventh Avenue,Team Valley Trading Estate, NE11 0JY",
  logoUrl:
    "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209417007908-8hy6xvfve6gy9vjqjuza6q-8209576281639-vagdq8ocsjdc2jdm34pvt-E7F84F66-2C1B-4E16-9A25-2A365BB7132C-cropped_1200x10000.webp?alt=media&token=655ba755-3242-477e-8296-d3403783bdd4",
  logoSmallUrl:
    "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209417007908-8hy6xvfve6gy9vjqjuza6q-8209576281639-vagdq8ocsjdc2jdm34pvt-E7F84F66-2C1B-4E16-9A25-2A365BB7132C-cropped_250x10000.webp?alt=media&token=655ba755-3242-477e-8296-d3403783bdd4",
  heroImageUrl:
    "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209574016997-y0tf0vnmxy8nye9u18f3c-9B97B04C-3D23-411D-9344-A60C8AE642EF_1200x10000.webp?alt=media&token=e5ca61ed-0a67-43ed-b5d3-d75c1a538218",
  whyChooseUsImageUrl:
    "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209574017002-tiyvzd01z5impf61uu7j6f-0E16362F-F751-48D3-BE01-D2FF9047BD75_1200x10000.webp?alt=media&token=a294882e-bc9e-4891-8eb7-661b0a4b277c",
  galleryHeroImageUrl:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  facebookUrl:
    "https://www.facebook.com/share/1DL1TQ81Mm/?mibextid=wwXIfr",
  instagramUrl:
    "https://www.instagram.com/teamvalleypictureframing?stkn=aHZpNHA4cWxnbXR4&utm_source=qr",
  copyrightYear: 2026,
};

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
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
    id: "custom-framing",
    number: "01",
    icon: "frame",
    title: "Custom Framing",
    description:
      "We create bespoke frames that match your personal style and the specific requirements of your artwork. Choose from an extensive range of materials and finishes.",
    image:
      "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209565853329-0ukd67ngvpwk9llonvx99-IMG-7217_1200x10000.webp?alt=media&token=f0ccd79f-7afa-47e6-a86e-9f0f6c0470a6",
    features: [
      "Customised to fit any artwork",
      "Variety of styles and materials",
      "Expert advice on design",
      "Precision craftsmanship",
    ],
    link: "/services",
  },
  {
    id: "art-mounting",
    number: "02",
    icon: "chart-line",
    title: "Art Mounting",
    description:
      "Securely mount your artwork for display without damaging its integrity. Our art mounting service ensures that your pieces remain intact and vibrant.",
    image:
      "https://images.unsplash.com/photo-1549925245-6a03760d291f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2MjgxMDR8MHwxfHNlYXJjaHwxfHxhcnQlMjBtb3VudGVkJTIwZGlzcGxheXxlbnwxfDB8fHwxNzkwNDI0NjAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    features: [
      "Protects artwork from wear",
      "Various mounting techniques available",
      "Acid-free materials used",
      "Enhances display quality",
    ],
    link: "/services",
  },
  {
    id: "canvas-stretching",
    number: "03",
    icon: "picture-in-picture",
    title: "Canvas Stretching",
    description:
      "Expertly stretch your canvas prints for a professional finish ready to hang. Our team ensures a taut, perfect fit with every piece.",
    image:
      "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209565853333-p5ca669x52wfwxmr8ibs-67D86F1C-2373-4DBB-8B6F-7EE6FD421435_1200x10000.webp?alt=media&token=5a3b6f36-20aa-43fe-94e2-5810e4f8154f",
    features: [
      "Professional stretching techniques",
      "Options for framing included",
      "Quality materials used",
      "Perfect for prints and original art",
    ],
    link: "/services",
  },
  {
    id: "ready-made-frames",
    number: "04",
    icon: "picture-in-picture",
    title: "Ready-Made Frames",
    description:
      "Choose from a selection of stylish, ready-made frames that suit a variety of artistic needs. Our frames save you time and come in various sizes.",
    image:
      "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209416906418-mfy14c2mcce1g7exrcwwwr-8209574017001-z0ozp3aslbrsyq1u2erft-1CD64129-4043-45D0-A25E-C810C8EA78D6-cropped_1200x10000.webp?alt=media&token=68a033ac-b5a3-4834-b9fa-069898bf7899",
    features: [
      "Multiple styles and sizes",
      "Cost-effective solution",
      "Instantly enhances art",
      "Available for immediate purchase",
    ],
    link: "/services",
  },
  {
    id: "matting-services",
    number: "05",
    icon: "picture-in-picture",
    title: "Matting Services",
    description:
      "Add depth and dimension to your artwork with our custom matting services. Choose colours and textures that complement your pieces beautifully.",
    image:
      "https://firebasestorage.googleapis.com/v0/b/websitesforfree-73cd4.appspot.com/o/ZwaZJpWbnaTzlY2i9UucV8ANkQz1%2FGqUDdshKUi2lWe9rZZWd%2F8209574016992-2mnmjuqvgpgc1euip2b4p-1EE75425-E399-4DD3-9AB6-5E63C57071E7_1200x10000.webp?alt=media&token=245b19c2-2038-4d35-aab1-e33458451eab",
    features: [
      "Wide range of mat colours",
      "Custom sizes for all frames",
      "Enhances visual appeal",
      "Protects artwork from damage",
    ],
    link: "/services",
  },
];

export const HERO_TRUST_AVATARS = [
  {
    name: "Michael",
    url: "https://lh3.googleusercontent.com/a/ACg8ocJdjMh4-pF85YU-4Qj715nOyDtVdxiF9x5FFt4fjQXSV_x1lw=s128-c0x00000000-cc-rp-mo",
  },
  {
    name: "Thomas Clark",
    url: "https://lh3.googleusercontent.com/a/ACg8ocIb-L3l2CafuGOhj39MA2WL30mWUfq4AdQdyIJuYmr-iJefdg=s128-c0x00000000-cc-rp-mo",
  },
  {
    name: "Paul Brennan",
    url: "https://lh3.googleusercontent.com/a-/ALV-UjUqHI1tbcfW-QBx9Mie3RLZg-umWA_1IppUsNZTRt6WOvX9uXB3=s128-c0x00000000-cc-rp-mo-ba4",
  },
  {
    name: "Jacquie Olsen",
    url: "https://lh3.googleusercontent.com/a/ACg8ocI1y1YCGo3RDkEXM2KOxohyZkSmVJeVz6jC_9Q-kYmsTi1YOA=s128-c0x00000000-cc-rp-mo-ba4",
  },
  {
    name: "David Pugh",
    url: "https://lh3.googleusercontent.com/a-/ALV-UjUJdhnBSYOPGyJDH3Tt_wveDbkbWFFzE73q8aVzC3g_JHsm3BdA=s128-c0x00000000-cc-rp-mo",
  },
];

export const REVIEWS: ReviewItem[] = generatedData.reviews as ReviewItem[];
export const GALLERY_ITEMS: GalleryItem[] =
  generatedData.galleryItems as GalleryItem[];
export const SEO_PAGES = generatedData.seoPages;
