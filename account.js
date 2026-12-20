(function () {
  const SUPABASE_URL = "https://zfjkgwvmikcmfmlshdyy.supabase.co";
  const SUPABASE_KEY = "sb_publishable_jGJhE8qyjazBC5dI-HQhVg_8XO8pwc6";
  const SESSION_KEY = "clickxmedia_supabase_session";
  const DEMO_DATA_KEY = "clickxmedia_local_demo_data";
  const DEMO_EMAIL = "jordan.demo@clickxmedia.test";
  const DEMO_PASSWORD = "ClickXmediaDemo123!";
  const DEMO_COMPANY_EMAIL = "company.demo@clickxmedia.test";
  const DEMO_COMPANY_PASSWORD = "ClickXmediaCompany123!";
  const DEMO_CUSTOMER_ID = "local-demo-customer";
  const LOCAL_DEMO_ENABLED = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);

  function makeDemoPayment(customerId, fullName, email, phone, serviceName, amount, reference, paidAt, status, extra) {
    return Object.assign({
      customer_id: customerId,
      full_name: fullName,
      email,
      phone,
      service_name: serviceName,
      amount,
      currency: "USD",
      transaction_id: reference,
      paid_at: paidAt,
      customer_notes: "Sample customer record for local testing.",
      status,
      rejection_reason: null,
      verified_at: status === "confirmed" ? `${paidAt}T15:30:00.000Z` : null,
      verified_by: status === "confirmed" ? "local-demo-company" : null,
      created_at: `${paidAt}T12:00:00.000Z`,
      updated_at: `${paidAt}T12:00:00.000Z`
    }, extra || {});
  }

  function createDemoData() {
    const customers = [
      makeDemoPayment(DEMO_CUSTOMER_ID, "Jordan Riley", DEMO_EMAIL, "+1 202-555-0146", "Marketing and ads support", 249, "DEMO-PAY-2026-1042", "2026-12-10", "confirmed"),
      makeDemoPayment("local-demo-customer-002", "Maya Chen", "maya.chen@example.test", "+1 202-555-0102", "Branding", 180, "DEMO-PAY-2026-2042", "2026-12-14", "pending"),
      makeDemoPayment("local-demo-customer-003", "Oliver Grant", "oliver.grant@example.test", "+1 202-555-0103", "Customer support", 420, "DEMO-PAY-2026-3042", "2026-12-15", "pending"),
      makeDemoPayment("local-demo-customer-004", "Ava Patel", "ava.patel@example.test", "+1 202-555-0104", "Branding", 350, "DEMO-PAY-2026-4042", "2026-12-11", "confirmed"),
      makeDemoPayment("local-demo-customer-005", "Leo Martin", "leo.martin@example.test", "+1 202-555-0105", "Order processing and verification", 500, "DEMO-PAY-2026-5042", "2026-12-09", "confirmed"),
      makeDemoPayment("local-demo-customer-006", "Grace Wilson", "grace.wilson@example.test", "+1 202-555-0106", "Marketing and ads support", 199, "DEMO-PAY-2026-6042", "2026-12-13", "rejected", {
        rejection_reason: "The transaction reference could not be matched. Please check it and resubmit."
      }),
      makeDemoPayment("local-demo-customer-007", "Noah Kim", "noah.kim@example.test", "+1 202-555-0107", "Order processing and verification", 275, "DEMO-PAY-2026-7042", "2026-12-16", "pending"),
      makeDemoPayment("local-demo-customer-008", "Sofia Garcia", "sofia.garcia@example.test", "+1 202-555-0108", "Customer support", 150, "DEMO-PAY-2026-8042", "2026-12-12", "rejected", {
        rejection_reason: "Please confirm the payment amount and submit the matching transaction reference."
      }),
      makeDemoPayment("local-demo-customer-009", "Ethan Brooks", "ethan.brooks@example.test", "+1 202-555-0109", "Marketing and ads support", 600, "DEMO-PAY-2026-9042", "2026-12-08", "confirmed"),
      makeDemoPayment("local-demo-customer-010", "Mia Lopez", "mia.lopez@example.test", "+1 202-555-0110", "Branding", 225, "DEMO-PAY-2026-1043", "2026-12-17", "pending")
    ];

    return {
      payment: customers[0],
      customers,
      sheets: [
        {
          id: "local-demo-sheet-1",
          customer_id: DEMO_CUSTOMER_ID,
          title: "Sample campaign report (demo)",
          description: "Placeholder only — this is not a real customer document.",
          url: "https://docs.google.com/spreadsheets/",
          created_at: "2026-12-11T15:35:00.000Z"
        },
        {
          id: "local-demo-sheet-4",
          customer_id: "local-demo-customer-004",
          title: "Sample brand assets (demo)",
          description: "Placeholder only — not a real customer file.",
          url: "https://docs.google.com/spreadsheets/",
          created_at: "2026-12-12T10:00:00.000Z"
        },
        {
          id: "local-demo-sheet-5",
          customer_id: "local-demo-customer-005",
          title: "Sample order tracker (demo)",
          description: "Placeholder only — not a real customer file.",
          url: "https://docs.google.com/spreadsheets/",
          created_at: "2026-12-10T10:00:00.000Z"
        },
        {
          id: "local-demo-sheet-9",
          customer_id: "local-demo-customer-009",
          title: "Sample ads report (demo)",
          description: "Placeholder only — not a real customer file.",
          url: "https://docs.google.com/spreadsheets/",
          created_at: "2026-12-09T10:00:00.000Z"
        }
      ],
      requests: [
        {
          id: "local-demo-request-1",
          customer_id: DEMO_CUSTOMER_ID,
          category: "general",
          subject: "Sample support request",
          description: "This is an example request. Add a follow-up to test the customer request workflow.",
          status: "in_progress",
          created_at: "2026-12-12T10:00:00.000Z",
          updated_at: "2026-12-12T10:00:00.000Z"
        },
        {
          id: "local-demo-request-2",
          customer_id: "local-demo-customer-002",
          category: "payment",
          subject: "Question about payment verification",
          description: "Could you check whether my payment reference was received?",
          preferred_contact: "email",
          status: "open",
          created_at: "2026-12-14T13:00:00.000Z",
          updated_at: "2026-12-14T13:00:00.000Z"
        },
        {
          id: "local-demo-request-4",
          customer_id: "local-demo-customer-004",
          category: "google_sheet",
          subject: "Access to my brand sheet",
          description: "I can see the assigned sheet but need help with its sharing settings.",
          preferred_contact: "email",
          status: "waiting_for_customer",
          created_at: "2026-12-12T14:00:00.000Z",
          updated_at: "2026-12-13T09:00:00.000Z"
        },
        {
          id: "local-demo-request-7",
          customer_id: "local-demo-customer-007",
          category: "general",
          subject: "Schedule a call",
          description: "Please let me know when we can discuss the order verification workflow.",
          preferred_contact: "phone",
          status: "open",
          created_at: "2026-12-16T13:00:00.000Z",
          updated_at: "2026-12-16T13:00:00.000Z"
        }
      ],
      requestMessages: [
        {
          id: "local-demo-request-message-1",
          request_id: "local-demo-request-1",
          sender_id: "local-demo-admin",
          body: "Thanks for your sample request. We are looking into it.",
          is_internal: false,
          created_at: "2026-12-12T11:00:00.000Z"
        },
        {
          id: "local-demo-request-message-2",
          request_id: "local-demo-request-4",
          sender_id: "local-demo-company",
          body: "We have updated the sharing settings. Please check access using the Google account you provided.",
          is_internal: false,
          created_at: "2026-12-13T09:00:00.000Z"
        },
        {
          id: "local-demo-request-message-3",
          request_id: "local-demo-request-4",
          sender_id: "local-demo-company",
          body: "Waiting for customer to confirm the Google account email.",
          is_internal: true,
          created_at: "2026-12-13T09:05:00.000Z"
        }
      ],
      customerMessages: [
        {
          id: "local-demo-chat-1",
          customer_id: DEMO_CUSTOMER_ID,
          sender_id: "local-demo-admin",
          body: "Hello Jordan, your sample payment has been verified. This is a local demo conversation.",
          created_at: "2026-12-11T15:40:00.000Z"
        },
        {
          id: "local-demo-chat-4",
          customer_id: "local-demo-customer-004",
          sender_id: "local-demo-company",
          body: "Your sample brand assets sheet is ready. Let us know if you need help.",
          created_at: "2026-12-12T11:00:00.000Z"
        },
        {
          id: "local-demo-chat-5",
          customer_id: "local-demo-customer-005",
          sender_id: "local-demo-customer-005",
          body: "Thanks, I can see the order tracker.",
          created_at: "2026-12-10T11:00:00.000Z"
        }
      ],
      adminNotes: [
        { customer_id: "local-demo-customer-002", notes: "Local demo private note for payment review." }
      ]
    };
  }

  function readDemoData() {
    const raw = localStorage.getItem(DEMO_DATA_KEY);
    if (!raw) return createDemoData();
    try {
      const data = JSON.parse(raw);
      const defaults = createDemoData();
      const fixtureKeys = {
        customers: "customer_id",
        sheets: "id",
        requests: "id",
        requestMessages: "id",
        customerMessages: "id",
        adminNotes: "customer_id"
      };
      Object.keys(fixtureKeys).forEach((key) => {
        if (!Array.isArray(data[key])) data[key] = [];
        defaults[key].forEach((fixture) => {
          if (!data[key].some((item) => item[fixtureKeys[key]] === fixture[fixtureKeys[key]])) {
            data[key].push(fixture);
          }
        });
      });
      const jordanIndex = data.customers.findIndex((customer) => customer.customer_id === DEMO_CUSTOMER_ID);
      if (data.payment) {
        if (jordanIndex >= 0) {
          data.customers[jordanIndex] = Object.assign(data.customers[jordanIndex], data.payment);
        } else {
          data.customers.unshift(data.payment);
        }
      }
      data.payment = data.customers.find((customer) => customer.customer_id === DEMO_CUSTOMER_ID) || defaults.payment;
      return data;
    } catch (error) {
      localStorage.removeItem(DEMO_DATA_KEY);
      return createDemoData();
    }
  }

  function saveDemoData(data) {
    localStorage.setItem(DEMO_DATA_KEY, JSON.stringify(data));
  }

  function createDemoSession() {
    const user = {
      id: DEMO_CUSTOMER_ID,
      email: DEMO_EMAIL,
      user_metadata: { full_name: "Jordan Riley" },
      app_metadata: { role: "customer" }
    };
    return {
      access_token: "local-demo-session",
      expires_at: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
      demo: true,
      user
    };
  }

  function createDemoCompanySession() {
    const user = {
      id: "local-demo-company",
      email: DEMO_COMPANY_EMAIL,
      user_metadata: { full_name: "ClickXmedia Demo" },
      app_metadata: { role: "admin" }
    };
    return {
      access_token: "local-demo-company-session",
      expires_at: Math.floor(Date.now() / 1000) + 60 * 60 * 24,
      demo: true,
      user
    };
  }

  function filterMatches(filter, value) {
    if (!filter) return true;
    if (filter.startsWith("eq.")) return String(value) === filter.slice(3);
    if (filter.startsWith("in.(")) return filter.slice(4, -1).split(",").includes(String(value));
    return false;
  }

  function demoId(prefix) {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function demoApi(path, settings, session) {
    const requestUrl = new URL(path, window.location.origin);
    const method = (settings.method || "GET").toUpperCase();
    const table = requestUrl.pathname.split("/").pop();
    const data = readDemoData();
    const isCompany = session.user.app_metadata.role === "admin";
    let payload = {};
    if (settings.body) {
      try {
        payload = JSON.parse(settings.body);
      } catch (error) {
        throw new Error("Invalid demo request data.");
      }
    }

    if (requestUrl.pathname === "/auth/v1/user" && method === "GET") return session.user;

    if (method === "GET") {
      if (table === "customer_payments") {
        const rows = data.customers.filter((customer) =>
          (isCompany || customer.customer_id === session.user.id) &&
          filterMatches(requestUrl.searchParams.get("customer_id"), customer.customer_id) &&
          filterMatches(requestUrl.searchParams.get("status"), customer.status)
        );
        return rows.sort((a, b) => b.created_at.localeCompare(a.created_at));
      }
      if (table === "customer_sheets") {
        return data.sheets.filter((sheet) =>
          (isCompany || sheet.customer_id === session.user.id) &&
          filterMatches(requestUrl.searchParams.get("customer_id"), sheet.customer_id) &&
          (isCompany || data.customers.find((customer) =>
            customer.customer_id === session.user.id && customer.status === "confirmed"
          ))
        );
      }
      if (table === "customer_requests") {
        return data.requests.filter((request) =>
          (isCompany || request.customer_id === session.user.id) &&
          filterMatches(requestUrl.searchParams.get("customer_id"), request.customer_id) &&
          filterMatches(requestUrl.searchParams.get("id"), request.id)
        );
      }
      if (table === "request_messages") {
        return data.requestMessages.filter((message) => {
          const parent = data.requests.find((request) => request.id === message.request_id);
          return filterMatches(requestUrl.searchParams.get("request_id"), message.request_id) &&
            (isCompany || (parent && parent.customer_id === session.user.id && !message.is_internal));
        });
      }
      if (table === "customer_messages") {
        return data.customerMessages
          .filter((message) =>
            (isCompany || message.customer_id === session.user.id) &&
            filterMatches(requestUrl.searchParams.get("customer_id"), message.customer_id) &&
            data.customers.some((customer) =>
              customer.customer_id === message.customer_id && customer.status === "confirmed"
            )
          )
          .sort((a, b) => b.created_at.localeCompare(a.created_at))
          .slice(0, 100);
      }
      if (table === "customer_payment_admin_notes" && isCompany) {
        return data.adminNotes.filter((note) =>
          filterMatches(requestUrl.searchParams.get("customer_id"), note.customer_id)
        );
      }
      throw new Error("This operation is not available in the local demo.");
    }

    if (method === "POST" && table === "customer_payments" && !isCompany) {
      if (payload.customer_id !== session.user.id) throw new Error("Demo customer access denied.");
      const current = data.customers.find((customer) => customer.customer_id === session.user.id);
      if (current) throw new Error("Payment details have already been submitted for this demo account.");
      const created = Object.assign({}, payload, {
        status: "pending",
        rejection_reason: null,
        verified_at: null,
        verified_by: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      data.customers.push(created);
      if (session.user.id === DEMO_CUSTOMER_ID) data.payment = created;
      saveDemoData(data);
      return null;
    }

    if (method === "POST" && table === "customer_requests" && !isCompany) {
      if (payload.customer_id !== session.user.id) throw new Error("Demo customer access denied.");
      const request = Object.assign({}, payload, {
        id: demoId("local-demo-request"),
        status: "open",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
      data.requests.unshift(request);
      saveDemoData(data);
      return null;
    }

    if (method === "POST" && table === "request_messages") {
      const parent = data.requests.find((item) => item.id === payload.request_id);
      if (!parent || ["resolved", "closed"].includes(parent.status)) {
        throw new Error("This request is not open for follow-up.");
      }
      if (isCompany) {
        if (payload.sender_id !== session.user.id) throw new Error("Demo company access denied.");
      } else if (
        payload.sender_id !== session.user.id ||
        parent.customer_id !== session.user.id ||
        payload.is_internal
      ) {
        throw new Error("Demo customer access denied.");
      }
      if (typeof payload.body !== "string" || !payload.body.trim() || payload.body.length > 4000) {
        throw new Error("Enter a message of 1 to 4000 characters.");
      }
      data.requestMessages.push(Object.assign({}, payload, {
        id: demoId("local-demo-request-message"),
        created_at: new Date().toISOString()
      }));
      saveDemoData(data);
      return null;
    }

    if (method === "POST" && table === "customer_messages") {
      const customer = data.customers.find((row) => row.customer_id === payload.customer_id);
      if (
        !customer ||
        customer.status !== "confirmed" ||
        (!isCompany && (payload.customer_id !== session.user.id || payload.sender_id !== session.user.id)) ||
        (isCompany && payload.sender_id !== session.user.id)
      ) {
        throw new Error("Demo chat is available only to the company and confirmed customer.");
      }
      if (typeof payload.body !== "string" || !payload.body.trim() || payload.body.length > 2000) {
        throw new Error("Enter a message of 1 to 2000 characters.");
      }
      data.customerMessages.push(Object.assign({}, payload, {
        id: demoId("local-demo-chat"),
        created_at: new Date().toISOString()
      }));
      saveDemoData(data);
      return null;
    }

    if (method === "POST" && table === "customer_sheets" && isCompany) {
      if (!data.customers.some((customer) => customer.customer_id === payload.customer_id)) {
        throw new Error("Demo customer not found.");
      }
      if (!String(payload.url || "").startsWith("https://docs.google.com/spreadsheets/")) {
        throw new Error("Use a valid Google Sheets URL.");
      }
      data.sheets.push(Object.assign({}, payload, {
        id: demoId("local-demo-sheet"),
        created_at: new Date().toISOString()
      }));
      saveDemoData(data);
      return null;
    }

    if (method === "POST" && table === "customer_payment_admin_notes" && isCompany) {
      const existing = data.adminNotes.find((note) => note.customer_id === payload.customer_id);
      if (existing) existing.notes = payload.notes;
      else data.adminNotes.push(payload);
      saveDemoData(data);
      return null;
    }

    if (method === "PATCH" && table === "customer_payments") {
      const customerId = (requestUrl.searchParams.get("customer_id") || "").replace(/^eq\./, "");
      const index = data.customers.findIndex((customer) =>
        customer.customer_id === customerId &&
        (isCompany || customer.customer_id === session.user.id) &&
        filterMatches(requestUrl.searchParams.get("status"), customer.status)
      );
      if (index < 0) return settings.headers && settings.headers.Prefer === "return=representation" ? [] : null;
      const previous = data.customers[index];
      let updated;
      if (isCompany) {
        if (!["pending", "rejected"].includes(previous.status)) return [];
        updated = Object.assign({}, previous, payload, { updated_at: new Date().toISOString() });
      } else {
        if (!["pending", "rejected"].includes(previous.status)) {
          throw new Error("Confirmed demo payment details are read-only.");
        }
        updated = Object.assign({}, previous, payload, {
          status: "pending",
          rejection_reason: null,
          verified_at: null,
          verified_by: null,
          updated_at: new Date().toISOString()
        });
      }
      data.customers[index] = updated;
      if (customerId === DEMO_CUSTOMER_ID) data.payment = updated;
      saveDemoData(data);
      return settings.headers && settings.headers.Prefer === "return=representation" ? [{ customer_id: customerId }] : null;
    }

    if (method === "PATCH" && table === "customer_requests" && isCompany) {
      const requestId = (requestUrl.searchParams.get("id") || "").replace(/^eq\./, "");
      const request = data.requests.find((item) => item.id === requestId);
      if (!request) return null;
      if (!["open", "in_progress", "waiting_for_customer", "resolved", "closed"].includes(payload.status)) {
        throw new Error("Invalid demo request status.");
      }
      request.status = payload.status;
      request.updated_at = new Date().toISOString();
      saveDemoData(data);
      return null;
    }

    if (method === "DELETE" && table === "customer_sheets" && isCompany) {
      const sheetId = (requestUrl.searchParams.get("id") || "").replace(/^eq\./, "");
      data.sheets = data.sheets.filter((sheet) => sheet.id !== sheetId);
      saveDemoData(data);
      return null;
    }

    throw new Error("This operation is not available in the local demo.");
  }

  function readSession() {
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      return session && session.access_token ? session : null;
    } catch (error) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
  }

  function saveSession(session) {
    if (session && session.access_token) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  }

  async function refreshSession(session) {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ refresh_token: session.refresh_token })
    });
    const result = await response.json();
    if (!response.ok) {
      localStorage.removeItem(SESSION_KEY);
      throw new Error(result.msg || result.message || "Your session expired. Please sign in again.");
    }
    saveSession(result);
    return result;
  }

  async function currentSession() {
    let session = readSession();
    if (!session) return null;
    if (session.demo) {
      if (LOCAL_DEMO_ENABLED) return session;
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    if (
      session.expires_at &&
      session.expires_at < Math.floor(Date.now() / 1000) + 60 &&
      session.refresh_token
    ) {
      session = await refreshSession(session);
    }
    return session;
  }

  async function api(path, options) {
    const session = await currentSession();
    if (!session) throw new Error("Please sign in to continue.");

    const settings = options || {};
    if (session.demo) return demoApi(path, settings, session);
    const headers = Object.assign(
      {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${session.access_token}`,
        "Content-Type": "application/json"
      },
      settings.headers || {}
    );
    const response = await fetch(`${SUPABASE_URL}${path}`, Object.assign({}, settings, { headers }));
    const body = await response.text();
    let result = null;
    if (body) {
      try {
        result = JSON.parse(body);
      } catch (error) {
        result = body;
      }
    }
    if (!response.ok) {
      const detail = result && (result.message || result.msg || result.error_description);
      throw new Error(detail || `Request failed (${response.status}).`);
    }
    return result;
  }

  async function authRequest(path, payload) {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/${path}`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.msg || result.message || result.error_description || "Authentication failed.");
    }
    return result;
  }

  async function signIn(email, password) {
    if (email.toLowerCase() === DEMO_COMPANY_EMAIL) {
      if (!LOCAL_DEMO_ENABLED) throw new Error("The company demo account is only available on the local website.");
      if (password !== DEMO_COMPANY_PASSWORD) throw new Error("The company demo password is incorrect.");
      saveDemoData(readDemoData());
      return createDemoCompanySession();
    }
    return authRequest("token?grant_type=password", { email, password });
  }

  function getLocalDemoCredentials() {
    if (!LOCAL_DEMO_ENABLED) return null;
    return {
      customer: { email: DEMO_EMAIL, password: DEMO_PASSWORD },
      company: { email: DEMO_COMPANY_EMAIL, password: DEMO_COMPANY_PASSWORD }
    };
  }

  function isAdmin(session) {
    return Boolean(
      session &&
      session.user &&
      session.user.app_metadata &&
      session.user.app_metadata.role === "admin"
    );
  }

  async function signOut() {
    const session = await currentSession();
    if (session && !session.demo) {
      const response = await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${session.access_token}`
        }
      });
      if (!response.ok) throw new Error("Could not sign out. Please try again.");
    }
    localStorage.removeItem(SESSION_KEY);
  }

  window.ClickXmediaAccount = {
    api,
    currentSession,
    getLocalDemoCredentials,
    isAdmin,
    saveSession,
    signIn,
    signOut
  };

  const page = document.body.dataset.page;
  if (page !== "account") return;

  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const statusBox = document.getElementById("account-status");
  const loginTab = document.getElementById("login-tab");
  const registerTab = document.getElementById("register-tab");
  const loginPanel = document.getElementById("login-panel");
  const registerPanel = document.getElementById("register-panel");
  const demoCredentials = document.getElementById("demo-credentials");

  function showMessage(message, type) {
    statusBox.textContent = "";
    const alert = document.createElement("div");
    alert.className = `alert ${type === "success" ? "alert-success" : "alert-error"}`;
    alert.setAttribute("role", type === "success" ? "status" : "alert");
    alert.textContent = message;
    statusBox.appendChild(alert);
  }

  function redirectForSession(session) {
    window.location.href = isAdmin(session) ? "admin.html" : "portal.html";
  }

  if (demoCredentials) {
    demoCredentials.hidden = !LOCAL_DEMO_ENABLED;
    if (LOCAL_DEMO_ENABLED) {
      document.getElementById("demo-email").textContent = DEMO_EMAIL;
      document.getElementById("demo-password").textContent = DEMO_PASSWORD;
    }
  }

  currentSession().then((session) => {
    if (session) redirectForSession(session);
  }).catch((error) => showMessage(error.message, "error"));

  loginTab.addEventListener("click", () => {
    loginPanel.hidden = false;
    registerPanel.hidden = true;
    loginTab.classList.add("btn-primary");
    registerTab.classList.remove("btn-primary");
    statusBox.textContent = "";
  });

  registerTab.addEventListener("click", () => {
    loginPanel.hidden = true;
    registerPanel.hidden = false;
    registerTab.classList.add("btn-primary");
    loginTab.classList.remove("btn-primary");
    statusBox.textContent = "";
  });

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = loginForm.querySelector('button[type="submit"]');
    button.disabled = true;
    statusBox.textContent = "";
    try {
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      let session;
      if (email.toLowerCase() === DEMO_EMAIL) {
        if (!LOCAL_DEMO_ENABLED) throw new Error("The sample account is only available on the local website.");
        if (password !== DEMO_PASSWORD) throw new Error("The sample account password is incorrect.");
        if (!localStorage.getItem(DEMO_DATA_KEY)) saveDemoData(createDemoData());
        session = createDemoSession();
      } else {
        session = await authRequest("token?grant_type=password", { email, password });
      }
      saveSession(session);
      redirectForSession(session);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      button.disabled = false;
    }
  });

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = registerForm.querySelector('button[type="submit"]');
    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("register-confirm-password").value;
    if (password !== confirmPassword) {
      showMessage("Passwords do not match. Please re-enter them.", "error");
      return;
    }
    button.disabled = true;
    statusBox.textContent = "";
    try {
      const session = await authRequest("signup", {
        email: document.getElementById("register-email").value.trim(),
        password,
        data: {
          full_name: document.getElementById("register-name").value.trim()
        }
      });
      if (session.access_token) {
        if (window.launchPartyPopper) window.launchPartyPopper();
        saveSession(session);
        redirectForSession(session);
      } else {
        if (window.launchPartyPopper) window.launchPartyPopper();
        showMessage("Account created. Check your email to confirm the address, then sign in.", "success");
        loginTab.click();
      }
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      button.disabled = false;
    }
  });
})();

(function () {
  window.launchPartyPopper = function launchPartyPopper() {
    if (typeof document === "undefined") return;
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "99999";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#38bdf8", "#10b981", "#f59e0b", "#ef4444", "#a855f7", "#ec4899"];
    const particles = Array.from({ length: 90 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.65,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 14 - 6,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38;
        p.rotation += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      frame += 1;
      if (frame < 110) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    }
    requestAnimationFrame(tick);
  };
})();
