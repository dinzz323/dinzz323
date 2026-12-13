// Endpoint jam real-time: menghitung waktu saat setiap permintaan.
// Pemakaian: /api/clock?tz=Asia/Makassar
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const ZONE_LABEL = {
  "Asia/Jakarta": "WIB",
  "Asia/Makassar": "WITA",
  "Asia/Jayapura": "WIT",
};
const DEFAULT_TZ = "Asia/Makassar";

function getZone(tz) {
  try {
    new Intl.DateTimeFormat("id-ID", { timeZone: tz });
    return tz;
  } catch (e) {
    return DEFAULT_TZ;
  }
}

module.exports = (req, res) => {
  const tz = getZone(req.query.tz || DEFAULT_TZ);
  const now = new Date();

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hour12: false,
    year: "numeric", month: "numeric", day: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit", weekday: "short",
  }).formatToParts(now).reduce((acc, p) => (acc[p.type] = p.value, acc), {});

  const h = Number(parts.hour) % 24;
  const m = Number(parts.minute);
  const s = Number(parts.second);
  const day = Number(parts.day);
  const month = Number(parts.month);
  const year = Number(parts.year);
  const weekdayIdx = new Date(Date.UTC(year, month - 1, day)).getUTCDay();

  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hrDeg = (h % 12) * 30 + m * 0.5;

  const pad = (n) => String(n).padStart(2, "0");
  const digital = `${pad(h)}:${pad(m)}:${pad(s)}`;
  const label = ZONE_LABEL[tz] || tz;
  const tanggal = `${DAYS[weekdayIdx]}, ${day} ${MONTHS[month - 1]} ${year}`;

  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 * Math.PI) / 180;
    const major = i % 5 === 0;
    const r1 = major ? 106 : 114;
    const r2 = 120;
    const x1 = 160 + r1 * Math.sin(a), y1 = 160 - r1 * Math.cos(a);
    const x2 = 160 + r2 * Math.sin(a), y2 = 160 - r2 * Math.cos(a);
    const color = major ? "#58a6ff" : "#30363d";
    const width = major ? 3 : 1.5;
    ticks.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${width}"/>`);
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">
  <circle cx="160" cy="160" r="124" fill="#0d1117" stroke="#58a6ff" stroke-width="3"/>
  ${ticks.join("\n  ")}
  <line x1="160" y1="170" x2="160" y2="80" stroke="#c9d1d9" stroke-width="7" stroke-linecap="round" transform="rotate(${hrDeg} 160 160)"/>
  <line x1="160" y1="174" x2="160" y2="50" stroke="#c9d1d9" stroke-width="4" stroke-linecap="round" transform="rotate(${minDeg} 160 160)"/>
  <line x1="160" y1="180" x2="160" y2="42" stroke="#ff7b72" stroke-width="2" transform="rotate(${secDeg} 160 160)"/>
  <circle cx="160" cy="160" r="6" fill="#ff7b72"/>
  <text x="160" y="318" text-anchor="middle" font-family="Fira Code, monospace" font-size="28" font-weight="600" fill="#58a6ff">${digital} ${label}</text>
  <text x="160" y="352" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#8b949e">${tanggal}</text>
</svg>`;

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.status(200).send(svg);
};
