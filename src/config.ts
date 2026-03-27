// Site Configuration
// Image Upload & URL Generation Service

export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "ImageURL - Instant Image to URL Converter",
  siteDescription: "Upload images and get instant URLs. Fast, secure, and reliable image hosting for your websites and applications.",
};

// Hero Section
export interface HeroConfig {
  backgroundText: string;
  heroImage: string;
  heroImageAlt: string;
  overlayText: string;
  brandName: string;
  navLinks: { label: string; href: string }[];
}

export const heroConfig: HeroConfig = {
  backgroundText: "UPLOAD",
  heroImage: "/hero-upload.png",
  heroImageAlt: "Cloud upload illustration with images and URLs",
  overlayText: "Transform images into links instantly",
  brandName: "ImageURL",
  navLinks: [
    { label: "Upload", href: "#upload" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "FAQ", href: "#faq" },
  ],
};

// Intro Grid Section
export interface PortfolioImage {
  src: string;
  alt: string;
}

export interface IntroGridConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  portfolioImages: PortfolioImage[];
  accentText: string;
}

export const introGridConfig: IntroGridConfig = {
  titleLine1: "Your Images",
  titleLine2: "Everywhere",
  description: "Upload your images and get instant URLs that work across all platforms. Perfect for websites, blogs, social media, and applications. Our global CDN ensures your images load fast anywhere in the world.",
  portfolioImages: [
    { src: "/grid-1.jpg", alt: "Modern workspace with upload interface" },
    { src: "/grid-2.jpg", alt: "Drag and drop upload process" },
    { src: "/grid-3.jpg", alt: "Floating image gallery visualization" },
    { src: "/grid-4.jpg", alt: "Cloud storage infrastructure" },
    { src: "/grid-5.jpg", alt: "URL link network visualization" },
  ],
  accentText: "Fast • Secure • Reliable",
};

// Featured Projects Section - Used for Use Cases
export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
}

export interface FeaturedProjectsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  viewAllText: string;
  viewAllHref: string;
  viewProjectText: string;
  projects: Project[];
}

export const featuredProjectsConfig: FeaturedProjectsConfig = {
  subtitle: "Use Cases",
  titleRegular: "Perfect For",
  titleItalic: "Every Project",
  viewAllText: "Start Uploading",
  viewAllHref: "#upload",
  viewProjectText: "Learn More",
  projects: [
    {
      id: 1,
      title: "Web Development",
      category: "Websites & Apps",
      year: "2024",
      image: "/feature-speed.jpg",
      description: "Host images for your websites and web applications with instant URLs. Optimized delivery ensures fast loading times.",
    },
    {
      id: 2,
      title: "E-Commerce",
      category: "Online Stores",
      year: "2024",
      image: "/feature-secure.jpg",
      description: "Securely store and serve product images. Reliable hosting that scales with your business needs.",
    },
    {
      id: 3,
      title: "Content Creation",
      category: "Blogs & Media",
      year: "2024",
      image: "/feature-global.jpg",
      description: "Perfect for bloggers, journalists, and content creators who need quick image hosting with direct links.",
    },
  ],
};

// Services Section - How It Works
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
}

export interface ServicesConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2Italic: string;
  description: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  subtitle: "How It Works",
  titleLine1: "Simple",
  titleLine2Italic: "Three Steps",
  description: "Get your image URLs in seconds. No registration required for basic usage. Just upload, copy, and use.",
  services: [
    {
      iconName: "Upload",
      title: "Upload Image",
      description: "Drag and drop or click to select images from your device. Supports JPG, PNG, GIF, and WebP formats up to 10MB.",
    },
    {
      iconName: "Link",
      title: "Get URL Instantly",
      description: "Your image is processed and a unique URL is generated immediately. Copy with one click and start using.",
    },
    {
      iconName: "Globe",
      title: "Use Anywhere",
      description: "Paste the URL in your website, blog, social media, or application. Your image is available worldwide instantly.",
    },
    {
      iconName: "Shield",
      title: "Secure Storage",
      description: "All images are stored securely with automatic backups. Your content is protected and always available.",
    },
  ],
};

// Why Choose Me Section - Features & Stats
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface WhyChooseMeConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  statsLabel: string;
  stats: StatItem[];
  featureCards: FeatureCard[];
  wideImage: string;
  wideImageAlt: string;
  wideTitle: string;
  wideDescription: string;
}

export const whyChooseMeConfig: WhyChooseMeConfig = {
  subtitle: "Why Choose Us",
  titleRegular: "Built For",
  titleItalic: "Performance",
  statsLabel: "By The Numbers",
  stats: [
    { value: 99.9, suffix: "%", label: "Uptime Guarantee" },
    { value: 50, suffix: "M+", label: "Images Hosted" },
    { value: 150, suffix: "+", label: "Global CDN Nodes" },
    { value: 2, suffix: "s", label: "Average Processing" },
  ],
  featureCards: [
    {
      image: "/feature-speed.jpg",
      imageAlt: "Fast processing visualization",
      title: "Lightning Fast",
      description: "Our global CDN delivers your images in milliseconds from edge locations worldwide.",
    },
    {
      image: "/feature-secure.jpg",
      imageAlt: "Secure cloud storage",
      title: "Enterprise Security",
      description: "SSL encryption, DDoS protection, and automatic backups keep your images safe.",
    },
  ],
  wideImage: "/feature-global.jpg",
  wideImageAlt: "Global network visualization",
  wideTitle: "Worldwide Reach",
  wideDescription: "Your images are replicated across 150+ edge locations globally, ensuring fast access for users everywhere.",
};

// Testimonials Section
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  subtitle: "User Stories",
  titleRegular: "Loved By",
  titleItalic: "Creators",
  testimonials: [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Web Developer",
      image: "/avatar-1.jpg",
      quote: "ImageURL has become an essential tool in my workflow. The instant URLs and fast loading times make it perfect for client projects. I love how simple it is to use.",
    },
    {
      id: 2,
      name: "Marcus Johnson",
      role: "UI/UX Designer",
      image: "/avatar-2.jpg",
      quote: "As a designer, I need to share mockups and assets quickly. ImageURL lets me get URLs in seconds without any hassle. The reliability is outstanding.",
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Content Manager",
      image: "/avatar-3.jpg",
      quote: "We use ImageURL for all our blog images. The CDN performance is excellent, and our page load times have improved significantly since switching.",
    },
  ],
};

// FAQ Section
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  ctaText: string;
  ctaButtonText: string;
  ctaHref: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  subtitle: "Common Questions",
  titleRegular: "Frequently",
  titleItalic: "Asked",
  ctaText: "Still have questions?",
  ctaButtonText: "Contact Support",
  ctaHref: "mailto:support@imageurl.com",
  faqs: [
    {
      id: "1",
      question: "What image formats are supported?",
      answer: "We support all major image formats including JPG, PNG, GIF, WebP, and SVG. The maximum file size is 10MB for free accounts and 50MB for premium users.",
    },
    {
      id: "2",
      question: "How long are my images stored?",
      answer: "Free accounts keep images for 30 days with last-access renewal. Premium accounts enjoy permanent storage with no expiration. All images are backed up automatically.",
    },
    {
      id: "3",
      question: "Can I use the URLs commercially?",
      answer: "Yes! All images you upload are yours. You can use the URLs for personal, commercial, or any other purpose. We don't claim any rights to your content.",
    },
    {
      id: "4",
      question: "Is there a bandwidth limit?",
      answer: "Free accounts include 5GB of monthly bandwidth. Premium plans offer unlimited bandwidth with no throttling. Our CDN ensures fast delivery worldwide.",
    },
    {
      id: "5",
      question: "How secure is my data?",
      answer: "All uploads use HTTPS encryption. Images are stored on secure servers with automatic backups. We never share or analyze your content. Enterprise users can request additional security features.",
    },
  ],
};

// Footer Section
export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  logoText: string;
  contactLabel: string;
  email: string;
  locationText: string;
  navigationLabel: string;
  navLinks: FooterLink[];
  socialLabel: string;
  socialLinks: SocialLink[];
  tagline: string;
  copyright: string;
  bottomLinks: FooterLink[];
}

export const footerConfig: FooterConfig = {
  logoText: "IMAGEURL",
  contactLabel: "Get in Touch",
  email: "support@imageurl.com",
  locationText: "Global CDN Network\n150+ Edge Locations",
  navigationLabel: "Navigation",
  navLinks: [
    { label: "Upload", href: "#upload" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "FAQ", href: "#faq" },
  ],
  socialLabel: "Follow Us",
  socialLinks: [
    { iconName: "Twitter", href: "https://twitter.com", label: "Twitter" },
    { iconName: "Linkedin", href: "https://linkedin.com", label: "LinkedIn" },
    { iconName: "Instagram", href: "https://instagram.com", label: "Instagram" },
  ],
  tagline: "Fast, secure image hosting\nfor creators and developers",
  copyright: "© 2024 ImageURL. All rights reserved.",
  bottomLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "API Docs", href: "#" },
  ],
};
