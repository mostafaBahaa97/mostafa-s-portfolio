// ─────────────────────────────────────────────────────────────────────────────
// كل بيانات المشاريع في مكان واحد. لإضافة مشروع جديد: انسخ أي object وعدّله.
// ⚠️ حط لينك اللايف ديمو في `url` لكل مشروع (لو فاضي الزرار بيختفي تلقائيًا).
// ─────────────────────────────────────────────────────────────────────────────
export interface Project {
  slug: string;
  title: string;
  url: string;
  label: string;
  image: string;
  linkLabel?: string;
  hideSoloChip?: boolean;
  category: "Client Work" | "Team Project" | "Personal Project";
  emoji: string;
  color: string;
  solo: boolean;
  team?: string;
  featured?: boolean;
  tagline: string;
  desc: string;
  role: string;
  highlights: string[];
  tech: string[];
}

export const projects: Project[] = [
  {
    slug: "hazem-el-rayan-parliamentary-services-portal",
    title: "Hazem El-Rayan — Parliamentary Services Portal",
    url: "https://hazem-elrayan.com",
    label: "Client work · Built solo · In production",
    image: "/projects/hazem-el-rayan-parliamentary-services-portal.png",
    linkLabel: "View live site",
    hideSoloChip: true,
    category: "Client Work",
    emoji: "🌐",
    color: "#6c63ff",
    solo: true,
    featured: true,
    tagline: "A civic services portal for an Egyptian Member of Parliament.",
    desc: "A civic services portal for an Egyptian Member of Parliament. Citizens submit service requests, file complaints and follow their case status in real time. Staff manage everything from a full admin dashboard, with a public news feed alongside it. Arabic-first RTL interface, Django REST API and PostgreSQL behind a Next.js front end.",
    role: "Built solo: Next.js front end, Django REST API and PostgreSQL.",
    highlights: [
      "Citizens submit service requests and file complaints",
      "Real-time case status tracking",
      "Staff admin dashboard and public news feed",
      "Arabic-first RTL interface",
    ],
    tech: ["Next.js", "Django REST", "PostgreSQL", "RTL Arabic", "Admin dashboard"],
  },
  {
    slug: "erp-system",
    title: "ERP System",
    url: "https://demo-erp-lilac.vercel.app/", // TODO: حط لينك اللايف ديمو
    label: "Business Management (PWA)",
    image: "/projects/erp-system.png",
    category: "Client Work",
    emoji: "📊",
    color: "#3b82f6",
    solo: true,
    featured: true,
    tagline: "Arabic RTL ERP for small trading businesses — purchases, sales, stock, invoices and account statements.",
    desc: "An installable business-management app that replaces paper notebooks and scattered spreadsheets. It tracks suppliers, customers and products, records purchase and sales transactions, calculates real stock and actual profit (using average cost), prints invoices and produces full account statements. It keeps working on weak internet: anything saved while offline is queued on the device and synced automatically, with duplicate protection on the server.",
    role: "Full solo build: data model, UI modules, offline sync logic and Apps Script backend.",
    highlights: [
      "Dashboard with live KPIs: total purchases, sales, actual profit and low-stock alerts",
      "Six modules: dashboard, definitions, transactions, invoices, statements, finance",
      "Sales & purchase invoices with archive, reprint and cascade delete",
      "Supplier / customer / product statements including payments and old debts",
      "Installable PWA with service worker, dark mode, login and splash screen",
      "Offline-safe writes: local sync queue + unique request IDs + server write lock = no lost or duplicated records",
    ],
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "PWA", "Google Apps Script", "Google Sheets"],
  },
  {
    slug: "tasbeeh-app",
    title: "Tasbeeh App",
    url: "https://tasbeeh-app-coral.vercel.app/",
    label: "Client work · Built solo",
    image: "/projects/tasbeeh-app.png",
    category: "Client Work",
    emoji: "📿",
    color: "#43e97b",
    solo: true,
    tagline: "A minimal digital dhikr counter for daily Azkar.",
    desc: "A distraction-free counter for daily remembrances. Built solo for a client with a calm interface that makes counting Azkar simple on a phone.",
    role: "Solo build: idea, UI and deployment.",
    highlights: ["Daily Azkar with counters", "Minimal, distraction-free UI", "Fast solo build with vibe coding"],
    tech: ["React", "JavaScript", "CSS"],
  },
  {
    slug: "gallery-republic",
    title: "Gallery Republic",
    url: "https://demo-gallery-republic.vercel.app/", // TODO: حط لينك اللايف ديمو
    label: "E-Commerce + Admin Dashboard",
    image: "/projects/gallery-republic.png",
    category: "Client Work",
    emoji: "🏺",
    color: "#d4af37",
    solo: true,
    featured: true,
    tagline: "Online store for Pharaonic copper & silver-plated pieces, with a full order-management dashboard.",
    desc: "A complete e-commerce experience for an Egyptian brand selling Pharaonic-themed pieces (11 designs, each in pure copper or silver-plated finish). Customers build a cart, add optional laser engraving, and place an order in a few taps — while the owner manages orders, stock, discounts and promotions from a private dashboard. Google Sheets works as the database through a Google Apps Script API, so the client can see and edit everything in a tool they already know.",
    role: "Designed and built end to end: storefront, admin dashboard, Apps Script backend and deployment.",
    highlights: [
      "Cart with smart bundle discounts (rules are loaded live from the sheet, no redeploy needed)",
      "Laser-engraving option per piece — custom text or logo upload with live line editor",
      "Checkout with Egyptian phone validation, governorate/area picker and Google Maps location link",
      "Admin dashboard: login, orders & status flow, inventory, discounts, promo banner, analytics, printable shipping labels",
      "Anti-abuse protection: honeypot, per-device rate limit, request queue with automatic retry, server-side write lock",
      "Switchable themes (Pharaonic campaign / Classic) from a single config flag",
    ],
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Google Apps Script", "Google Sheets"],
  },
  {
    slug: "alexander-menu",
    title: "Alexander Restaurant Menu",
    url: "https://alexander-menu-silk.vercel.app/", // TODO: حط لينك اللايف ديمو
    label: "Digital Menu Website",
    image: "/projects/alexander-menu.png",
    category: "Client Work",
    emoji: "🍽️",
    color: "#D4AF37",
    solo: true,
    tagline: "Luxury dark-mode Arabic menu for an Alexandria restaurant — food, drinks, desserts and shisha.",
    desc: "A fast, mobile-first digital menu that customers open by scanning a QR code. The full RTL Arabic layout, black-and-gold branding and smooth animations give it the feel of a premium venue, while the whole menu lives in one data file so prices and items can be updated in minutes.",
    role: "UI design, front-end development, menu data entry and deployment.",
    highlights: [
      "Four sections (food, drinks, desserts, shisha) with 30+ categories and hundreds of items",
      "Sticky category tabs with smooth scroll and active-section tracking",
      "Item cards open animated modals with photos; “Top” and “New” badges",
      "Support for dual pricing (e.g. portion / kilo) and items without images",
      "Floating WhatsApp button, SEO metadata and Vercel Analytics",
    ],
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "RTL / Arabic"],
  },
  {
    slug: "wedding-invitation",
    title: "Digital Wedding Invitation",
    url: "https://rana-wedding.vercel.app/", // TODO: حط لينك اللايف ديمو
    label: "Completed project",
    image: "/projects/wedding-invitation.png",
    linkLabel: "View project",
    category: "Client Work",
    emoji: "💍",
    color: "#ff6584",
    solo: true,
    tagline: "A completed Arabic wedding invitation with venue map and a private guest-wishes inbox.",
    desc: "A shareable invitation link guests open on their phones. It starts with an animated intro and a “tap to open” screen that starts the wedding music, then shows the calendar, ceremony details, venue information with a map link, and a form where guests leave a congratulation message. The messages are stored in Google Sheets and read by the couple on a password-protected page.",
    role: "Design, front-end, secure API route and Google Sheets integration.",
    highlights: [
      "Animated loading screen, tap-to-open gate with background music, floating hearts",
      "Ceremony date and an auto-built month calendar",
      "One-tap “open location” button for the venue",
      "Guest wishes form → server API route → Google Sheet (secret key never exposed to the browser)",
      "Password-protected /messages page where the couple read all wishes",
    ],
    tech: ["Next.js 14", "React", "CSS Animations", "API Routes", "Google Apps Script"],
  },

  {
    slug: "movie-app",
    title: "Movie App",
    url: "https://movie-app-reactjs-beige.vercel.app/",
    label: "API-Powered App",
    image: "/projects/movie-app.png",
    category: "Team Project",
    emoji: "🎬",
    color: "#f7b731",
    solo: false,
    team: "Team Project",
    tagline: "Discover trending movies and series with ratings, banners and user comments.",
    desc: "A movie and series discovery app that pulls live data from a public movie API. Users browse trending titles, check ratings and banners, and read or leave comments, all inside a clean, responsive React interface.",
    role: "React UI, API integration and state management as part of the team.",
    highlights: [
      "Live movie & series data from an external API",
      "Ratings, banners and user comments",
      "Responsive layout for mobile and desktop",
      "Collaborative development",
    ],
    tech: ["React", "API Integration", "JavaScript", "CSS"],
  },
];
