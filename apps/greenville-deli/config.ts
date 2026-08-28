import type { BusinessConfig } from "@locallift/restaurant-core";

const source = "Category confirmed on greenvilledeli.ie; exact items, prices and allergens require owner approval";

export const business = {
  slug: "greenville-deli",
  leadId: "PW-008",
  variant: "greenville",
  name: "Greenville Deli Inchicore",
  shortName: "Greenville Deli",
  category: "Deli & cafe",
  location: "Inchicore",
  address: "5A Tyrconnell Road, Inchicore, Dublin 8, D08 R8Y2",
  phone: "085 829 4203",
  email: "hi@greenvilledeli.ie",
  hours: ["Monday–Saturday: 8:00am–4:00pm", "Sunday: 9:00am–3:00pm"],
  hoursStatus: "confirmed",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Greenville%20Deli%205A%20Tyrconnell%20Road%20Inchicore%20Dublin%208",
  socialLinks: [{ label: "Instagram", url: "https://www.instagram.com/greenvilledeli/" }],
  eyebrow: "Deli, breakfast & sandwiches · Inchicore",
  headline: "Good food, clearly served.",
  intro: "An editorial-style concept that gives Greenville Deli a faster route to breakfast, sandwiches, drinks, catering and practical visit details.",
  story: [
    "Greenville Deli’s official website confirms its Inchicore location, contact details, weekly hours and menu categories including breakfast, sandwiches and drinks.",
    "This concept reorganises those confirmed essentials into a compact mobile journey. Exact dishes, pricing, allergen information and owner photography remain intentionally unpublished until approved.",
  ],
  proof: ["Official details checked", "Breakfast", "Sandwiches", "Catering shop"],
  serviceCards: [
    { title: "Morning made simple", text: "Verified opening hours and a clear breakfast category help customers plan a visit quickly." },
    { title: "Lunch without the hunt", text: "Sandwiches and drinks are surfaced as confirmed categories, with final items awaiting the owner’s menu." },
    { title: "Catering pathway", text: "A focused route for catering information can replace a scattered shop journey once the owner confirms the offer." },
  ],
  menuStatus: "verified-subset",
  menuSource: "the current official Greenville Deli website",
  menu: [
    { id: "gd-breakfast", name: "Breakfast selection", category: "Breakfast", description: "Confirmed category preview. Current dishes and prices will be added from the owner-approved menu.", price: null, sourceLabel: source, verified: true },
    { id: "gd-sandwiches", name: "Sandwich selection", category: "Sandwiches", description: "Confirmed category preview for the final owner-approved sandwich list.", price: null, sourceLabel: source, verified: true },
    { id: "gd-drinks", name: "Drinks selection", category: "Drinks", description: "Confirmed category preview. Sizes, options and prices remain to be supplied.", price: null, sourceLabel: source, verified: true },
  ],
  gallery: [
    { title: "Deli counter", prompt: "Replace with a current owner-approved counter photograph." },
    { title: "Breakfast detail", prompt: "Replace with a real current breakfast item and confirmed caption." },
    { title: "Sandwich craft", prompt: "Replace with a licensed preparation or finished-sandwich photograph." },
    { title: "Tyrconnell welcome", prompt: "Replace with a current exterior photograph taken with permission." },
  ],
  designNote: "Editorial deli labels, warm paper, forest green and tomato red",
  heroArtLabel: "Packed fresh in Inchicore",
  homeSectionTitle: "A neighbourhood deli, easier to discover.",
  menuPageTitle: "Breakfast, lunch, sorted.",
  menuPageIntro: "Confirmed categories are shown now; exact dishes, prices and allergens stay clearly marked for owner approval.",
} satisfies BusinessConfig;
