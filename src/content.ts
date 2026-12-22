// Everything the page says about the business lives here, so it can change without touching layout.

export const contact = {
  email: "mavenssolution@gmail.com",
  phone: "(469) 445-2133",
  phoneLink: "tel:+14694452133",
};

export const stats = [
  { value: "5k+", label: "leads delivered" },
  { value: "30+", label: "partner companies" },
  { value: "98%", label: "client retention" },
];

export const services = [
  {
    name: "Lead generation",
    text: "Leads from people looking for your service in your area. They are exclusive to you: never shared, never resold.",
  },
  {
    name: "Appointment setting",
    text: "We call each lead, check the fit, and book the good ones on your calendar with the job details attached.",
  },
  {
    name: "Sales support",
    text: "Follow-ups, reminders and pipeline updates, so an estimate doesn't go cold while you're on a job.",
  },
  {
    name: "Campaign management",
    text: "Regular reports on what each campaign brings in, and changes when something stops working.",
  },
];

export const steps = [
  {
    title: "Set your territory",
    text: "Tell us the areas you cover, the jobs you want and the ones you don't.",
  },
  {
    title: "We qualify every lead",
    text: "We check budget, timeline and scope against the rules you set.",
  },
  {
    title: "You get the appointment",
    text: "It lands on your calendar with the details you need before you knock.",
  },
  {
    title: "We tune the campaign",
    text: "Your feedback on each visit shapes who we send you next.",
  },
];

export const faqs = [
  {
    question: "How is this different from paying per lead?",
    answer:
      "Pay-per-lead services often sell the same homeowner to several contractors. We work your leads for you alone, and we never share or resell them.",
  },
  {
    question: "How soon will I see appointments?",
    answer:
      "Most clients see their first qualified appointments within two to three weeks of launch. It depends on your market, your services and how strict your criteria are.",
  },
  {
    question: "How do you qualify a lead?",
    answer:
      "We confirm that they want the work done, that they can approve it, that their budget and timeline are realistic, and that they are inside your service area. That takes a phone call, and often a follow-up.",
  },
  {
    question: "What if someone cancels or doesn't show?",
    answer:
      "We confirm and remind before each visit. If it still falls through, we reschedule it or replace it with another qualified appointment.",
  },
];

export const trades = [
  "Roofing",
  "HVAC",
  "Plumbing",
  "Electrical",
  "Solar",
  "Windows and doors",
  "Remodeling",
  "Landscaping",
  "Other",
];

export const goals = [
  "10-25 leads a month",
  "25-50 leads a month",
  "50-100 leads a month",
  "100+ leads a month",
];

/** Invented bookings for the calendar in the hero. The page labels them as an example. */
export type Booking = {
  id: string;
  day: number;
  time: string;
  job: string;
  area: string;
  budget: string;
  timeline: string;
};

export const bookings: Booking[] = [
  { id: "a", day: 0, time: "9:00", job: "Roof repair", area: "Plano", budget: "$8k to $12k", timeline: "This month" },
  { id: "b", day: 1, time: "2:30", job: "Full reroof", area: "Frisco", budget: "$18k to $25k", timeline: "Within 6 weeks" },
  { id: "c", day: 2, time: "10:00", job: "Storm damage", area: "Allen", budget: "Insurance claim", timeline: "As soon as possible" },
  { id: "d", day: 3, time: "9:30", job: "Gutters", area: "McKinney", budget: "$2k to $4k", timeline: "This month" },
  { id: "e", day: 3, time: "3:00", job: "Full reroof", area: "Garland", budget: "$15k to $20k", timeline: "Within 2 months" },
  { id: "f", day: 4, time: "11:00", job: "Skylight", area: "Dallas", budget: "$3k to $5k", timeline: "This month" },
];
