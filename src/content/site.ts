import type { IconName } from "@/components/ui/Icon";
import { productHref } from "./products";

/**
 * Navigation, footer, Home and Products-index copy.
 * Source of truth: Figma "Website Redesign 2026" (which mirrors clinicy.com.sa).
 * `href: null` marks an item that exists in the design but has no page yet —
 * it renders as plain text, never as a dead link.
 */

export type MenuItem = { label: string; icon: IconName; href: string | null };
export type MenuGroup = { title: string; icon: IconName; items: MenuItem[] };

export const PRIMARY_NAV: Array<{ label: string; href: string | null; mega?: boolean }> = [
  { label: "About", href: "/about/" },
  { label: "Products", href: "/products/", mega: true },
  { label: "Success Stories", href: "/success-stories/" },
  { label: "Clinicy Academy", href: null },
  { label: "News", href: "/news/" },
];

export const MEGA_MENU: MenuGroup[] = [
  {
    title: "Clinic Management",
    icon: "building",
    items: [
      { label: "Health Records", icon: "file-text", href: productHref("health-records") },
      { label: "Claims RCMS", icon: "shield-check", href: productHref("claims-rcm") },
      { label: "Dashboard", icon: "bar-chart", href: productHref("dashboard") },
      { label: "Branches", icon: "building", href: productHref("branch-management") },
      { label: "Lab & Radiology", icon: "flask", href: productHref("lab-radiology") },
      { label: "Pharmacy", icon: "pill", href: productHref("pharmacy") },
      { label: "Accounting", icon: "calculator", href: productHref("accounting") },
      { label: "Procurement", icon: "cart", href: productHref("procurement") },
      { label: "HR", icon: "users", href: productHref("human-resources") },
      { label: "Inventory", icon: "package", href: productHref("inventory") },
    ],
  },
  {
    title: "Patient engagement",
    icon: "message",
    items: [
      { label: "Solid Booking", icon: "calendar", href: productHref("solid-booking") },
      { label: "Campaigns", icon: "megaphone", href: productHref("campaigns") },
      { label: "Patient Mobile App", icon: "smartphone", href: null },
      { label: "Patient Loyalty", icon: "sparkle", href: null },
    ],
  },
  {
    title: "Company",
    icon: "briefcase",
    items: [
      { label: "Pricing", icon: "receipt", href: null },
      { label: "Clinicy Academy", icon: "sparkle", href: null },
      { label: "Start for free", icon: "arrow-up-right", href: "/start-for-free/" },
      { label: "Become a partner", icon: "users", href: null },
      { label: "Success Stories", icon: "bar-chart", href: "/success-stories/" },
      { label: "About Clinicy", icon: "building", href: "/about/" },
      { label: "News", icon: "file-text", href: "/news/" },
    ],
  },
];

export const MEGA_PROMO = {
  title: "Clinicy Products",
  body: "Explore our powerful tools designed to transform your clinic from the inside out.",
  cta: { label: "Start for free", href: "/start-for-free/" },
};

export const CONTACT = {
  phone: { label: "+966 11 453 0616", href: "tel:+966114530616" },
  email: { label: "hello@clinicy.com.sa", href: "mailto:hello@clinicy.com.sa" },
  // TODO(content): WhatsApp number / wa.me link not present in the design.
  whatsapp: { label: "WhatsApp", href: null as string | null },
};

export const FOOTER = {
  aboutTitle: "About Clinicy",
  about: "The All-in-One Digital Platform for Modern Clinics in Saudi Arabia.",
  // TODO(content): social profile URLs are not in the design.
  social: [
    { label: "LinkedIn", key: "linkedin" as const, href: null as string | null },
    { label: "X", key: "x" as const, href: null as string | null },
  ],
  legal: ["Privacy", "Terms of Use", "Security & Compliance"],
  copyright: "© All rights reserved by Clinicy 2016-2025",
};

export const CTA_DEFAULT = {
  title: "Start Now",
  body: "No Fees, No Commitments, Just Clarity",
  primary: { label: "Start for free", href: "/start-for-free/" },
  secondary: { label: "Book a demo", href: "/start-for-free/" },
};

/* ------------------------------- Home ------------------------------- */

export const HOME = {
  hero: {
    title: ["Effortless Workflows.", "Happier Patients.", "Stronger Clinics."],
    body: "The All-in-One Digital Platform for Modern Clinics in Saudi Arabia.",
    primary: { label: "Start for free", href: "/start-for-free/" },
    secondary: { label: "Book a Demo", href: "/start-for-free/" },
    integratedWith: "Fully Integrated With",
  },
  future: {
    title: "The Future of Clinic Management Starts Here",
    body: ["You didn't start your clinic to chase paperwork...", "We unify your entire clinic on one smart, secure platform."],
  },
  /** Labels for the client cluster: from the live site's marquee and menu. */
  clientsIntro: { eyebrow: "Clinics using Clinicy", cta: "Success Stories" },
  /** Copy reused from the Products page and menu, not new claims. */
  platform: {
    title: "Clinicy gives you everything you need",
    lead: "Work smarter, deliver better care, and grow stronger.",
    body: "Explore our powerful tools designed to transform your clinic from the inside out.",
  },
  suite: {
    eyebrow: "What You Get",
    title: "Clinic Management Suite",
    tabs: [
      { label: "Health Records", visual: "health-records", href: productHref("health-records") },
      { label: "Claims", visual: "claims", href: productHref("claims-rcm") },
      { label: "Dashboards", visual: "dashboard", href: productHref("dashboard") },
    ],
  },
  engagement: {
    title: "Patient Engagement Tools",
    featured: {
      tag: "01 · Booking engine",
      title: "Solid Booking",
      body: "The Smarter Way to Book Care",
      cta: { label: "Explore Solid Booking", href: productHref("solid-booking") },
    },
    patientApp: { tag: "02 · Patient app", title: "Patient App" },
    campaigns: {
      tag: "03 · Campaigns",
      title: "Campaigns",
      body: "Engage. Educate. Fill Your Calendar.",
      href: productHref("campaigns"),
    },
  },
  metrics: {
    title: "Value Metrics",
    items: [
      { value: 85, suffix: "%", label: "Fewer no-shows" },
      { value: 2, suffix: "M / Year", label: "Revenue Recovered", riyal: true },
      { value: 65, suffix: "%", label: "Automation" },
      { value: 5, suffix: "+", label: "Hours Saved" },
      { value: 80, suffix: "%", label: "Faster record access" },
    ],
  },
  clients: [
    { name: "Zayan Dental Cosmetic Clinics", file: "zayan", w: 289, h: 182 },
    { name: "Yashfin Clinic", file: "yashfin", w: 300, h: 99 },
    { name: "Tuwaiq Medical Complex", file: "tuwaiq", w: 245, h: 120 },
    { name: "Therapy Solutions", file: "therapy-solutions", w: 300, h: 116 },
    { name: "Rushd Specialized Center", file: "rushd", w: 289, h: 179 },
    { name: "Nera Medical Specialist Center", file: "nera", w: 300, h: 80 },
    { name: "Hudu Medical Center", file: "hudu", w: 181, h: 162 },
    { name: "Dar Al Arab Medical Complex", file: "dar-al-arab", w: 300, h: 86 },
    { name: "4 Ways Center", file: "4ways", w: 223, h: 186 },
    { name: "Rance Clinics", file: "rance", w: 230, h: 100 },
  ],
  testimonials: {
    title: "What Customers Say",
    items: [
      {
        quote:
          "“With Clinicy, we turned chaos into control. Appointments jumped by 567%, and no-shows dropped from 35% to just 6%. Now, our branches run seamlessly, and we can focus on what matters most our patients.”",
        author: "Rance Clinics — Riyadh",
      },
      {
        quote:
          "“Dawali Clinic faced a 50% no-show rate and overwhelming manual processes. Clinicy transformed their operations with automated scheduling, reminders, and integrated reporting cutting no-shows to 13% and boosting bookings by 256%.”",
        author: "Dawali Clinics — Riyadh",
      },
    ],
  },
};

/* --------------------------- Products index -------------------------- */

type ModuleCard = { slug: string; icon: IconName; title: string; body: string; link: string };

export const PRODUCTS_PAGE = {
  hero: {
    title: "Clinicy Products",
    subtitle: "Explore our powerful tools designed to transform your clinic from the inside out.",
    body: "Whether you're managing a single location or scaling across branches, Clinicy gives you everything you need to work smarter, deliver better care, and grow stronger.",
    primary: { label: "Start for free", href: "/start-for-free/" },
    secondary: { label: "Book a demo", href: "/start-for-free/" },
  },
  // The live site marks every module "Coming Soon"; kept as in the source.
  groups: [
    {
      title: "Clinic Management Suite",
      body: "Your clinic's digital backbone - from front desk to back office, all in one secure system.",
      cards: [
        { slug: "health-records", icon: "file-text", title: "Health Records", body: "Secure, centralized access to comprehensive patient data that supports clinical decision making and compliance.", link: "Explore Health Records" },
        { slug: "dashboard", icon: "bar-chart", title: "Dashboard", body: "Real-time insights into performance, patient flow, and operational KPIs to help you lead smarter.", link: "View Dashboard Features" },
        { slug: "branch-management", icon: "building", title: "Branches", body: "Seamlessly manage operations, staff, and patients across multiple locations from one hub.", link: "Manage Branches" },
        { slug: "claims-rcm", icon: "shield-check", title: "Claims - RCM", body: "Streamline the revenue cycle with automated claims processing, tracking, and reconciliation.", link: "Automate Claims" },
        { slug: "lab-radiology", icon: "flask", title: "Lab & Radiology", body: "Digitally integrated diagnostics and test tracking for faster results and better coordination.", link: "See Lab & Radiology Tools" },
        { slug: "pharmacy", icon: "pill", title: "Pharmacy", body: "Efficient prescription management and real-time inventory tracking for safer, smoother dispensing.", link: "Access Pharmacy Features" },
        { slug: "invoicing", icon: "receipt", title: "Invoicing", body: "Full financial control with ZATCA-compliant billing, reporting, and invoicing tools.", link: "See Invoicing Tools" },
        { slug: "solid-booking", icon: "calendar", title: "Solid Booking", body: "An AI-powered booking system that minimizes no-shows, fills your calendar, and improves patient flow.", link: "Try SolidBooking" },
      ] satisfies ModuleCard[],
    },
    {
      title: "ERP",
      body: "Your clinic’s financial and operational engine — from accounting to inventory, all connected in one intelligent system.",
      cards: [
        { slug: "accounting", icon: "calculator", title: "Accounting", body: "Manage your clinic’s finances with precision — track income, expenses, and profitability across branches in real time.", link: "Learn more" },
        { slug: "procurement", icon: "cart", title: "Procurement", body: "Automate supply ordering and track vendor performance across departments.", link: "Manage Procurement" },
        { slug: "human-resources", icon: "users", title: "Human Resources", body: "Simplify hiring, shift planning, payroll, and compliance in one place", link: "View HR Tools" },
        { slug: "inventory", icon: "package", title: "Inventory", body: "Monitor stock levels, prevent shortages, and control usage with real-time tracking.", link: "Track Inventory" },
      ] satisfies ModuleCard[],
    },
    {
      title: "Patient Engagement Tools",
      body: "Build lasting patient relationships with intelligent tools that improve communication, loyalty, and care accessibility.",
      cards: [
        { slug: "campaigns", icon: "megaphone", title: "Campaigns", body: "Deliver timely, relevant, and personalized messages through SMS & WhatsApp to keep patients engaged.", link: "Launch Campaigns" },
        { slug: "chatbot", icon: "bot", title: "ChatBot", body: "Automate patient engagement with 24/7 chat support — from appointment booking to FAQs, keeping your clinic always available.", link: "Discover Chatbot Features" },
        { slug: "agent-console", icon: "headset", title: "Agent Inbox", body: "One unified inbox for all patient conversations — helping your team respond faster, manage inquiries, and convert leads from ads or WhatsApp.", link: "Explore Agent Inbox" },
        { slug: "whatsapp", icon: "smartphone", title: "WhatsApp", body: "Connect with patients on their favorite channel — send reminders, updates, and offers through an official, fully integrated WhatsApp experience.", link: "Learn About WhatsApp Integration" },
      ] satisfies ModuleCard[],
    },
  ],
};
