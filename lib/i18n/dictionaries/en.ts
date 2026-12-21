import type { IDict } from "./id";

const en: IDict = {
  site: {
    name: "Flaat Studio",
    tagline: "Tech & Marketing Studio",
    based: "Based on yogyakarta",
    year: "2025",
  },

  nav: {
    home: "Home",
    about: "About Us",
    services: "Services",
    projects: "Portfolio",
    blog: "Blog",
    contact: "Contact",
  },

  social: {
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    email: "Email",
    threads: "Threads",
  },

  hero: {
    since: "Home",
    status: "Tech & Marketing Studio",
    title: "Hello, we are Flaat Studio,\na digital partner tailored to your business needs.",
    description:
      "From web and digital marketing to AI integration. We help improve your online presence, marketplace performance, and business automation so everything runs more efficiently.",
    cta: "Free Consultation",
    ctaHref:
      "https://wa.me/6285156652910?text=Hi%20Flaat%2C%20I%27d%20like%20to%20consult%20about%20a%20website",
  },

  about: {
    label: "ABOUT",
    eyebrow: "About Us",
    text: "Flaat Studio builds websites, AI systems, and marketing strategies that work for your business, from efficient web systems and automation to measurable marketing campaigns that bring in customers.",
  },

  logos: {
    label: "TRUSTED BY",
    title: "Partners & Clients",
  },

  faq: {
    label: "FAQ",
    title: "Frequently Asked Questions",
    items: [
      {
        q: "What services does Flaat Studio offer?",
        a: "Flaat Studio offers three core services: Web Development (websites and web systems), AI & Automation (chatbots and business process automation), and Digital Marketing (ads, marketplace, and conversion optimization).",
      },
      {
        q: "How much does it cost to build a website or AI system?",
        a: "Flaat Studio works on a consultation basis rather than fixed packages. Cost depends on the scope and needs of your business, so reach out via WhatsApp or the contact form to discuss a quote that fits.",
      },
      {
        q: "Does Flaat Studio only serve Yogyakarta?",
        a: "Flaat Studio is based in Yogyakarta and can serve businesses across Indonesia remotely.",
      },
      {
        q: "Can Flaat Studio work with international clients?",
        a: "Yes. Flaat Studio's entire workflow is remote-friendly, so clients outside Indonesia can consult and collaborate without any distance barrier.",
      },
      {
        q: "Can we have a consultation before starting a project?",
        a: "Yes. An initial consultation is free and can be done via WhatsApp or the contact form to discuss your business needs before defining the project scope.",
      },
    ],
  },

  services: {
    label: "SERVICES",
    title: "Services",
    items: [
      {
        title: "Web Development",
        description:
          "Websites and web systems built for daily business operations, from booking systems for hospitality to e-commerce and corporate websites, designed to be easy to manage and ready to grow with your business.",
        tags: ["Company Profile", "Booking System", "Web Commerce", "Custom Solution"],
        image: "/assets/images/Webdev.webp",
        alt: "Web Development",
        links: [
          { label: "Website Development Services", href: "/en/website-development-services/" },
          { label: "Websites & Booking Systems for Hotels, Villas, and Homestays", href: "/en/hospitality-website/" },
        ],
      },
      {
        title: "AI & Automation",
        description:
          "Automation that replaces repetitive manual processes, from guest chat replies to booking reminders and order notifications, improving efficiency while reducing dependence on manual work.",
        tags: ["Workflow Automation", "Auto-reply Chat", "Booking Reminders", "Order Notifications", "Custom Solution"],
        image: "/assets/images/AI.webp",
        alt: "AI & Automation",
        links: [{ label: "AI Automation Services", href: "/en/ai-automation-services/" }],
      },
      {
        title: "Digital Marketing",
        description:
          "Multi-platform ads (Meta/Google/TikTok), marketplace, and data-driven conversion optimization. Measurable marketing strategies for sustainable growth.",
        tags: ["Meta/Google/TikTok Ads", "Marketplace", "Conversion Optimization", "Marketing Analysis", "Consultation"],
        image: "/assets/images/Digmar.webp",
        alt: "Digital Marketing",
        links: [{ label: "Digital Marketing Services", href: "/en/digital-marketing-services/" }],
      },
    ],
  },

  contact: {
    label: "CONTACT",
    title: "Contact",
    office: "Yogyakarta, Indonesia",
    phone: "+62 851-5665-2910",
    phoneHref:
      "https://wa.me/6285156652910?text=Hi%20Flaat%2C%20I%27d%20like%20to%20consult%20about%20a%20website",
    email: "studioflaat@gmail.com",
    emailHref: "mailto:studioflaat@gmail.com",
    locationLabel: "Location",
    nameLabel: "Name",
    namePlaceholder: "Your Name",
    emailLabel: "Email",
    emailPlaceholder: "name@company.com",
    messageLabel: "Message",
    messagePlaceholder: "Tell us about your needs and business challenges...",
    submit: "Start Discussion",
    sending: "Sending...",
    success: "Message sent! We'll get back to you shortly.",
    errorRequired: "Please fill in all fields",
    errorSend: "Failed to send message",
    errorGeneric: "Something went wrong",
  },

  footer: {
    navigation: "navigation",
    social: "social media",
    contact: "contact",
    services: "services",
  },

  notFound: {
    code: "404",
    subtitle: "Page not found",
    heading: "The page you're looking for doesn't exist.",
    text: "The link may have changed, the page was moved, or the address you entered isn't available.",
    backHome: "Back to Home",
    viewPortfolio: "View Portfolio",
  },

  metadata: {
    home: {
      title: "Flaat Studio - Web Development, AI & Digital Marketing Studio",
      description:
        "Flaat Studio is a tech & marketing studio based in Yogyakarta, Indonesia, building websites, AI systems, and marketing strategies for businesses in Indonesia and abroad.",
    },
    root: {
      title: "Flaat Studio | Web Development, AI & Digital Marketing",
      description:
        "Flaat Studio is a digital partner that builds websites, AI systems, and marketing strategies to drive business growth.",
    },
  },

  projects: {
    title: "Project Portfolio",
    description:
      "Explore Flaat Studio's portfolio of web development and AI automation projects designed for business growth.",
    all: "All",
    notFoundTitle: "Project Not Found",
    notFoundDescription: "The project you're looking for was not found.",
    collectionName: "Flaat Studio Project Portfolio",
    collectionDescription:
      "A collection of Flaat Studio projects in web development and AI automation.",
    defaultProjectDescription:
      "{title} is one of Flaat Studio's projects in web development and AI.",
    noProjects: "No projects available yet.",
    relatedProjects: "More Projects",
    viewAll: "View All Projects",
    visitWebsite: "Visit Website",
  },

  blog: {
    title: "Flaat Studio Blog",
    description:
      "Articles on websites, AI systems, and digital marketing from Flaat Studio to help your business grow.",
    label: "Blog",
    heading: "Notes on websites, AI systems, and marketing for your business.",
    featured: "Featured Article",
    archive: "All Articles",
    latest: "Latest",
    all: "All",
    noPosts: "No articles yet.",
    noPostsInCategory: "No articles in this category yet.",
    related: "More Articles",
    back: "Back to Blog",
    cta: "Free Consultation",
    ctaTitle: "Want a website or system that works for your business?",
    notFoundTitle: "Article Not Found",
    notFoundDescription: "The article you're looking for was not found.",
    collectionName: "Flaat Studio Blog",
    collectionDescription:
      "A collection of Flaat Studio articles on web development, AI automation, and digital marketing.",
    by: "By",
  },

};

export default en;
