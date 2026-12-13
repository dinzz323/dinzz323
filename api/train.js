// Gambar kereta + konsol real-time.
// Pemakaian: /api/train?tz=Asia/Makassar
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const ZONE_LABEL = { "Asia/Jakarta": "WIB", "Asia/Makassar": "WITA", "Asia/Jayapura": "WIT" };
const DEFAULT_TZ = "Asia/Makassar";
const LOOP = 14; // detik per satu kali kereta melintas

function getZone(tz) {
  try { new Intl.DateTimeFormat("id-ID", { timeZone: tz }); return tz; }
  catch (e) { return DEFAULT_TZ; }
}

module.exports = (req, res) => {
  const tz = getZone(req.query.tz || DEFAULT_TZ);
  const now = new Date();
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hour12: false, year: "numeric", month: "numeric", day: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(now).reduce((a, x) => (a[x.type] = x.value, a), {});

  const h = Number(p.hour) % 24, m = Number(p.minute), s = Number(p.second);
  const day = Number(p.day), month = Number(p.month), year = Number(p.year);
  const wd = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const pad = (n) => String(n).padStart(2, "0");
  const jam = `${pad(h)}:${pad(m)}:${pad(s)}`;
  const label = ZONE_LABEL[tz] || tz;
  const tanggal = `${DAYS[wd]}, ${day} ${MONTHS[month - 1]} ${year}`;
  const delay = -(((h * 3600 + m * 60 + s) % LOOP));

  const sleepers = [];
  for (let x = 0; x <= 800; x += 24) {
    sleepers.push(`<rect x="${x}" y="178" width="12" height="6" fill="#30363d"/>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="330" viewBox="0 0 800 330">
  <style>
    .train { animation: run ${LOOP}s linear infinite; animation-delay: ${delay}s; }
    .wheel { transform-box: fill-box; transform-origin: center; animation: spin 0.6s linear infinite; }
    .blink { animation: blink 1s steps(2, start) infinite; }
    @keyframes run { from { transform: translateX(-200px); } to { transform: translateX(820px); } }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes blink { to { visibility: hidden; } }
  </style>
  <rect width="800" height="330" fill="#0d1117" rx="12"/>
  <rect x="0" y="180" width="800" height="4" fill="#58a6ff"/>
  <rect x="0" y="186" width="800" height="3" fill="#58a6ff" opacity="0.5"/>
  ${sleepers.join("\n  ")}
  <g class="train">
    <rect x="0" y="110" width="170" height="60" rx="10" fill="#58a6ff"/>
    <rect x="170" y="100" width="40" height="70" rx="8" fill="#8b5cf6"/>
    <rect x="16" y="124" width="28" height="22" rx="4" fill="#0d1117"/>
    <rect x="52" y="124" width="28" height="22" rx="4" fill="#0d1117"/>
    <rect x="88" y="124" width="28" height="22" rx="4" fill="#0d1117"/>
    <rect x="124" y="124" width="28" height="22" rx="4" fill="#0d1117"/>
    <rect x="180" y="118" width="20" height="18" rx="3" fill="#0d1117"/>
    <rect x="30" y="150" width="110" height="6" fill="#ff7b72"/>
    <circle class="wheel" cx="34" cy="180" r="12" fill="#c9d1d9"/>
    <circle class="wheel" cx="92" cy="180" r="12" fill="#c9d1d9"/>
    <circle class="wheel" cx="150" cy="180" r="12" fill="#c9d1d9"/>
    <circle class="wheel" cx="196" cy="180" r="12" fill="#c9d1d9"/>
  </g>
  <rect x="20" y="230" width="760" height="86" rx="8" fill="#161b22" stroke="#30363d"/>
  <text x="36" y="256" font-family="Fira Code, monospace" font-size="16" fill="#8b949e">$ date --zone=${tz}</text>
  <text x="36" y="280" font-family="Fira Code, monospace" font-size="16" fill="#58a6ff">${tanggal} ${jam} ${label}</text>
  <text x="36" y="304" font-family="Fira Code, monospace" font-size="16" fill="#7ee787">$ status: kereta berjalan<tspan class="blink">_</tspan></text>
</svg>`;

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.status(200).send(svg);
};
