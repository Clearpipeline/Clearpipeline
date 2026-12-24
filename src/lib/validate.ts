export const NICHES = [
  "Local home services",
  "SaaS",
  "E-commerce",
  "Healthcare",
  "Professional services",
  "Other",
] as const;

export type Niche = (typeof NICHES)[number];

export type LeadRequestInput = {
  agencyName: string;
  websiteUrl: string;
  workEmail: string;
  niche: string;
  notes: string;
  companyWebsite: string;
};

export type FieldErrors = Partial<Record<keyof Omit<LeadRequestInput, "companyWebsite">, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeWebsiteUrl(value: string): string {
  const trimmed = value.trim();
  if (trimmed === "") return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function validateLeadRequest(input: LeadRequestInput): {
  ok: true;
  data: {
    agencyName: string;
    websiteUrl: string;
    workEmail: string;
    niche: Niche;
    notes: string | null;
  };
} | {
  ok: false;
  errors: FieldErrors;
} {
  const errors: FieldErrors = {};
  const agencyName = input.agencyName.trim().replace(/\s+/g, " ");
  const websiteUrl = normalizeWebsiteUrl(input.websiteUrl);
  const workEmail = input.workEmail.trim().toLowerCase();
  const niche = input.niche.trim();
  const notes = input.notes.trim();

  if (agencyName.length < 2) {
    errors.agencyName = "Enter your agency name.";
  } else if (agencyName.length > 120) {
    errors.agencyName = "Agency name must be 120 characters or fewer.";
  }

  if (websiteUrl === "") {
    errors.websiteUrl = "Enter your agency website.";
  } else if (websiteUrl.length > 300) {
    errors.websiteUrl = "Website URL must be 300 characters or fewer.";
  } else {
    try {
      const parsed = new URL(websiteUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        errors.websiteUrl = "Use an http or https website URL.";
      } else if (!parsed.hostname.includes(".")) {
        errors.websiteUrl = "Enter a full website URL, such as youragency.com.";
      }
    } catch {
      errors.websiteUrl = "Enter a valid website URL.";
    }
  }

  if (workEmail === "") {
    errors.workEmail = "Enter a work email.";
  } else if (workEmail.length > 254 || !EMAIL_PATTERN.test(workEmail)) {
    errors.workEmail = "Enter a valid work email.";
  }

  if (!NICHES.includes(niche as Niche)) {
    errors.niche = "Choose the client niche you want leads for.";
  }

  if (notes.length > 1000) {
    errors.notes = "Notes must be 1,000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      agencyName,
      websiteUrl,
      workEmail,
      niche: niche as Niche,
      notes: notes === "" ? null : notes,
    },
  };
}
