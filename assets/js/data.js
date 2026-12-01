/* ==========================================================
   JM PRIME — Central content data
   Edit this file to change brand info, products, projects,
   services and navigation. No HTML changes needed.
   ========================================================== */

const SITE = {
  brand: "JM PRIME",
  tagline: "Digital Innovation Studio",
  description:
    "An independent digital innovation studio building digital products, online learning experiences and technology-driven solutions.",
  email: "hello@jmprime.example",
  // Paste your Formspree (or compatible) endpoint here.
  formEndpoint: "https://formspree.io/f/your-form-id",
  year: new Date().getFullYear(),
  marquee: [
    "Digital Products",
    "Online Courses",
    "Creative Technology",
    "Web Development",
    "UI/UX Design",
    "Digital Solutions"
  ],
  social: [
    { label: "Facebook", url: "https://facebook.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
    { label: "YouTube", url: "https://youtube.com/" },
    { label: "Instagram", url: "https://instagram.com/" }
  ]
};

const NAV = [
  { label: "Home", href: "index.html" },
  { label: "Products", href: "products.html" },
  { label: "Projects", href: "projects.html" },
  { label: "About", href: "about.html" },
  { label: "Contact", href: "contact.html" }
];

/* Products: every card on the site is generated from this array.
   url = external destination (opens in a new tab). */
const PRODUCTS = [
  {
    id: "001",
    title: "Complete WordPress Development",
    slug: "wordpress-development",
    description: "Build fast, custom WordPress sites from scratch to launch.",
    category: "Courses",
    image: "assets/images/products/wordpress.webp",
    imageAlt: "WordPress development course cover",
    price: "৳999",
    badge: "Featured",
    featured: true,
    published: true,
    url: "https://example.com/wordpress-development"
  },
  {
    id: "002",
    title: "Modern UI/UX Design Fundamentals",
    slug: "ui-ux-fundamentals",
    description: "Design clean, usable interfaces with a practical, repeatable workflow.",
    category: "Courses",
    image: "assets/images/products/ui-ux.webp",
    imageAlt: "UI/UX design course cover",
    price: "৳799",
    badge: "New",
    featured: true,
    published: true,
    url: "https://example.com/ui-ux-fundamentals"
  },
  {
    id: "003",
    title: "Responsive Landing Page Kit",
    slug: "landing-page-kit",
    description: "Production-ready HTML, CSS and JavaScript landing page templates.",
    category: "Templates",
    image: "assets/images/products/landing-kit.webp",
    imageAlt: "Landing page template kit preview",
    price: "৳499",
    badge: "",
    featured: false,
    published: true,
    url: "https://example.com/landing-page-kit"
  },
  {
    id: "004",
    title: "Restaurant Website Template",
    slug: "restaurant-template",
    description: "A premium, responsive template for food and hospitality businesses.",
    category: "Templates",
    image: "assets/images/products/restaurant-template.webp",
    imageAlt: "Restaurant website template preview",
    price: "৳1,299",
    badge: "",
    featured: false,
    published: true,
    url: "https://example.com/restaurant-template"
  },
  {
    id: "005",
    title: "Vanilla JavaScript Essentials",
    slug: "vanilla-js-essentials",
    description: "Master core JavaScript for interactive, framework-free front-end work.",
    category: "Courses",
    image: "assets/images/products/vanilla-js.webp",
    imageAlt: "Vanilla JavaScript course cover",
    price: "৳699",
    badge: "",
    featured: true,
    published: true,
    url: "https://example.com/vanilla-js-essentials"
  },
  {
    id: "006",
    title: "Brand Identity Asset Pack",
    slug: "brand-identity-pack",
    description: "Logo variations, colour systems and type guides for creative projects.",
    category: "Creative Assets",
    image: "assets/images/products/brand-pack.webp",
    imageAlt: "Brand identity asset pack preview",
    price: "৳599",
    badge: "",
    featured: true,
    published: true,
    url: "https://example.com/brand-identity-pack"
  },
  {
    id: "007",
    title: "Web Performance Checklist",
    slug: "performance-checklist",
    description: "A practical toolkit for faster, lighter and more accessible websites.",
    category: "Digital Tools",
    image: "assets/images/products/performance.webp",
    imageAlt: "Web performance checklist preview",
    price: "Free",
    badge: "",
    featured: false,
    published: true,
    url: "https://example.com/performance-checklist"
  },
  {
    id: "008",
    title: "Git & Deployment Workshop",
    slug: "git-deployment-workshop",
    description: "Version control and static deployment to Vercel, step by step.",
    category: "Courses",
    image: "assets/images/products/git-workshop.webp",
    imageAlt: "Git and deployment workshop cover",
    price: "৳599",
    badge: "",
    featured: false,
    published: true,
    url: "https://example.com/git-deployment-workshop"
  }
];

const PROJECTS = [
  {
    id: "p1",
    name: "Studio Portfolio Redesign",
    category: "Web Design",
    description: "A minimal editorial portfolio built around bold typography and restrained motion.",
    image: "assets/images/projects/portfolio-redesign.webp",
    imageAlt: "Studio portfolio redesign cover",
    url: "https://example.com/project-portfolio",
    published: true
  },
  {
    id: "p2",
    name: "Learning Platform Prototype",
    category: "Online Education",
    description: "An interactive course landing experience with progress-focused navigation.",
    image: "assets/images/projects/learning-prototype.webp",
    imageAlt: "Learning platform prototype cover",
    url: "https://example.com/project-learning",
    published: true
  },
  {
    id: "p3",
    name: "Brand Identity System",
    category: "Branding",
    description: "Colour, type and component guidelines for a growing creative brand.",
    image: "assets/images/projects/brand-system.webp",
    imageAlt: "Brand identity system cover",
    url: "",
    published: true
  }
];

const SERVICES = [
  {
    icon: "◆",
    title: "Website Development",
    description: "Fast, accessible, responsive websites built with clean, maintainable code."
  },
  {
    icon: "✦",
    title: "UI/UX Design",
    description: "Considered interfaces and user journeys that feel calm, clear and intentional."
  },
  {
    icon: "◎",
    title: "Digital Solutions",
    description: "Tailored digital products and tools that solve a specific problem well."
  },
  {
    icon: "⟡",
    title: "Technology Consulting",
    description: "Practical guidance on architecture, tooling and building for the long term."
  }
];
