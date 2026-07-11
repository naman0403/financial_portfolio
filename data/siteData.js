import {
  BadgeCheck,
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PiggyBank,
  TrendingUp,
  Umbrella,
} from "lucide-react";

const whatsappMessage =
  "Hello, I visited your website and would like to discuss investment and insurance planning.";

export const siteData = {
  advisor: {
    name: "Dinesh Singh",
    shortName: "Dinesh",
    title: "Investment & Insurance Distributor",
    brand: "GROW WEALTH",
    designation: "AMFI Registered Mutual Fund Distributor",
    arn: "ARN-84809",
    image: "/images/advisor-photo.png",
    imageAlt: "Professional portrait of Dinesh Singh",
    biography:
      "Dinesh Singh works with individuals and families as an investment and insurance distributor under GROW WEALTH. His focus is to help clients understand suitable financial products, review their needs, and make informed decisions with clear, practical guidance.",
    philosophy:
      "The approach is built around understanding each client's goals, explaining available options in simple language, and supporting disciplined long-term financial planning without making return promises.",
  },
  contact: {
    phone: "+91 9876556180",
    phoneHref: "tel:+919876556180",
    whatsappNumber: "919876556180",
    whatsappMessage,
    email: "dineshsingh443@gmail.com",
    emailHref: "mailto:dineshsingh443@gmail.com",
    location: "Location available on Google Maps",
    locationUrl: "https://goo.gl/maps/x8NRUe25dbQNh52FA",
    openMutualFundAccountUrl: "http://p.njw.bz/64430",
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  trustStats: [
    { value: "ARN-84809", label: "AMFI Registered MFD" },
    { value: "GROW WEALTH", label: "Investment & Insurance" },
    { value: "NJ E-Wealth", label: "Account Service" },
  ],
  services: [
    {
      title: "Mutual Funds",
      description:
        "Mutual fund distribution support with guidance around goals, suitability, risk comfort, and time horizon.",
      icon: TrendingUp,
    },
    {
      title: "Insurance",
      description:
        "Support for reviewing protection needs and understanding suitable insurance options for individuals and families.",
      icon: Umbrella,
    },
    {
      title: "Capital Market",
      description:
        "Guidance to help clients understand capital market products within their broader financial plan.",
      icon: Landmark,
    },
    {
      title: "Fixed Income",
      description:
        "Assistance with understanding fixed income options for stability, income planning, and portfolio balance.",
      icon: PiggyBank,
    },
    {
      title: "Real Estate",
      description:
        "Product information and planning conversations for real estate as part of a wider financial picture.",
      icon: Landmark,
    },
    {
      title: "PMS",
      description:
        "Information support for Portfolio Management Services where suitable for the client's profile.",
      icon: BarChart3,
    },
  ],
  approach: [
    {
      title: "Personalized Planning",
      description:
        "Every discussion begins with the client's goals, responsibilities, preferences, and financial context.",
    },
    {
      title: "Goal-Based Approach",
      description:
        "Recommendations are framed around clear objectives rather than short-term market noise.",
    },
    {
      title: "Clear Guidance",
      description:
        "Investment and insurance choices are explained in practical language so clients can make informed decisions.",
    },
    {
      title: "Long-Term Relationships",
      description:
        "The focus is on consistent reviews, accountability, and guidance as life priorities evolve.",
    },
  ],
  experience: [
    {
      label: "Current Role",
      value: "Investment & Insurance Distributor",
      detail: "GROW WEALTH",
    },
    {
      label: "Registration",
      value: "ARN-84809",
      detail: "AMFI Registered Mutual Fund Distributor",
    },
    {
      label: "Products",
      value: "Mutual Funds, Capital Market, Fixed Income, Insurance, Real Estate, PMS",
      detail: "Product list taken from the shared digital vCard.",
    },
    {
      label: "Client Services",
      value: "Client Desk, MARS, NJ E-Wealth A/C Service",
      detail: "Service list taken from the shared digital vCard.",
    },
  ],
  contactCards: [
    { label: "Phone", value: "+91 9876556180", icon: Phone },
    { label: "WhatsApp", value: "+91 9876556180", icon: MessageCircle },
    { label: "Email", value: "dineshsingh443@gmail.com", icon: Mail },
    { label: "Location", value: "Open in Google Maps", icon: MapPin },
  ],
  highlights: [
    { label: "AMFI registered MFD", icon: HeartHandshake },
    { label: "Clear explanations", icon: BadgeCheck },
    { label: "NJ E-Wealth service", icon: CalendarCheck },
    { label: "GROW WEALTH", icon: BriefcaseBusiness },
  ],
  disclaimer:
    "Mutual fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. The information on this website is for general informational purposes only and should not be interpreted as a guarantee of returns or outcomes. Product suitability depends on each client's financial situation, objectives, and risk profile.",
  socialLinks: [],
};

export function getWhatsappUrl() {
  return `https://wa.me/${siteData.contact.whatsappNumber}?text=${encodeURIComponent(
    siteData.contact.whatsappMessage
  )}`;
}
