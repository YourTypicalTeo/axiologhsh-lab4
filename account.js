"use strict";

/* =========================================================
   account.js – Λογαριασμοί χρηστών (σύνδεση, εγγραφή, μενού)
   Φορτώνεται σε όλες τις σελίδες ΠΡΙΝ από το app.js.
   ========================================================= */

// Επιστρέφει ασφαλή σχετική διεύθυνση από την παράμετρο ?next=... (μόνο του ίδιου site).
function safeNextUrl() {
  const params = new URLSearchParams(location.search);
  const next = params.get("next");
  if (!next) return "index.html";
  if (next.startsWith("//") || /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(next)) {
    return "index.html";
  }
  try {
    const parsed = new URL(next, location.origin);
    if (parsed.origin !== location.origin) return "index.html";
    const path = parsed.pathname.replace(/^\/+/, "") || "index.html";
    return path + parsed.search;
  } catch (e) {
    return "index.html";
  }
}

// Δίνει σύνδεσμο προς login.html με παράμετρο ?next=<τρέχουσα σελίδα>.
function loginLink() {
  const file = location.pathname.split("/").pop() || "index.html";
  if (file === "login.html" || file === "register.html") {
    const next = safeNextUrl();
    return "login.html" + (next !== "index.html" ? "?next=" + encodeURIComponent(next) : "");
  }
  const current = file + location.search;
  return "login.html?next=" + encodeURIComponent(current);
}

// Καλεί μία φορά το GET /api/me και κρατά Promise με τον χρήστη ({id, name, email}) ή null.
const currentUser = (async () => {
  try {
    const apantisi = await fetch("api/me");
    if (!apantisi.ok) return null;
    const eidos = apantisi.headers.get("Content-Type") || "";
    if (!eidos.includes("application/json")) return null;
    return await apantisi.json();
  } catch (e) {
    return null;
  }
})();

// Ενημερώνει το <li id="account"> στο μενού κάθε σελίδας.
async function enimeroseMenouLogariasmou() {
  const li = document.getElementById("account");
  if (!li) return;

  const user = await currentUser;
  li.textContent = "";

  if (!user) {
    const link = document.createElement("a");
    link.href = loginLink();
    link.textContent = "Σύνδεση";
    if (document.body.dataset.page === "login") {
      link.setAttribute("aria-current", "page");
    }
    li.appendChild(link);
    return;
  }

  li.style.display = "flex";
  li.style.alignItems = "center";
  li.style.gap = "0.5rem";

  const onoma = document.createElement("span");
  onoma.textContent = user.name;
  onoma.style.color = "#fff";
  onoma.style.padding = "0.5rem 0.25rem";

  const koumpiAposyndesis = document.createElement("button");
  koumpiAposyndesis.type = "button";
  koumpiAposyndesis.textContent = "Αποσύνδεση";
  koumpiAposyndesis.style.background = "transparent";
  koumpiAposyndesis.style.color = "#fff";
  koumpiAposyndesis.style.border = "1px solid rgba(255, 255, 255, 0.65)";
  koumpiAposyndesis.style.borderRadius = "6px";
  koumpiAposyndesis.style.padding = "0.35rem 0.75rem";
  koumpiAposyndesis.style.font = "inherit";
  koumpiAposyndesis.style.cursor = "pointer";

  koumpiAposyndesis.addEventListener("click", async () => {
    try {
      await fetch("api/logout", { method: "POST" });
    } finally {
      location.href = "index.html";
    }
  });

  li.append(onoma, koumpiAposyndesis);
}

// Σελίδα σύνδεσης (login.html)
function selidaSyndesis() {
  const forma = document.getElementById("forma-syndesis");
  if (!forma) return;

  // Διατήρηση της παραμέτρου ?next=... στον σύνδεσμο προς την εγγραφή
  const linkRegister = document.getElementById("link-register");
  if (linkRegister) {
    const next = safeNextUrl();
    if (next !== "index.html") {
      linkRegister.href = "register.html?next=" + encodeURIComponent(next);
    }
  }

  const pedioEmail = document.getElementById("login-email");
  const pedioKodikou = document.getElementById("login-password");
  const minima = document.getElementById("login-minima");

  forma.addEventListener("submit", async (e) => {
    e.preventDefault();
    minima.textContent = "";
    minima.classList.remove("epitixia", "lathos");

    const email = pedioEmail.value.trim();
    const password = pedioKodikou.value;

    if (!email || !password) {
      minima.textContent = "Συμπληρώστε email και κωδικό.";
      minima.classList.add("lathos");
      return;
    }

    try {
      const apantisi = await fetch("api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const eidos = apantisi.headers.get("Content-Type") || "";
      const data = eidos.includes("application/json") ? await apantisi.json() : {};

      if (apantisi.ok) {
        location.href = safeNextUrl();
      } else {
        minima.textContent = data.error || "Αποτυχία σύνδεσης.";
        minima.classList.add("lathos");
      }
    } catch (err) {
      minima.textContent = "Ο server δεν απαντά. Δοκιμάστε ξανά σε λίγο.";
      minima.classList.add("lathos");
    }
  });
}

// Σελίδα εγγραφής (register.html)
function selidaEggrafis() {
  const forma = document.getElementById("forma-eggrafis");
  if (!forma) return;

  // Διατήρηση της παραμέτρου ?next=... στον σύνδεσμο προς τη σύνδεση
  const linkLogin = document.getElementById("link-login");
  if (linkLogin) {
    linkLogin.href = loginLink();
  }

  const pedioOnomatos = document.getElementById("reg-name");
  const pedioEmail = document.getElementById("reg-email");
  const pedioKodikou = document.getElementById("reg-password");
  const minima = document.getElementById("reg-minima");

  forma.addEventListener("submit", async (e) => {
    e.preventDefault();
    minima.textContent = "";
    minima.classList.remove("epitixia", "lathos");

    const name = pedioOnomatos.value.trim();
    const email = pedioEmail.value.trim();
    const password = pedioKodikou.value;

    if (!name || !email || !password) {
      minima.textContent = "Συμπληρώστε όλα τα πεδία.";
      minima.classList.add("lathos");
      return;
    }
    if (password.length < 8) {
      minima.textContent = "Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες.";
      minima.classList.add("lathos");
      pedioKodikou.focus();
      return;
    }

    try {
      const apantisi = await fetch("api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const eidos = apantisi.headers.get("Content-Type") || "";
      const data = eidos.includes("application/json") ? await apantisi.json() : {};

      if (apantisi.ok) {
        location.href = safeNextUrl();
      } else {
        minima.textContent = data.error || "Αποτυχία εγγραφής.";
        minima.classList.add("lathos");
      }
    } catch (err) {
      minima.textContent = "Ο server δεν απαντά. Δοκιμάστε ξανά σε λίγο.";
      minima.classList.add("lathos");
    }
  });
}

enimeroseMenouLogariasmou();
if (document.body.dataset.page === "login") selidaSyndesis();
if (document.body.dataset.page === "register") selidaEggrafis();
