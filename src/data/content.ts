export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Share your ideal client profile",
    body: "Tell us the niches, company size, and geography you want. We use that brief to decide who belongs on the list.",
  },
  {
    step: "02",
    title: "We research and verify decision-makers and buying signals",
    body: "Each record is checked for a current decision-maker, a reachable work contact, and a recent reason to talk.",
  },
  {
    step: "03",
    title: "Receive ready-to-send personalized outreach in 24 hours",
    body: "You get the verified lead plus an opener written for that company, so your team can send without starting from a blank page.",
  },
] as const;

export const PRICING = [
  {
    name: "Free Sample Audit",
    price: "$0",
    cadence: "one-time",
    summary: "See the work on your own niche before you commit.",
    features: [
      "5 custom verified leads",
      "Personalized email openers",
      "Delivered in 24 hours",
    ],
    cta: "Get 5 Free Leads",
    href: "#request",
    featured: false,
  },
  {
    name: "Starter",
    price: "$499",
    cadence: "/mo",
    summary: "A steady monthly list for a small agency pipeline.",
    features: [
      "50 verified leads/month",
      "Custom outreach copy",
      "CSV & CRM-ready export",
      "Cancel anytime",
    ],
    cta: "Start with 5 free leads",
    href: "#request",
    featured: true,
  },
  {
    name: "Growth",
    price: "$1,199",
    cadence: "/mo",
    summary: "More volume, follow-up, and a weekly refresh.",
    features: [
      "150 verified leads/month",
      "Multi-touch follow-up sequences",
      "Weekly pipeline refresh",
      "Priority turnaround",
    ],
    cta: "Request a sample first",
    href: "#request",
    featured: false,
  },
] as const;

export const FAQS = [
  {
    question: "How fast is turnaround?",
    answer:
      "The free sample audit and Starter deliveries go out within 24 hours of a complete brief. Growth includes priority turnaround, so refreshed lists and follow-up copy move first when the queue is busy.",
  },
  {
    question: "How do you verify a lead?",
    answer:
      "We confirm the company is active, the named person still holds the decision-making role, and the buying signal is recent and specific. Records that fail any of those checks do not ship.",
  },
  {
    question: "Can we change or cancel a monthly plan?",
    answer:
      "Yes. Starter and Growth are month to month. You can pause, change volume, or cancel anytime. The free sample audit has no subscription attached.",
  },
  {
    question: "What does the outreach copy include?",
    answer:
      "Every lead includes a short personalized opener tied to that company's buying signal. Starter adds custom outreach copy for the batch. Growth adds multi-touch follow-up sequences. You send from your own inbox; we do not send on your behalf.",
  },
] as const;
