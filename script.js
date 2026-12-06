(function () {
  "use strict";

  const CONTACT_EMAIL = "info@smartlifeconsultancy.com";
  const CONTACT_PHONE_HREF = "tel:+918866766565";
  const CONTACT_PHONE_DISPLAY = "+91 8866766565";

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!expanded);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true"
      ) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Active Section Highlighting & Subtle Editorial Scroll Reveal
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
  const sections = ["home", "about", "services", "partners", "calculators", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const targetHash = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === targetHash
            );
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  const revealTargets = Array.from(document.querySelectorAll(".reveal"));
  if (revealTargets.length) {
    const revealVisibleInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealTargets.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh - 20 && rect.bottom >= 0) {
          el.classList.add("is-visible");
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          });
        },
        {
          threshold: 0.05,
          rootMargin: "0px 0px -20px 0px",
        }
      );
      revealTargets.forEach((el) => revealObserver.observe(el));
      window.addEventListener("hashchange", () => window.setTimeout(revealVisibleInView, 120));
      window.addEventListener("load", revealVisibleInView);
    } else {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     3. Consultation Shortcut Links (Pre-select Interest / Focus Form)
     ------------------------------------------------------------------------ */
  const fullNameInput = document.getElementById("full-name");
  const interestSelect = document.getElementById("insurance-interest");
  const messageInput = document.getElementById("enquiry-message");

  document.querySelectorAll("[data-focus-form]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!fullNameInput) return;
      window.setTimeout(() => {
        fullNameInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  document.querySelectorAll("[data-interest]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const interest = trigger.getAttribute("data-interest");
      if (interestSelect && interest) {
        interestSelect.value = interest;
        clearFieldError(interestSelect, "error-insurance-interest");
      }
      if (fullNameInput) {
        window.setTimeout(() => {
          fullNameInput.focus({ preventScroll: true });
        }, 450);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Consultation Form Validation & Honest Submission Handling
     ------------------------------------------------------------------------ */
  const form = document.getElementById("consultation-form");
  const phoneInput = document.getElementById("phone-number");
  const emailInput = document.getElementById("email-address");
  const submitButton = document.getElementById("submit-enquiry-btn");
  const formStatus = document.getElementById("form-status");

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.add("is-invalid");
      inputEl.setAttribute("aria-invalid", "true");
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function clearFieldError(inputEl, errorId) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.classList.remove("is-invalid");
      inputEl.removeAttribute("aria-invalid");
    }
    if (errorEl) {
      errorEl.textContent = "";
    }
  }

  function validateForm() {
    let firstInvalid = null;
    let isValid = true;

    const fullName = fullNameInput.value.trim();
    if (fullName.length < 2) {
      setFieldError(
        fullNameInput,
        "error-full-name",
        "Please enter your full name."
      );
      firstInvalid = firstInvalid || fullNameInput;
      isValid = false;
    } else {
      clearFieldError(fullNameInput, "error-full-name");
    }

    const phoneRaw = phoneInput.value.trim();
    const phoneDigits = phoneRaw.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setFieldError(
        phoneInput,
        "error-phone-number",
        "Please enter a valid 10-digit phone number."
      );
      firstInvalid = firstInvalid || phoneInput;
      isValid = false;
    } else {
      clearFieldError(phoneInput, "error-phone-number");
    }

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError(
        emailInput,
        "error-email-address",
        "Please enter a valid email address."
      );
      firstInvalid = firstInvalid || emailInput;
      isValid = false;
    } else {
      clearFieldError(emailInput, "error-email-address");
    }

    const interestVal = interestSelect.value;
    if (!interestVal) {
      setFieldError(
        interestSelect,
        "error-insurance-interest",
        "Please select your insurance interest."
      );
      firstInvalid = firstInvalid || interestSelect;
      isValid = false;
    } else {
      clearFieldError(interestSelect, "error-insurance-interest");
    }

    const messageVal = messageInput.value.trim();
    if (messageVal.length < 10) {
      setFieldError(
        messageInput,
        "error-enquiry-message",
        "Please enter a brief message (at least 10 characters)."
      );
      firstInvalid = firstInvalid || messageInput;
      isValid = false;
    } else {
      clearFieldError(messageInput, "error-enquiry-message");
    }

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return {
      isValid,
      payload: {
        fullName,
        phoneNumber: phoneRaw,
        emailAddress: emailVal,
        insuranceInterest: interestVal,
        message: messageVal,
      },
    };
  }

  function renderStatus(type, title, bodyText, actionsHtml) {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.innerHTML = "";

    const titleEl = document.createElement("strong");
    titleEl.className = "form-status-title";
    titleEl.textContent = title;
    formStatus.appendChild(titleEl);

    const pEl = document.createElement("p");
    pEl.textContent = bodyText;
    formStatus.appendChild(pEl);

    if (actionsHtml) {
      formStatus.appendChild(actionsHtml);
    }

    formStatus.hidden = false;
  }

  function buildMailtoHref(payload) {
    const subject = `Insurance Consultation Enquiry — ${payload.insuranceInterest} (${payload.fullName})`;
    const body = [
      `Name: ${payload.fullName}`,
      `Phone: ${payload.phoneNumber}`,
      `Email: ${payload.emailAddress}`,
      `Insurance Interest: ${payload.insuranceInterest}`,
      "",
      "Message:",
      payload.message,
    ].join("\n");

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  if (form) {
    [
      [fullNameInput, "error-full-name"],
      [phoneInput, "error-phone-number"],
      [emailInput, "error-email-address"],
      [interestSelect, "error-insurance-interest"],
      [messageInput, "error-enquiry-message"],
    ].forEach(([inputEl, errorId]) => {
      if (!inputEl) return;
      const eventName = inputEl.tagName === "SELECT" ? "change" : "input";
      inputEl.addEventListener(eventName, () => {
        if (inputEl.classList.contains("is-invalid")) {
          clearFieldError(inputEl, errorId);
        }
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (formStatus) formStatus.hidden = true;

      const { isValid, payload } = validateForm();
      if (!isValid) return;

      const endpoint = (form.getAttribute("data-endpoint") || "").trim();

      if (!endpoint) {
        // Honest fallback: no backend/form service is configured on this static site.
        const actions = document.createElement("div");
        actions.className = "form-status-actions";

        const mailBtn = document.createElement("a");
        mailBtn.className = "status-action-btn";
        mailBtn.href = buildMailtoHref(payload);
        mailBtn.textContent = "Send via Email App";

        const callBtn = document.createElement("a");
        callBtn.className = "status-action-link";
        callBtn.href = CONTACT_PHONE_HREF;
        callBtn.textContent = `Call ${CONTACT_PHONE_DISPLAY}`;

        actions.appendChild(mailBtn);
        actions.appendChild(callBtn);

        renderStatus(
          "is-notice",
          "Direct Server Submission Not Configured",
          "Your enquiry details have been validated, but an automated backend form service is not connected to this page yet. Use the button below to send your pre-filled enquiry directly via your email application, or call us directly.",
          actions
        );
        return;
      }

      // If an actual endpoint is configured later, submit cleanly via fetch.
      submitButton.disabled = true;
      submitButton.textContent = "Submitting...";

      try {
        const requestBody = {
          name: payload.fullName,
          phone: payload.phoneNumber,
          email: payload.emailAddress,
          insurance_interest: payload.insuranceInterest,
          message: payload.message,
          _subject: `New Consultation Enquiry — ${payload.insuranceInterest} (${payload.fullName})`,
          _template: "table",
        };

        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(requestBody),
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok || result.success === false || result.success === "false") {
          throw new Error(result.message || `Request failed with status ${response.status}`);
        }

        form.reset();
        renderStatus(
          "is-success",
          "Enquiry Received",
          "Thank you for contacting Smart Life Consultancy. Our team will reach out using the contact details you provided.",
          null
        );
      } catch (err) {
        const actions = document.createElement("div");
        actions.className = "form-status-actions";
        const mailBtn = document.createElement("a");
        mailBtn.className = "status-action-btn";
        mailBtn.href = buildMailtoHref(payload);
        mailBtn.textContent = "Send via Email App Instead";
        actions.appendChild(mailBtn);

        renderStatus(
          "is-error",
          "Unable to Send Automatically",
          err && err.message
            ? `${err.message} You can also send via your email app or call +91 8866766565.`
            : "We could not deliver your enquiry through the form service right now. Please send your pre-filled enquiry via email or call us at +91 8866766565.",
          actions
        );
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Enquiry";
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Privacy Policy Modal (Single-Page Notice)
     ------------------------------------------------------------------------ */
  const privacyModal = document.getElementById("privacy-modal");
  const openPrivacyBtn = document.getElementById("open-privacy-modal");
  const closePrivacyBtn = document.getElementById("close-privacy-modal");

  function openPrivacyModal() {
    if (!privacyModal) return;
    privacyModal.hidden = false;
    closePrivacyBtn?.focus();
  }

  function closePrivacyModal() {
    if (!privacyModal) return;
    privacyModal.hidden = true;
    openPrivacyBtn?.focus();
  }

  openPrivacyBtn?.addEventListener("click", openPrivacyModal);
  closePrivacyBtn?.addEventListener("click", closePrivacyModal);

  privacyModal?.addEventListener("click", (event) => {
    if (event.target === privacyModal) {
      closePrivacyModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && privacyModal && !privacyModal.hidden) {
      closePrivacyModal();
    }
  });

  /* ------------------------------------------------------------------------
     6. Modal-Based Insurance Calculators (Life, HLV, Health, Motor IDV)
     ------------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = "918866766565";
  const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  function formatINR(amount) {
    return inrFormatter.format(Math.max(0, Math.round(amount)));
  }

  function formatCompactINR(amount) {
    const val = Math.max(0, Math.round(amount));
    if (val >= 10000000) {
      return `Approx. ₹${(val / 10000000).toFixed(2)} Crore`;
    }
    if (val >= 100000) {
      return `Approx. ₹${(val / 100000).toFixed(2)} Lakhs`;
    }
    return "";
  }

  const CALCULATORS = {
    life: {
      title: "Life Insurance Coverage Calculator",
      description:
        "Estimate ideal term life cover based on your age, annual income, liabilities, and future goals.",
      fields: [
        {
          id: "life-age",
          name: "age",
          label: "Current Age (Years)",
          type: "number",
          min: 18,
          max: 65,
          placeholder: "e.g. 32",
          required: true,
        },
        {
          id: "life-income",
          name: "income",
          label: "Annual Income (₹)",
          type: "number",
          min: 10000,
          placeholder: "e.g. 1200000",
          required: true,
        },
        {
          id: "life-loans",
          name: "loans",
          label: "Outstanding Loans (₹)",
          hint: "Optional",
          type: "number",
          min: 0,
          placeholder: "e.g. 2500000",
          required: false,
        },
        {
          id: "life-goals",
          name: "goals",
          label: "Future Family Goals (₹)",
          hint: "Optional",
          type: "number",
          min: 0,
          placeholder: "e.g. 1500000",
          required: false,
        },
        {
          id: "life-existing",
          name: "existing",
          label: "Existing Life Cover (₹)",
          hint: "Optional",
          type: "number",
          min: 0,
          placeholder: "e.g. 1000000",
          required: false,
          fullWidth: true,
        },
      ],
      calculate(values) {
        const age = values.age;
        const income = values.income;
        const loans = values.loans || 0;
        const goals = values.goals || 0;
        const existing = values.existing || 0;

        let multiplier = 15;
        if (age > 55) multiplier = 7;
        else if (age > 45) multiplier = 10;
        else if (age > 35) multiplier = 12;

        const incomeCover = income * multiplier;
        const grossNeed = incomeCover + loans + goals;
        const recommendedCover = Math.max(0, grossNeed - existing);

        return {
          resultLabel: "Estimated Life Insurance Cover",
          resultValue: formatINR(recommendedCover),
          resultSub: formatCompactINR(recommendedCover),
          breakdown: [
            {
              label: `Income Replacement (${multiplier}× Annual Income)`,
              value: formatINR(incomeCover),
            },
            {
              label: "Outstanding Loans & Liabilities",
              value: formatINR(loans),
            },
            {
              label: "Future Family Goals",
              value: formatINR(goals),
            },
            {
              label: "Less: Existing Life Cover",
              value: `- ${formatINR(existing)}`,
            },
            {
              label: "Net Recommended Cover",
              value: formatINR(recommendedCover),
              highlight: true,
            },
          ],
          whatsappSummary: `Hello Smart Life Consultancy, I used the Life Insurance Coverage Calculator on your website.\n\nAge: ${age} yrs\nAnnual Income: ${formatINR(income)}\nLoans & Goals: ${formatINR(loans + goals)}\nExisting Cover: ${formatINR(existing)}\nEstimated Recommended Cover: ${formatINR(recommendedCover)}\n\nPlease share suitable options.`,
        };
      },
    },

    hlv: {
      title: "Human Life Value (HLV) Calculator",
      description:
        "Calculate your economic value to your family based on net annual contribution and working years left.",
      fields: [
        {
          id: "hlv-age",
          name: "age",
          label: "Current Age (Years)",
          type: "number",
          min: 18,
          max: 65,
          placeholder: "e.g. 34",
          required: true,
        },
        {
          id: "hlv-retire",
          name: "retireAge",
          label: "Retirement Age (Years)",
          type: "number",
          min: 40,
          max: 75,
          placeholder: "e.g. 60",
          required: true,
        },
        {
          id: "hlv-income",
          name: "income",
          label: "Annual Income (₹)",
          type: "number",
          min: 10000,
          placeholder: "e.g. 1500000",
          required: true,
        },
        {
          id: "hlv-expenses",
          name: "expenses",
          label: "Annual Personal Expenses (₹)",
          type: "number",
          min: 0,
          placeholder: "e.g. 400000",
          required: true,
        },
        {
          id: "hlv-savings",
          name: "savings",
          label: "Existing Financial Savings (₹)",
          hint: "Optional",
          type: "number",
          min: 0,
          placeholder: "e.g. 500000",
          required: false,
          fullWidth: true,
        },
      ],
      calculate(values) {
        const age = values.age;
        const retireAge = values.retireAge;
        const income = values.income;
        const expenses = values.expenses;
        const savings = values.savings || 0;

        if (retireAge <= age) {
          return {
            error: "Retirement age must be greater than your current age.",
          };
        }
        if (expenses >= income) {
          return {
            error: "Annual personal expenses must be lower than annual income.",
          };
        }

        const yearsRemaining = retireAge - age;
        const annualContribution = income - expenses;
        const discountRate = 0.06;
        const pvFactor =
          (1 - Math.pow(1 + discountRate, -yearsRemaining)) / discountRate;
        const discountedHlv = annualContribution * pvFactor;
        const netHlv = Math.max(0, discountedHlv - savings);

        return {
          resultLabel: "Estimated Human Life Value (HLV)",
          resultValue: formatINR(netHlv),
          resultSub: formatCompactINR(netHlv),
          breakdown: [
            {
              label: "Working Years Remaining",
              value: `${yearsRemaining} Years`,
            },
            {
              label: "Net Annual Family Contribution",
              value: formatINR(annualContribution),
            },
            {
              label: "Present Value of Future Income (6% p.a.)",
              value: formatINR(discountedHlv),
            },
            {
              label: "Less: Existing Savings",
              value: `- ${formatINR(savings)}`,
            },
            {
              label: "Net Estimated HLV",
              value: formatINR(netHlv),
              highlight: true,
            },
          ],
          whatsappSummary: `Hello Smart Life Consultancy, I used the Human Life Value (HLV) Calculator on your website.\n\nCurrent Age: ${age} yrs | Retirement: ${retireAge} yrs\nAnnual Income: ${formatINR(income)}\nNet Annual Contribution: ${formatINR(annualContribution)}\nEstimated HLV: ${formatINR(netHlv)}\n\nPlease advise on suitable protection options.`,
        };
      },
    },

    health: {
      title: "Health Insurance Coverage Calculator",
      description:
        "Estimate appropriate medical coverage based on eldest member age, family size, and city tier.",
      fields: [
        {
          id: "health-age",
          name: "age",
          label: "Eldest Member Age (Years)",
          type: "number",
          min: 18,
          max: 85,
          placeholder: "e.g. 38",
          required: true,
        },
        {
          id: "health-members",
          name: "members",
          label: "Members to Cover",
          type: "select",
          required: true,
          options: [
            { value: "1", label: "1 Member (Individual)" },
            { value: "2", label: "2 Members (Couple)" },
            { value: "3", label: "3 Members" },
            { value: "4", label: "4 Members (Family)" },
            { value: "5", label: "5+ Members (Large Family)" },
          ],
        },
        {
          id: "health-city",
          name: "cityTier",
          label: "City Tier",
          type: "select",
          required: true,
          options: [
            { value: "metro", label: "Metro / Tier 1 (e.g. Ahmedabad, Mumbai)" },
            { value: "tier2", label: "Tier 2 City" },
            { value: "tier3", label: "Tier 3 / Other Towns" },
          ],
        },
        {
          id: "health-existing",
          name: "existing",
          label: "Existing Health Cover (₹)",
          hint: "Optional",
          type: "number",
          min: 0,
          placeholder: "e.g. 300000",
          required: false,
        },
      ],
      calculate(values) {
        const age = values.age;
        const members = Number(values.members);
        const cityTier = values.cityTier;
        const existing = values.existing || 0;

        const baseByTier = {
          metro: 1000000,
          tier2: 750000,
          tier3: 500000,
        };
        const tierLabelMap = {
          metro: "Metro / Tier 1",
          tier2: "Tier 2",
          tier3: "Tier 3",
        };

        const baseCover = baseByTier[cityTier] || 1000000;
        const memberAddition = Math.max(0, members - 1) * 250000;

        let ageFactor = 1.0;
        if (age > 65) ageFactor = 1.75;
        else if (age > 50) ageFactor = 1.5;
        else if (age > 35) ageFactor = 1.25;

        const rawRecommended = (baseCover + memberAddition) * ageFactor;
        const totalRecommended = Math.round(rawRecommended / 50000) * 50000;
        const additionalNeeded = Math.max(0, totalRecommended - existing);

        return {
          resultLabel:
            existing > 0
              ? "Recommended Additional Health Cover"
              : "Recommended Health Insurance Cover",
          resultValue: formatINR(additionalNeeded),
          resultSub:
            existing > 0
              ? `Total Suggested Cover: ${formatINR(totalRecommended)}`
              : formatCompactINR(totalRecommended),
          breakdown: [
            {
              label: `Base Cover (${tierLabelMap[cityTier]})`,
              value: formatINR(baseCover),
            },
            {
              label: `Family Size Adjustment (${members} Member${members > 1 ? "s" : ""})`,
              value: `+ ${formatINR(memberAddition)}`,
            },
            {
              label: `Age Risk Factor (${age} yrs)`,
              value: `${ageFactor}×`,
            },
            {
              label: "Total Recommended Health Cover",
              value: formatINR(totalRecommended),
            },
            {
              label: "Less: Existing Health Cover",
              value: `- ${formatINR(existing)}`,
            },
            {
              label: "Net Additional Cover Needed",
              value: formatINR(additionalNeeded),
              highlight: true,
            },
          ],
          whatsappSummary: `Hello Smart Life Consultancy, I used the Health Insurance Coverage Calculator on your website.\n\nEldest Member Age: ${age} yrs\nMembers: ${members} | City Tier: ${tierLabelMap[cityTier]}\nTotal Recommended Cover: ${formatINR(totalRecommended)}\nExisting Cover: ${formatINR(existing)}\nNet Additional Needed: ${formatINR(additionalNeeded)}\n\nPlease guide me on suitable health plans.`,
        };
      },
    },

    motor: {
      title: "Motor Insurance IDV Calculator",
      description:
        "Estimate your vehicle’s Insured Declared Value (IDV) using standard IRDAI depreciation slabs.",
      fields: [
        {
          id: "motor-type",
          name: "vehicleType",
          label: "Vehicle Type",
          type: "select",
          required: true,
          options: [
            { value: "Private Car", label: "Private Car" },
            { value: "Two-Wheeler", label: "Two-Wheeler" },
          ],
        },
        {
          id: "motor-price",
          name: "exShowroom",
          label: "Ex-Showroom Price (₹)",
          type: "number",
          min: 15000,
          placeholder: "e.g. 950000",
          required: true,
        },
        {
          id: "motor-age",
          name: "ageSlab",
          label: "Vehicle Age",
          type: "select",
          required: true,
          options: [
            { value: "0.05", label: "Up to 6 months (5% depreciation)" },
            { value: "0.15", label: "6 months – 1 year (15% depreciation)" },
            { value: "0.20", label: "1 – 2 years (20% depreciation)" },
            { value: "0.30", label: "2 – 3 years (30% depreciation)" },
            { value: "0.40", label: "3 – 4 years (40% depreciation)" },
            { value: "0.50", label: "4 – 5 years (50% depreciation)" },
            { value: "0.55", label: "Over 5 years (Approx. 55%)" },
          ],
        },
        {
          id: "motor-acc",
          name: "accessories",
          label: "Accessories Value (₹)",
          hint: "Optional",
          type: "number",
          min: 0,
          placeholder: "e.g. 25000",
          required: false,
        },
      ],
      calculate(values) {
        const vehicleType = values.vehicleType;
        const exShowroom = values.exShowroom;
        const depRate = Number(values.ageSlab);
        const accessories = values.accessories || 0;

        const depPercent = Math.round(depRate * 100);
        const vehicleDepAmount = exShowroom * depRate;
        const vehicleIdv = exShowroom - vehicleDepAmount;
        const accessoriesIdv = accessories * (1 - depRate);
        const totalIdv = Math.max(0, vehicleIdv + accessoriesIdv);

        return {
          resultLabel: `Estimated ${vehicleType} IDV`,
          resultValue: formatINR(totalIdv),
          resultSub: `${depPercent}% Standard Depreciation Applied`,
          breakdown: [
            {
              label: "Ex-Showroom Price",
              value: formatINR(exShowroom),
            },
            {
              label: `Depreciation (${depPercent}%)`,
              value: `- ${formatINR(vehicleDepAmount)}`,
            },
            {
              label: "Depreciated Vehicle Value",
              value: formatINR(vehicleIdv),
            },
            {
              label: "Depreciated Accessories Value",
              value: formatINR(accessoriesIdv),
            },
            {
              label: "Estimated Total IDV",
              value: formatINR(totalIdv),
              highlight: true,
            },
          ],
          whatsappSummary: `Hello Smart Life Consultancy, I used the Motor Insurance IDV Calculator on your website.\n\nVehicle Type: ${vehicleType}\nEx-Showroom Price: ${formatINR(exShowroom)}\nDepreciation Slab: ${depPercent}%\nEstimated IDV: ${formatINR(totalIdv)}\n\nPlease help me with motor insurance renewal / quotes.`,
        };
      },
    },
  };

  const calcModal = document.getElementById("calculator-modal");
  const calcModalTitle = document.getElementById("calc-modal-title");
  const calcModalDesc = document.getElementById("calc-modal-desc");
  const closeCalcBtn = document.getElementById("close-calc-modal");
  const calcForm = document.getElementById("calc-modal-form");
  const calcFieldsContainer = document.getElementById("calc-fields-container");
  const calcFormError = document.getElementById("calc-form-error");
  const calcResultPanel = document.getElementById("calc-result-panel");
  const calcResultLabel = document.getElementById("calc-result-label");
  const calcResultValue = document.getElementById("calc-result-value");
  const calcResultSub = document.getElementById("calc-result-sub");
  const calcBreakdownList = document.getElementById("calc-breakdown-list");
  const calcAgainBtn = document.getElementById("calc-again-btn");
  const calcWhatsappBtn = document.getElementById("calc-whatsapp-btn");

  let activeCalcKey = null;
  let lastTriggerEl = null;
  let closeTimer = null;

  function renderCalcFields(calcConfig) {
    if (!calcFieldsContainer) return;
    calcFieldsContainer.innerHTML = "";

    calcConfig.fields.forEach((field) => {
      const wrapper = document.createElement("div");
      wrapper.className = field.fullWidth ? "calc-field-full" : "";

      const label = document.createElement("label");
      label.className = "calc-label";
      label.setAttribute("for", field.id);
      label.textContent = field.label + " ";

      if (field.hint) {
        const hintSpan = document.createElement("span");
        hintSpan.className = "calc-hint";
        hintSpan.textContent = `(${field.hint})`;
        label.appendChild(hintSpan);
      }

      let control;
      if (field.type === "select") {
        control = document.createElement("select");
        control.className = "calc-input";
        field.options.forEach((opt) => {
          const option = document.createElement("option");
          option.value = opt.value;
          option.textContent = opt.label;
          control.appendChild(option);
        });
      } else {
        control = document.createElement("input");
        control.type = field.type;
        control.className = "calc-input";
        control.inputMode = "numeric";
        if (field.min !== undefined) control.min = String(field.min);
        if (field.max !== undefined) control.max = String(field.max);
        if (field.placeholder) control.placeholder = field.placeholder;
      }

      control.id = field.id;
      control.name = field.name;
      if (field.required) control.required = true;

      control.addEventListener("input", () => {
        control.classList.remove("is-invalid");
        if (calcFormError) calcFormError.hidden = true;
      });

      wrapper.appendChild(label);
      wrapper.appendChild(control);
      calcFieldsContainer.appendChild(wrapper);
    });
  }

  function openCalculatorModal(calcKey, triggerEl) {
    const config = CALCULATORS[calcKey];
    if (!config || !calcModal) return;

    // Ensure only one modal is open at a time
    if (privacyModal && !privacyModal.hidden) {
      privacyModal.hidden = true;
    }

    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    activeCalcKey = calcKey;
    lastTriggerEl = triggerEl || document.activeElement;

    calcModalTitle.textContent = config.title;
    calcModalDesc.textContent = config.description;
    renderCalcFields(config);

    if (calcFormError) calcFormError.hidden = true;
    if (calcForm) calcForm.hidden = false;
    if (calcResultPanel) calcResultPanel.hidden = true;

    calcModal.hidden = false;
    document.body.classList.add("modal-open");

    window.requestAnimationFrame(() => {
      calcModal.classList.add("is-open");
      const firstInput = calcFieldsContainer?.querySelector("input, select");
      firstInput?.focus();
    });
  }

  function closeCalculatorModal() {
    if (!calcModal || calcModal.hidden) return;
    calcModal.classList.remove("is-open");
    document.body.classList.remove("modal-open");

    closeTimer = window.setTimeout(() => {
      calcModal.hidden = true;
      activeCalcKey = null;
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
      closeTimer = null;
    }, 240);
  }

  document.querySelectorAll(".calc-card[data-calc-trigger]").forEach((card) => {
    card.addEventListener("click", (event) => {
      const calcKey = card.getAttribute("data-calc-trigger");
      const btn = event.target.closest(".calc-card-btn");
      openCalculatorModal(calcKey, btn || card);
    });
  });

  closeCalcBtn?.addEventListener("click", closeCalculatorModal);

  calcModal?.addEventListener("click", (event) => {
    if (event.target === calcModal) {
      closeCalculatorModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && calcModal && !calcModal.hidden) {
      closeCalculatorModal();
    }
  });

  calcAgainBtn?.addEventListener("click", () => {
    if (calcResultPanel) calcResultPanel.hidden = true;
    if (calcForm) calcForm.hidden = false;
    const firstInput = calcFieldsContainer?.querySelector("input, select");
    firstInput?.focus();
  });

  calcForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const config = CALCULATORS[activeCalcKey];
    if (!config) return;

    const values = {};
    let errorMessage = "";
    let firstInvalid = null;

    for (const field of config.fields) {
      const el = document.getElementById(field.id);
      if (!el) continue;
      el.classList.remove("is-invalid");

      const raw = el.value.trim();
      if (field.required && raw === "") {
        el.classList.add("is-invalid");
        firstInvalid = firstInvalid || el;
        errorMessage = `Please enter ${field.label.replace(/\s*\(.*?\)/, "")}.`;
        break;
      }

      if (field.type === "number") {
        if (raw === "") {
          values[field.name] = 0;
        } else {
          const num = Number(raw);
          if (Number.isNaN(num)) {
            el.classList.add("is-invalid");
            firstInvalid = el;
            errorMessage = `Please enter a valid number for ${field.label}.`;
            break;
          }
          if (field.min !== undefined && num < field.min) {
            el.classList.add("is-invalid");
            firstInvalid = el;
            errorMessage = `${field.label.replace(/\s*\(.*?\)/, "")} must be at least ${field.min}.`;
            break;
          }
          if (field.max !== undefined && num > field.max) {
            el.classList.add("is-invalid");
            firstInvalid = el;
            errorMessage = `${field.label.replace(/\s*\(.*?\)/, "")} must not exceed ${field.max}.`;
            break;
          }
          values[field.name] = num;
        }
      } else {
        values[field.name] = raw;
      }
    }

    if (errorMessage) {
      if (calcFormError) {
        calcFormError.textContent = errorMessage;
        calcFormError.hidden = false;
      }
      firstInvalid?.focus();
      return;
    }

    const result = config.calculate(values);
    if (result.error) {
      if (calcFormError) {
        calcFormError.textContent = result.error;
        calcFormError.hidden = false;
      }
      return;
    }

    if (calcFormError) calcFormError.hidden = true;
    calcResultLabel.textContent = result.resultLabel;
    calcResultValue.textContent = result.resultValue;
    calcResultSub.textContent = result.resultSub || "";
    calcResultSub.hidden = !result.resultSub;

    calcBreakdownList.innerHTML = "";
    result.breakdown.forEach((row) => {
      const rowDiv = document.createElement("div");
      rowDiv.className = row.highlight
        ? "calc-breakdown-row is-highlight"
        : "calc-breakdown-row";

      const dt = document.createElement("dt");
      dt.textContent = row.label;
      const dd = document.createElement("dd");
      dd.textContent = row.value;

      rowDiv.appendChild(dt);
      rowDiv.appendChild(dd);
      calcBreakdownList.appendChild(rowDiv);
    });

    calcWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      result.whatsappSummary
    )}`;

    calcForm.hidden = true;
    calcResultPanel.hidden = false;
    calcAgainBtn?.focus();
  });
})();
