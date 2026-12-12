import datetime
import math
import zoneinfo
import pathlib

TZ = zoneinfo.ZoneInfo("Asia/Jakarta")
HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
BULAN = ["", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
         "Juli", "Agustus", "September", "Oktober", "November", "Desember"]

now = datetime.datetime.now(TZ)
s, m, h = now.second, now.minute, now.hour % 12

# Delay negatif agar animasi mulai dari posisi jarum yang benar
sec_delay = -s
min_delay = -(m * 60 + s)
hour_delay = -(h * 3600 + m * 60 + s)

CX, CY = 160, 160
ticks = []
for i in range(60):
    a = math.radians(i * 6)
    major = i % 5 == 0
    r1 = 106 if major else 114
    r2 = 120
    x1, y1 = CX + r1 * math.sin(a), CY - r1 * math.cos(a)
    x2, y2 = CX + r2 * math.sin(a), CY - r2 * math.cos(a)
    color = "#58a6ff" if major else "#30363d"
    width = 3 if major else 1.5
    ticks.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}" stroke-width="{width}"/>')

digital = now.strftime("%H:%M:%S")
tanggal = f"{HARI[now.weekday()]}, {now.day} {BULAN[now.month]} {now.year}"

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">
  <style>
    .face {{ fill: #0d1117; stroke: #58a6ff; stroke-width: 3; }}
    .hand {{ transform-box: view-box; transform-origin: 160px 160px; }}
    .sec {{ animation: spin 60s linear infinite; animation-delay: {sec_delay}s; }}
    .min {{ animation: spin 3600s linear infinite; animation-delay: {min_delay}s; }}
    .hr  {{ animation: spin 43200s linear infinite; animation-delay: {hour_delay}s; }}
    @keyframes spin {{ from {{ transform: rotate(0deg); }} to {{ transform: rotate(360deg); }} }}
    @media (prefers-color-scheme: light) {{
      .face {{ fill: #ffffff; }}
    }}
  </style>
  <circle class="face" cx="{CX}" cy="{CY}" r="124"/>
  {"".join(ticks)}
  <line class="hand hr" x1="{CX}" y1="{CY+10}" x2="{CX}" y2="80" stroke="#c9d1d9" stroke-width="7" stroke-linecap="round"/>
  <line class="hand min" x1="{CX}" y1="{CY+14}" x2="{CX}" y2="50" stroke="#c9d1d9" stroke-width="4" stroke-linecap="round"/>
  <line class="hand sec" x1="{CX}" y1="{CY+20}" x2="{CX}" y2="42" stroke="#ff7b72" stroke-width="2"/>
  <circle cx="{CX}" cy="{CY}" r="6" fill="#ff7b72"/>
  <text x="160" y="318" text-anchor="middle" font-family="Fira Code, monospace" font-size="30" font-weight="600" fill="#58a6ff">{digital} WIB</text>
  <text x="160" y="352" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" fill="#8b949e">{tanggal}</text>
</svg>
'''

pathlib.Path("assets").mkdir(exist_ok=True)
pathlib.Path("assets/clock.svg").write_text(svg, encoding="utf-8")
print("Jam diperbarui:", digital, tanggal)
