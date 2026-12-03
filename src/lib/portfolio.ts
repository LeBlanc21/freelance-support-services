import {
  BriefcaseBusiness,
  Headphones,
  Megaphone,
  Palette,
  Film,
  ShieldCheck,
  Phone,
  Database,
  FolderOpen,
} from "lucide-react";
import { z } from "zod";

export const brandName = "Freelance Support Services";
export const profile = {
  name: "FSS Team",
  email: import.meta.env["VITE_CONTACT_EMAIL"] || "",
};
export const services = [
  {
    title: "Virtual Assistance",
    icon: BriefcaseBusiness,
    category: "Organization",
    description:
      "Give your day more breathing room with thoughtful, organized support for the work behind the scenes.",
    tasks: [
      "Inbox and calendar organization",
      "Meeting coordination and follow-ups",
      "Online research and task tracking",
    ],
  },
  {
    title: "Social Media Management",
    icon: Megaphone,
    category: "Digital presence",
    description: "Keep your brand present, consistent, and connected to the people who matter.",
    tasks: [
      "Content calendars and scheduling",
      "Caption writing and community engagement",
      "Performance tracking and reporting",
    ],
  },
  {
    title: "Graphic Design",
    icon: Palette,
    category: "Creative",
    description:
      "Bring ideas to life through clear, considered visuals that feel true to your brand.",
    tasks: [
      "Social media graphics",
      "Presentation and document layouts",
      "Promotional materials and visual assets",
    ],
  },
  {
    title: "Video Editing",
    icon: Film,
    category: "Creative",
    description:
      "Turn raw footage into purposeful content that holds attention and tells your story.",
    tasks: [
      "Short-form video editing",
      "Captions, clean cuts and transitions",
      "Platform-ready exports",
    ],
  },
  {
    title: "Content Moderation",
    icon: ShieldCheck,
    category: "Community",
    description: "Support a respectful online space with careful, policy-aligned content review.",
    tasks: [
      "Review against community guidelines",
      "Flag and escalate sensitive content",
      "Maintain moderation records",
    ],
  },
  {
    title: "Customer Support",
    icon: Headphones,
    category: "Communication",
    description:
      "Give your customers a helpful, human experience with attentive and clear communication.",
    tasks: [
      "Email and chat support",
      "Inquiry and issue triage",
      "Customer follow-ups and documentation",
    ],
  },
  {
    title: "Cold Calling",
    icon: Phone,
    category: "Outreach",
    description:
      "Start professional conversations with a prepared, respectful approach to outreach.",
    tasks: [
      "Script preparation and call handling",
      "Lead qualification and appointment setting",
      "Call notes and follow-up tracking",
    ],
  },
  {
    title: "Data Entry",
    icon: Database,
    category: "Organization",
    description:
      "Make information easier to use with accurate, structured, and carefully checked records.",
    tasks: [
      "Spreadsheet entry and formatting",
      "Data cleanup and record updates",
      "Accuracy checks and file organization",
    ],
  },
  {
    title: "Administrative Support",
    icon: FolderOpen,
    category: "Organization",
    description:
      "Keep everyday operations moving with dependable document and coordination support.",
    tasks: [
      "Document preparation and formatting",
      "File and record organization",
      "Scheduling and operational coordination",
    ],
  },
];
export const workflow = [
  {
    title: "Initial consultation",
    text: "We talk about your business, the work you need help with, and what a successful outcome looks like.",
  },
  {
    title: "Project planning",
    text: "We agree on deliverables, priorities, timelines, communication, and payment arrangements before work begins.",
  },
  {
    title: "Execution",
    text: "We work through the agreed plan with care, keeping your brand, guidelines, and objectives at the center.",
  },
  {
    title: "Review & communication",
    text: "You receive progress updates and review the work. We address feedback within our agreed revision scope.",
  },
  {
    title: "Delivery & support",
    text: "You receive the final files or completed tasks, with a clear handover and any support agreed for the project.",
  },
];
export const faqs = [
  [
    "What services can you help with?",
    "FSS Team offers virtual assistance, social media management, graphic design, video editing, content moderation, customer support, cold calling, data entry, and administrative support. We can combine services around your project needs.",
  ],
  [
    "Are you available for new projects?",
    "Availability is confirmed when you inquire. Share your preferred start date, expected workload, and deadlines so we can discuss whether the project is a good fit.",
  ],
  [
    "How will we communicate?",
    "We agree on a communication channel and update schedule before starting. Email, scheduled calls, or your preferred collaboration platform can be discussed.",
  ],
  [
    "What do you need to get started?",
    "A brief description of your goals, the deliverables you need, your timeline, and any relevant brand guidelines or materials. Access to business tools is arranged only when needed, using the minimum permissions required.",
  ],
  [
    "How long does a project take?",
    "Turnaround depends on the scope, complexity, and availability of materials. You receive an agreed timeline before work begins; urgent requests are considered individually.",
  ],
  [
    "Are revisions included?",
    "Revision rounds, feedback deadlines, and what counts as a change in scope are agreed in advance. This keeps expectations clear for both of us.",
  ],
  [
    "Can we work together on an ongoing basis?",
    "Yes, we can discuss project-based or ongoing support. The schedule, workload, and deliverables are agreed based on your needs and current availability.",
  ],
  [
    "How do pricing and payments work?",
    "A quote is provided after we clarify the scope. Rates, payment method, milestones, and any deposit are agreed in writing before work begins. No fixed pricing or payment method is assumed.",
  ],
];
export const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Use 100 characters or fewer."),
  email: z.email("Please enter a valid email address.").max(254),
  subject: z.string().trim().min(3, "Please add a subject.").max(150),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project.")
    .max(5000, "Use 5,000 characters or fewer."),
  consent: z.literal(true, {
    error: "Please agree to the privacy policy before sending.",
  }),
});
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ${brandName}` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | ${brandName}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
