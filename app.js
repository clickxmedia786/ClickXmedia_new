(function () {
  const SUPABASE_URL = "https://wvpugkecffuhcyjaarmz.supabase.co";
  const SUPABASE_KEY = "sb_publishable_GAGYRrgdf4vmO4xl5hp00Q_B8iG9qcg";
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

  // 3D Scroll Expand Media Hero Effect
  const expandHero = document.getElementById("scroll-expand-hero");
  if (expandHero) {
    const bgEl = document.getElementById("scroll-expand-bg");
    const mediaEl = document.getElementById("scroll-expand-media");
    const overlayEl = document.getElementById("scroll-expand-media-overlay");
    const titleLeft = document.getElementById("scroll-title-left");
    const titleRight = document.getElementById("scroll-title-right");
    const hintEl = document.getElementById("scroll-expand-hint");

    let scrollProgress = 0;
    let mediaFullyExpanded = false;
    let touchStartY = 0;

    function applyExpandStyles() {
      const isMobile = window.innerWidth < 768;
      const mediaWidth = 300 + scrollProgress * (isMobile ? 650 : 1250);
      const mediaHeight = 400 + scrollProgress * (isMobile ? 200 : 400);
      const textTranslateX = scrollProgress * (isMobile ? 180 : 150);

      if (bgEl) bgEl.style.opacity = String(1 - scrollProgress);
      if (mediaEl) {
        mediaEl.style.width = `${mediaWidth}px`;
        mediaEl.style.height = `${mediaHeight}px`;
      }
      if (overlayEl) overlayEl.style.opacity = String(0.7 - scrollProgress * 0.3);
      if (titleLeft) titleLeft.style.transform = `translateX(-${textTranslateX}vw)`;
      if (titleRight) titleRight.style.transform = `translateX(${textTranslateX}vw)`;
      if (hintEl) {
        hintEl.style.transform = `translateX(${textTranslateX}vw)`;
        hintEl.style.opacity = String(Math.max(0, 1 - scrollProgress * 2));
      }
    }

    function updateProgress(delta) {
      scrollProgress = Math.min(Math.max(scrollProgress + delta, 0), 1);
      applyExpandStyles();
      if (scrollProgress >= 1) {
        mediaFullyExpanded = true;
      }
    }

    window.addEventListener(
      "wheel",
      (e) => {
        if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= 5) {
          mediaFullyExpanded = false;
          e.preventDefault();
        } else if (!mediaFullyExpanded) {
          e.preventDefault();
          updateProgress(e.deltaY * 0.0009);
        }
      },
      { passive: false }
    );

    window.addEventListener(
      "touchstart",
      (e) => {
        touchStartY = e.touches[0].clientY;
      },
      { passive: false }
    );

    window.addEventListener(
      "touchmove",
      (e) => {
        if (!touchStartY) return;
        const touchY = e.touches[0].clientY;
        const deltaY = touchStartY - touchY;

        if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
          mediaFullyExpanded = false;
          e.preventDefault();
        } else if (!mediaFullyExpanded) {
          e.preventDefault();
          const factor = deltaY < 0 ? 0.008 : 0.005;
          updateProgress(deltaY * factor);
          touchStartY = touchY;
        }
      },
      { passive: false }
    );

    window.addEventListener("touchend", () => {
      touchStartY = 0;
    });

    window.addEventListener("scroll", () => {
      if (!mediaFullyExpanded) {
        window.scrollTo(0, 0);
      }
    });

    window.addEventListener("resize", applyExpandStyles);
    applyExpandStyles();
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

  function getLocalSubmissions() {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveLocalSubmission(entry) {
    const existing = getLocalSubmissions();
    existing.unshift(entry);
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(existing));
  }

  async function insertSupabaseSubmission(payload) {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/contact_submissions`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Supabase insert failed: ${response.status}`);
    }
  }

  async function fetchSupabaseSubmissions() {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/contact_submissions?select=*&order=created_at.desc`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Supabase fetch failed: ${response.status}`);
    }
    return response.json();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Contact Form Handling (supports multiple service interests + Supabase)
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

    contactForm.addEventListener("submit", async (event) => {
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

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await insertSupabaseSubmission({
          name: values.name,
          business_name: values.businessName,
          email: values.email,
          phone: values.phone,
          services: selectedServices,
          message: values.message
        });

        contactForm.reset();
        if (statusBox) {
          statusBox.innerHTML =
            '<div class="alert alert-success" role="status"><strong>Thank you!</strong> Your inquiry has been saved to Supabase. You can view it in the Demo Admin page from the header\'s three-dot menu.</div>';
        }
      } catch {
        saveLocalSubmission({
          id: Date.now(),
          created_at: new Date().toISOString(),
          name: values.name,
          business_name: values.businessName,
          email: values.email,
          phone: values.phone,
          services: selectedServices,
          message: values.message
        });
        contactForm.reset();
        if (statusBox) {
          statusBox.innerHTML =
            '<div class="alert alert-success" role="status"><strong>Thank you!</strong> Your inquiry has been saved locally (Supabase was unreachable).</div>';
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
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

    async function renderSubmissions() {
      if (!submissionsBody) return;
      submissionsBody.innerHTML =
        '<tr><td colspan="4" class="empty-state">Loading submissions from Supabase...</td></tr>';

      let items = [];
      try {
        items = await fetchSupabaseSubmissions();
      } catch {
        items = getLocalSubmissions();
      }

      if (submissionsCount) {
        submissionsCount.textContent = String(items.length);
      }

      if (items.length === 0) {
        submissionsBody.innerHTML =
          '<tr><td colspan="4" class="empty-state">No contact form submissions found yet. Submit the Contact form to test.</td></tr>';
        return;
      }

      submissionsBody.innerHTML = items
        .map((item) => {
          const dateVal = item.created_at || item.submittedAt;
          const formattedDate = new Date(dateVal).toLocaleString();
          const business = item.business_name || item.businessName || "";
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
                <span>${escapeHtml(business)}</span><br />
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
