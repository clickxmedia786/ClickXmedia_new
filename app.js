(function () {
  const SUBMISSIONS_KEY = "clickxmedia_demo_submissions";
  const ADMIN_SESSION_KEY = "clickxmedia_demo_admin_auth";

  // Demo-only credentials for local demonstration
  const DEMO_USERNAME = "admin";
  const DEMO_PASSWORD = "ClickXmediaDemo123!";

  // Mobile navigation toggle
  const mobileToggle = document.getElementById("mobile-nav-toggle");
  const mainNav = document.getElementById("main-nav");

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Three-dot menu toggle
  const moreMenuBtn = document.getElementById("more-menu-btn");
  const moreMenuDropdown = document.getElementById("more-menu-dropdown");

  if (moreMenuBtn && moreMenuDropdown) {
    moreMenuBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = moreMenuDropdown.classList.toggle("open");
      moreMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!moreMenuDropdown.contains(event.target) && event.target !== moreMenuBtn) {
        moreMenuDropdown.classList.remove("open");
        moreMenuBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        moreMenuDropdown.classList.remove("open");
        moreMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 3D Scroll Reveal Animation
  const revealItems = document.querySelectorAll(".reveal-3d");
  if (revealItems.length > 0) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function getSubmissions() {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveSubmission(entry) {
    const existing = getSubmissions();
    existing.unshift(entry);
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(existing));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Contact Form Handling (supports multiple service interests)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const statusBox = document.getElementById("form-status");

    const textFields = [
      { id: "name", label: "Name" },
      { id: "businessName", label: "Brand / Business name" },
      { id: "email", label: "Email" },
      { id: "phone", label: "Phone number" },
      { id: "message", label: "Message" }
    ];

    function clearErrors() {
      textFields.forEach(({ id }) => {
        const input = document.getElementById(id);
        const errorEl = document.getElementById(`${id}-error`);
        if (input) input.classList.remove("input-invalid");
        if (errorEl) errorEl.textContent = "";
      });
      const servicesError = document.getElementById("services-error");
      if (servicesError) servicesError.textContent = "";
    }

    function setFieldError(id, message) {
      const input = document.getElementById(id);
      const errorEl = document.getElementById(`${id}-error`);
      if (input) input.classList.add("input-invalid");
      if (errorEl) errorEl.textContent = message;
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();
      if (statusBox) {
        statusBox.innerHTML = "";
      }

      let hasError = false;
      const values = {};

      textFields.forEach(({ id, label }) => {
        const input = document.getElementById(id);
        const val = input ? input.value.trim() : "";
        values[id] = val;

        if (!val) {
          setFieldError(id, `${label} is required.`);
          hasError = true;
        }
      });

      if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        setFieldError("email", "Please enter a valid email address.");
        hasError = true;
      }

      if (values.phone && values.phone.replace(/\D/g, "").length < 7) {
        setFieldError("phone", "Please enter a valid phone number.");
        hasError = true;
      }

      const selectedServices = Array.from(
        contactForm.querySelectorAll('input[name="services"]:checked')
      ).map((cb) => cb.value);

      if (selectedServices.length === 0) {
        const servicesError = document.getElementById("services-error");
        if (servicesError) {
          servicesError.textContent = "Please select at least one service of interest.";
        }
        hasError = true;
      }

      if (hasError) {
        if (statusBox) {
          statusBox.innerHTML =
            '<div class="alert alert-error" role="alert">Please complete all required fields and select at least one service before submitting.</div>';
        }
        return;
      }

      const submission = {
        id: Date.now(),
        submittedAt: new Date().toISOString(),
        name: values.name,
        businessName: values.businessName,
        email: values.email,
        phone: values.phone,
        services: selectedServices,
        message: values.message
      };

      saveSubmission(submission);
      contactForm.reset();

      if (statusBox) {
        statusBox.innerHTML =
          '<div class="alert alert-success" role="status"><strong>Thank you!</strong> Your inquiry has been recorded in local demo storage on this browser. You can view it in the Demo Admin page from the header\'s three-dot menu.</div>';
      }
    });
  }

  // Demo Admin Page Handling
  const adminLoginSection = document.getElementById("admin-login-section");
  const adminDashboardSection = document.getElementById("admin-dashboard-section");

  if (adminLoginSection && adminDashboardSection) {
    const loginForm = document.getElementById("admin-login-form");
    const loginError = document.getElementById("admin-login-error");
    const signOutBtn = document.getElementById("admin-signout-btn");
    const submissionsBody = document.getElementById("submissions-table-body");
    const submissionsCount = document.getElementById("submissions-count");

    function renderSubmissions() {
      const items = getSubmissions();
      if (submissionsCount) {
        submissionsCount.textContent = String(items.length);
      }

      if (!submissionsBody) return;

      if (items.length === 0) {
        submissionsBody.innerHTML =
          '<tr><td colspan="4" class="empty-state">No contact form submissions found in this browser yet. Submit the Contact form to test.</td></tr>';
        return;
      }

      submissionsBody.innerHTML = items
        .map((item) => {
          const formattedDate = new Date(item.submittedAt).toLocaleString();
          const serviceList = Array.isArray(item.services)
            ? item.services
            : item.service
              ? [item.service]
              : [];
          const servicesHtml = serviceList
            .map((s) => `<span class="service-pill">${escapeHtml(s)}</span>`)
            .join("");

          return `
            <tr>
              <td>${escapeHtml(formattedDate)}</td>
              <td>
                <strong>${escapeHtml(item.name)}</strong><br />
                <span>${escapeHtml(item.businessName)}</span><br />
                <span>${escapeHtml(item.email)}</span><br />
                <span>${escapeHtml(item.phone)}</span>
              </td>
              <td>${servicesHtml}</td>
              <td>${escapeHtml(item.message)}</td>
            </tr>
          `;
        })
        .join("");
    }

    function updateAdminView() {
      const isSignedIn = sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
      if (isSignedIn) {
        adminLoginSection.hidden = true;
        adminDashboardSection.hidden = false;
        renderSubmissions();
      } else {
        adminLoginSection.hidden = false;
        adminDashboardSection.hidden = true;
      }
    }

    if (loginForm) {
      loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (loginError) loginError.innerHTML = "";

        const username = document.getElementById("admin-username").value.trim();
        const password = document.getElementById("admin-password").value;

        if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
          sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
          loginForm.reset();
          updateAdminView();
        } else if (loginError) {
          loginError.innerHTML =
            '<div class="alert alert-error" role="alert">Invalid demo username or password.</div>';
        }
      });
    }

    if (signOutBtn) {
      signOutBtn.addEventListener("click", () => {
        sessionStorage.removeItem(ADMIN_SESSION_KEY);
        updateAdminView();
      });
    }

    updateAdminView();
  }
})();
