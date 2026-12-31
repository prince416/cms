/* Animated SVG Diagrams & UI Mockups — MT5 Simplified Guide */
window.MT5Charts = (function () {
  const C = {
    blue: '#4285F4', red: '#EA4335', yellow: '#E37400', gold: '#FBBC05',
    green: '#34A853', text: '#202124', muted: '#5F6368', border: '#D1D5DB', grid: 'rgba(32,33,36,0.07)'
  };

  function candle(x, w, o, c, hi, lo, cls = '') {
    const bull = c <= o, col = bull ? C.green : C.red;
    const top = Math.min(o, c), h = Math.max(Math.abs(c - o), 3), cx = x + w / 2;
    return `<g class="${cls}"><line x1="${cx}" y1="${hi}" x2="${cx}" y2="${lo}" stroke="${col}" stroke-width="2"/><rect x="${x}" y="${top}" width="${w}" height="${h}" rx="2" fill="${col}"/></g>`;
  }

  function pulse(cx, cy, color, r = 5) {
    return `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="${color}" stroke-width="2" class="anim-pulse"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
  }

  // Slide 2: You -> MT5 -> Broker -> Market
  function mt5Architecture() {
    const box = (x, title, sub, col, d) => `
      <g class="anim-pop ${d}">
        <rect x="${x}" y="44" width="142" height="90" rx="12" fill="#FFFFFF" stroke="${col}" stroke-width="2"/>
        <rect x="${x}" y="44" width="142" height="8" rx="4" fill="${col}"/>
        <text x="${x + 71}" y="86" fill="${col}" font-size="13" font-weight="800" text-anchor="middle" font-family="Inter">${title}</text>
        <text x="${x + 71}" y="108" fill="${C.muted}" font-size="10.5" text-anchor="middle" font-family="Inter">${sub}</text>
      </g>`;
    return `
      <svg viewBox="0 0 680 175" preserveAspectRatio="xMidYMid meet">
        ${box(14, '1. YOU', 'Trader (Laptop/Phone)', C.blue, 'd1')}
        ${box(184, '2. MT5 APP', 'Charts & Order Screen', C.green, 'd3')}
        ${box(354, '3. BROKER', 'XM / CMS Prime', C.yellow, 'd5')}
        ${box(524, '4. MARKET', 'Gold, Forex, Crypto', C.red, 'd7')}
        <path d="M 156 89 L 184 89" stroke="${C.blue}" stroke-width="3" class="anim-draw-fast d2"/>
        <path d="M 326 89 L 354 89" stroke="${C.green}" stroke-width="3" class="anim-draw-fast d4"/>
        <path d="M 496 89 L 524 89" stroke="${C.yellow}" stroke-width="3" class="anim-draw-fast d6"/>
        <text x="340" y="160" fill="${C.muted}" font-size="11" font-weight="600" text-anchor="middle">MT5 sirf software (steering wheel) hai — aapka paisa &amp; trades XM / CMS Prime handle karte hain.</text>
      </svg>`;
  }

  // Slide 3: Full Annotated MT5 Desktop Dashboard Mockup
  function mt5DashboardTour() {
    return `
      <svg viewBox="0 0 700 320" preserveAspectRatio="xMidYMid meet">
        <!-- Window Frame -->
        <rect x="10" y="10" width="680" height="300" rx="10" fill="#FFFFFF" stroke="${C.border}" stroke-width="2"/>
        <!-- Top Menu + Toolbar -->
        <rect x="10" y="10" width="680" height="40" rx="10" fill="#F1F3F4"/>
        <rect x="10" y="34" width="680" height="16" fill="#F1F3F4"/>
        <text x="24" y="26" fill="${C.text}" font-size="10" font-weight="700" font-family="JetBrains Mono">File   View   Insert   Charts   Tools   Help</text>
        <rect x="24" y="32" width="652" height="14" rx="4" fill="#FFFFFF" stroke="${C.border}"/>
        <text x="34" y="42" fill="${C.blue}" font-size="8.5" font-weight="700" font-family="JetBrains Mono">New Order (F9) | Trendline | H-Line | Fib | M1 M5 M15 H1 H4 D1 W1</text>

        <!-- Market Watch (Top Left) -->
        <rect x="18" y="58" width="154" height="114" rx="6" fill="#F8FAFC" stroke="${C.blue}" stroke-width="1.6" class="anim-zone d1"/>
        <text x="26" y="74" fill="${C.blue}" font-size="9.5" font-weight="800" font-family="JetBrains Mono">1. MARKET WATCH</text>
        <text x="26" y="94" fill="${C.text}" font-size="9.5" font-family="JetBrains Mono">XAUUSD   3500.2</text>
        <text x="26" y="110" fill="${C.text}" font-size="9.5" font-family="JetBrains Mono">BTCUSD   98450</text>
        <text x="26" y="126" fill="${C.text}" font-size="9.5" font-family="JetBrains Mono">EURUSD   1.0842</text>
        <text x="26" y="142" fill="${C.text}" font-size="9.5" font-family="JetBrains Mono">GBPUSD   1.2710</text>
        <text x="26" y="160" fill="${C.muted}" font-size="8.5">Live Bid / Ask Prices</text>

        <!-- Navigator (Bottom Left) -->
        <rect x="18" y="178" width="154" height="62" rx="6" fill="#F8FAFC" stroke="${C.yellow}" stroke-width="1.6" class="anim-zone d2"/>
        <text x="26" y="194" fill="${C.yellow}" font-size="9.5" font-weight="800" font-family="JetBrains Mono">2. NAVIGATOR</text>
        <text x="26" y="211" fill="${C.text}" font-size="9">• Accounts (XM / CMS)</text>
        <text x="26" y="226" fill="${C.text}" font-size="9">• Indicators &amp; Scripts</text>

        <!-- Main Chart Window -->
        <rect x="180" y="58" width="500" height="182" rx="6" fill="#FFFFFF" stroke="${C.green}" stroke-width="1.8" class="anim-zone d3"/>
        <text x="192" y="75" fill="${C.green}" font-size="10" font-weight="800" font-family="JetBrains Mono">3. CHART WINDOW — XAUUSD, M15</text>
        ${candle(216, 14, 198, 174, 166, 206, 'anim-candle d3')}
        ${candle(242, 14, 174, 188, 170, 196, 'anim-candle d4')}
        ${candle(268, 14, 188, 152, 146, 194, 'anim-candle d4')}
        ${candle(294, 14, 152, 134, 126, 158, 'anim-candle d5')}
        ${candle(320, 14, 134, 148, 128, 156, 'anim-candle d5')}
        ${candle(346, 14, 148, 114, 108, 152, 'anim-candle d6')}
        ${candle(372, 14, 114, 96, 86, 120, 'anim-candle d6')}
        ${candle(398, 14, 96, 116, 92, 124, 'anim-candle d7')}
        ${candle(424, 14, 116, 84, 78, 120, 'anim-candle d7')}
        <line x1="188" y1="84" x2="672" y2="84" stroke="${C.green}" stroke-dasharray="4 3" stroke-width="1.2"/>
        <rect x="612" y="76" width="60" height="16" rx="3" fill="${C.green}"/>
        <text x="642" y="87" fill="#FFFFFF" font-size="8.5" font-weight="700" text-anchor="middle" font-family="JetBrains Mono">3500.2</text>

        <!-- Toolbox Bottom -->
        <rect x="18" y="246" width="662" height="40" rx="6" fill="#F8FAFC" stroke="${C.red}" stroke-width="1.5" class="anim-zone d4"/>
        <text x="28" y="264" fill="${C.red}" font-size="9.5" font-weight="800" font-family="JetBrains Mono">4. TOOLBOX:</text>
        <text x="108" y="264" fill="${C.text}" font-size="9.2" font-family="JetBrains Mono">Trade   |   Exposure   |   History   |   Journal</text>
        <text x="28" y="279" fill="${C.muted}" font-size="8.5">Balance, Equity, Free Margin, Open Trades &amp; Closed P/L sab yahan dikhta hai.</text>

        <!-- Status Bar with Green Connection Bars -->
        <line x1="18" y1="292" x2="680" y2="292" stroke="${C.border}"/>
        <text x="26" y="304" fill="${C.muted}" font-size="8.5" font-family="JetBrains Mono">5. STATUS BAR</text>
        <g class="anim-pop d8">
          <rect x="598" y="299" width="4" height="6" fill="${C.green}"/>
          <rect x="604" y="296" width="4" height="9" fill="${C.green}"/>
          <rect x="610" y="293" width="4" height="12" fill="${C.green}"/>
          <text x="620" y="304" fill="${C.green}" font-size="8.5" font-weight="800" font-family="JetBrains Mono">142 kbps ✓</text>
          ${pulse(607, 299, C.green, 3)}
        </g>
      </svg>`;
  }

  // Slides 5 & 6: Broker Connection Flow
  function brokerConnectionFlow(name, serverExample, col) {
    const steps = [
      ['1. Portal', `${name} Client Area`],
      ['2. Copy', 'ID + Pass + Server'],
      ['3. MT5 Menu', 'File → Login Account'],
      ['4. Paste', serverExample],
      ['5. Live ✓', 'Green Bars!']
    ];
    return `
      <svg viewBox="0 0 680 120" preserveAspectRatio="xMidYMid meet">
        ${steps.map(([t, s], i) => {
          const x = 10 + i * 134;
          const isLast = i === 4;
          const c = isLast ? C.green : col;
          return `
            <g class="anim-pop d${i + 1}">
              <rect x="${x}" y="20" width="120" height="76" rx="10" fill="#FFFFFF" stroke="${c}" stroke-width="2"/>
              <text x="${x + 60}" y="50" fill="${c}" font-size="11.5" font-weight="800" text-anchor="middle" font-family="Inter">${t}</text>
              <text x="${x + 60}" y="72" fill="${C.muted}" font-size="9.5" text-anchor="middle" font-family="JetBrains Mono">${s}</text>
            </g>
            ${i < 4 ? `<line x1="${x + 120}" y1="58" x2="${x + 134}" y2="58" stroke="${c}" stroke-width="2.5"/>` : ''}`;
        }).join('')}
      </svg>`;
  }

  // Slide 7: Signal Bar Indicator (Red Offline vs Green Live)
  function connectionBars() {
    return `
      <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMid meet">
        <g transform="translate(20,16)">
          <rect width="265" height="88" rx="12" fill="#FFFFFF" stroke="${C.red}" stroke-width="1.8"/>
          <rect x="26" y="48" width="10" height="16" rx="2" fill="${C.red}"/>
          <rect x="42" y="38" width="10" height="26" rx="2" fill="${C.red}" fill-opacity="0.25"/>
          <rect x="58" y="28" width="10" height="36" rx="2" fill="${C.red}" fill-opacity="0.25"/>
          <text x="86" y="42" fill="${C.red}" font-size="13" font-weight="800" font-family="JetBrains Mono">NO CONNECTION ✕</text>
          <text x="86" y="62" fill="${C.muted}" font-size="11">Wrong Server / Password / Net</text>
        </g>
        <g transform="translate(315,16)">
          <rect width="265" height="88" rx="12" fill="#FFFFFF" stroke="${C.green}" stroke-width="1.8"/>
          <rect x="26" y="48" width="10" height="16" rx="2" fill="${C.green}"/>
          <rect x="42" y="38" width="10" height="26" rx="2" fill="${C.green}"/>
          <rect x="58" y="28" width="10" height="36" rx="2" fill="${C.green}"/>
          <text x="86" y="42" fill="${C.green}" font-size="13" font-weight="800" font-family="JetBrains Mono">CONNECTED ✓</text>
          <text x="86" y="62" fill="${C.muted}" font-size="11">Live kbps — Ready to trade!</text>
        </g>
      </svg>`;
  }

  // Slide 9: Default Messy vs Clean Pro Template
  function cleanChartCompare() {
    return `
      <svg viewBox="0 0 680 230" preserveAspectRatio="xMidYMid meet">
        <!-- Old messy black/lime -->
        <g transform="translate(10,12)">
          <rect width="322" height="205" rx="12" fill="#111111" stroke="${C.red}" stroke-width="1.6"/>
          <text x="16" y="26" fill="#FF6B6B" font-size="11.5" font-weight="800" font-family="JetBrains Mono">BEFORE: DEFAULT CLUTTERED ✕</text>
          ${[60, 95, 130, 165].map(y => `<line x1="16" y1="${y}" x2="306" y2="${y}" stroke="#2F4F2F" stroke-dasharray="2 2"/>`).join('')}
          ${[70, 120, 170, 220, 270].map(x => `<line x1="${x}" y1="40" x2="${x}" y2="188" stroke="#2F4F2F" stroke-dasharray="2 2"/>`).join('')}
          <rect x="60" y="100" width="16" height="50" fill="none" stroke="#00FF00" stroke-width="1.5"/>
          <rect x="104" y="88" width="16" height="44" fill="#FFFFFF"/>
          <rect x="148" y="104" width="16" height="48" fill="#FFFFFF"/>
          <rect x="192" y="76" width="16" height="52" fill="none" stroke="#00FF00" stroke-width="1.5"/>
        </g>
        <!-- Clean Pro Light -->
        <g transform="translate(348,12)">
          <rect width="322" height="205" rx="12" fill="#FFFFFF" stroke="${C.green}" stroke-width="1.8"/>
          <text x="16" y="26" fill="${C.green}" font-size="11.5" font-weight="800" font-family="JetBrains Mono">AFTER: CLEAN PRO TEMPLATE ✓</text>
          ${candle(60, 20, 152, 102, 92, 164, 'anim-candle d2')}
          ${candle(104, 20, 102, 132, 96, 144, 'anim-candle d3')}
          ${candle(148, 20, 132, 158, 126, 166, 'anim-candle d4')}
          ${candle(192, 20, 158, 76, 66, 164, 'anim-candle d5')}
          ${candle(236, 20, 76, 56, 48, 84, 'anim-candle d6')}
          <text x="161" y="190" fill="${C.muted}" font-size="10.5" text-anchor="middle">Grid OFF • F8 Properties • Save Template</text>
        </g>
      </svg>`;
  }

  // Slide 11: Order Types Visual Price Diagram
  function orderTypesDiagram() {
    const tag = (x, y, label, sub, c, d) => `
      <g class="anim-pop ${d}">
        <rect x="${x}" y="${y}" width="170" height="48" rx="8" fill="#FFFFFF" stroke="${c}" stroke-width="1.8"/>
        <text x="${x + 85}" y="${y + 21}" fill="${c}" font-size="11.5" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">${label}</text>
        <text x="${x + 85}" y="${y + 38}" fill="${C.muted}" font-size="9.5" text-anchor="middle">${sub}</text>
      </g>`;
    return `
      <svg viewBox="0 0 680 250" preserveAspectRatio="xMidYMid meet">
        <!-- Current Market Price Line -->
        <line x1="20" y1="125" x2="660" y2="125" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="6 4"/>
        <rect x="260" y="109" width="160" height="32" rx="16" fill="${C.blue}"/>
        <text x="340" y="129" fill="#FFFFFF" font-size="11" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">CURRENT PRICE</text>
        <!-- Above price -->
        ${tag(48, 28, 'BUY STOP ↑', 'Breakout Buy Above Price', C.green, 'd1')}
        ${tag(462, 28, 'SELL LIMIT ↓', 'Reversal Sell Above Price', C.red, 'd2')}
        <!-- Below price -->
        ${tag(48, 174, 'BUY LIMIT ↑', 'Pullback Buy Below Price', C.green, 'd3')}
        ${tag(462, 174, 'SELL STOP ↓', 'Breakout Sell Below Price', C.red, 'd4')}
        <text x="340" y="242" fill="${C.muted}" font-size="10.5" text-anchor="middle">Limit = Price wapas aake reverse karega | Stop = Price breakout ke saath continue karega</text>
      </svg>`;
  }

  // Slide 12: Annotated F9 New Order Ticket
  function orderTicketMockup() {
    return `
      <svg viewBox="0 0 640 245" preserveAspectRatio="xMidYMid meet">
        <rect x="130" y="10" width="380" height="225" rx="12" fill="#FFFFFF" stroke="${C.border}" stroke-width="2"/>
        <rect x="130" y="10" width="380" height="32" rx="12" fill="#F1F3F4"/>
        <text x="148" y="30" fill="${C.text}" font-size="12" font-weight="800" font-family="JetBrains Mono">New Order (Shortcut: F9)</text>
        <!-- Rows -->
        <text x="150" y="66" fill="${C.muted}" font-size="11" font-weight="600">Symbol:</text>
        <rect x="260" y="50" width="225" height="24" rx="5" fill="#F8FAFC" stroke="${C.blue}"/>
        <text x="270" y="66" fill="${C.blue}" font-size="11" font-weight="700" font-family="JetBrains Mono">XAUUSD (Gold)</text>

        <text x="150" y="98" fill="${C.muted}" font-size="11" font-weight="600">Volume (Lot):</text>
        <rect x="260" y="82" width="225" height="24" rx="5" fill="#FFFBEB" stroke="${C.gold}" stroke-width="1.6"/>
        <text x="270" y="98" fill="${C.yellow}" font-size="11" font-weight="800" font-family="JetBrains Mono">0.01  ← Check Carefully!</text>

        <text x="150" y="130" fill="${C.muted}" font-size="11" font-weight="600">Stop Loss:</text>
        <rect x="260" y="114" width="106" height="24" rx="5" fill="#FEF2F2" stroke="${C.red}"/>
        <text x="270" y="130" fill="${C.red}" font-size="11" font-weight="700" font-family="JetBrains Mono">3495.00</text>
        <text x="376" y="130" fill="${C.muted}" font-size="11" font-weight="600">TP:</text>
        <rect x="400" y="114" width="85" height="24" rx="5" fill="#ECFDF5" stroke="${C.green}"/>
        <text x="410" y="130" fill="${C.green}" font-size="11" font-weight="700" font-family="JetBrains Mono">3510.00</text>

        <!-- Buttons -->
        <rect x="150" y="162" width="160" height="38" rx="8" fill="${C.red}" class="anim-pop d3"/>
        <text x="230" y="185" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">SELL by Market</text>
        <rect x="325" y="162" width="160" height="38" rx="8" fill="${C.blue}" class="anim-pop d4"/>
        <text x="405" y="185" fill="#FFFFFF" font-size="12" font-weight="800" text-anchor="middle">BUY by Market</text>
        <text x="320" y="220" fill="${C.muted}" font-size="9.5" text-anchor="middle">Always set SL &amp; TP BEFORE or immediately after opening a trade!</text>
      </svg>`;
  }

  // Slide 13: Lot Size Comparison Bars
  function lotSizeBars() {
    return `
      <svg viewBox="0 0 600 220" preserveAspectRatio="xMidYMid meet">
        <rect x="65" y="150" width="120" height="28" rx="6" fill="${C.green}" class="anim-bar d1"/>
        <text x="125" y="140" fill="${C.green}" font-size="14" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">0.01 Lot</text>
        <text x="125" y="198" fill="${C.muted}" font-size="11" text-anchor="middle">Micro (~$1 / $1 move*)</text>

        <rect x="240" y="106" width="120" height="72" rx="6" fill="${C.gold}" class="anim-bar d3"/>
        <text x="300" y="96" fill="${C.yellow}" font-size="14" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">0.10 Lot</text>
        <text x="300" y="198" fill="${C.muted}" font-size="11" text-anchor="middle">Mini (~$10 / $1 move*)</text>

        <rect x="415" y="34" width="120" height="144" rx="6" fill="${C.red}" class="anim-bar d5"/>
        <text x="475" y="24" fill="${C.red}" font-size="14" font-weight="800" text-anchor="middle" font-family="JetBrains Mono">1.00 Lot</text>
        <text x="475" y="198" fill="${C.muted}" font-size="11" text-anchor="middle">Standard (~$100 / $1 move*)</text>
      </svg>`;
  }

  // Slide 14: Toolbox Open Trade Row
  function tradeTabMockup() {
    return `
      <svg viewBox="0 0 680 120" preserveAspectRatio="xMidYMid meet">
        <rect x="14" y="14" width="652" height="92" rx="10" fill="#FFFFFF" stroke="${C.border}" stroke-width="1.8"/>
        <rect x="14" y="14" width="652" height="30" rx="10" fill="#EEF2F7"/>
        <text x="28" y="33" fill="${C.blue}" font-size="10.5" font-weight="800" font-family="JetBrains Mono">SYMBOL     TYPE    VOL     OPEN       S/L        T/P        PROFIT     ACTION</text>
        <text x="28" y="68" fill="${C.text}" font-size="11" font-weight="700" font-family="JetBrains Mono">XAUUSD     buy     0.01    3500.00    3495.00    3510.00    </text>
        <text x="488" y="68" fill="${C.green}" font-size="12" font-weight="800" font-family="JetBrains Mono">+$5.20</text>
        <rect x="572" y="52" width="76" height="24" rx="6" fill="${C.red}" fill-opacity="0.14" stroke="${C.red}"/>
        <text x="610" y="68" fill="${C.red}" font-size="10" font-weight="800" text-anchor="middle">✕ Close</text>
        <text x="28" y="94" fill="${C.muted}" font-size="9.5">Right-click open trade row → Modify or Delete (SL/TP change / Partial close kar sakte ho!)</text>
      </svg>`;
  }

  return {
    mt5Architecture, mt5DashboardTour, brokerConnectionFlow, connectionBars,
    cleanChartCompare, orderTypesDiagram, orderTicketMockup, lotSizeBars, tradeTabMockup
  };
})();
