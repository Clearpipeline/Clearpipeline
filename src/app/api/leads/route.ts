import { createHash } from "node:crypto";
import { sql } from "@/lib/db";
import { validateLeadRequest, type LeadRequestInput } from "@/lib/validate";

const MAX_BODY_BYTES = 8_192;
const IP_WINDOW_LIMIT = 5;
const EMAIL_WINDOW_LIMIT = 3;

function json(body: unknown, status: number) {
  return Response.json(body, { status });
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function hashIp(ip: string): string {
  return createHash("sha256").update(`clearpipeline:${ip}`).digest("hex");
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ ok: false, error: "Send the form as JSON." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "That request is too large." }, 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw) as unknown;
  } catch {
    return json({ ok: false, error: "The form could not be read." }, 400);
  }

  if (payload === null || typeof payload !== "object") {
    return json({ ok: false, error: "The form could not be read." }, 400);
  }

  const body = payload as Record<string, unknown>;
  const input: LeadRequestInput = {
    agencyName: asString(body.agencyName),
    websiteUrl: asString(body.websiteUrl),
    workEmail: asString(body.workEmail),
    niche: asString(body.niche),
    notes: asString(body.notes),
    companyWebsite: asString(body.companyWebsite),
  };

  if (input.companyWebsite.trim() !== "") {
    return json({ ok: true, message: "Request received." }, 200);
  }

  const validated = validateLeadRequest(input);
  if (!validated.ok) {
    return json({ ok: false, errors: validated.errors }, 400);
  }

  const ipHash = hashIp(clientIp(request));

  try {
    const recentByIp = await sql<{ count: string }>(
      `select count(*)::text as count
       from lead_requests
       where ip_hash = $1
         and created_at > now() - interval '1 hour'`,
      [ipHash],
    );
    if (Number(recentByIp[0]?.count ?? 0) >= IP_WINDOW_LIMIT) {
      return json(
        { ok: false, error: "Too many requests from this network. Try again in a little while." },
        429,
      );
    }

    const recentByEmail = await sql<{ count: string }>(
      `select count(*)::text as count
       from lead_requests
       where work_email = $1
         and created_at > now() - interval '1 day'`,
      [validated.data.workEmail],
    );
    if (Number(recentByEmail[0]?.count ?? 0) >= EMAIL_WINDOW_LIMIT) {
      return json(
        { ok: false, error: "This email already requested a sample today. We will follow up shortly." },
        429,
      );
    }

    await sql(
      `insert into lead_requests (agency_name, website_url, work_email, niche, notes, ip_hash)
       values ($1, $2, $3, $4, $5, $6)`,
      [
        validated.data.agencyName,
        validated.data.websiteUrl,
        validated.data.workEmail,
        validated.data.niche,
        validated.data.notes,
        ipHash,
      ],
    );
  } catch {
    return json({ ok: false, error: "We could not save that request. Please try again." }, 500);
  }

  return json(
    {
      ok: true,
      message: "Request received. We will send 5 verified leads and personalized openers within 24 hours.",
    },
    201,
  );
}
