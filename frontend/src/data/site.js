export const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const NAV_LINKS = [
  { label: "Destinations", to: "/destinations" },
  { label: "Holiday Packages", to: "/packages" },
  { label: "Experiences", to: "/#experiences" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const MARQUEE_ITEMS = [
  "Curated escapes",
  "Slow journeys",
  "Hidden corners",
  "Honest guidance",
  "Thoughtful itineraries",
  "Personal planning",
];

export const HOLIDAY_TYPES = [
  "Beach escapes",
  "City breaks",
  "Mountain retreats",
  "Cultural journeys",
  "Romantic getaways",
  "Family holidays",
  "Adventure & nature",
];

export const MONTHS = [
  "Flexible",
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const TRAVELER_OPTIONS = ["1 traveler", "2 travelers", "3-4 travelers", "5+ travelers"];

export const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "YouTube", href: "#" },
];

export const CONTACT_PLACEHOLDERS = {
  email: "[email address]",
  phone: "[phone number]",
  office: "[office address, city]",
  hours: "Mon-Fri, 9:00-17:00",
};
