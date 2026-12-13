import datetime, math, pathlib, zoneinfo

TZ = zoneinfo.ZoneInfo("Asia/Makassar")
LABEL = "WITA"
DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
MONTHS = ["", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
          "Juli", "Agustus", "September", "Oktober", "November", "Desember"]

now = datetime.datetime.now(TZ)
tanggal = f"{DAYS[now.weekday()]}, {now.day} {MONTHS[now.month]} {now.year}"
jam = now.strftime("%H:%M:%S")

CLOCK = f'''<svg xmlns="http://www.w3.org/2000/svg" width="560" height="200" viewBox="0 0 560 200">
  <style>
    .digit {{ font-family: 'Fira Code', 'Courier New', monospace; font-weight: 700; fill: #58a6ff; }}
    .colon {{ animation: blink 1s steps(2, start) infinite; }}
    @keyframes blink {{ to {{ visibility: hidden; }} }}
  </style>
  <rect width="560" height="200" rx="16" fill="#0d1117" stroke="#30363d" stroke-width="2"/>
  <text x="280" y="115" text-anchor="middle" font-size="72" class="digit">{jam[:2]}<tspan class="colon">:</tspan>{jam[3:5]}<tspan class="colon">:</tspan>{jam[6:]}</text>
  <text x="280" y="152" text-anchor="middle" font-family="Fira Code, monospace" font-size="20" fill="#7ee787">{LABEL}</text>
  <text x="280" y="180" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#8b949e">{tanggal}</text>
</svg>
'''

sleepers = "\n  ".join(f'<rect x="{x}" y="178" width="12" height="6" fill="#30363d"/>' for x in range(0, 801, 24))
TRAIN = f'''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="330" viewBox="0 0 800 330">
  <style>
    .train {{ animation: run 14s linear infinite; }}
    .wheel {{ transform-box: fill-box; transform-origin: center; animation: spin 0.6s linear infinite; }}
    .blink {{ animation: blink 1s steps(2, start) infinite; }}
    @keyframes run {{ from {{ transform: translateX(-200px); }} to {{ transform: translateX(820px); }} }}
    @keyframes spin {{ to {{ transform: rotate(360deg); }} }}
    @keyframes blink {{ to {{ visibility: hidden; }} }}
  </style>
  <rect width="800" height="330" fill="#0d1117" rx="12"/>
  <rect x="0" y="180" width="800" height="4" fill="#58a6ff"/>
  <rect x="0" y="186" width="800" height="3" fill="#58a6ff" opacity="0.5"/>
  {sleepers}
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
  <text x="36" y="256" font-family="Fira Code, monospace" font-size="16" fill="#8b949e">$ date --zone=Asia/Makassar</text>
  <text x="36" y="280" font-family="Fira Code, monospace" font-size="16" fill="#58a6ff">{tanggal} {jam} {LABEL}</text>
  <text x="36" y="304" font-family="Fira Code, monospace" font-size="16" fill="#7ee787">$ status: kereta berjalan<tspan class="blink">_</tspan></text>
</svg>
'''

out = pathlib.Path("assets")
out.mkdir(exist_ok=True)
(out / "clock.svg").write_text(CLOCK, encoding="utf-8")
(out / "train.svg").write_text(TRAIN, encoding="utf-8")
print("Diperbarui:", jam, tanggal, LABEL)
