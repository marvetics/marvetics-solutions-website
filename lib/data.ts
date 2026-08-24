export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Academy", href: "/academy" },
  { label: "Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export type ServiceCategory = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  items: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "seo",
    title: "Growth Marketing",
    eyebrow: "01",
    description:
      "Search visibility and content systems built to compound — not campaigns that stop working the moment the budget does.",
    items: [
      "SEO",
      "Local SEO",
      "Technical SEO",
      "Content Marketing",
      "Marketing Strategy",
    ],
  },
  {
    slug: "paid-marketing",
    title: "Paid Performance",
    eyebrow: "02",
    description:
      "Media spend engineered around measurable outcomes — every rupee tracked back to a decision it influenced.",
    items: [
      "Google Ads",
      "Meta Ads",
      "YouTube Ads",
      "Retargeting",
      "Conversion Tracking",
    ],
  },
  {
    slug: "social-media",
    title: "Social Media",
    eyebrow: "03",
    description:
      "Profiles built and managed like a channel, not a chore — consistent presence across the platforms your audience lives on.",
    items: [
      "Instagram",
      "Facebook",
      "LinkedIn",
      "YouTube",
      "Social Media Management",
      "Profile Development",
    ],
  },
  {
    slug: "marketing-automation",
    title: "Automation",
    eyebrow: "04",
    description:
      "Systems that follow up so your team doesn't have to — leads nurtured and customers managed on autopilot.",
    items: [
      "WhatsApp Marketing",
      "Email Marketing",
      "CRM Automation",
      "Lead Nurturing",
      "Customer Management",
    ],
  },
  {
    slug: "web-development",
    title: "Web & Technology",
    eyebrow: "05",
    description:
      "Digital assets built to convert and built to last — from landing pages to full commerce infrastructure.",
    items: [
      "Website Development",
      "Landing Pages",
      "E-commerce",
      "Website Management",
      "Analytics",
      "Tracking",
    ],
  },
  {
    slug: "creative",
    title: "Creative Studio",
    eyebrow: "06",
    description:
      "The production layer behind every campaign — design, motion and 3D built in-house, on brand, on time.",
    items: [
      "Graphic Design",
      "Video Editing",
      "Motion Graphics",
      "3D Design",
      "3D Video Editing",
      "Print Media",
    ],
  },
];

export const growthProcess = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the business, the market and where growth is actually stuck.",
  },
  {
    number: "02",
    title: "Strategize",
    description: "Create the growth roadmap — channels, priorities and what moves first.",
  },
  {
    number: "03",
    title: "Build",
    description: "Develop the digital assets and systems the strategy depends on.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deploy marketing campaigns across the channels that matter most.",
  },
  {
    number: "05",
    title: "Optimize",
    description: "Analyze performance and improve what's working, cut what isn't.",
  },
  {
    number: "06",
    title: "Scale",
    description: "Turn proven channels into sustainable, repeatable growth.",
  },
];

export const performanceStats = [
  { value: "7+", label: "Years Experience" },
  { value: "₹50L+", label: "Google & Meta Ad Spend Managed" },
  { value: "200+", label: "Students & Professionals Trained" },
  { value: "360°", label: "Digital Growth Approach" },
];

export type AcademyProgram = {
  slug: string;
  name: string;
  mode: "Online" | "Offline";
  duration: string;
  flagship?: boolean;
  positioning?: string;
  skills: string[];
  cta: string;
};

export const onlineProgram: AcademyProgram = {
  slug: "online-45-day",
  name: "45 Days AI-Powered Digital Marketing Training Program",
  mode: "Online",
  duration: "45 Days",
  skills: [
    "AI-powered digital marketing",
    "SEO",
    "Social media marketing",
    "Meta Ads",
    "Google Ads",
    "Content creation",
    "Marketing automation",
    "Analytics & reporting",
    "AI tools",
    "Practical assignments",
  ],
  cta: "Explore Online Program",
};

export const offlinePrograms: AcademyProgram[] = [
  {
    slug: "ai-digital-marketing-3-month",
    name: "AI-Powered Digital Marketing Training Program",
    mode: "Offline",
    duration: "3 Months",
    skills: [
      "Digital Marketing",
      "SEO",
      "Social Media Marketing",
      "Meta Ads",
      "Google Ads",
      "Content Marketing",
      "AI Tools",
      "Analytics",
      "Marketing Automation",
      "Practical Projects",
    ],
    cta: "View 3-Month Program",
  },
  {
    slug: "gen-ai-digital-marketing-7-month",
    name: "Gen AI + Digital Marketing Training Program",
    mode: "Offline",
    duration: "7 Months",
    flagship: true,
    positioning: "Start Your Course Business",
    skills: [
      "Generative AI",
      "Digital Marketing",
      "Personal Branding",
      "Content Creation",
      "Course Creation",
      "Lead Generation",
      "Sales Funnels",
      "Marketing Automation",
      "CRM",
      "Social Media Growth",
      "Business Strategy",
      "Course Business Setup",
    ],
    cta: "Build Your Course Business",
  },
  {
    slug: "performance-marketing-1-month",
    name: "AI Integrated Performance Marketing Training Program",
    mode: "Offline",
    duration: "1 Month",
    skills: [
      "Meta Ads",
      "Google Ads",
      "Campaign Strategy",
      "Audience Research",
      "Ad Copy",
      "Creative Strategy",
      "AI-assisted campaign creation",
      "Conversion Tracking",
      "Retargeting",
      "Optimization",
      "Performance Reporting",
    ],
    cta: "Master Performance Marketing",
  },
];

export const academyTools = [
  "ChatGPT",
  "Google Ads",
  "Meta Ads",
  "GA4",
  "Google Tag Manager",
  "Google Search Console",
  "Canva",
  "CRM",
  "WhatsApp",
  "Email Marketing",
  "WordPress",
  "Shopify",
  "SEO Tools",
];

export const academyMethodology = [
  "Learn",
  "Practice",
  "Execute",
  "Optimize",
  "Scale",
];

export const academyAudience = [
  {
    title: "Students",
    description: "Build a real, employable skill set before you graduate.",
  },
  {
    title: "Freelancers",
    description: "Add services you can charge more for and deliver with confidence.",
  },
  {
    title: "Business Owners",
    description: "Run your own growth instead of guessing what your agency is doing.",
  },
  {
    title: "Working Professionals",
    description: "Move into marketing or add AI fluency to your current role.",
  },
  {
    title: "Aspiring Course Creators",
    description: "Package your knowledge into a business, not just a following.",
  },
];

export const academyWhy = [
  {
    title: "AI-first learning",
    description: "Every module is built around how AI actually changes the work.",
  },
  {
    title: "Practical execution",
    description: "You run real campaigns, not just watch slides about them.",
  },
  {
    title: "Real marketing tools",
    description: "Trained on the same stack agencies use — not a simulation.",
  },
  {
    title: "Mentorship",
    description: "Direct access to practitioners, not pre-recorded support.",
  },
  {
    title: "Business-oriented skills",
    description: "Everything ties back to revenue, not vanity metrics.",
  },
  {
    title: "Portfolio building",
    description: "Leave with proof of work, not just a certificate.",
  },
];

export const founder = {
  name: "Sahil Kumar Chaudhary",
  designation: "Founder & Digital Marketing Strategist",
};
