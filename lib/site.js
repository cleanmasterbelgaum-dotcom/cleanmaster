// Single source of truth for business details.
// Everything here comes from https://cleanmasters.co.in/ — do not add unverified claims.

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://cleanmasters.co.in").replace(/\/$/, "");

export const business = {
  name: "Clean Master Facility Services",
  shortName: "Clean Master",
  tagline: "Spotless cleaning at your doorstep",
  phoneDisplay: "+91 72762 63126",
  phoneHref: "tel:+917276263126",
  phoneE164: "+917276263126",
  email: "cleanmaster.belgaum@gmail.com",
  address: {
    street: "Plot No. 40, Opposite Royal Public School, Basava Colony, Vaibhav Nagar",
    locality: "Belagavi",
    region: "Karnataka",
    postalCode: "590010",
    country: "IN",
  },
  // Confirm this number is active on WhatsApp before going live (not listed on the current website).
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917276263126").replace(/\D/g, ""),
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100075949328587",
    instagram: "https://www.instagram.com/cleanmaster_belgaum",
  },
  reviewsUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || "https://cleanmasters.co.in/testimonials/",
};

export const fullAddress = `${business.address.street}, ${business.address.locality}, ${business.address.region} ${business.address.postalCode}`;

export function whatsappLink(text = "Hi Clean Master, I would like a quote for a cleaning service.") {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About Us" },
  { href: "/#why-us", label: "Why Choose Us" },
  { href: "/#contact", label: "Contact" },
];

// `icon` maps to a Lucide icon name resolved in components/ServiceIcon.js
export const services = [
  {
    slug: "deep-cleaning",
    title: "Deep Cleaning Services",
    short: "Thorough top-to-bottom cleaning for homes and workplaces, including the corners routine cleaning misses.",
    icon: "sparkles",
    keyword: "Deep Cleaning Services in Belgaum",
    intro:
      "Our deep cleaning service is a detailed, top-to-bottom clean of your home or workplace. It is ideal before moving in or out, after renovation work, ahead of a festival or event, or simply when a space needs more than routine cleaning.",
    includes: ["Kitchens and cabinets", "Bathrooms and toilets", "Floors, skirting and corners", "Doors, windows and glass", "Fans, switchboards and fixtures"],
  },
  {
    slug: "home-cleaning",
    title: "Home Cleaning Services",
    short: "Reliable residential cleaning that keeps every room of your house fresh, hygienic and well kept.",
    icon: "home",
    keyword: "House Cleaning Services in Belgaum",
    intro:
      "Keep your home clean and comfortable with our residential cleaning services. Our team cleans living areas, bedrooms, kitchens and bathrooms with care, and the work can be planned around the rooms and tasks that matter most to you.",
    includes: ["Living rooms and bedrooms", "Kitchen surfaces and appliances", "Bathroom cleaning", "Floor mopping and dusting", "Balconies and entrances"],
  },
  {
    slug: "sofa-cleaning",
    title: "Sofa Cleaning Services",
    short: "Professional sofa cleaning that lifts dust, stains and odours to keep upholstery looking fresh.",
    icon: "sofa",
    keyword: "Sofa Cleaning in Belgaum",
    intro:
      "Sofas collect dust, spills and everyday stains that regular vacuuming cannot remove. Our professional sofa cleaning refreshes fabric upholstery at your home or office, helping your furniture look and feel cleaner.",
    includes: ["Fabric sofas and sectionals", "Cushions and seat covers", "Dining and office chairs", "Spot and stain treatment", "Odour freshening"],
  },
  {
    slug: "carpet-cleaning",
    title: "Carpet Cleaning Services",
    short: "Deep carpet cleaning that restores colour and freshness to rugs and carpets in homes and offices.",
    icon: "layers",
    keyword: "Carpet Cleaning in Belgaum",
    intro:
      "Carpets trap dust and dirt deep in their fibres. Our carpet cleaning service restores freshness to carpets and rugs in homes, offices and commercial spaces across Belagavi.",
    includes: ["Wall-to-wall carpets", "Area rugs", "Office carpet tiles", "Spot and stain treatment", "High-traffic areas"],
  },
  {
    slug: "office-cleaning",
    title: "Office Cleaning Services",
    short: "Clean, organised workspaces with office cleaning planned around your working hours.",
    icon: "building",
    keyword: "Office Cleaning Services in Belgaum",
    intro:
      "A clean office is a more pleasant and productive place to work. We clean workstations, cabins, meeting rooms, pantries and washrooms, and can schedule the work to suit your office hours.",
    includes: ["Workstations and cabins", "Meeting and reception areas", "Pantries and washrooms", "Glass partitions and windows", "Floor scrubbing"],
  },
  {
    slug: "water-tank-cleaning",
    title: "Water Tank Cleaning Services",
    short: "Water tank cleaning for overhead and underground tanks, for cleaner and safer water storage.",
    icon: "droplets",
    keyword: "Water Tank Cleaning in Belgaum",
    intro:
      "Sediment and dirt build up inside water tanks over time. Our water tank cleaning service cleans overhead and underground tanks so that the water stored at your home or building stays cleaner.",
    includes: ["Overhead tanks", "Underground sumps", "Sludge and sediment removal", "Tank wall scrubbing", "Residential and commercial tanks"],
  },
  {
    slug: "commercial-cleaning",
    title: "Commercial Cleaning Services",
    short: "Cleaning for shops, schools, colleges, institutes and commercial or industrial premises.",
    icon: "store",
    keyword: "Commercial Cleaning Services in Belgaum",
    intro:
      "We provide cleaning for commercial spaces including shops, showrooms, schools, colleges, tuition centres and industrial premises. Services include machine floor scrubbing, floor acid wash, glass cleaning and cleaning at height.",
    includes: ["Schools, colleges and institutes", "Shops and showrooms", "Industrial premises", "Machine floor scrubbing and acid wash", "Glass and height cleaning"],
  },
  {
    slug: "housekeeping",
    title: "Housekeeping Services",
    short: "Trained housekeeping staff provided on a monthly basis for homes, offices and businesses.",
    icon: "users",
    keyword: "Housekeeping Services in Belgaum",
    intro:
      "We provide housekeeping staff on a monthly basis for homes, offices and businesses. It is a simple way to keep your premises consistently clean without managing the work yourself.",
    includes: ["Monthly housekeeping staff", "Offices and commercial buildings", "Residential housekeeping", "Daily upkeep routines", "Requirements discussed in advance"],
  },
];

export const faqs = [
  {
    q: "What cleaning services does Clean Master provide in Belgaum?",
    a: "Clean Master Facility Services provides deep cleaning, home cleaning, sofa cleaning, carpet cleaning, office cleaning, water tank cleaning, commercial cleaning and monthly housekeeping services in Belgaum (Belagavi). We also offer glass cleaning, machine floor scrubbing, floor acid wash and cleaning at height.",
  },
  {
    q: "Do you provide professional deep cleaning services?",
    a: "Yes. Our deep cleaning service covers kitchens, bathrooms, floors, doors, windows, fans and fixtures. It works well before moving in or out, after renovation, or whenever your home or office needs more than routine cleaning.",
  },
  {
    q: "Do you offer sofa and carpet cleaning?",
    a: "Yes. We clean fabric sofas, chairs, cushions, carpets and rugs at homes and offices, helping to remove dust, stains and odours.",
  },
  {
    q: "Do you provide office and commercial cleaning?",
    a: "Yes. We clean offices, shops, schools, colleges, institutes and industrial premises, and we can provide housekeeping staff on a monthly basis.",
  },
  {
    q: "How can I request a cleaning service quotation?",
    a: "Fill in the quick enquiry form on this page, call us, or send us a WhatsApp message. Tell us the service you need, your location and the size of the space, and our team will get back to you with a quote.",
  },
  {
    q: "Do you provide water tank cleaning services?",
    a: "Yes. We clean overhead tanks and underground sumps for homes, apartments and commercial buildings, removing sludge and sediment that build up over time.",
  },
  {
    q: "How can I contact Clean Master Facility Services?",
    a: `Call us on ${business.phoneDisplay}, email ${business.email}, or visit us at ${fullAddress}. You can also message us on WhatsApp or use the enquiry form on this page.`,
  },
];

// Excerpts of Google reviews displayed on https://cleanmasters.co.in/testimonials/.
// Only add reviews that are genuinely published on the Google Business Profile.
export const reviews = [
  { name: "Praveen Pujar", rating: 5, text: "An excellent job of deep cleaning of the home." },
  { name: "Sheebarani Yahonappa", rating: 5, text: "We are over the moon with the sofa and carpet cleaning service!" },
  { name: "Rajendra Arakeri", rating: 5, text: "Basavaraj & his team members are sincere, prompt and knowledgeable." },
  { name: "Chetan", rating: 5, text: "Really very happy with the service and cost." },
  { name: "Govind Divekar", rating: 5, text: "Excellent work they have done." },
  { name: "Yeshaswini Prashanth", rating: 5, text: "Superb team work." },
];
