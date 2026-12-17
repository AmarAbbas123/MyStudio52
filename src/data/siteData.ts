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
  whatsappUrl: "https://wa.me/447531906141",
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
  { label: "About Us", href: "/about-us" },
  { label: "Frames & Mirrors", href: "/frames-mirror" },
  { label: "Our Work", href: "/our-work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SEO_LINKS: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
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
    link: "/services/traditional-contemporary-framing",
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
    link: "/services/mount-board-cutting",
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
    link: "/services/canvas-stretched",
  },
  {
    id: "turnaround",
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
    link: "/services/turnaround",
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
    link: "/services/bespoke-memorabilia-and-art",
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

export interface ServiceDetailSpec {
  number: string;
  title: string;
  description: string;
}

export interface ServiceDetailFaq {
  question: string;
  answer: string;
}

export interface ServiceDetailData {
  slug: string;
  serviceId: string;
  eyebrow: string;
  promiseText: string;
  splitHeading: string;
  paragraphs: string[];
  stats: Array<{ value: string; label: string }>;
  optionsEyebrow: string;
  optionsHeading: string;
  specs: ServiceDetailSpec[];
  faqs: ServiceDetailFaq[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetailData> = {
  "traditional-contemporary-framing": {
    slug: "traditional-contemporary-framing",
    serviceId: "traditional-contemporary-framing",
    eyebrow: "Classic & Modern Bespoke Mouldings",
    promiseText: "Hand-finished & manufactured mouldings crafted to museum standards.",
    splitHeading: "Crafted for Classic Interiors & Modern Spaces",
    paragraphs: [
      "Whether you prefer a classic or modern look, our expert framers excel in both traditional and contemporary framing techniques, ensuring your artwork is elegantly presented in a style that suits your taste.",
      "From raw wood mouldings in oak, ash and walnut to custom-painted frames in any colour combination, stained timber finishes, hand-finished gesso and gilded mouldings, pre-finished gold, white gold and silver frames, and sleek contemporary contours — every frame is built to size at our Arbroath workshop.",
      "We also offer a full selection of glazing including standard glass, low reflection glass, UV blocking glass, and archival acrylic to safeguard your piece in bright rooms or gallery settings.",
    ],
    stats: [
      { value: "8+ Yrs", label: "Framing experience" },
      { value: "Custom", label: "Raw, stained & painted" },
      { value: "Museum", label: "Conservation glazing" },
    ],
    optionsEyebrow: "Frame Finishes & Glazing",
    optionsHeading: "Moulding & Protection Options",
    specs: [
      {
        number: "01",
        title: "Raw Wood & Stained Mouldings",
        description:
          "Timeless oak, ash, walnut, and solid timber mouldings finished natural or stained in rich shades to complement paintings, etchings, and photography.",
      },
      {
        number: "02",
        title: "Painted, Gilded & Contoured",
        description:
          "Bespoke painted frames in custom colour combinations alongside hand-finished gesso, gilded gold, white gold, and silver profiles.",
      },
      {
        number: "03",
        title: "Glazing & Conservation Backings",
        description:
          "Choice of standard float glass, low-reflection glass, UV-filtering glass, or museum acrylic paired with acid-free backing boards.",
      },
    ],
    faqs: [
      {
        question: "What moulding styles can I choose from at Mystudio52?",
        answer:
          "We carry raw wood timbers (including oak, ash, and walnut), stained finishes, custom painted frames in any colour combination, pre-finished gold/silver profiles, hand-finished gilded mouldings, and canvas tray frames.",
      },
      {
        question: "Can you frame mirrors as well as artwork and photography?",
        answer:
          "Yes — you can bring in your own mirror or we can supply one crafted to your exact dimensions, with or without bevelled edges, framed to suit your interior.",
      },
      {
        question: "Which glass should I pick for bright walls or valuable prints?",
        answer:
          "During your in-person consultation at 12 Princes St, we demonstrate standard glass, low reflection glass, UV blocking glass, and acrylic so you can compare clarity and fade protection firsthand.",
      },
    ],
  },
  "mount-board-cutting": {
    slug: "mount-board-cutting",
    serviceId: "mount-board-cutting",
    eyebrow: "Precision Acid-Free Archival Borders",
    promiseText: "100% acid-free conservation boards cut to millimetre accuracy.",
    splitHeading: "Precision Mount Cutting That Protects & Elevates",
    paragraphs: [
      "With precision mount board cutting, we create flawless borders that not only enhance your artwork but also offer vital physical and chemical protection, keeping your cherished pieces safe for years to come.",
      "Every mount board we use is acid-free to conservation and museum standards, preventing the yellowing, acid burn, and discolouration caused by ordinary pulp mounts over time.",
      "Beyond visual proportion, a correctly cut window mount creates an essential air gap between delicate artwork or photographic emulsion and the glass surface inside your frame.",
    ],
    stats: [
      { value: "100%", label: "Acid-free boards" },
      { value: "45°", label: "Clean bevel apertures" },
      { value: "Archival", label: "Museum-grade core" },
    ],
    optionsEyebrow: "Conservation & Design",
    optionsHeading: "Mount Cutting Specifications",
    specs: [
      {
        number: "01",
        title: "Single & Multi-Aperture Layouts",
        description:
          "Bespoke single-window borders or multi-opening mounts for sets of photographs, certificates, programmes, and collector series.",
      },
      {
        number: "02",
        title: "Conservation & Museum Boards",
        description:
          "All mount boards are acid-free to protect fine art, charcoal drawings, watercolours, and vintage prints against long-term ageing.",
      },
      {
        number: "03",
        title: "Reversible Mounting Techniques",
        description:
          "Acid-free hinges and archival corner pockets keep your artwork flat and secure without permanent adhesives damaging the original paper.",
      },
    ],
    faqs: [
      {
        question: "Why does acid-free mount board matter?",
        answer:
          "Standard wood-pulp mount boards release lignins and acids over time that stain or embrittle paper artwork. Conservation and museum acid-free boards remain chemically stable for decades.",
      },
      {
        question: "Can I order replacement mounts for an existing frame?",
        answer:
          "Yes — bring your frame and artwork to our Arbroath workshop and we can custom-cut a fresh acid-free mount board to fit your exact outer frame and image window size.",
      },
      {
        question: "Do mounts prevent artwork from sticking to the glass?",
        answer:
          "Yes. The thickness of the mount separates the artwork from direct contact with the glass, helping prevent moisture condensation or ink transfer.",
      },
    ],
  },
  "canvas-stretched": {
    slug: "canvas-stretched",
    serviceId: "canvas-stretched",
    eyebrow: "Up to 2 Metres · Stretcher Bars & Tray Frames",
    promiseText: "Experienced stretching canvases up to 2 metres in length with tray frame finishes.",
    splitHeading: "From Rolled Travel Canvas to Gallery Statement Piece",
    paragraphs: [
      "Remember the canvas you bought several holidays ago and never got round to having it stretched — we have the solution. We are experienced in stretching canvas up to 2 metres in length and finishing it off cleanly in a bespoke tray frame.",
      "Using rigid, kiln-dried timber stretcher bars, we tension original oils, acrylics, and canvas prints evenly across all four edges so the surface stays drum-tight without warping or rippling.",
      "Finish your stretched canvas cleanly with wrapped gallery edges or elevate it inside a floating tray frame in your choice of stained wood, painted finish, or gilded moulding.",
    ],
    stats: [
      { value: "Up to 2m", label: "Maximum canvas length" },
      { value: "Kiln-Dried", label: "Warping-resistant bars" },
      { value: "Tray Frame", label: "Floating finish option" },
    ],
    optionsEyebrow: "Stretching & Finishing",
    optionsHeading: "Canvas Preparation & Tray Framing",
    specs: [
      {
        number: "01",
        title: "Heavy-Duty Stretcher Framing",
        description:
          "Precision-mitred wooden stretcher bars with corner tension wedges, built for rolled holiday canvases and oversized pieces up to 2 metres.",
      },
      {
        number: "02",
        title: "Floating Tray Frame Finish",
        description:
          "Give stretched oil paintings and contemporary prints a crisp shadow-gap border using painted, stained timber, or raw wood tray frames.",
      },
      {
        number: "03",
        title: "Careful Handling of Original Paint",
        description:
          "Every canvas is assessed for paint flexibility and border margin before stretching to safeguard delicate impasto and brushwork.",
      },
    ],
    faqs: [
      {
        question: "How large a canvas can Mystudio52 stretch?",
        answer:
          "We are experienced in stretching canvases up to 2 metres in length using braced kiln-dried stretcher frames that resist twisting.",
      },
      {
        question: "What if my rolled holiday canvas has very narrow spare margins?",
        answer:
          "Bring it in for us to inspect — depending on the painted edge allowance, we can stretch to preserve the image face and pair it with a slim tray frame to conceal the stapled sides cleanly.",
      },
      {
        question: "Should stretched canvases have glass over them?",
        answer:
          "Oil and acrylic canvases are usually displayed unglazed inside a tray frame so the surface can breathe and show texture without glare.",
      },
    ],
  },
  "turnaround": {
    slug: "turnaround",
    serviceId: "turnaround",
    eyebrow: "In-Person Assessment · Uncompromised Quality",
    promiseText: "We endeavour to offer a first-class service — quality will never be compromised.",
    splitHeading: "Dedicated Lead Times Built Around Real Craftsmanship",
    paragraphs: [
      "Operating a bespoke framing service, our turnaround times for your framing requirements vary depending on product and moulding being in stock. We endeavour to offer a first-class service — quality will never be compromised.",
      "Due to the diversity of artwork, memorabilia, and framing materials, we believe in assessing each project in the flesh at our Arbroath workshop so that its condition, structural needs, and exact dimensions can be inspected before quoting a firm price and timescale.",
      "If your project uses a moulding, mount board, and glazing held in workshop stock, turnaround is straightforward; specialty hand-finished mouldings or conservation glazing are ordered promptly with clear updates.",
    ],
    stats: [
      { value: "In-Shop", label: "Condition assessment" },
      { value: "Stock-Led", label: "Transparent lead times" },
      { value: "1st Class", label: "Zero compromise" },
    ],
    optionsEyebrow: "Process & Timing",
    optionsHeading: "How Your Framing Order Progresses",
    specs: [
      {
        number: "01",
        title: "In-Person Assessment & Quote",
        description:
          "Bring your piece to 12 Princes St during opening hours so we can evaluate condition, advise on conservation materials, and confirm stock availability.",
      },
      {
        number: "02",
        title: "Material Ordering & Workshop Build",
        description:
          "Once ordered (payment taken with orders), your frame is cut, joined, mounted with acid-free boards, and glazed by our experienced framers.",
      },
      {
        number: "03",
        title: "Collection or Local & Global Delivery",
        description:
          "We notify you as soon as your finished piece passes inspection — collect in Arbroath or arrange 30-mile local delivery or UPS/FedEx shipping.",
      },
    ],
    faqs: [
      {
        question: "Why can you not always quote a fixed price or timescale over the phone?",
        answer:
          "Because every artwork and frame combination varies in condition, fragility, moulding stock, and glazing requirements, seeing your piece in person guarantees an accurate assessment and price.",
      },
      {
        question: "What are your workshop opening hours for dropping off work?",
        answer:
          "We are open Monday 10am – 2pm and Tuesday – Saturday 10am – 6pm at 12 Princes St, Arbroath, United Kingdom.",
      },
      {
        question: "What are your payment terms for bespoke orders?",
        answer:
          "Payment is taken when bespoke framing orders are placed so your mouldings, mount boards, and glazing can be allocated immediately.",
      },
    ],
  },
  "bespoke-memorabilia-and-art": {
    slug: "bespoke-memorabilia-and-art",
    serviceId: "bespoke-memorabilia",
    eyebrow: "Shirts, Needlework, Oils & Collectibles",
    promiseText: "Every cherished artwork and item of memorabilia treated with the utmost care.",
    splitHeading: "Museum-Grade Presentation for Irreplaceable Pieces",
    paragraphs: [
      "At Mystudio52, we offer bespoke solutions in framing all types of art, including photographs, posters, original canvas oil paintings, needlework and football memorabilia. We treat every piece with the utmost care and attention it deserves.",
      "Delicate tapestries and cross-stitch needlework are tensioned carefully without irreversible glue, while signed football shirts, programmes, medals, and records are housed in deep-rebate box frames with crisp contoured openings.",
      "With over 8 years of bespoke experience, we balance visual storytelling with acid-free conservation boards and UV-protective glazing so treasured keepsakes remain vibrant for future generations.",
    ],
    stats: [
      { value: "Box Frames", label: "Deep 3D memorabilia" },
      { value: "Safe Mount", label: "Non-destructive fit" },
      { value: "30 Miles", label: "Local delivery radius" },
    ],
    optionsEyebrow: "Specialist Framing",
    optionsHeading: "What We Frame in Our Studio",
    specs: [
      {
        number: "01",
        title: "Football Shirts & Sporting Keepsakes",
        description:
          "Signed shirts, match programmes, scarves, and tickets arranged cleanly inside deep frames with bespoke acid-free mount windows.",
      },
      {
        number: "02",
        title: "Needlework, Cross-Stitch & Textiles",
        description:
          "Careful stretching and breathable conservation mounting that aligns woven grain lines and prevents fabric creasing or yellowing.",
      },
      {
        number: "03",
        title: "Originals, Prints & Guitars / Music Art",
        description:
          "From antique etchings and chromolithographs to signed sheet music, photography, and original oils — tailored to your wall space.",
      },
    ],
    faqs: [
      {
        question: "Will pins or tape damage my signed football shirt inside the frame?",
        answer:
          "No — we use conservation-friendly mounting methods designed to support folded or full-size garments safely without corrosive adhesives.",
      },
      {
        question: "Can you combine multiple photographs, tickets, or plaques in one memorabilia frame?",
        answer:
          "Yes — our multi-aperture mount cutting allows signed jerseys, match photos, programmes, and brass name plaques to sit together cleanly.",
      },
      {
        question: "Do you offer delivery for large framed artwork or memorabilia?",
        answer:
          "Yes — we offer delivery and collection within a 30-mile local radius of Arbroath, and ship worldwide via UPS and FedEx.",
      },
    ],
  },
};
