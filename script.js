const API_URL = "https://date.nager.at/api/v3/PublicHolidays";

async function fetchGlobalFestivals(year = new Date().getFullYear(), country = "IN") {
  try {
    const res = await fetch(`${API_URL}/${year}/${country}`);
    const data = await res.json();

    return data.map(event => ({
      name: event.localName || event.name,
      date: event.date.slice(5), // MM-DD format
      emoji: "🎉",
      type: "api"
    }));
  } catch (err) {
    console.error("API error:", err);
    return [];
  }
}
const festivals = [
  { name: "New Year", date: "01-01", emoji: "🎆" },
  { name: "Valentine's Day", date: "02-14", emoji: "❤️" },
  { name: "Holi", date: "03-25", emoji: "🌈" },
  { name: "Eid", date: "04-10", emoji: "🌙" },
  { name: "Independence Day", date: "08-15", emoji: "🇮🇳" },
  { name: "Teacher's Day", date: "09-05", emoji: "📚" },
  { name: "Halloween", date: "10-31", emoji: "🎃" },
  { name: "Diwali", date: "11-01", emoji: "🪔" },
  { name: "Christmas", date: "12-25", emoji: "🎄" },
  { name: "Republic Day", date: "01-26", emoji: "🇮🇳" }
];

/* =========================
   ELEMENT CACHE (PERF FIX)
========================= */

const el = {
  greeting: document.getElementById("greeting"),
  clock: document.getElementById("clock"),
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  nextFestival: document.getElementById("nextFestival"),
  msg: document.getElementById("customMsg")
};

let animationMode = "subtle";

/* =========================
   CLOCK (OPTIMIZED)
========================= */

function updateClock() {
  el.clock.innerText = new Date().toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

/* =========================
   DATE HELPERS
========================= */

function todayStr() {
  const d = new Date();
  return `${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

/* =========================
   CURRENT FESTIVAL
========================= */

function getTodayFestival() {
  return festivals.find(f => f.date === todayStr());
}

/* =========================
   NEXT FESTIVAL
========================= */

function getNextFestival() {
  const now = new Date();
  let next = null;
  let minDiff = Infinity;

  festivals.forEach(f => {
    const [m, d] = f.date.split("-").map(Number);
    const festDate = new Date(now.getFullYear(), m - 1, d);

    if (festDate < now) festDate.setFullYear(now.getFullYear() + 1);

    const diff = festDate - now;

    if (diff < minDiff) {
      minDiff = diff;
      next = { ...f, full: festDate };
    }
  });

  return next;
}

/* =========================
   UI UPDATE (SAFE)
========================= */

function updateUI() {
  const f = getTodayFestival();

  if (f) {
    el.greeting.innerText = `${f.emoji} Happy ${f.name}!`;
    triggerAnimation();
  } else {
    el.greeting.innerText = "✨ Have a Wonderful Day!";
  }
}

/* =========================
   COUNTDOWN (SAFE + CLEAN)
========================= */

function updateCountdown() {
  const n = getNextFestival();
  if (!n) return;

  const diff = n.full - new Date();

  if (diff <= 0) return;

  el.days.innerText = Math.floor(diff / 86400000);
  el.hours.innerText = Math.floor((diff / 3600000) % 24);
  el.minutes.innerText = Math.floor((diff / 60000) % 60);
  el.seconds.innerText = Math.floor((diff / 1000) % 60);

  el.nextFestival.innerText = `Next: ${n.name}`;
}

/* =========================
   THEME SWITCH
========================= */

document.getElementById("themeSelect").addEventListener("change", (e) => {
  document.body.className = `${e.target.value}-theme`;
});

/* =========================
   ANIMATION CONTROL
========================= */

document.getElementById("animationSelect").addEventListener("change", (e) => {
  animationMode = e.target.value;
});

/* =========================
   ANIMATION ENGINE (FIXED)
========================= */

function triggerAnimation() {
  if (animationMode === "balanced") {
    el.greeting.classList.add("pulse");

    setTimeout(() => {
      el.greeting.classList.remove("pulse");
    }, 1500);
  }

  if (animationMode === "festive") {
    createConfetti();
  }
}

/* CONFETTI (OPTIMIZED - NOT SPAM EVERY SECOND) */
function createConfetti() {
  for (let i = 0; i < 20; i++) {
    const c = document.createElement("div");
    c.className = "confetti";

    c.style.left = Math.random() * 100 + "vw";
    c.style.background = `hsl(${Math.random() * 360},100%,50%)`;
    c.style.animationDuration = Math.random() * 2 + 2 + "s";

    document.body.appendChild(c);

    setTimeout(() => c.remove(), 4000);
  }
}

/* =========================
   SHARE SYSTEM (PRO)
========================= */

function buildMessage() {
  const f = getTodayFestival();
  const next = getNextFestival();

  const name = f ? f.name : next.name;
  const msg = el.msg.value;

  const text = msg || `🎉 Happy ${name}!`;

  return `${text}\n\n🌐 ${window.location.href}`;
}

function shareMessage() {
  const text = buildMessage();

  if (navigator.share) {
    navigator.share({
      title: "Festival Greetings",
      text,
      url: window.location.href
    });
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
  }
}

function shareWhatsApp() {
  window.open(`https://wa.me/?text=${encodeURIComponent(buildMessage())}`);
}

function shareFacebook() {
  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      window.location.href
    )}`
  );
}

function shareTwitter() {
  window.open(
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      buildMessage()
    )}`
  );
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href);
  alert("Link copied 🚀");
}

/* =========================
   AUTO MESSAGE FILL
========================= */

function autoFill() {
  const f = getTodayFestival();
  if (f && el.msg) {
    el.msg.value = `🎉 Happy ${f.name}! 🎊`;
  }
}

/* =========================
   INIT (OPTIMIZED LOOP)
========================= */

function init() {
  updateUI();
  updateCountdown();
  autoFill();

  setInterval(updateUI, 60000);       // every 1 min (NOT every second)
  setInterval(updateCountdown, 1000); // countdown needs 1 sec
}

init();

function getFestivalMessage() {
  const f = getFestival();

  if (f) {
    return `🎉 Happy ${f.name}! ${f.emoji}

Wishing you joy, happiness, and success on this special day! ✨

#FestivalVibes #${f.name.replace(/\s/g, "")}`;
  }

  const next = nextFestival();

  return `✨ Have a wonderful day!

Next upcoming festival: ${next.name} ${next.emoji}

Stay tuned for celebrations 🎊`;
}