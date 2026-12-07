// Patients reach the clinic (Saket, opposite Malviya Nagar Metro, Yellow Line) from across Delhi NCR.
// City pages carry route information specific to each city, plus the online-consultation option.

export type CityPage = {
  slug: string; // URL: /sexologist-in-<slug>
  city: string;
  seoTitle: string;
  meta_description: string;
  intro: string;
  metro: { title: string; steps: string[] }[];
  road: string;
  why: string[];
  faqs: { q: string; a: string }[];
  /** Search phrases from Google Ads data that this page answers. */
  searches: string[];
};

const ONLINE_FAQ = {
  q: "Can I consult online instead of travelling?",
  a: "Yes. Dr. Vinod Raina offers private video or phone consultations. Tests can be done at a lab near you, and you visit the clinic only if an examination is needed.",
};

export const CITY_PAGES: CityPage[] = [
  {
    slug: "gurgaon",
    city: "Gurgaon (Gurugram)",
    seoTitle: "Sexologist for Gurgaon Patients — Dr. Vinod Raina (Direct Metro)",
    meta_description:
      "Sexologist for patients from Gurgaon/Gurugram: Dr. Vinod Raina (25+ yrs) — direct Yellow Line metro to Malviya Nagar, or private online consultation. ED, PE, HIV, STD.",
    intro:
      "Many of our patients come from Gurgaon because the clinic is on the same Yellow Line metro — no change of train — and because they prefer a private clinic away from their own neighbourhood. You can also start with an online consultation.",
    metro: [
      {
        title: "Yellow Line — direct, no interchange",
        steps: [
          "Board the Yellow Line at Millennium City Centre Gurugram, IFFCO Chowk, MG Road, Sikanderpur or Guru Dronacharya.",
          "Travel towards Samaypur Badli and get off at Malviya Nagar.",
          "The clinic (E-34, Ekta Apartment, Saket) is opposite the station.",
        ],
      },
      {
        title: "From Cyber City / Golf Course Road",
        steps: ["Take the Rapid Metro to Sikanderpur, then the Yellow Line to Malviya Nagar."],
      },
    ],
    road: "By car, the usual route is via MG Road / Mehrauli–Gurgaon Road towards Saket. Travel time depends heavily on traffic, so the metro is often quicker at peak hours.",
    why: [
      "Direct metro — no interchange",
      "Discreet clinic outside your own locality",
      "Evening and Sunday hours",
      "Online follow-ups so you don't have to travel every time",
    ],
    faqs: [
      { q: "Is there a sexologist near Gurgaon who also treats HIV and STDs?", a: "Yes. Dr. Vinod Raina treats sexual problems (ED, PE, low libido) as well as HIV, PEP/PrEP and STDs at his clinic in Saket, reachable directly from Gurgaon on the Yellow Line." },
      { q: "Which metro station is nearest to the clinic?", a: "Malviya Nagar on the Yellow Line. The clinic is opposite the station." },
      ONLINE_FAQ,
      { q: "What are the clinic timings?", a: "Monday to Saturday 10 AM–7 PM and Sunday 12 PM–3 PM. Please book or call ahead." },
    ],
    searches: ["sexologist gurgaon", "best sexologist in gurgaon", "sexologist in gurgaon", "sexologist in gurugram"],
  },
  {
    slug: "noida",
    city: "Noida",
    seoTitle: "Sexologist for Noida Patients — Dr. Vinod Raina, Saket (Metro Route)",
    meta_description:
      "Patients from Noida & Greater Noida consult Dr. Vinod Raina (25+ yrs) for ED, PE, HIV & STDs — easy metro route to Malviya Nagar, or private online consultation.",
    intro:
      "Patients from Noida and Greater Noida often choose a clinic outside their own area for complete privacy. The clinic is a simple metro ride away, and an online consultation is available if you prefer not to travel.",
    metro: [
      {
        title: "Magenta Line (fastest for most of Noida)",
        steps: [
          "From Botanical Garden, take the Magenta Line towards Janakpuri West.",
          "Change at Hauz Khas to the Yellow Line (towards Millennium City Centre Gurugram).",
          "Get off at Malviya Nagar — the next station. The clinic is opposite.",
        ],
      },
      {
        title: "Blue Line",
        steps: [
          "From any Noida Blue Line station, travel to Rajiv Chowk.",
          "Change to the Yellow Line towards Millennium City Centre Gurugram and get off at Malviya Nagar.",
        ],
      },
      {
        title: "From Greater Noida",
        steps: ["Take the Aqua Line to Noida Sector 51, walk to Sector 52 (Blue Line), then follow the Blue Line route above."],
      },
    ],
    road: "By road, the usual route is via the DND Flyway or Kalindi Kunj towards Saket. Traffic varies a lot through the day.",
    why: ["Privacy — away from your own locality", "Metro-friendly route", "Online consultation for follow-ups", "Evening and Sunday hours"],
    faqs: [
      { q: "Is there a good sexologist for patients from Noida?", a: "Dr. Vinod Raina (25+ years, Seva Ratna Award 2012) sees many patients from Noida at his Saket clinic and online." },
      { q: "How do I reach the clinic from Noida by metro?", a: "Take the Magenta Line from Botanical Garden to Hauz Khas, change to the Yellow Line and get off at Malviya Nagar, one stop later." },
      ONLINE_FAQ,
      { q: "Do you treat HIV and STD patients from Noida?", a: "Yes — HIV treatment, PEP within 72 hours, PrEP and confidential STD testing and treatment." },
    ],
    searches: ["sexologist in noida", "sexologist noida", "best sexologist in noida"],
  },
  {
    slug: "faridabad",
    city: "Faridabad",
    seoTitle: "Sexologist for Faridabad Patients — Dr. Vinod Raina, Saket Delhi",
    meta_description:
      "Patients from Faridabad consult Dr. Vinod Raina (25+ yrs) for ED, premature ejaculation, HIV & STDs — Violet Line metro route to Malviya Nagar or online consultation.",
    intro:
      "From Faridabad, the clinic is reachable by metro with two simple interchanges, and many patients start with an online consultation and visit only when an examination is needed.",
    metro: [
      {
        title: "Violet → Magenta → Yellow Line",
        steps: [
          "Board the Violet Line at any Faridabad station (e.g. Raja Nahar Singh, Old Faridabad, Badkhal Mor, Sarai) towards Kashmere Gate.",
          "Change at Kalkaji Mandir to the Magenta Line towards Janakpuri West.",
          "Change at Hauz Khas to the Yellow Line and get off at Malviya Nagar. The clinic is opposite the station.",
        ],
      },
    ],
    road: "By road, the usual route is via Mathura Road / MB Road towards Saket.",
    why: ["Private clinic outside your city", "Online consultation option", "Evening and Sunday hours", "One doctor for continuity of care"],
    faqs: [
      { q: "Is there a sexologist for Faridabad patients?", a: "Yes. Dr. Vinod Raina sees patients from Faridabad at his Saket clinic and through private online consultations." },
      { q: "Which metro route is best from Faridabad?", a: "Violet Line to Kalkaji Mandir, Magenta Line to Hauz Khas, then Yellow Line one stop to Malviya Nagar." },
      ONLINE_FAQ,
      { q: "What conditions do you treat?", a: "Erectile dysfunction, premature ejaculation, low libido, nightfall/masturbation worries, HIV, PEP/PrEP and STDs." },
    ],
    searches: ["sexologist in faridabad", "best sexologist in faridabad", "sexologist faridabad"],
  },
  {
    slug: "ghaziabad",
    city: "Ghaziabad",
    seoTitle: "Sexologist for Ghaziabad Patients — Dr. Vinod Raina, Saket Delhi",
    meta_description:
      "Patients from Ghaziabad & Indirapuram consult Dr. Vinod Raina (25+ yrs) for ED, PE, HIV & STDs — metro route to Malviya Nagar or private online consultation.",
    intro:
      "Patients from Ghaziabad, Indirapuram and Vaishali reach the clinic by metro with one interchange — or consult online first.",
    metro: [
      {
        title: "Red Line → Yellow Line",
        steps: [
          "From Shaheed Sthal (New Bus Adda) or any Ghaziabad Red Line station, travel to Kashmere Gate.",
          "Change to the Yellow Line towards Millennium City Centre Gurugram and get off at Malviya Nagar.",
        ],
      },
      {
        title: "Blue Line (Vaishali / Kaushambi)",
        steps: [
          "From Vaishali or Kaushambi, travel on the Blue Line to Rajiv Chowk.",
          "Change to the Yellow Line and get off at Malviya Nagar. The clinic is opposite the station.",
        ],
      },
    ],
    road: "By road, the usual route is via NH-9 / Ring Road towards South Delhi.",
    why: ["Complete privacy", "Metro with a single interchange", "Online consultation option", "Evening and Sunday hours"],
    faqs: [
      { q: "Is there a sexologist for Ghaziabad patients?", a: "Yes. Dr. Vinod Raina treats patients from Ghaziabad at his clinic in Saket and online." },
      { q: "How do I reach from Vaishali or Indirapuram?", a: "Blue Line from Vaishali/Kaushambi to Rajiv Chowk, then the Yellow Line to Malviya Nagar." },
      ONLINE_FAQ,
      { q: "Is the consultation confidential?", a: "Completely. Your details and treatment are kept strictly private." },
    ],
    searches: ["sexologist ghaziabad", "best sexologist in ghaziabad", "sexologist in ghaziabad"],
  },
];

/** Delhi localities with how to reach the clinic (Malviya Nagar metro, Yellow Line). */
export const DELHI_AREAS: { area: string; route: string }[] = [
  { area: "Saket, Malviya Nagar, Sheikh Sarai", route: "Walk or short auto ride — the clinic is opposite Malviya Nagar Metro Station." },
  { area: "Hauz Khas, Green Park, SDA, IIT", route: "Yellow Line: Hauz Khas → Malviya Nagar (1 stop), or Green Park → Malviya Nagar (2 stops)." },
  { area: "Chhatarpur, Mehrauli, Vasant Kunj", route: "Yellow Line from Chhatarpur or Qutab Minar towards Samaypur Badli — Malviya Nagar is a few stops away." },
  { area: "Greater Kailash, Kalkaji, Nehru Place, Okhla", route: "Magenta Line to Hauz Khas, then Yellow Line one stop to Malviya Nagar." },
  { area: "Lajpat Nagar, Defence Colony, South Extension", route: "Pink Line to INA, then Yellow Line towards Gurugram to Malviya Nagar." },
  { area: "Karol Bagh, Rajendra Place, Patel Nagar", route: "Blue Line to Rajiv Chowk, then Yellow Line to Malviya Nagar." },
  { area: "Laxmi Nagar, Preet Vihar, East Delhi", route: "Blue Line to Rajiv Chowk, then Yellow Line to Malviya Nagar." },
  { area: "Dwarka, Uttam Nagar, Janakpuri", route: "Magenta Line from Janakpuri West to Hauz Khas, then Yellow Line; or Blue Line to Rajiv Chowk, then Yellow Line." },
  { area: "Rohini, Pitampura, North Delhi", route: "Yellow Line directly from Rohini Sector 18/19 or Jahangirpuri; or Red Line to Kashmere Gate, then Yellow Line." },
  { area: "Connaught Place, Central Delhi", route: "Yellow Line from Rajiv Chowk directly to Malviya Nagar." },
];

export function getCityPage(slug: string) {
  return CITY_PAGES.find((c) => c.slug === slug);
}
