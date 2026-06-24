import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type StatItem = {
  value: string;
  label: string;
  detail: string;
};

export type FeatureItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type StepItem = {
  title: string;
  description: string;
};

export type EventItem = {
  title: string;
  date: string;
  time: string;
  format: string;
  attendees: string;
};

export type TestimonialItem = {
  name: string;
  role: string;
  quote: string;
};
