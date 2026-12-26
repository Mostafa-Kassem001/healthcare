import type { IconName } from "@/components/ui/Icon";

/**
 * About, Success Stories, News and Start for Free — copy taken 1:1 from the
 * Figma frames in "Website Redesign 2026" (which mirror clinicy.com.sa).
 * Notes kept from the design file are marked NOTE.
 */

/* ------------------------------------ About ------------------------------------ */

export const ABOUT = {
  hero: {
    title: "About Us",
    body: "Clinicy is a Saudi digital platform dedicated to empowering clinics through smart, reliable technology that simplifies appointment management, reduces operational costs, and enhances patient experience.",
    image: { src: "/img/about-hero.webp", alt: "Clinicy team working together in an office in Riyadh", w: 1280, h: 1024 },
  },
  journey: {
    title: "Our Journey",
    // NOTE: both figures are lifted from the third paragraph, not new claims.
    stats: [
      { value: "1,500+", label: "patients interviewed who missed appointments", accent: true },
      { value: "70%", label: "had simply forgotten", accent: false },
    ],
    paragraphs: [
      "Began with a personal story. One of our founders struggled to book a medical appointment for his mother while studying abroad. With no easy or trustworthy platform to rely on, a fundamental question emerged: how can we make access to healthcare services simpler?",
      // NOTE: typos on the live page ("carne together and bed an building") corrected — confirm.
      "From that moment a founding team with diverse backgrounds came together and began building the company from a small workspace at home. Our initial focus was on patients, but through research and real-world experience, we soon realized that the core challenges existed within the clinics themselves.",
      "Issues like patient no-shows and high operational costs were directly impacting service quality and efficiency. That led us to rethink our approach and focus on clinic support. We interviewed over 1,500 patients who missed appointments and found that over 70% had simply forgotten. This insight drove us to develop an intelligent reminder system tailored to each patient’s behavior and timing—significantly reducing no-show rates.",
      "Clinicy’s platform also helped clinics automate scheduling, communication, and billing—reducing reliance on large administrative teams and increasing operational efficiency without compromising on care quality.",
    ],
  },
  today: {
    title: "Today,",
    body: "Clinicy supports thousands of clinics across Saudi Arabia with a fully integrated solution that includes:",
    items: [
      "Appointment & doctor scheduling",
      "Billing & payments",
      "Electronic medical records",
      "Revenue management",
      "Smart patient reminders & communication tools",
    ],
  },
  belief: {
    statement:
      "We believe technology can transform healthcare experiences, and we're committed to being the trusted digital partner for ambitious clinics.",
    steps: [
      { from: "From a home office...", to: "To over 1.5 million appointments.", accent: false },
      { from: "From a personal challenge...", to: "To a platform reshaping the patient-clinic experience in Saudi Arabia.", accent: true },
    ],
    image: { src: "/img/about-portrait.webp", alt: "Clinician using a laptop", w: 260, h: 582 },
  },
  team: {
    title: "Our Executive Team",
    body: "Clinicy is led by a passionate executive team with deep expertise in entrepreneurship, technology, and operations.",
    members: [
      {
        name: "Faisal AlBuraiki",
        role: "Chief Executive Officer",
        photo: "/img/team/faisal.webp",
        // TODO(content): LinkedIn URL not in the design.
        linkedin: null as string | null,
        bio: "Faisal brings a strong background in e-commerce and logistics. Prior to joining Clinicy, he co-founded Slide, which was later acquired by Unifonic. Faisal is known for his strategic vision and product-driven mindset that aligns with the needs of the local market.",
      },
      {
        name: "Abdullah Alobaid",
        role: "Co-Founder",
        photo: "/img/team/abdullah.webp",
        linkedin: null as string | null,
        bio: "Seasoned Saudi entrepreneur, Abdullah has built and led several businesses prior to Clinicy. He plays a key role in shaping the brand identity and ensuring our solutions are rooted in real clinic needs.",
      },
    ],
    closing:
      "Together, the executive team brings a deep understanding of the challenges clinics face-and a shared passion for building practical, tech-enabled solutions that elevate healthcare across the Kingdom.",
  },
  talk: { title: "Talk to us" },
};

/* -------------------------------- Success Stories -------------------------------- */

export type StoryBlock =
  | { kind: "p"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "checks"; items: Array<{ title: string; body?: string }> }
  | { kind: "cta"; text: string; link: { label: string; href: string } };

export type Story = {
  id: string;
  name: string;
  subtitle?: string;
  logo: { src: string; alt: string; w: number; h: number };
  stats: Array<{ value: string; label: string }>;
  blocks: StoryBlock[];
};

export const STORIES: Story[] = [
  {
    id: "rance",
    name: "Rance Clinic",
    logo: { src: "/img/clients/rance.png", alt: "Rance Clinics", w: 230, h: 100 },
    stats: [
      { value: "567%", label: "Appointments increased" },
      { value: "35% → 6%", label: "No-shows dropped" },
    ],
    blocks: [
      { kind: "p", text: "Managing a busy, multi-branch clinic in Riyadh wasn't easy. Rance Clinics faced constant no-shows, disconnected systems, and daily operational challenges." },
      { kind: "p", text: "Then they switched to Clinicy." },
      { kind: "p", text: "In just a few months, the results were clear." },
      {
        kind: "checks",
        items: [
          { title: "Appointments increased by 567%" },
          { title: "No-shows dropped from 35% to 6%" },
          // NOTE: kept verbatim from the live page — reads as if a word is missing; confirm.
          { title: "Scheduling and became fully connected across branches" },
        ],
      },
      { kind: "p", text: "With one smart platform, Rance Clinics improved patient care, reduced workload, and gained full control over their operations." },
      { kind: "p", text: "Clinicy helped them refocus on what matters most their patients." },
      { kind: "cta", text: "Ready to see what Clinicy can do for you?", link: { label: "Let’s talk", href: "/start-for-free/" } },
    ],
  },
  {
    id: "dawali",
    name: "Dawali Clinic",
    subtitle: "From Missed Appointments to Meaningful Growth with Clinicy",
    logo: { src: "/img/clients/dawali.png", alt: "Dawali Clinic", w: 296, h: 151 },
    stats: [
      { value: "256%", label: "Bookings grew" },
      { value: "50% → 13%", label: "No-shows dropped" },
    ],
    blocks: [
      { kind: "p", text: "Dawali Clinic had a big challenge: nearly half of their patients weren’t showing up. With a 50% no-show rate, operations were strained, revenue was unpredictable, and staff were overwhelmed by manual booking and follow-ups." },
      { kind: "p", text: "To continue growing and delivering great care, Dawali Clinic needed more than just a quick fix—they needed a smarter system." },
      { kind: "p", text: "That’s when they turned to Clinicy." },
      { kind: "p", text: "The results: Clinicy transformed how Dawali Clinic connects with patients and manages operations quickly and efficiently." },
      {
        kind: "checks",
        items: [
          { title: "Bookings grew by 256%", body: "Online scheduling and automated reminders made it easier for patients to book and show up." },
          { title: "No-shows dropped from 50% to just 13%", body: "Personalized SMS and WhatsApp reminders helped patients stay on track and reduced lost time." },
          { title: "Day-to-day operations became seamless", body: "With scheduling, billing, and reporting all in one place, the team could finally focus on what matters—patient care." },
        ],
      },
      { kind: "h3", text: "A Shift Toward Patient-First Care" },
      { kind: "p", text: "Clinicy didn’t just streamline processes—it gave Dawali Clinic the space to grow with purpose. Less time on admin. More time with patients. A stronger connection to their mission." },
      { kind: "p", text: "Today, Dawali Clinic is thriving—seeing more patients, running more efficiently, and delivering better care every step of the way." },
    ],
  },
];

/* -------------------------------------- News -------------------------------------- */

export type Article = {
  slug: string;
  date: string; // ISO yyyy-mm-dd
  title: string;
  image: { src: string; alt: string; w: number; h: number };
  /** Paragraphs; a {link} segment renders as an external link. */
  body: Array<Array<string | { text: string; href: string }>>;
};

export const ARTICLES: Article[] = [
  {
    slug: "clinicy-stc-strategic-partnership",
    date: "2025-10-28",
    title: "Strategic partnership between Clinicy and STC to accelerate digital transformation in healthcare",
    image: { src: "/img/news-stc.webp", alt: "Clinicy and STC teams at the partnership announcement", w: 1600, h: 1067 },
    body: [
      [
        "Clinicy is thrilled to collaborate with ",
        // NOTE from design: "STC Group" links to the STC website, new tab.
        { text: "STC Group", href: "https://www.stc.com.sa" },
        " to accelerate healthcare digital transformation by integrating advanced cloud technologies to enhance and innovate the patient care within a unified digital ecosystem.",
      ],
    ],
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);
export const articleHref = (slug: string) => `/news/${slug}/`;

/* --------------------------------- Start for Free --------------------------------- */

export const START = {
  hero: {
    title: "Start for Free with Clinicy",
    subtitle: "Try the Platform - No Commitment Required",
    body: "We believe the best way to choose the right solution for your clinic is to experience it firsthand. That's why we offer you a free trial of Clinicy so you can see how it improves your workflow, communication, and overall performance. No credit card. No contracts. Just a real experience.",
    image: { src: "/img/start-hero.webp", alt: "Clinic owner and doctor reviewing Clinicy on a laptop", w: 1280, h: 1024 },
  },
  included: {
    title: "What’s Included in Your Free Trial?",
    items: [
      { icon: "file-text", text: "Access to Health Records (EMR)" },
      { icon: "calendar", text: "Appointment management and doctor scheduling" },
      { icon: "bar-chart", text: "Real-time Dashboard insights" },
      { icon: "calendar", text: "Solid Booking access (up to 500 bookings/month)" },
      { icon: "headset", text: "Customer support during business hours (8AM-5PM)" },
    ] satisfies Array<{ icon: IconName; text: string }>,
  },
  trial: {
    title: "During Your Trial You Can:",
    items: [
      { icon: "user-plus", text: "Add up to 5 healthcare practitioners" },
      { icon: "building", text: "Operate a full-featured single branch" },
      { icon: "sliders", text: "Customize settings to reflect your clinic’s reality" },
      { icon: "eye", text: "Preview invoices, records, dashboards, and reports" },
    ] satisfies Array<{ icon: IconName; text: string }>,
  },
  steps: {
    title: "How to Get Started:",
    items: ["Fill in the short form below", "Your free Clinicy account will be activated in minutes"],
  },
  form: {
    title: "Contact Us",
    body: "We'd love to hear from you! Please fill out the form and we'll get back to you as soon as possible.",
  },
  cta: {
    title: "Ready to Discover Clinicy?",
    body: "Now is the perfect time to go digital.",
    primary: { label: "Contact Sales", href: "#lead-form" },
    secondary: { label: "Book a Demo", href: "#lead-form" },
  },
};
