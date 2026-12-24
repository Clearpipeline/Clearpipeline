"use client";

import { useMemo, useState } from "react";
import { SAMPLE_INDUSTRIES, SAMPLE_LEADS, type SampleIndustry } from "@/data/sample-leads";

export function SampleLeads() {
  const [industry, setIndustry] = useState<SampleIndustry>("All");
  const rows = useMemo(
    () => (industry === "All" ? SAMPLE_LEADS : SAMPLE_LEADS.filter((lead) => lead.industry === industry)),
    [industry],
  );

  return (
    <section id="samples" className="scroll-mt-32 border-t border-[var(--line)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--teal)]">Deliverable preview</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
              Sample leads, written the way your team would send them
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--slate)]">
              Filter the table to see the fields you receive: company, industry, decision-maker role, buying
              signal, and a personalized opener.
            </p>
          </div>
          <p className="inline-flex w-fit items-center rounded-full border border-[var(--teal)] bg-[var(--teal-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal-deep)]">
            Sample Data
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter sample leads by industry">
          {SAMPLE_INDUSTRIES.map((item) => {
            const selected = item === industry;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setIndustry(item)}
                className={`rounded-full border px-3 py-1.5 text-sm ${
                  selected
                    ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                    : "border-[var(--line)] bg-[var(--card)] text-[var(--slate)] hover:border-[var(--ink)]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="mt-6 hidden overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] lg:block">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">Sample Data: example prospect records for boutique agencies</caption>
            <thead className="bg-[var(--paper-2)] text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              <tr>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Industry</th>
                <th className="px-4 py-3 font-medium">Decision-Maker Role</th>
                <th className="px-4 py-3 font-medium">Buying Signal</th>
                <th className="px-4 py-3 font-medium">Personalized Opener</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((lead) => (
                <tr key={lead.id} className="border-t border-[var(--line)] align-top">
                  <td className="px-4 py-4 font-medium text-[var(--ink)]">
                    {lead.company}
                    <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                      Sample Data
                    </span>
                  </td>
                  <td className="px-4 py-4 text-[var(--slate)]">{lead.industry}</td>
                  <td className="px-4 py-4 text-[var(--slate)]">{lead.role}</td>
                  <td className="px-4 py-4 leading-6 text-[var(--slate)]">{lead.signal}</td>
                  <td className="px-4 py-4 leading-6 text-[var(--ink)]">{lead.opener}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 lg:hidden">
          {rows.map((lead) => (
            <article key={lead.id} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-medium text-[var(--ink)]">{lead.company}</h3>
                <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--teal)]">
                  Sample Data
                </span>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Industry</dt>
                  <dd className="mt-1 text-[var(--slate)]">{lead.industry}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Decision-Maker Role</dt>
                  <dd className="mt-1 text-[var(--slate)]">{lead.role}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Buying Signal</dt>
                  <dd className="mt-1 leading-6 text-[var(--slate)]">{lead.signal}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-[var(--muted)]">Personalized Opener</dt>
                  <dd className="mt-1 leading-6 text-[var(--ink)]">{lead.opener}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-4 text-sm text-[var(--muted)]">
          These six records are fictional Sample Data prepared to show format and tone. They are not live prospects.
        </p>
      </div>
    </section>
  );
}
