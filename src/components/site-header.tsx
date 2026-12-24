export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_92%,white)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="font-serif text-xl tracking-tight text-[var(--ink)]">
          ClearPipeline
        </a>
        <nav className="hidden items-center gap-7 text-sm text-[var(--slate)] md:flex" aria-label="Primary">
          <a href="#how-it-works" className="hover:text-[var(--ink)]">
            How it works
          </a>
          <a href="#samples" className="hover:text-[var(--ink)]">
            Sample leads
          </a>
          <a href="#pricing" className="hover:text-[var(--ink)]">
            Pricing
          </a>
          <a href="#faq" className="hover:text-[var(--ink)]">
            FAQ
          </a>
        </nav>
        <a
          href="#request"
          className="inline-flex h-10 items-center rounded-full bg-[var(--teal)] px-4 text-sm font-medium text-white hover:bg-[var(--teal-deep)]"
        >
          Get 5 Free Leads
        </a>
      </div>
      <nav
        className="flex gap-4 overflow-x-auto border-t border-[var(--line)] px-5 py-2 text-sm text-[var(--slate)] md:hidden"
        aria-label="Section"
      >
        <a href="#how-it-works" className="whitespace-nowrap hover:text-[var(--ink)]">
          How it works
        </a>
        <a href="#samples" className="whitespace-nowrap hover:text-[var(--ink)]">
          Sample leads
        </a>
        <a href="#pricing" className="whitespace-nowrap hover:text-[var(--ink)]">
          Pricing
        </a>
        <a href="#faq" className="whitespace-nowrap hover:text-[var(--ink)]">
          FAQ
        </a>
      </nav>
    </header>
  );
}
