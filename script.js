// ════════════════════════════════════════
//  AXIOM-7 // script.js
// ════════════════════════════════════════

// ── Hidden access recovery puzzle ──────
function decodeChars(arr) {
  return arr.map((n) => String.fromCharCode(n)).join("");
}

function getAccessData() {
  const username = decodeChars([97, 100, 109, 105, 110]);
  const password = decodeChars([115, 104, 97, 100, 111, 119, 50, 52, 55]);

  return {
    username,
    password,
  };
}

window.recoverAccess = function () {
  const creds = getAccessData();

  console.log(
    "%c[AXIOM-7 ACCESS RECOVERY]",
    "color: #00c8ff; font-weight: bold;",
  );
  console.log("%cusername: " + creds.username, "color: #00ff88;");
  console.log("%cpassword: " + creds.password, "color: #00ff88;");

  return creds;
};

console.log("%c[AXIOM-7 SYSTEM BOOT]", "color: #00c8ff;");
console.log("%c> secure node online", "color: #8aa0b8;");
console.log("%c> memory fragments detected", "color: #8aa0b8;");
console.log("%c// hint: type recoverAccess()", "color: #ffb020;");

// ── Login ──────────────────────────────
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const creds = getAccessData();

    if (username === creds.username && password === creds.password) {
      sessionStorage.setItem("loggedIn", "true");
      window.location.href = "admin.html";
    } else {
      message.textContent = "Feil brukernavn eller passord. Tilgang nektet.";
    }
  });
}

// ── Auth guard for admin page ───────────
const currentPage = document.body.dataset.page;

if (currentPage === "admin") {
  if (sessionStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
  }
}

// ── Debug panel toggle ──────────────────
const debugBtn = document.getElementById("debugBtn");
const debugBox = document.getElementById("debugBox");

if (debugBtn && debugBox) {
  debugBtn.addEventListener("click", function () {
    const isHidden = debugBox.classList.toggle("hidden");
    debugBtn.textContent = isHidden
      ? "⚙ Åpne debug-panel"
      : "✕ Lukk debug-panel";
  });
}

// ── Old vault greeting system ───────────
// Safe to keep. It only runs if those elements exist.
const saveGreetingBtn = document.getElementById("saveGreetingBtn");
const greetingInput = document.getElementById("greetingInput");
const savedGreeting = document.getElementById("savedGreeting");

if (saveGreetingBtn && greetingInput && savedGreeting) {
  const existing = localStorage.getItem("vaultGreeting");

  if (existing) {
    savedGreeting.textContent = "> Lagret hilsen: " + existing;
  }

  saveGreetingBtn.addEventListener("click", function () {
    const greeting = greetingInput.value.trim();

    if (greeting.length > 0) {
      localStorage.setItem("vaultGreeting", greeting);
      savedGreeting.textContent = "> Lagret hilsen: " + greeting;
      greetingInput.value = "";
    } else {
      savedGreeting.textContent = "> Feil: skriv inn en hilsen først.";
    }
  });
}
