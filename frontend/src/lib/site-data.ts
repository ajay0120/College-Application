import {
  BookOpenCheck,
  BriefcaseBusiness,
  CalendarRange,
  FileSpreadsheet,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

import type {
  EventItem,
  FeatureItem,
  NavItem,
  StatItem,
  StepItem,
  TestimonialItem,
} from "@/types/site";

export const navItems: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Events", href: "#events" },
  { label: "Stories", href: "#testimonials" },
];

export const stats: StatItem[] = [
  {
    value: "2.4k+",
    label: "Interview experiences shared",
    detail: "Student-submitted campus placement stories and prep notes.",
  },
  {
    value: "180+",
    label: "Active hiring companies",
    detail: "Track internship and full-time drives across top recruiters.",
  },
  {
    value: "92%",
    label: "Students feel more confident",
    detail: "After using guided prep checklists, events, and peer insights.",
  },
];

export const features: FeatureItem[] = [
  {
    icon: MessageSquareText,
    title: "Real interview experiences",
    description:
      "Browse structured student stories with rounds, questions asked, results, and takeaways that actually help.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Placement-ready profiles",
    description:
      "Keep projects, skills, resume checkpoints, and application milestones in one clean dashboard.",
  },
  {
    icon: CalendarRange,
    title: "Campus event visibility",
    description:
      "Stay on top of mock drives, webinars, deadline alerts, and company sessions without the chaos.",
  },
  {
    icon: FileSpreadsheet,
    title: "Data-backed planning",
    description:
      "Turn scattered placement information into clear trends, timelines, and smarter application decisions.",
  },
  {
    icon: BookOpenCheck,
    title: "Prep resources that stick",
    description:
      "Use focused checklists, topic guides, and community tips built for college hiring journeys.",
  },
  {
    icon: Sparkles,
    title: "Premium student experience",
    description:
      "A polished interface with fast access, meaningful signals, and a calmer way to prepare for the next step.",
  },
];

export const steps: StepItem[] = [
  {
    title: "Create your student hub",
    description:
      "Set your target roles, graduation batch, and focus areas so the platform can surface the most relevant updates.",
  },
  {
    title: "Explore verified insights",
    description:
      "Read recent interview experiences, browse company patterns, and save the events or resources you want to revisit.",
  },
  {
    title: "Apply with confidence",
    description:
      "Use deadlines, prep reminders, and community feedback to stay consistent through each application cycle.",
  },
];

export const upcomingEvents: EventItem[] = [
  {
    title: "Product Internship Sprint",
    date: "July 03",
    time: "6:30 PM IST",
    format: "Live workshop",
    attendees: "240 students joined last time",
  },
  {
    title: "Resume Review Power Hour",
    date: "July 08",
    time: "5:00 PM IST",
    format: "Mentor clinic",
    attendees: "1:1 slots for final-year students",
  },
  {
    title: "Mock Technical Interview Day",
    date: "July 12",
    time: "11:00 AM IST",
    format: "Campus event",
    attendees: "Open to internship and placement tracks",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Rhea Sharma",
    role: "Final-year CSE student",
    quote:
      "Seeing recent interview experiences from seniors helped me prepare smarter. I stopped guessing and started practicing the right things.",
  },
  {
    name: "Aditya Menon",
    role: "Internship applicant",
    quote:
      "The event reminders and company-specific insights kept me organized during a busy semester. It felt like having a placement co-pilot.",
  },
  {
    name: "Neha Kulkarni",
    role: "Campus ambassador",
    quote:
      "This is the first student platform I’ve used that feels premium and practical at the same time. It makes college opportunities easier to act on.",
  },
];
