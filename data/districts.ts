// Delhi district pages. Each district has its own real metro route to Malviya Nagar (Yellow Line),
// key localities and FAQs, so the pages are genuinely different — not copies with a swapped name.

export type DistrictPage = {
  slug: string; // URL: /sexologist-in-<slug>
  name: string;
  /** Localities named in the H1/title (most searched). */
  headline: string[];
  intro: string;
  distance: "nearby" | "medium" | "far";
  routes: { title: string; steps: string[] }[];
  tip: string;
};

export const DISTRICT_PAGES: DistrictPage[] = [
  {
    slug: "south-delhi",
    name: "South Delhi",
    headline: ["Saket", "Malviya Nagar", "Hauz Khas", "Mehrauli"],
    intro:
      "The clinic is in South Delhi itself — in Saket, opposite Malviya Nagar Metro Station. For most South Delhi localities it is a short metro, auto or cab ride, which makes regular follow-ups easy.",
    distance: "nearby",
    routes: [
      { title: "Yellow Line — Saket, Malviya Nagar, Hauz Khas, Green Park, Chhatarpur, Qutab Minar", steps: ["Board the Yellow Line at your nearest station and get off at Malviya Nagar.", "The clinic (E-34, Ekta Apartment) is opposite the station."] },
      { title: "Badarpur, Sangam Vihar, Tughlakabad side", steps: ["Violet Line to Kalkaji Mandir.", "Magenta Line to Hauz Khas.", "Yellow Line one stop to Malviya Nagar."] },
      { title: "Sheikh Sarai, Pushp Vihar, Panchsheel, Khanpur", steps: ["A short auto or cab ride to Malviya Nagar Metro Station — the clinic is opposite."] },
    ],
    tip: "Walk-in is possible, but booking ahead avoids waiting — especially in the evening.",
  },
  {
    slug: "south-east-delhi",
    name: "South East Delhi",
    headline: ["Greater Kailash", "Kalkaji", "Lajpat Nagar", "Nehru Place"],
    intro:
      "Patients from Greater Kailash, Kalkaji, Nehru Place, Lajpat Nagar and nearby colonies reach the clinic in Saket quickly by the Magenta or Pink Line, changing once to the Yellow Line.",
    distance: "nearby",
    routes: [
      { title: "Magenta Line — Kalkaji, Nehru Enclave, Greater Kailash, Chirag Delhi, Panchsheel Park", steps: ["Take the Magenta Line towards Janakpuri West to Hauz Khas.", "Change to the Yellow Line and get off at Malviya Nagar (next station)."] },
      { title: "Pink Line — Lajpat Nagar, South Extension", steps: ["Take the Pink Line to INA (Dilli Haat).", "Change to the Yellow Line towards Millennium City Centre Gurugram and get off at Malviya Nagar."] },
      { title: "Jamia Nagar, New Friends Colony, Nizamuddin", steps: ["Magenta Line from Okhla NSIC / Jamia side towards Janakpuri West to Hauz Khas, then Yellow Line one stop to Malviya Nagar."] },
    ],
    tip: "By road, Saket is usually a short drive via the Outer Ring Road or Press Enclave Road.",
  },
  {
    slug: "new-delhi",
    name: "New Delhi",
    headline: ["Connaught Place", "R K Puram", "Vasant Kunj", "Sarojini Nagar"],
    intro:
      "From Connaught Place, Central Secretariat, Sarojini Nagar, R K Puram, Munirka and Vasant Vihar, the Yellow or Magenta Line takes you to Malviya Nagar with at most one change.",
    distance: "nearby",
    routes: [
      { title: "Yellow Line — Rajiv Chowk, Patel Chowk, Central Secretariat, Udyog Bhawan, Lok Kalyan Marg, INA, AIIMS", steps: ["Travel towards Millennium City Centre Gurugram and get off at Malviya Nagar — no change needed."] },
      { title: "Magenta Line — R K Puram, Munirka, Vasant Vihar, IIT", steps: ["Travel towards Botanical Garden to Hauz Khas.", "Change to the Yellow Line, one stop to Malviya Nagar."] },
      { title: "Vasant Kunj, Mahipalpur, Delhi Cantt", steps: ["Cab or auto via Mehrauli–Mahipalpur Road towards Saket is usually the simplest option."] },
    ],
    tip: "For Lutyens' Delhi and CP offices, an early-evening slot after work is usually convenient.",
  },
  {
    slug: "central-delhi",
    name: "Central Delhi",
    headline: ["Karol Bagh", "Daryaganj", "Paharganj", "Civil Lines"],
    intro:
      "From Old Delhi, Daryaganj, Civil Lines and Karol Bagh, the clinic is a direct or one-change metro ride on the Yellow Line — often the most private option compared with a clinic in your own market area.",
    distance: "medium",
    routes: [
      { title: "Yellow Line — Chandni Chowk, Chawri Bazar, New Delhi, Civil Lines, Kashmere Gate", steps: ["Travel towards Millennium City Centre Gurugram and get off at Malviya Nagar — no change."] },
      { title: "Blue Line — Karol Bagh, Rajendra Place, Jhandewalan, RK Ashram Marg", steps: ["Travel to Rajiv Chowk.", "Change to the Yellow Line and get off at Malviya Nagar."] },
      { title: "Violet Line — Delhi Gate, ITO, Mandi House", steps: ["Travel to Central Secretariat, change to the Yellow Line and get off at Malviya Nagar."] },
    ],
    tip: "Many patients from Central Delhi prefer a clinic outside their own neighbourhood for privacy.",
  },
  {
    slug: "north-delhi",
    name: "North Delhi",
    headline: ["Model Town", "GTB Nagar", "Kamla Nagar", "Burari"],
    intro:
      "North Delhi is on the same Yellow Line as the clinic. From Jahangirpuri, Model Town, GTB Nagar, Vishwavidyalaya or Samaypur Badli you can ride straight to Malviya Nagar without changing trains.",
    distance: "far",
    routes: [
      { title: "Yellow Line — Samaypur Badli, Jahangirpuri, Adarsh Nagar, Azadpur, Model Town, GTB Nagar, Vishwavidyalaya", steps: ["Travel towards Millennium City Centre Gurugram and get off at Malviya Nagar — direct, no change."] },
      { title: "Ashok Vihar, Shalimar Bagh, Burari", steps: ["Reach the nearest Yellow Line station (Azadpur, Jahangirpuri or Vishwavidyalaya), then ride direct to Malviya Nagar."] },
    ],
    tip: "The journey is long but direct — many North Delhi patients start online and visit only when an examination is needed.",
  },
  {
    slug: "north-west-delhi",
    name: "North West Delhi",
    headline: ["Rohini", "Pitampura", "Prashant Vihar", "Mangolpuri"],
    intro:
      "From Rohini, Pitampura, Shalimar Bagh side and Narela, you can reach the clinic by the Red or Yellow Line. Rohini Sector 18/19 is on the Yellow Line itself.",
    distance: "far",
    routes: [
      { title: "Yellow Line — Rohini Sector 18/19, Haiderpur Badli Mor", steps: ["Travel towards Millennium City Centre Gurugram and get off at Malviya Nagar — direct."] },
      { title: "Red Line — Rithala, Rohini West/East, Pitampura, Kohat Enclave, Netaji Subhash Place", steps: ["Travel to Kashmere Gate.", "Change to the Yellow Line and get off at Malviya Nagar."] },
    ],
    tip: "An online consultation first saves a long trip; tests can be done at a lab near Rohini.",
  },
  {
    slug: "west-delhi",
    name: "West Delhi",
    headline: ["Rajouri Garden", "Janakpuri", "Punjabi Bagh", "Tilak Nagar"],
    intro:
      "From Rajouri Garden, Tilak Nagar, Janakpuri, Vikaspuri, Punjabi Bagh and Uttam Nagar, the clinic is reachable by the Blue or Magenta Line with one change to the Yellow Line.",
    distance: "medium",
    routes: [
      { title: "Magenta Line — Janakpuri West", steps: ["Travel towards Botanical Garden to Hauz Khas.", "Change to the Yellow Line, one stop to Malviya Nagar."] },
      { title: "Blue Line — Rajouri Garden, Tilak Nagar, Janakpuri East, Uttam Nagar, Moti Nagar", steps: ["Travel to Rajiv Chowk.", "Change to the Yellow Line and get off at Malviya Nagar."] },
      { title: "Green Line — Punjabi Bagh, Nangloi, Mundka", steps: ["Travel to Kirti Nagar, take the Blue Line to Rajiv Chowk, then the Yellow Line to Malviya Nagar."] },
    ],
    tip: "Pink Line users can change at INA to the Yellow Line as well.",
  },
  {
    slug: "south-west-delhi",
    name: "South West Delhi",
    headline: ["Dwarka", "Palam", "Najafgarh", "Uttam Nagar"],
    intro:
      "From Dwarka, Palam, Dabri and Najafgarh, take the Blue or Magenta Line and change once to the Yellow Line. Many Dwarka patients also choose online consultation for follow-ups.",
    distance: "far",
    routes: [
      { title: "Blue Line + Magenta Line — Dwarka sectors, Palam", steps: ["Blue Line to Janakpuri West.", "Magenta Line to Hauz Khas.", "Yellow Line one stop to Malviya Nagar."] },
      { title: "Blue Line only", steps: ["Blue Line from Dwarka to Rajiv Chowk, then the Yellow Line to Malviya Nagar."] },
      { title: "Najafgarh", steps: ["Grey Line to Dwarka, then follow the Dwarka route above."] },
    ],
    tip: "From Palam and Mahipalpur, a cab via the Mehrauli–Mahipalpur Road is often quicker.",
  },
  {
    slug: "east-delhi",
    name: "East Delhi",
    headline: ["Laxmi Nagar", "Mayur Vihar", "Preet Vihar", "Patparganj"],
    intro:
      "From Laxmi Nagar, Preet Vihar, Mayur Vihar, Patparganj and Anand Vihar, the Blue or Pink Line plus one change gets you to the clinic.",
    distance: "medium",
    routes: [
      { title: "Blue Line — Laxmi Nagar, Nirman Vihar, Preet Vihar, Mayur Vihar, Anand Vihar", steps: ["Travel to Rajiv Chowk.", "Change to the Yellow Line and get off at Malviya Nagar."] },
      { title: "Pink Line — Mayur Vihar Phase I, Trilokpuri, Anand Vihar", steps: ["Travel towards Majlis Park to INA (Dilli Haat).", "Change to the Yellow Line and get off at Malviya Nagar."] },
    ],
    tip: "Many East Delhi patients prefer a clinic across the river for added privacy.",
  },
  {
    slug: "shahdara",
    name: "Shahdara",
    headline: ["Shahdara", "Dilshad Garden", "Vivek Vihar", "Krishna Nagar"],
    intro:
      "From Shahdara, Dilshad Garden, Vivek Vihar, Krishna Nagar and Geeta Colony, the Red Line to Kashmere Gate and then the Yellow Line is the simplest route.",
    distance: "far",
    routes: [
      { title: "Red Line — Dilshad Garden, Jhilmil, Mansarovar Park, Shahdara, Welcome", steps: ["Travel to Kashmere Gate.", "Change to the Yellow Line towards Millennium City Centre Gurugram and get off at Malviya Nagar."] },
      { title: "Pink Line — Krishna Nagar, East Azad Nagar", steps: ["Travel towards Majlis Park to INA (Dilli Haat), then the Yellow Line to Malviya Nagar."] },
    ],
    tip: "Start with an online consultation if travel time is a concern.",
  },
  {
    slug: "north-east-delhi",
    name: "North East Delhi",
    headline: ["Yamuna Vihar", "Seelampur", "Karawal Nagar", "Gokulpuri"],
    intro:
      "From Seelampur, Jafrabad, Maujpur, Yamuna Vihar, Gokulpuri and Karawal Nagar, take the Pink or Red Line towards Welcome/Kashmere Gate and change to the Yellow Line.",
    distance: "far",
    routes: [
      { title: "Red Line — Welcome, Seelampur", steps: ["Travel to Kashmere Gate.", "Change to the Yellow Line and get off at Malviya Nagar."] },
      { title: "Pink Line — Maujpur, Jafrabad, Gokulpuri", steps: ["Travel to Welcome, change to the Red Line to Kashmere Gate, then the Yellow Line to Malviya Nagar."] },
    ],
    tip: "An online first consultation saves the trip; you can come to Saket only if needed.",
  },
];

export function getDistrictPage(slug: string) {
  return DISTRICT_PAGES.find((d) => d.slug === slug);
}
