export const SAMPLE_INDUSTRIES = [
  "All",
  "Healthcare",
  "Local home services",
  "SaaS",
  "E-commerce",
  "Professional services",
] as const;

export type SampleIndustry = (typeof SAMPLE_INDUSTRIES)[number];

export type SampleLead = {
  id: string;
  company: string;
  industry: Exclude<SampleIndustry, "All">;
  role: string;
  signal: string;
  opener: string;
};

export const SAMPLE_LEADS: SampleLead[] = [
  {
    id: "harbor-pine",
    company: "Harbor & Pine Dental",
    industry: "Healthcare",
    role: "Practice Manager",
    signal: "Opened a second clinic in March; the homepage still lists one location.",
    opener:
      "Noticed Harbor & Pine added the Lakewood clinic this spring, but the site still sends every new-patient call through the original office. We help multi-location practices make the second location as easy to book as the first.",
  },
  {
    id: "northline-hvac",
    company: "Northline HVAC",
    industry: "Local home services",
    role: "Owner",
    signal: "Posted a dispatcher role after a record summer and still uses a one-page site.",
    opener:
      "Saw Northline is hiring a dispatcher after the summer rush. Most owners in that spot need the site to capture after-hours requests without adding another phone. We build that intake for home-service teams your size.",
  },
  {
    id: "fieldnote",
    company: "Fieldnote Analytics",
    industry: "SaaS",
    role: "VP of Marketing",
    signal: "Closed a seed round last month; product pages still read like a launch template.",
    opener:
      "Congrats on the seed round. Fieldnote's product is specific, but the site still explains it in generic analytics language. We rewrite SaaS sites so a buyer can tell, in one screen, who it is for and why it is different.",
  },
  {
    id: "marlowe-goods",
    company: "Marlowe Goods",
    industry: "E-commerce",
    role: "Founder",
    signal: "Launched a wholesale line; collection pages still bury trade pricing and MOQ.",
    opener:
      "Marlowe's wholesale line is live, but a buyer still has to hunt for minimums and trade terms. We redesign catalog pages so retail and wholesale shoppers each get a clear path to order.",
  },
  {
    id: "cedar-ridge",
    company: "Cedar Ridge Pediatrics",
    industry: "Healthcare",
    role: "Operations Director",
    signal: "Rolled out a patient portal while the marketing site still uses a 2019 layout.",
    opener:
      "Cedar Ridge just made the portal easier for parents, which makes the older marketing site stand out. We refresh pediatric sites so the first visit feels as current as the care experience.",
  },
  {
    id: "lumen-books",
    company: "Lumen Bookkeeping",
    industry: "Professional services",
    role: "Managing Partner",
    signal: "Added two senior accountants and started publishing monthly close checklists.",
    opener:
      "Lumen's new close checklists are useful, and the firm just added senior capacity. We help bookkeeping firms turn that expertise into a site that attracts the operators who already feel behind on the books.",
  },
];
