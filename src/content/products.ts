import type { IconName } from "@/components/ui/Icon";

/**
 * Product pages — single source of truth for copy.
 * Copied 1:1 from the approved Figma pages ("Website Redesign 2026"),
 * which mirror clinicy.com.sa. Nothing here is invented.
 *
 * KNOWN SOURCE ISSUES (kept as-is, need the content owner):
 *  - 14 of 16 pages reuse the Health Records stats (see DEFAULT_STATS).
 *  - Pharmacy reuses the Health Records features and roles.
 *  - Claims lists "Denial Tracking & Auto-Resubmission" twice with different bodies.
 *  - Every page uses the same testimonial.
 */

export type Stat = { prefix?: string; value: string; label: string };
export type Feature = { icon: IconName; title: string; body: string };
export type Role = { icon: IconName; title: string; body: string };
export type ProductVisual =
  | "health-records"
  | "dashboard"
  | "accounting"
  | "branches"
  | "lab"
  | "pharmacy"
  | "campaigns"
  | "procurement"
  | "hr";

export type Product = {
  slug: string;
  /** Short name used in menus and cards */
  name: string;
  h1: string;
  subtitle?: string;
  body: string[];
  visual: ProductVisual;
  stats: Stat[];
  features: Feature[];
  rolesTitle: string;
  roles: Role[];
};

const f = (icon: IconName, title: string, body: string): Feature => ({ icon, title, body });

const DEFAULT_STATS: Stat[] = [
  { value: "55%", label: "fewer medical errors (McKinsey)" },
  { value: "30%", label: "faster diagnoses (McKinsey)" },
  { value: "100%", label: "paperless workflows" },
  { prefix: "Up to", value: "10 MINUTES", label: "saved per patient" },
];

const WORKFLOWS = "Everyday Workflows, Supercharged";

export const TESTIMONIAL = {
  quote: "“With Clinicy, we went fully digital in 30 days - it's faster, cleaner, and audit-ready.”",
  author: "Medical Director — Riyadh",
};

export const STATS_TITLE = "Why Clinics Love It";

export const PRODUCTS: Product[] = [
  {
    slug: "health-records",
    name: "Health Records",
    h1: "Health Records",
    subtitle: "Centralized, Real-Time Patient Records - Built for Better Care",
    body: [
      "Keep every patient's story in one secure place - from vitals to visits. accessible by your entire team, in real-time, on any device.",
      "Clinicy's EMR is designed for Saudi clinics with bilingual support, regulatory compliance, and seamless connections to lab, pharmacy. billing, and insurance.",
    ],
    visual: "health-records",
    stats: DEFAULT_STATS,
    features: [
      f("id-card", "Digital Patient Profiles", "Every encounter, note, allergy, and document in one place."),
      f("clipboard-list", "Medical History & Allergies", "Track chronic conditions, previous procedures, and drug sensitivities."),
      f("copy", "Smart Notes & Templates", "Speed up documentation with structured forms tailored to each specialty."),
      f("activity", "Vitals & Alerts", "Auto-track key measurements with real-time alerts."),
      f("link", "Lab, Pharmacy & Billing Integration", "Send orders, prescribe meds, and generate invoices - all in one flow."),
      f("paperclip", "Secure Attachments", "Easily upload lab results, scans, IDs, and consent forms."),
      f("lock", "Privacy-First Access Control", "Granular permissions with full audit logs by role."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("stethoscope", "Doctors", "See the full picture before every consult."),
      f("heart-pulse", "Nurses", "Log vitals and notes from mobile."),
      f("headset", "Front Desk", "Attach files with one click."),
      f("sliders", "Managers", "Track record usage and spot gaps."),
    ],
  },
  {
    slug: "claims-rcm",
    name: "Claims - RCM",
    h1: "Claims & Revenue Cycle Management (RCM)",
    subtitle: "Faster Claims. Fewer Rejections. Better Cash Flow.",
    body: [
      "Clinicy’s Claims & RCM solution automates your entire insurance and billing workflow — from eligibility checks to payer validation to claim submission — so you can get paid faster, stay compliant, and reduce manual work.",
      "Built for Saudi clinics and fully compatible with NPHIES (coming soon) and ZATCA, this module helps teams stay ahead of rejections, denials, and delays with real-time tracking and automated follow-ups.",
    ],
    visual: "health-records",
    stats: DEFAULT_STATS,
    features: [
      f("send", "Electronic Claims Submission", "Submit claims directly from the EMR, pharmacy, or service point. Validate against payer rules before submission."),
      f("user-check", "Real-Time Eligibility Checks", "Submit claims directly from the EMR, pharmacy, or service point. Validate against payer rules before submission."),
      f("refresh", "Denial Tracking & Auto-Resubmission", "Automatically flag and retry denied claims with updated coding or supporting documentation."),
      f("refresh", "Denial Tracking & Auto-Resubmission", "Visualize submitted, pending, denied, and approved claims in a clean, real-time view."),
      f("upload", "Batch Claims Upload & Reconciliation", "Upload large claim sets and track remittance advice to reconcile payments faster."),
      f("receipt", "Integrated Billing", "Link claim creation directly to accounting and ZATCA-compliant invoicing with unified records."),
      f("layers", "Multi-Payer Support", "Track and manage claims for multiple insurance companies with status breakdowns by payer."),
      f("shield-check", "Audit Logs & Compliance Reports", "Meet regulator demands with searchable audit trails, role-based access, and exportable claim logs."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("shield-check", "Insurance Coordinators", "Verify coverage, fix denials, and submit batches in one place."),
      f("wallet", "Finance", "See claim and invoice status instantly, synced with accounting."),
      f("briefcase", "Clinic Owner", "Monitor cash flow performance and denial trends across branches."),
    ],
  },
  {
    slug: "dashboard",
    name: "Dashboard",
    h1: "Dashboard",
    subtitle: "Your Clinic’s Performance at a Glance",
    body: [
      "Track your clinic’s most important metrics in one clear, customizable dashboard. With real-time updates, comparative insights, and exportable reports, Clinicy’s dashboard turns daily data into decisive action.",
      "Designed for Saudi healthcare operations, the dashboard works across branches, specialties, and staff levels — empowering owners, managers, and coordinators to stay aligned and in control.",
    ],
    visual: "dashboard",
    stats: [
      { value: "55%", label: "fewer medical errors (McKinsey)" },
      { value: "30%", label: "faster diagnoses (McKinsey)" },
      { value: "100%", label: "paperless workflows" },
      { prefix: "Up to", value: "10", label: "minutes saved per patient" },
    ],
    features: [
      f("bar-chart", "Live KPI Cards", "Track patient visits, revenue, booking channels, service usage, cancellation rate, and no-shows — all updated in real time."),
      f("arrow-left-right", "Branch & Doctor Comparison", "Visualize key performance indicators across multiple branches and providers with side-by-side or stacked views."),
      f("bar-chart", "Reports Panel", "Dive into appointment summaries, user activity, and practitioner performance. Filter by custom date range, service type, or provider."),
      f("filter", "Custom Filters & Presets", "Apply filters by department, user role, or service, and save commonly used presets for quick access."),
      f("trending-up", "Revenue Insight Snapshots", "Link directly to accounting modules to display paid, pending, and overdue invoices per service line or doctor."),
      f("calendar", "Daily Schedule Preview", "Integrate real-time scheduling to see booked vs. available appointment slots."),
      f("lock", "Access Control", "Permission-based dashboards let owners, HR, operations, and doctors each see what they need — and nothing more."),
      f("download", "Export-Ready Views", "Download XLS snapshots for board reviews or health authority reporting."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("briefcase", "Owners", "View business health by branch, provider, or department."),
      f("sliders", "Operations Teams", "Monitor workflow bottlenecks and optimize staff utilization."),
      f("id-card", "HR Teams", "Track attendance, shift gaps, and performance per employee."),
      f("stethoscope", "Doctors & Coordinators", "Review schedules and upcoming appointments to improve daily planning."),
    ],
  },
  {
    slug: "invoicing",
    name: "Invoicing",
    h1: "Invoicing",
    subtitle: "Smart, Compliant, and Effortless",
    body: [
      "Clinicy’s Invoicing module takes the complexity out of billing. Generate, send, and track invoices instantly — all fully ZATCA-compliant and connected to your clinic’s workflow. Whether it’s a single visit, package, or insurance claim, Clinicy automates the process end-to-end, ensuring accuracy and compliance every time.",
    ],
    visual: "accounting",
    stats: DEFAULT_STATS,
    features: [
      f("receipt", "Automated Billing", "Trigger invoices automatically once a service is completed or a claim is approved."),
      f("banknote", "Refund & Credit Notes", "Easily issue adjustments or cancellations directly from the invoice screen."),
      f("credit-card", "Integrated Payments", "Record cash, card, and bank payments in one unified dashboard."),
      f("bell", "Smart Notifications", "Patients receive instant payment confirmations and reminders."),
      f("building", "Multi-Branch Support", "Manage invoices across all branches — with centralized visibility and control."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("headset", "Front Desk", "Issue invoices without switching screens."),
      f("wallet", "Finance", "Reconcile faster, with zero duplication."),
      f("briefcase", "Clinic Owners", "Monitor revenue flow and performance by department or service."),
    ],
  },
  {
    slug: "branch-management",
    name: "Branches",
    h1: "Branch Management Solutions",
    subtitle: "Centralized Oversight. Consistent Operations.",
    body: [
      "Managing multiple clinics doesn’t need to mean multiple systems. Clinicy’s Branch Management module gives you a single command center to unify operations across all locations — scheduling, staffing, financials, and KPIs — all in one place.",
      "Built for regional growth, franchise networks, and multi-location medical groups, this solution is ideal for scaling without losing visibility, compliance, or performance control.",
    ],
    visual: "branches",
    stats: DEFAULT_STATS,
    features: [
      f("layout-dashboard", "Unified Control Panel", "Manage all branches from a single dashboard. Filter views by location, department, or service."),
      f("calendar", "Cross-Branch Scheduling", "Book staff, rooms, and services across branches without conflict or duplication."),
      f("bar-chart", "Consolidated KPIs & Reports", "View revenue, no-shows, inventory levels, and performance metrics across all clinics — in one screen."),
      f("receipt", "Multi-Branch Billing & Accounting", "Generate consolidated or location-specific invoices. Track shared expenses and staff costs."),
      f("lock", "Location-Based Access Controls", "Ensure staff can only view or act within assigned branches. Role- and location-scoped permissions with audit trails."),
      f("share", "Shared Resource Pools", "Enable floating nurses, mobile specialists, or diagnostic machines to serve multiple clinics efficiently."),
      f("refresh", "Real-Time Branch Syncing", "Ensure every branch is operating on the latest data — schedules, records, inventory, or financials."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("building", "Head Office", "Monitor KPIs, revenue, and staffing across regions."),
      f("sliders", "Operations", "Shift staff and services where needed with zero manual updates."),
      f("wallet", "Finance", "Reconcile multi-branch billing and generate unified reports for leadership."),
      f("monitor", "IT or Admin", "Set access rights by branch and track activity logs."),
    ],
  },
  {
    slug: "lab-radiology",
    name: "Lab & Radiology",
    h1: "Lab & Radiology (Coming Soon)",
    subtitle: "Smarter Diagnostics. Connected Care.",
    body: [
      "Clinicy’s Lab & Radiology module brings diagnostics into the heart of the patient experience. From test requests to result delivery, everything is digitized, traceable, and fully integrated with the EMR and clinical workflows — keeping doctors informed and patients in the loop.",
      "Built for busy clinics and multi-location practices, this solution ensures timely testing, secure result sharing, and better coordination between care and diagnostics.",
    ],
    visual: "lab",
    stats: DEFAULT_STATS,
    features: [
      f("flask", "Digital Test Requests", "Doctors order labs and imaging with a few clicks during the consultation — linked automatically to the patient’s EMR."),
      f("clock", "Status Tracking & Alerts", "Real-time tracking of request status: pending, in progress, completed, uploaded."),
      f("upload", "Result Uploads & Sharing", "Attach lab reports, radiology images, and findings securely to the patient's profile. Share with patients via the app or SMS."),
      f("copy", "Customizable Templates", "Set predefined test panels or imaging protocols to save time and standardize workflows."),
      f("flask", "Internal Lab Management Tools", "Track technician workloads, processing times, and department-level performance."),
      f("bell", "Patient Notifications", "Notify patients instantly when results are ready — increasing satisfaction and reducing inbound calls."),
      f("building", "Branch-Aware Requests", "Send requests to internal labs or partner facilities depending on branch and test type."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("stethoscope", "Doctors", "Order labs or imaging mid-consultation and view results without switching systems."),
      f("flask", "Lab & Radiology Staff:", "Manage daily queues, track SLAs, and streamline report"),
      f("user", "Patients", "Receive secure access to results and updates, automatically."),
    ],
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    h1: "Pharmacy",
    subtitle: "Streamlined Dispensing. Safer Prescriptions.",
    body: [
      "Clinicy’s Pharmacy module connects your prescribing and dispensing workflows — so that doctors, pharmacists, and patients stay aligned in real time. From medication tracking to stock levels to billing, everything is synchronized, secure, and simple.",
      "Whether you're managing a single clinic or a chain of locations, the pharmacy module ensures safe, efficient, and fully auditable medication handling.",
    ],
    visual: "pharmacy",
    stats: DEFAULT_STATS,
    features: [
      f("id-card", "Digital Patient Profiles", "Every encounter, note, allergy, and document in one place."),
      f("clipboard-list", "Medical History & Allergies", "Track chronic conditions, previous procedures, and drug sensitivities."),
      f("copy", "Smart Notes & Templates", "Speed up documentation with structured forms tailored to each specialty."),
      f("activity", "Vitals & Alerts", "Auto-track key measurements with real-time alerts."),
      f("link", "Lab, Pharmacy & Billing Integration", "Send orders, prescribe meds, and generate invoices - all in one flow."),
      f("paperclip", "Secure Attachments", "Easily upload lab results, scans, IDs, and consent forms."),
      f("lock", "Privacy-First Access Control", "Granular permissions with full audit logs by role."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("stethoscope", "Doctors", "See the full picture before every consult."),
      f("heart-pulse", "Nurses", "Log vitals and notes from mobile."),
      f("headset", "Front Desk", "Attach files with one click."),
      f("sliders", "Managers", "Track record usage and spot gaps."),
    ],
  },
  {
    slug: "solid-booking",
    name: "Solid Booking",
    h1: "Solid Booking",
    subtitle: "The Smarter Way to Book Care",
    body: [
      "SolidBooking is Clinicy’s intelligent booking engine — designed to do more than just schedule appointments. It reduces no-shows, fills your calendar with high-value visits, and gives patients a frictionless, modern way to connect with your clinic.",
      "Built for the realities of busy front desks and mobile-first patients, SolidBooking blends AI, automation, and behavioral insight to drive better outcomes for everyone.",
    ],
    visual: "health-records",
    stats: [
      { prefix: "Up to", value: "85%", label: "fewer no-shows with automated reminders and behavior-based routing" },
      { prefix: "Up to", value: "5 hours", label: "cut from scheduling time per week" },
      { value: "100%", label: "paperless workflows" },
      { prefix: "Up to", value: "10 MINUTES", label: "saved per patient" },
    ],
    features: [
      f("sparkle", "AI-Powered Booking Rules", "Automatically match patients to available providers based on specialty, service, language, and visit type."),
      f("message", "Multi-Channel Access", "Allow patients to book via website widget, mobile app, WhatsApp, or directly from a campaign link."),
      f("bell", "Smart Reminders & Confirmations", "Send confirmations, pre-visit instructions, and timed reminders — reducing no-shows and confusion."),
      f("calendar", "Calendar Sync & Fill Logic", "Identify gaps, cancellations, or high-traffic days and optimize scheduling flow automatically."),
      f("hourglass", "Smart Waitlist Management", "Based on real clinic challenges with waiting lists and congestion, SolidBooking includes an AI-powered waitlist. When a scheduled appointment is canceled, the system automatically upgrades the next patient in the queue to the most suitable available time — without manual effort. This dramatically reduces appointment loss and improves patient satisfaction."),
      f("layout-dashboard", "Admin Dashboard", "Track booking sources, peak hours, and cancellation trends in one visual dashboard."),
      f("target", "No-Show Pattern Detection", "Flag patients with frequent missed appointments and route them to priority slots or follow-up campaigns."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("headset", "Receptionists", "Automate the back-and-forth of scheduling and rescheduling."),
      f("megaphone", "Marketing Team", "Turn campaigns into booked appointments with trackable links."),
      f("stethoscope", "Doctors", "See fuller calendars with qualified appointments."),
      f("user", "Patients", "Book care anytime, without calling or waiting."),
    ],
  },
  {
    slug: "campaigns",
    name: "Campaigns",
    h1: "Campaigns (Coming Soon)",
    subtitle: "Engage. Educate. Fill Your Calendar.",
    body: [
      "Clinicy’s Campaigns module turns your communication channels into growth engines. Reach the right patients at the right time with personalized SMS and WhatsApp messages — all linked directly to bookings, reminders, and loyalty flows.",
      "Whether you’re promoting flu shots, reminding patients to follow up, or filling schedule gaps, Campaigns helps you do it fast, track results, and drive real outcomes.",
    ],
    visual: "campaigns",
    stats: DEFAULT_STATS,
    features: [
      f("message", "Multi-Channel Messaging", "Send messages via SMS, WhatsApp, or both — with branded sender ID and dynamic fields."),
      f("target", "Targeted Segments", "Create lists based on visit history, service type, doctor, or patient behavior."),
      f("copy", "Smart Templates", "Use proven templates or create your own for follow-ups, offers, reminders, and events."),
      f("link", "Click-to-Book Links", "Include one-tap booking links powered by SolidBooking™ for instant conversion."),
      f("split", "A/B Testing & Insights", "Test different messages or timings and compare results to improve effectiveness."),
      f("bar-chart", "Performance Dashboard", "Track opens, clicks, booking rates, and revenue generated — all from one dashboard."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("megaphone", "Marketing Team", "Run seasonal campaigns, track ROI, and grow loyalty."),
      f("sliders", "Operations", "Fill low-demand slots or promote new services."),
      f("headset", "Receptionists", "Reduce call volume with automated outreach."),
      f("user", "Patients", "Stay informed and engaged with timely updates."),
    ],
  },
  {
    slug: "chatbot",
    name: "ChatBot",
    h1: "Chatbot",
    subtitle: "Smarter Conversations. Happier Patients.",
    body: [
      "Clinicy’s Chatbot is your always-on digital assistant — helping your clinic stay connected with patients 24/7. From booking appointments and answering FAQs to sharing invoices or reminders, the Chatbot automates everyday interactions so your team can focus on care.",
      "Whether you’re a small clinic or a multi-branch network, Clinicy’s Chatbot delivers personalized, automated conversations that improve response time, reduce no-shows, and boost patient satisfaction — all while staying fully integrated with your Clinicy platform.",
    ],
    visual: "campaigns",
    stats: DEFAULT_STATS,
    features: [
      f("calendar", "Appointment Booking", "Patients can schedule, reschedule, or cancel appointments directly through chat — synced automatically with your Clinicy calendar."),
      f("bell", "Smart Reminders", "Send automated reminders for upcoming visits, follow-ups, or unpaid invoices — reducing no-shows and delays."),
      f("credit-card", "Integrated Payments", "Share payment links and invoice summaries directly in chat for faster, easier collections."),
      f("bot", "AI-Powered Responses", "Instantly answer patient questions about services, timings, insurance coverage, and more."),
      f("megaphone", "Broadcast Messaging", "Send announcements, offers, or health campaigns to your patient base — all within the same chat flow."),
      f("message", "Multichannel Support", "Connect seamlessly through WhatsApp, website widget, or social channels."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("briefcase", "Clinic Owners", "Gain visibility into patient engagement and satisfaction trends."),
      f("sliders", "Operation Managers", "Monitor chat performance and response time."),
      f("headset", "Front Desk", "Reduce repetitive calls and focus on in-clinic patients."),
      f("user", "Patients", "Get instant answers and convenience — anytime, anywhere."),
    ],
  },
  {
    slug: "whatsapp",
    name: "WhatsApp",
    h1: "WhatsApp",
    subtitle: "The Most Trusted Channel for Patient Engagement",
    body: [
      "With Clinicy, WhatsApp becomes more than just a chat app — it’s your clinic’s communication powerhouse. From appointment reminders and payment confirmations to follow-ups and marketing campaigns, Clinicy’s WhatsApp integration helps you connect with patients instantly, naturally, and professionally.",
      "Designed for healthcare, built for trust — Clinicy’s WhatsApp channel keeps your patients informed, engaged, and loyal with every message.",
    ],
    visual: "campaigns",
    stats: DEFAULT_STATS,
    features: [
      f("bell", "Appointment Reminders", "Reduce no-shows with automatic reminders and confirmations sent directly via WhatsApp."),
      f("bell", "Smart Notifications", "Instantly alert patients about payments, prescriptions, or lab results — all synced from your Clinicy dashboard."),
      f("message", "Two-Way Conversations", "Let patients ask questions, reschedule visits, or request information without calling the clinic."),
      f("megaphone", "Marketing Campaigns", "Promote new services, health packages, or offers through targeted WhatsApp broadcasts."),
      f("shield-check", "Secure & Compliant", "Clinicy ensures all WhatsApp interactions stay confidential, encrypted, and healthcare-safe."),
      f("link", "Integrated Experience", "Messages, responses, and updates all appear within Clinicy — no need to switch between tools."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("briefcase", "Clinic Owners", "Strengthen patient loyalty and reduce operational costs."),
      f("sliders", "Operation Managers", "Track delivery, response, and engagement metrics in real time."),
      f("headset", "Front Desk", "Manage all WhatsApp chats in one screen — fast, organized, and efficient."),
      f("user", "Patients", "Get instant communication, reminders, and updates right in their favorite app."),
    ],
  },
  {
    slug: "agent-console",
    name: "Agent Inbox",
    h1: "Agent Console",
    subtitle: "One Inbox. Every Conversation.",
    body: [
      "Clinicy’s Agent Console brings all your patient interactions together, WhatsApp, website chat, and social messages into one powerful, easy-to-use inbox. Your front-desk or support team can now chat with patients, answer inquiries, and convert new leads all from a single screen.",
      "Whether it’s a returning patient asking about a report, or a new customer clicking your WhatsApp ad, Clinicy’s Agent Console helps your team respond faster, personalize every chat, and close more appointments.",
    ],
    visual: "health-records",
    stats: DEFAULT_STATS,
    features: [
      f("user-plus", "Lead Conversion from Ads", "Turn ad clicks into appointments. Respond instantly to Click-to-WhatsApp (CTWA) leads and convert interest into visits."),
      f("id-card", "Patient Profile View", "Access patient details, visit history, and outstanding invoices directly while chatting."),
      f("sparkle", "Smart Assignment", "Automatically route conversations to the right department, branch, or staff member."),
      f("copy", "Saved Replies & Templates", "Use pre-approved messages for faster, consistent responses."),
      f("bar-chart", "Performance Insights", "Track response time, resolution rate, and conversion metrics by agent or team."),
      f("bot", "Co-pilot Assit", "Clinicy’s built-in AI assistance the best replies and actions based on patient and clinic content."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("briefcase", "Clinic Owners", "See how engagement turns into measurable bookings and revenue."),
      f("megaphone", "Sales & Marketing Teams", "Convert CTWA leads faster and track ROI."),
      f("headset", "Front Desk", "Manage all patient chats in one place and reduce missed inquiries."),
      f("sliders", "Operations Managers", "Monitor team performance and chat quality."),
    ],
  },
  {
    slug: "accounting",
    name: "Accounting",
    h1: "Accounting & Invoicing",
    subtitle: "Financial Control, Built-In",
    body: [
      "Clinicy’s Accounting module gives you a complete financial overview — from income and expenses to profitability per branch or department. Every transaction is transparent, traceable, and audit-ready so you can make confident business decisions without external systems.",
    ],
    visual: "accounting",
    stats: DEFAULT_STATS,
    features: [
      f("bar-chart", "Real-Time Financial Reporting", "Instant insights into revenue trends, cost distribution, and profit margins."),
      f("layers", "Multi-Branch Cost Centers", "Track income and expenses per location, department, or provider."),
      f("filter", "Smart Filters & Exports", "Drill into data by date, service, or branch, and export to Excel."),
      f("wallet", "Expense Management", "Record and categorize expenses directly within Clinicy."),
      f("trending-up", "Revenue Analytics", "Identify your most profitable services, doctors, and branches."),
      f("shield-check", "Audit-Ready Compliance", "Easily generate financial statements and stay aligned with ZATCA requirements."),
    ],
    rolesTitle: "Built for Every Role",
    roles: [
      f("briefcase", "Clinic Owners", "Stay on top of financial health and growth"),
      f("wallet", "Finance Teams", "Work faster with accurate, centralized data."),
      f("sliders", "Operations Managers", "Align budgets, targets, and results effortlessly."),
    ],
  },
  {
    slug: "procurement",
    name: "Procurement",
    h1: "Procurement",
    subtitle: "Simplified Purchasing. Smarter Spending.",
    body: [
      "Clinicy’s Procurement module brings clarity and control to how your clinic buys supplies, services, and equipment. Whether you’re ordering a single item or managing vendor contracts across branches, Clinicy streamlines every step — from request to approval to delivery.",
      "Integrated with inventory, accounting, and branch permissions, this module helps clinics avoid shortages, control costs, and stay compliant.",
    ],
    visual: "procurement",
    stats: DEFAULT_STATS,
    features: [
      f("clipboard-list", "Purchase Requests", "Let authorized users request items with quantity, urgency, and vendor suggestions."),
      f("briefcase", "Vendor Management", "Store vendor profiles, track performance, and tag preferred suppliers per item or department."),
      f("clipboard-check", "Approval Workflows", "Set rules for multi-level approvals based on amount, category, or location."),
      f("file-text", "Purchase Order Generation", "Create and send official POs directly from approved requests, linked to supplier profiles."),
      f("truck", "Order Status Tracking", "Monitor every PO from draft to delivery with status updates and expected arrival dates."),
      f("receipt", "Invoice Matching", "Match vendor invoices to purchase orders and goods received notes to ensure accuracy"),
      f("layers", "Cost Center Integration", "Assign expenses to the right branch, service line, or department for better tracking."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("cart", "Procurement Officers", "Track requests, send POs, and manage vendor"),
      f("wallet", "Finance Teams", "Validate payments against actual deliveries."),
      f("building", "Branch Managers", "Approve orders and monitor delivery status"),
      f("package", "Inventory Leads", "Replenish stock with fewer errors and less waste."),
    ],
  },
  {
    slug: "human-resources",
    name: "Human Resources",
    h1: "Manage Your People, Effortlessly",
    body: [
      "Clinicy’s Human Resources module simplifies every step of the employee lifecycle — from onboarding and scheduling to attendance, payroll, and performance. It’s built for clinics that want to spend less time on admin and more time on care.",
      "Whether you're managing nurses, receptionists, doctors, or admin staff, Clinicy keeps your HR data centralized, secure, and easy to manage across branches.",
    ],
    visual: "hr",
    stats: DEFAULT_STATS,
    features: [
      f("id-card", "Staff Profiles", "Create detailed records for every team member — including roles, branches, contracts, and employment history."),
      f("calendar", "Shift Scheduling", "Assign shifts based on availability, workload, or branch needs with an easy drag-and-drop planner."),
      f("clock", "Attendance Tracking", "Log check-ins, absences, overtime, and late arrivals automatically or manually."),
      f("calendar", "Leave Management", "Enable staff to request time off, track balances, and route approvals through HR."),
      f("calculator", "Payroll Integration", "Generate salaries with built-in rules for overtime, holidays, deductions, and leave."),
      f("lock", "Role-Based Access", "Control what users can see or do in the HR system based on job function and clearance level."),
      f("bar-chart", "Performance Overview", "Track appraisals, training records, and manager feedback in one structured view."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("id-card", "HR Managers", "Access all employee data, contracts, and activity in one place."),
      f("sliders", "Operations Leads", "Build rotas based on availability and fill scheduling gaps."),
      f("user-check", "Admins", "Set permissions, onboard new users, and manage leave"),
    ],
  },
  {
    slug: "inventory",
    name: "Inventory",
    h1: "Inventory",
    subtitle: "Know What’s in Stock—Always",
    body: [
      "Clinicy’s Inventory module gives you real-time control over every item that matters — from surgical gloves to diagnostic equipment to pharmaceuticals. Track, replenish, and report with confidence across all your clinic locations.",
      "Integrated with procurement, pharmacy, and lab workflows, this module ensures teams stay supplied without overstocking or waste.",
    ],
    visual: "health-records",
    stats: DEFAULT_STATS,
    features: [
      f("package", "Automated Stock Updates", "Every dispense, use, or delivery updates inventory levels instantly."),
      f("bell", "Reorder Alerts & Thresholds", "Get notified before items run low — set custom minimums per product and branch."),
      f("arrow-left-right", "Stock Transfers", "Move items between branches or departments with full traceability."),
      f("history", "Usage Logs & Waste Tracking", "Track what’s used, when, and by whom — including damaged or expired items."),
      f("link", "Integrated Workflows", "Link inventory with lab requests, prescriptions, and procurement for seamless flow."),
      f("hourglass", "Batch & Expiry Management", "Monitor expiration dates, batch numbers, and supplier history."),
      f("map-pin", "Multi-Location Inventory", "Separate and compare stock by branch, zone, or room."),
    ],
    rolesTitle: WORKFLOWS,
    roles: [
      f("user-check", "Admins", "Monitor supplies and reorder points from a single screen."),
      f("flask", "Lab & Pharmacy Staff", "Request and record usage directly within their workflow"),
      f("wallet", "Finance Teams", "Track costs and consumption by category, department, or branch."),
    ],
  },
];

export const productBySlug = (slug: string): Product | undefined => PRODUCTS.find((p) => p.slug === slug);
export const productHref = (slug: string): string => `/products/${slug}/`;
