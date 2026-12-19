# Copy2Bot website

Open `index.html` in a browser. No build step, no screenshot images: every visual is HTML, CSS or inline SVG.

## What is built in code
- Hero: SVG robot mascot, CSS laptop with animated candlestick chart, SVG gold bars, 3D orbit rings, moving grid floor
- Copy trading: phone mockup, master -> client accounts diagram, 6-step "How copy trading works" flow
- Global market: dotted world map (inline SVG from real country outlines) with animated connection arcs
- TRX Gold Robot panel and the full Backtest dashboard (stats, cumulative chart, monthly bars)
- Broker directory table, how-it-works step mockups, affiliate visual, app promo phone

## Files in /images (your own assets, same names as the old site)
Copy2Boat Logo.png.svg, login.png, aibot.png, connect.png, earning.png, xm.png, exness.jpeg, icmarket.png, paperstone.png
If any is missing the page falls back automatically (logo-copy2bot.png / letter badge). logo-copy2bot.png is included.

## Edit your content
- Backtest numbers: search index.html for "bt-kpis" and "bt-stats". Monthly bars + chart are plain HTML/SVG inside the same section.
- Social links: Instagram, Facebook, YouTube, Telegram are in index.html (footer + Help/Support + floating Telegram button).
- js/script.js -> CONFIG: loginUrl, whatsapp, app-store URLs, verified client stories. Empty = hidden.

## 3D / motion
Hero depth follows the mouse; panels tilt on hover; sections rise in 3D on scroll. Disabled for touch tilt and "reduced motion".
