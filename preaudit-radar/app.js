(function () {
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  const tabs = Array.from(document.querySelectorAll(".filter-tab"));
  const cards = Array.from(document.querySelectorAll(".lead-card"));
  const emptyFilter = document.getElementById("empty-filter");
  const form = document.getElementById("sample-form");
  const formError = document.getElementById("form-error");
  const confirmPanel = document.getElementById("confirm-panel");
  const summaryBox = document.getElementById("summary-box");
  const mailtoLink = document.getElementById("mailto-link");
  const copyButton = document.getElementById("copy-summary");
  const editButton = document.getElementById("edit-request");
  const copyStatus = document.getElementById("copy-status");

  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const filter = tab.getAttribute("data-filter");
      tabs.forEach(function (item) {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      let visible = 0;
      cards.forEach(function (card) {
        const match = filter === "all" || card.getAttribute("data-chain") === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });
      emptyFilter.hidden = visible !== 0;
    });
  });

  function selectedChains() {
    return Array.from(form.querySelectorAll('input[name="chains"]:checked')).map(function (input) {
      return input.value;
    });
  }

  function buildSummary(data) {
    return [
      "PreAudit Radar — free 5-lead sample request",
      "",
      "Name: " + data.name,
      "Audit firm: " + data.firm,
      "Target chains: " + data.chains.join(", "),
      "Work email: " + data.email,
      "",
      "Please send this week's verified pre-audit sample.",
    ].join("\n");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formError.hidden = true;
    formError.textContent = "";

    const name = form.name.value.trim();
    const firm = form.firm.value.trim();
    const email = form.email.value.trim();
    const chains = selectedChains();
    const errors = [];

    if (!name) errors.push("Enter your name.");
    if (!firm) errors.push("Enter your audit firm.");
    if (!chains.length) errors.push("Select at least one target chain.");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("Enter a valid work email.");
    }

    if (errors.length) {
      formError.hidden = false;
      formError.textContent = errors.join(" ");
      return;
    }

    const summary = buildSummary({ name: name, firm: firm, email: email, chains: chains });
    const subject = "Free 5-lead sample request — " + firm;
    summaryBox.textContent = summary;
    mailtoLink.href =
      "mailto:cpline98@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(summary);
    copyStatus.textContent = "";
    form.hidden = true;
    confirmPanel.hidden = false;
    confirmPanel.querySelector("h3").focus?.();
  });

  copyButton.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(summaryBox.textContent);
      copyStatus.textContent = "Summary copied.";
    } catch (error) {
      copyStatus.textContent = "Copy failed. Select the summary and copy it manually.";
    }
  });

  editButton.addEventListener("click", function () {
    confirmPanel.hidden = true;
    form.hidden = false;
    copyStatus.textContent = "";
  });
})();
