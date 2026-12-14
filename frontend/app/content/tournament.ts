type WebsiteLinks = {
  registration: string;
  invite: string;
  financialAid: string;
  socials: readonly { label: string; href: string | null }[];
};

const links: WebsiteLinks = {
  registration: "https://forms.gle/GMTUbDiZEXUaxunk9",
  invite: "https://docs.google.com/document/d/15vVxA9Z9y5wo50ugp9u4MKx4W8_qkPooGxzxeIEcHxw/edit?usp=sharing",
  financialAid: "https://forms.gle/jFk3JHW1ApwMfcFH7",
  socials: [
    { label: "Instagram", href: null },
    { label: "Facebook", href: null },
  ],
};

export const tournament = {
  name: "Seagram’s IV 2027",
  dates: "January 23–24, 2027",
  email: "uwdsintervarsities@gmail.com",
  links,
};

export type InformationItem = {
  title: string;
  description: string;
};

export const logistics: readonly InformationItem[] = [
  {
    title: "Travel & Parking",
    description: "GO Bus Routes 25 (Square One), 30 (Bramalea), and 17 (Hamilton/Guelph) run directly to UW. Kitchener Line trains transfer at Bramalea. Paid parking available on campus.",
  },
  {
    title: "Food",
    description: "Breakfast and lunch provided both Saturday and Sunday. Indicate severe allergies, halal, kosher, or vegan needs on the debater/judge info form.",
  },
  {
    title: "Billeting",
    description: "Not guaranteed due to limited capacity. If requests exceed spots, smaller institutions with less ability to pay are prioritized.",
  },
  {
    title: "Saturday Social",
    description: "Saturday, January 23 at 9:00 PM. Venue and details TBD — check Facebook or GA announcements.",
  },
];

export const policies: readonly InformationItem[] = [
  {
    title: "Note-Taking & Tech",
    description: "Paper notes by default. Laptop/accessibility accommodations via form (TBD); illegal internet use results in disqualification.",
  },
  {
    title: "Opt-Out Policy",
    description: "Tournament opt-out rules TBD (see Masterdoc or contact Equity Team).",
  },
  {
    title: "Recording & Photos",
    description: "Attendance implies consent to event photos and recording for promotional/educational use. Media opt-out form TBD.",
  },
];

type ScheduleDay = {
  dateLabel: string;
  entries: readonly { time: string; title: string; note?: string }[];
};

export const schedule: readonly ScheduleDay[] = [
  {
    dateLabel: "Saturday, January 23",
    entries: [
      { time: "9:15–10:00 AM", title: "Registration", note: "Hard drop 10:00 AM sharp" },
      { time: "10:00–10:30 AM", title: "Briefings" },
      { time: "10:30–12:00 PM", title: "Round 1", note: "Open Adjudication" },
      { time: "12:00–12:30 PM", title: "Lunch" },
      { time: "12:30–2:00 PM", title: "Round 2", note: "Open Adjudication" },
      { time: "2:00–3:30 PM", title: "Round 3", note: "Open Adjudication" },
      { time: "3:30–5:00 PM", title: "Round 4", note: "Open Adjudication" },
      { time: "9:00 PM", title: "Social" }
    ]
  },
  {
    dateLabel: "Sunday, January 24",
    entries: [
      { time: "8:15–9:00 AM", title: "Registration", note: "Hard drop 9:00 AM sharp" },
      { time: "9:00–10:30 AM", title: "Round 5", note: "Closed Adjudication" },
      { time: "10:30–12:00 PM", title: "Round 6", note: "Closed Adjudication" },
      { time: "12:00–12:30 PM", title: "Lunch" },
      { time: "12:30–12:45 PM", title: "Break Announcement" },
      { time: "12:45–2:00 PM", title: "Semifinals" },
      { time: "2:00–4:00 PM", title: "Finals" },
      { time: "4:00–4:30 PM", title: "Awards Ceremony" }
    ]
  }
];

export const team = [
  {
    title: "Tournament Organizing Committee",
    members: [
      { id: "jonathan-lyashko", name: "Jonathan Lyashko", role: "TD & CA" },
      { id: "nyx-kucharski", name: "Nyx Kucharski", role: "TD" },
      { id: "tasha-staskovich", name: "Tasha Staskovich", role: "TD" }
    ]
  },
  {
    title: "Chief Adjudication Panel (CAP)",
    members: [
      { id: "taira-mehta", name: "Taira Mehta", role: "CA" },
      { id: "ted-ren", name: "Ted Ren", role: "CA" },
      { id: "aiden-cleaver", name: "Aiden Cleaver", role: "CA" }
    ]
  },
  {
    title: "Equity Team",
    members: [
      { id: "alice-qi", name: "Alice Qi", role: "Equity" }
    ]
  },
  {
    title: "Tabs Team",
    members: [
      { id: "elaine-zhao", name: "Elaine Zhao", role: "Tabs" },
      { id: "arjun-mehra", name: "Arjun Mehra", role: "Tabs" }
    ]
  }
];

export const faq: readonly {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}[] = [
  {
    question: "Who is eligible (Pro-Am)?",
    answer: "Teams must include at least one novice debater under CUSID rules (<3 university tournaments or 1st year of university debate)."
  },
  {
    question: "What debating format is used?",
    answer: "Canadian Parliamentary (CanPar) with gov-tell: side gov may bring motions, and opp may request the motion 5 minutes pre-round. CA straight motions are also ready."
  },
  {
    question: "How many rounds and what is the break?",
    answer: "Six prelims (R1–4 open, R5–6 closed adjudication), breaking to Semifinals."
  },
  {
    question: "What is the judge requirement?",
    answer: "N-1 judges per institution. Missing judges incur a $200 fee per missing judge."
  },
  {
    question: "How do registration, fees, and deadlines work?",
    answer: "30-team cap, $170/team. Phase 1 closes Jan 13 (11:59 PM EST) first-come, first-served; participant info, payment, and drop deadline (no refunds after) are Jan 14 (11:59 PM EST).",
    link: { label: "Open registration form", href: links.registration },
  },
  {
    question: "Is financial aid or early invoicing available?",
    answer: "Submit the financial aid form by Jan 13, 2027. For early invoices or payment accommodations, email uwdsintervarsities@gmail.com or message Nyx Kucharski."
  },
  {
    question: "Are food and billeting provided?",
    answer: "Breakfast and lunch are provided Saturday and Sunday (note dietary needs on the info form). Billeting is not guaranteed and prioritizes smaller institutions."
  },
  {
    question: "Where will the tournament be held?",
    answer: "In person at the University of Waterloo campus (exact buildings TBD). Announcements happen in the GA and on Facebook."
  }
];
