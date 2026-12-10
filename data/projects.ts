
export type ProjectScreenshot = {
  src: string;
  title: string;
  alt: string;
  description: string;
};

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  year: string;
  tools: string[];
  accent: "cyan" | "violet" | "lime";
  visual: "dashboard" | "browser" | "api" | "brand" | "poster" | "social";
  placeholder?: boolean;
  overview: string;
  challenge: string;
  approach: string;
  outcome: string;
  highlights: string[];
  screenshots?: ProjectScreenshot[];
  liveUrl?: string;
  repositoryUrl?: string;
};

// ==========================================
// ENGINEERING PROJECTS
// ==========================================

export const engineeringProjects: PortfolioProject[] = [

  // ==========================================
  // PROJECT 01 - AI TRAFFIC PREDICTION
  // ==========================================

  {
    slug: "traffic-prediction",
    number: "01",
    title: "AI-Powered Traffic Prediction & Optimal Route System",
    category: "AI & Machine Learning",

    summary:
      "A full-stack intelligent traffic management and route-planning application combining machine learning, route optimization, live traffic information and weather data.",

    role: "Independent Project",
    year: "—",

    tools: [
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "XGBoost",
    ],

    accent: "cyan",
    visual: "dashboard",
    placeholder: false,

    overview:
      "This project focuses on developing an intelligent traffic prediction and optimal route-planning application. It combines machine learning, traffic information and weather data to support smarter navigation decisions through a unified web-based platform.",

    challenge:
      "Making smarter navigation decisions requires understanding changing traffic conditions and contextual information. The project addresses this challenge by bringing traffic forecasting and route-planning capabilities together in one application.",

    approach:
      "The application combines React.js for the frontend, FastAPI for backend services, PostgreSQL for data management and Python-based XGBoost for machine learning. The system brings traffic prediction, route optimization, live traffic information and weather data into a connected workflow.",

    outcome:
      "The project brings machine learning-based traffic forecasting, route planning and contextual traffic information into a single application. It demonstrates the integration of frontend development, backend services, database management and machine learning.",

    highlights: [
      "Machine learning-based traffic forecasting",
      "Optimal route planning",
      "Live traffic information integration",
      "Weather data integration",
      "React.js frontend development",
      "FastAPI backend integration",
      "PostgreSQL database management",
      "XGBoost prediction model",
    ],

    screenshots: [
      {
        src: "/projects/traffic-prediction/admin-dashboard.png",
        title: "01 / Admin Dashboard",
        alt: "AI traffic prediction system admin dashboard",
        description:
          "The main administrative dashboard of the traffic prediction platform.",
      },
      {
        src: "/projects/traffic-prediction/traffic-route-finder.png",
        title: "02 / Traffic Route Finder",
        alt: "AI-powered traffic route finder interface",
        description:
          "The route-finding interface for traffic-aware navigation.",
      },
      {
        src: "/projects/traffic-prediction/map-intelligence.png",
        title: "03 / Map Intelligence",
        alt: "Traffic prediction map intelligence interface",
        description:
          "A map-based view for presenting traffic and route information.",
      },
      {
        src: "/projects/traffic-prediction/route-history.png",
        title: "04 / Route History",
        alt: "Traffic route history interface",
        description:
          "The route history interface for reviewing previous navigation activity.",
      },
    ],
  },

  // ==========================================
  // PROJECT 02 - MANOB SEBAR JUBO DIPSHIKHA
  // ==========================================

  {
    slug: "organization-management",
    number: "02",
    title: "Manob Sebar Jubo Dipshikha",
    category: "Organization Management",

    summary:
      "A Firebase-powered organizational management application designed to simplify digital member management, payment tracking, donor records and administrative workflows.",

    role: "Independent Project",
    year: "—",

    tools: [
      "Firebase",
      "Cloud Firestore",
      "Firebase Authentication",
      "JavaScript",
      "Web Application",
    ],

    accent: "violet",
    visual: "dashboard",
    placeholder: false,

    overview:
      "Manob Sebar Jubo Dipshikha is an organizational management application designed to digitize important organizational records and administrative activities. The platform brings member information, payment tracking, donor records and organizational workflows together in one centralized system.",

    challenge:
      "Managing organizational members, payment information and donor records manually can make record keeping and administrative activities difficult. The project focuses on organizing these activities through a structured digital platform.",

    approach:
      "The application uses Firebase and Cloud Firestore to manage organizational information and support digital workflows. Firebase Authentication provides the authentication foundation, while JavaScript supports the application's interactive functionality and user-facing operations.",

    outcome:
      "The application brings digital member management, payment tracking, donor records and administrative workflows together. It also supports printable member identification cards and receipts, helping organize important organizational documentation.",

    highlights: [
      "Digital member management",
      "Member information management",
      "Payment tracking",
      "Donor record management",
      "Administrative workflows",
      "Firebase Authentication",
      "Cloud Firestore integration",
      "Printable member identification cards",
      "Printable payment receipts",
    ],
  },

  // ==========================================
  // PROJECT 03 - EDOC HEALTHCARE SYSTEM
  // ==========================================

  {
    slug: "edoc-doctor-appointment-management",
    number: "03",
    title: "eDoc - Doctor Appointment Management System",
    category: "Healthcare Application",

    summary:
      "A PHP and MySQL-based healthcare application with separate role-based interfaces for administrators, doctors and patients.",

    role: "Full-Stack Developer",
    year: "—",

    tools: [
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Role-Based Access",
    ],

    accent: "cyan",
    visual: "dashboard",
    placeholder: false,

    overview:
      "eDoc is a doctor appointment management system developed to organize healthcare workflows through a structured web application. It provides separate interfaces for administrators, doctors and patients, bringing appointment booking, doctor scheduling and patient management together in one platform.",

    challenge:
      "Managing doctor appointments and patient information requires coordination between different user roles. The system needed to organize these workflows while providing separate interfaces for administrators, doctors and patients.",

    approach:
      "The application was developed using PHP and MySQL as its backend and database technologies, with HTML5, CSS3 and JavaScript supporting the frontend. A role-based structure separates the workflows and interfaces of administrators, doctors and patients.",

    outcome:
      "The completed application brings together appointment booking, doctor scheduling, patient management and role-based interfaces in one healthcare management platform. The project demonstrates a full-stack implementation using PHP and MySQL.",

    highlights: [
      "Role-based access control",
      "Doctor appointment booking",
      "Doctor scheduling and management",
      "Patient management",
      "Dedicated administrator interface",
      "Separate doctor and patient interfaces",
    ],

    screenshots: [
      {
        title: "eDoc Homepage",
        src: "/projects/edoc/edoc-homepage.png",
        alt: "eDoc doctor appointment system homepage",
        description:
          "The main landing page of the eDoc healthcare application.",
      },
      {
        title: "Admin Dashboard",
        src: "/projects/edoc/admin-dashboard.png",
        alt: "eDoc administrator dashboard",
        description:
          "The administrator interface for managing the application.",
      },
      {
        title: "Doctor Dashboard",
        src: "/projects/edoc/doctor-dashboard.png",
        alt: "eDoc doctor dashboard",
        description:
          "The doctor interface for managing appointments and schedules.",
      },
      {
        title: "Patient Dashboard",
        src: "/projects/edoc/patient-dashboard.png",
        alt: "eDoc patient dashboard",
        description:
          "The patient interface for accessing appointment services.",
      },
    ],
  },
];

// ==========================================
// CREATIVE PROJECTS
// ==========================================

export const creativeProjects: PortfolioProject[] = [

  // ==========================================
  // PROJECT 01 - MORIVA
  // ==========================================

  {
    slug: "brand-identity-project",
    number: "01",
    title: "MORIVA - Specialty Coffee Brand Identity",
    category: "Branding",


role: "Self-Initiated Brand Identity Concept",
year: "—",
tools: [],
accent: "lime",
visual: "brand",
placeholder: false,


  
summary:
  "A self-initiated visual identity concept for a fictional specialty coffee brand, developed around a calm, nature-led direction and applied across packaging, stationery and digital mockups.",

overview:
  "MORIVA is a fictional specialty coffee brand created as a self-initiated portfolio concept. Its central idea, 'A Slower Kind of Coffee,' encourages people to slow down and appreciate the origin and character of each cup. The project translates this idea into a consistent visual identity for coffee enthusiasts who value specialty coffee, thoughtful presentation and a calm, premium experience.",

challenge:
  "The challenge was to create a premium and recognisable coffee identity without making it look overly formal, generic or decorative. The brand also needed a flexible design system that could work across different applications, including its primary logo, coffee packaging, stationery and social media, while maintaining a consistent visual character.",

approach:
  "The visual identity combines a distinctive serif wordmark with a minimal botanical emblem, giving MORIVA an elegant appearance and a subtle connection to nature. A carefully structured typography hierarchy keeps the brand name and product information clear and readable. The colour system uses Forest Green (#183F34) and Warm Cream (#F2EBDD) as its primary colours, supported by Terracotta (#C46B4A) and Charcoal (#292622). These elements are consistently applied across single-origin and roasted-coffee packaging concepts, stationery and social media mockups.",

outcome:
  "The result is a coordinated brand identity concept featuring a primary wordmark, botanical emblem, typography system and four-colour palette. The visual presentation demonstrates how the identity can be applied consistently across coffee packaging, stationery and digital communication. It includes different packaging concepts while maintaining a recognisable brand appearance. MORIVA is a fictional, self-initiated portfolio project, not a commissioned client project or a commercially launched brand.",

highlights: [
  "Primary MORIVA serif wordmark and botanical emblem",
  "Typography hierarchy for brand and product information",
  "Forest Green, Warm Cream, Terracotta and Charcoal colour palette",
  "Single-origin and roasted-coffee packaging concepts",
  "Coordinated stationery design mockups",
  "Social media visual identity and design mockups",
  "Consistent brand presentation across print and digital applications",
 ],
},

  // ==========================================
  // PROJECT 02 - POSTER CAMPAIGN
  // ==========================================

  {
    slug: "poster-campaign-series",
    number: "02",
    title: "Create Without Limits - Poster Campaign Series",
    category: "Poster Design",

    summary:
      "A bold self-initiated poster campaign exploring creative freedom through expressive typography, geometric composition and high-contrast visual communication.",

    role: "Concept Development & Art Direction",
    year: "2026",

    tools: ["Adobe Photoshop", "Adobe Illustrator"],

    accent: "cyan",
    visual: "poster",
    placeholder: false,

    overview:
      "Create Without Limits is a self-initiated creative campaign concept built around the idea of creative freedom and unrestricted visual expression. The project explores how bold typography, striking colour combinations and minimal geometric elements can communicate a powerful message through poster design.",

    challenge:
      "The main challenge was to communicate an abstract idea like creative freedom through a simple but visually powerful composition. The design needed to attract attention immediately while maintaining clear typography, strong hierarchy and a recognizable visual identity.",

    approach:
      "The visual direction combines oversized bold typography, a vibrant lime background, deep black text and contrasting blue geometric elements. The composition uses carefully controlled negative space and a strong typographic hierarchy to keep the central message dominant. The visual language is designed to remain consistent across a coordinated poster campaign.",

    outcome:
      "The project establishes a distinctive poster art direction with a strong central message, memorable colour palette and adaptable visual composition. It demonstrates the use of typography, contrast and geometric elements in contemporary graphic communication. This is a self-initiated portfolio concept, not a commissioned or commercially launched campaign.",

    highlights: [
      "Creative campaign concept development",
      "Bold typographic composition",
      "High-contrast lime, black and blue colour palette",
      "Geometric visual elements",
      "Strong visual hierarchy and negative space",
      "Poster art direction and layout development",
      "Adaptable visual language for campaign variations",
    ],
  },

  // ==========================================
  // PROJECT 03 - STAY CURIOUS
  // ==========================================

  {
    slug: "social-media-design-system",
    number: "03",
    title: "STAY CURIOUS - Social Media Design System",
    category: "Social Media Design",

    summary:
      "A contemporary social media design system featuring bold typography, vibrant colour combinations and consistent layouts for digital brand communication.",

    role: "Concept Development & Social Media Art Direction",
    year: "2026",

    tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma"],

    accent: "lime",
    visual: "social",
    placeholder: false,

    overview:
      "STAY CURIOUS is a self-initiated social media design concept focused on creating a distinctive and consistent visual identity for digital communication. The project explores how typography, colour, composition and reusable design layouts can work together to create engaging social media content.",

    challenge:
      "The main challenge was to develop a flexible visual system that maintains brand consistency across different social media formats. Each design needed to communicate its message clearly while remaining visually connected to the overall creative direction.",

    approach:
      "The design direction combines bold sans-serif typography, contemporary geometric compositions and a vibrant colour palette featuring electric blue, lavender, soft white and deep charcoal. A modular layout system provides flexibility for different content types, including promotional posts, announcements, carousel graphics and Instagram stories. Consistent spacing, typography hierarchy and visual elements help maintain a unified brand appearance.",

    outcome:
      "The project brings together a cohesive social media design concept with reusable layouts, consistent typography and a flexible colour system. It demonstrates how a structured visual language can support different types of digital content while maintaining a recognizable brand identity. This is a self-initiated portfolio concept and has not been presented as a commissioned client project.",

    screenshots: [
      {
        src: "/projects/social-media-design-system/01-main-artwork.png",
        title: "01 / Main Artwork",
        alt: "STAY CURIOUS primary social media artwork",
        description: "The primary visual identity and creative direction.",
      },
      {
        src: "/projects/social-media-design-system/02-carousel-cover.png",
        title: "02 / Carousel Cover",
        alt: "STAY CURIOUS carousel cover design",
        description: "A bold introductory layout for social media content.",
      },
      {
        src: "/projects/social-media-design-system/03-design-pillars.png",
        title: "03 / Design Pillars",
        alt: "STAY CURIOUS design pillars",
        description: "The core visual principles behind the design system.",
      },
      {
        src: "/projects/social-media-design-system/04-content-flow.png",
        title: "04 / Content Flow",
        alt: "STAY CURIOUS content flow layout",
        description: "A structured approach to visual content presentation.",
      },
      {
        src: "/projects/social-media-design-system/05-story-template.png",
        title: "05 / Story Template",
        alt: "STAY CURIOUS Instagram story template",
        description: "A reusable Instagram story layout.",
      },
      {
        src: "/projects/social-media-design-system/06-visual-notes.png",
        title: "06 / Visual Notes",
        alt: "STAY CURIOUS visual design notes",
        description: "Supporting visual references and creative direction.",
      },
    ],

    highlights: [
      "Social media visual identity development",
      "Instagram post design concepts",
      "Carousel layout and composition",
      "Instagram story template direction",
      "Bold typography and visual hierarchy",
      "Consistent colour and spacing system",
      "Reusable social media design templates",
      "Cross-format visual consistency",
    ],
  },

  // ==========================================
  // PROJECT 04 - SHIKORY
  // ==========================================

  
{
  slug: "shikory-honey-packaging-design",
  number: "04",
  title: "SHIKORY - Natural Honey Packaging Design",
  category: "Packaging Design",

  summary:
    "A self-initiated packaging design concept for SHIKORY, creating a consistent visual identity across honey jars, bottles and product boxes through clear labelling and nature-inspired design.",

  role: "Packaging Concept Development & Visual Design",
  year: "2026",

  tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],

  accent: "lime",
  visual: "brand",
  placeholder: false,

  overview:
    "SHIKORY is a natural honey brand concept developed around a clear and recognisable packaging identity. The project focuses on creating a coordinated visual system for different honey product formats, including jars, bottles and product boxes. The design brings together brand identification, product presentation and consistent visual elements to establish a unified appearance across the proposed product range.",

  challenge:
    "The main challenge was to maintain a recognisable brand identity across packaging formats with different shapes and available design areas. Each package needed to communicate the brand clearly, present the product attractively and maintain a consistent appearance. The design also needed to balance natural visual elements with a clean and premium presentation without making the packaging feel overcrowded.",

  approach:
    "The visual direction is built around a distinctive combination of natural green, honey yellow and charcoal. A bee-inspired emblem and nature-led imagery establish a connection with the honey category, while consistent typography, brand placement and label hierarchy help unify the packaging. The visual system is applied across honey jars, bottles and product boxes, supported by a coordinated front-and-back label presentation.",

  outcome:
    "The final concept presents a coordinated honey packaging identity consisting of jar, bottle and product box applications, a structured label system and a defined three-colour palette. Together, these elements demonstrate how a consistent visual direction can be adapted across multiple packaging formats while maintaining brand recognition. This is a self-initiated portfolio project and does not represent commercially manufactured or market-tested packaging.",

  screenshots: [
    {
      src: "/projects/shikory-honey-packaging/01-main-artwork.png",
      title: "01 / Main Packaging Presentation",
      alt: "SHIKORY natural honey brand packaging presentation featuring jar, bottle and product packaging",
      description:
        "The main packaging presentation showcasing the proposed SHIKORY brand identity across different honey product formats.",
    },
    {
      src: "/projects/shikory-honey-packaging/02-label-system.png",
      title: "02 / Packaging Label System",
      alt: "SHIKORY natural honey packaging front and back label design system",
      description:
        "A detailed presentation of the front and back label layouts, typography, brand colours and supporting visual elements.",
    },
  ],

  highlights: [
    "Natural honey brand packaging direction",
    "Bee-inspired emblem and brand visual identity",
    "Natural Green, Honey Yellow and Charcoal colour palette",
    "Typography and product information hierarchy",
    "Front and back honey label layouts",
    "Honey jar packaging mockup",
    "Honey bottle packaging mockup",
    "Product box design and coordinated packaging presentation",
  ],
},

];

// ==========================================
// PROJECT LOOKUP
// ==========================================

export function getProjectBySlug(slug: string) {
  return [...engineeringProjects, ...creativeProjects].find(
    (project) => project.slug === slug
  );
}
