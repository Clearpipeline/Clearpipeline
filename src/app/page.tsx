import { IntakeForm } from "@/components/intake-form";
import { SampleLeads } from "@/components/sample-leads";
import { SiteHeader } from "@/components/site-header";
import { FAQS, HOW_IT_WORKS, PRICING } from "@/data/content";

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col">
      <a
        href="#request"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to the intake form
      </a>
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--teal)]">
              For boutique US agencies, 2–15 people
            </p>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight text-[var(--ink)] sm:text-6xl">
              Verified B2B leads and ready-to-send outreach for boutique agencies
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--slate)]">
              ClearPipeline researches decision-makers, checks the buying signal, and writes the opener. Your
              team spends the hour on conversations, not list cleanup.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#request"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--teal)] px-6 text-sm font-medium text-white hover:bg-[var(--teal-deep)]"
              >
                Get 5 Free Leads
              </a>
              <a
                href="#samples"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--ink)] px-6 text-sm font-medium text-[var(--ink)] hover:bg-white"
              >
                See Sample Leads
              </a>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-[var(--line)] pt-6 text-sm">
              <div>
                <dt className="text-[var(--muted)]">Turnaround</dt>
                <dd className="mt-1 font-medium text-[var(--ink)]">24 hours</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Each record</dt>
                <dd className="mt-1 font-medium text-[var(--ink)]">Verified</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Copy</dt>
                <dd className="mt-1 font-medium text-[var(--ink)]">Ready to send</dd>
              </div>
            </dl>
          </div>

          <aside className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-[0_20px_50px_-32px_rgba(18,32,51,0.45)]">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--teal)]">Sample Data</p>
              <p className="text-xs text-[var(--muted)]">Example record</p>
            </div>
            <h2 className="mt-4 font-serif text-2xl text-[var(--ink)]">Harbor & Pine Dental</h2>
            <p className="mt-1 text-sm text-[var(--slate)]">Healthcare · Practice Manager</p>
            <p className="mt-5 text-sm leading-6 text-[var(--slate)]">
              Opened a second clinic in March; the homepage still lists one location.
            </p>
            <blockquote className="mt-5 border-l-2 border-[var(--teal)] pl-4 text-sm leading-6 text-[var(--ink)]">
              Noticed Harbor & Pine added the Lakewood clinic this spring, but the site still sends every
              new-patient call through the original office.
            </blockquote>
          </aside>
        </section>

        <section id="how-it-works" className="scroll-mt-32 border-t border-[var(--line)] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--teal)]">How it works</p>
            <h2 className="mt-3 max-w-2xl font-serif text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
              Three steps from your brief to a send-ready list
            </h2>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => (
                <li key={item.step} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6">
                  <p className="font-serif text-3xl text-[var(--teal)]">{item.step}</p>
                  <h3 className="mt-4 text-lg font-medium text-[var(--ink)]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--slate)]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SampleLeads />

        <section id="pricing" className="scroll-mt-32 border-t border-[var(--line)] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--teal)]">Pricing</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
              Transparent plans, starting with a free sample
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--slate)]">
              Review five custom leads first. Paid plans stay month to month.
            </p>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {PRICING.map((plan) => (
                <article
                  key={plan.name}
                  className={`flex flex-col rounded-2xl border p-6 ${
                    plan.featured
                      ? "border-[var(--teal)] bg-[var(--card)] shadow-[0_18px_40px_-28px_rgba(14,107,103,0.7)]"
                      : "border-[var(--line)] bg-[var(--card)]"
                  }`}
                >
                  <h3 className="text-lg font-medium text-[var(--ink)]">{plan.name}</h3>
                  <p className="mt-5 font-serif text-4xl text-[var(--ink)]">
                    {plan.price}
                    <span className="ml-1 font-sans text-base text-[var(--muted)]">{plan.cadence}</span>
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[var(--slate)]">{plan.summary}</p>
                  <ul className="mt-6 space-y-2 text-sm text-[var(--ink)]">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={plan.href}
                    className={`mt-8 inline-flex h-11 items-center justify-center rounded-full px-4 text-sm font-medium ${
                      plan.featured
                        ? "bg-[var(--teal)] text-white hover:bg-[var(--teal-deep)]"
                        : "border border-[var(--ink)] text-[var(--ink)] hover:bg-white"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="request" className="scroll-mt-32 border-t border-[var(--line)] py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--teal)]">Free sample audit</p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
                Request Your 5 Free Leads
              </h2>
              <p className="mt-4 text-base leading-7 text-[var(--slate)]">
                Share your agency and the niche you want to win. We return five verified leads and personalized
                openers in 24 hours.
              </p>
            </div>
            <IntakeForm />
          </div>
        </section>

        <section id="faq" className="scroll-mt-32 border-t border-[var(--line)] py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--teal)]">FAQ</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-[var(--ink)] sm:text-4xl">
              Straight answers before you request a sample
            </h2>
            <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {FAQS.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="cursor-pointer list-none text-lg font-medium text-[var(--ink)] marker:content-none">
                    <span className="flex items-center justify-between gap-4">
                      {item.question}
                      <span className="text-[var(--teal)] group-open:hidden">+</span>
                      <span className="hidden text-[var(--teal)] group-open:inline">–</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-[var(--slate)]">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-serif text-base text-[var(--ink)]">ClearPipeline</p>
          <p>Verified leads and outreach for boutique US web and marketing agencies.</p>
        </div>
      </footer>
    </div>
  );
}
