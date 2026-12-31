/* 16 Slides — MT5 Simplified Guide (XM & CMS Prime Setup) | Simple Hinglish */
window.MT5_SLIDES = [
  {
    id: 1, section: 'COVER', trans: 'fade', type: 'cover',
    title: 'MT5 SIMPLIFIED GUIDE',
    subtitle: 'MetaTrader 5 Kya Hai? XM & CMS Prime Se Dashboard Kaise Connect Karein — Aur First Trade Kaise Lagayein (Step-by-Step Hinglish)',
    badges: [
      { cls: 'b-blue', text: 'MT5 Dashboard Tour' },
      { cls: 'b-yellow', text: 'XM Connection' },
      { cls: 'b-green', text: 'CMS Prime Connection' }
    ],
    caption: 'BEGINNER FRIENDLY',
    notes: 'Namaskar! Aaj hum bilkul zero se MetaTrader 5 (MT5) seekhenge — XM aur CMS Prime dono ko connect karna, chart clean karna aur safely trade execute karna.'
  },
  {
    id: 2, section: 'BASICS', trans: 'morph',
    title: 'What Is MT5 (MetaTrader 5)?',
    subtitle: 'MT5 ek free trading software (platform) hai — aapka broker nahi!',
    chart: () => window.MT5Charts.mt5Architecture(),
    table: {
      headers: ['Feature', 'MT4 (Older)', 'MT5 (Modern Recommended)'],
      rows: [
        ['Timeframes', '9 timeframes only', '21 timeframes (M2, M3, H2, H6, etc.)'],
        ['Markets', 'Mostly Forex / Gold', 'Forex, Gold, Indices, Crypto & Stocks'],
        ['Speed & Tools', 'Basic engine', 'Faster execution + Built-in Economic Calendar'],
        ['Pending Orders', '4 types', '6 types (includes Buy/Sell Stop Limit)']
      ]
    },
    notes: 'Simple analogy: XM ya CMS Prime aapki car ka engine & bank hai, aur MT5 uska dashboard aur steering wheel hai!'
  },
  {
    id: 3, section: 'DASHBOARD TOUR', trans: 'zoom',
    title: 'MT5 Dashboard Tour (5 Main Panels)',
    subtitle: 'Sirf in 5 areas ko samajh liya toh MT5 100% easy ho jaata hai.',
    chart: () => window.MT5Charts.mt5DashboardTour(),
    caption: 'DASHBOARD',
    notes: 'Left top Market Watch (Ctrl+M), left bottom Navigator (Ctrl+N), beech mein Chart Window, neeche Toolbox (Ctrl+T), aur bottom-right mein green signal bars.'
  },
  {
    id: 4, section: 'BROKER LOGIN', trans: 'fade',
    title: 'Connect Karne Ke Liye 3 Details Chahiye',
    subtitle: 'Broker (XM ya CMS Prime) portal ya welcome email se ye 3 cheezein copy karo.',
    cards: [
      { cls: 'blue', label: 'DETAIL 01', title: 'Login ID (Account Number)', text: 'Numeric MT5 trading account ID — email ID nahi!' },
      { cls: 'red', label: 'DETAIL 02', title: 'Master Password', text: 'Trading password use karo (Investor password sirf view-only hota hai!).' },
      { cls: 'yellow', label: 'DETAIL 03', title: 'Exact Server Name', text: 'Jaise XMGlobal-MT5 4 ya CMSPrime-Live — exact match zaroori hai.' }
    ],
    quotes: [
      { cls: 'red', text: 'Security Tip: Apna Master Password kabhi kisi ke saath share mat karo. Sirf official XM / CMS Prime dashboard aur MT5 app use karo.' }
    ],
    notes: 'Sabse common error wrong server ya Investor password daalna hota hai. Hamesha email/dashboard se exact details copy karo.'
  },
  {
    id: 5, section: 'XM SETUP', trans: 'push',
    title: 'How to Connect XM to MT5',
    subtitle: '5 easy steps mein apna XM Live ya Demo account MT5 Desktop se jodo.',
    chart: () => window.MT5Charts.brokerConnectionFlow('XM', 'XMGlobal-MT5 X', '#E37400'),
    steps: [
      { cls: 'yellow', text: 'XM Members Area login karo → My Accounts → apna MT5 account open karo (ID & exact Server note karo).' },
      { cls: '', text: 'MT5 Desktop open karo → Top menu mein File → Login to Trade Account click karo.' },
      { cls: '', text: 'Agar XM server list mein na dikhe: File → Open an Account → search "XM Global" → Next.' },
      { cls: '', text: 'Login ID, Master Password, aur exact Server Name select karke OK dabao.' },
      { cls: 'green', text: 'Bottom-right mein Green bars + live kbps aur Toolbox mein Balance dikhte hi XM connected ✓!' }
    ],
    caption: 'XM → MT5',
    notes: 'XM ke kai server numbers hote hain (e.g. XMGlobal-MT5, XMGlobal-MT5 2, 4, etc.). Apne XM dashboard mein jo exact server likha hai wahi choose karo!'
  },
  {
    id: 6, section: 'CMS PRIME SETUP', trans: 'push',
    title: 'How to Connect CMS Prime to MT5',
    subtitle: '5 easy steps mein apna CMS Prime Live ya Demo account MT5 se connect karo.',
    chart: () => window.MT5Charts.brokerConnectionFlow('CMS Prime', 'CMSPrime-Live / Demo', '#34A853'),
    steps: [
      { cls: 'green', text: 'CMS Prime Client Portal / Welcome Email se apna MT5 Login ID, Password aur Server copy karo.' },
      { cls: '', text: 'MT5 Desktop open karo → File → Open an Account → search box mein "CMS Prime" type karke Find your company click karo.' },
      { cls: '', text: 'Official CMS Prime server select karo → Next → "Connect with an existing trade account" choose karo.' },
      { cls: '', text: 'Apna Login ID aur Master Password enter karke Finish dabao.' },
      { cls: 'green', text: 'Bottom-right connection bars green honge aur Market Watch prices live tick karengi ✓!' }
    ],
    caption: 'CMS PRIME → MT5',
    notes: 'Agar broker search mein na dikhe, toh exact broker name type karke "Find your company" zaroor press karo aur net connection check karo.'
  },
  {
    id: 7, section: 'TROUBLESHOOTING', trans: 'fade',
    title: 'Connection Error? Instant Fixes',
    subtitle: 'Bottom-right signal bars dekho aur 10 second mein issue solve karo.',
    chart: () => window.MT5Charts.connectionBars(),
    table: {
      headers: ['Error Message', 'Reason', 'Quick Fix'],
      rows: [
        ['No Connection', 'Wrong server or internet off', 'Exact broker server re-select karo'],
        ['Invalid Account', 'Wrong ID / Demo vs Live mismatch', 'Account number & Demo/Live check karo'],
        ['Authorization Failed', 'Wrong / extra space in password', 'Master password dubara type karo'],
        ['Trade Disabled (Grey)', 'Investor password se login kiya hai', 'Master (Trading) password use karo']
      ]
    },
    notes: 'Copy-paste karte waqt password ke end mein extra space aa jaata hai — dhyan se check karo!'
  },
  {
    id: 8, section: 'MARKET WATCH', trans: 'fade',
    title: 'How to Add Gold (XAUUSD) & BTCUSD',
    subtitle: 'Agar koi pair Market Watch mein nahi dikh raha, toh use aise show karo.',
    steps: [
      { cls: '', text: 'Market Watch panel open karo (shortcut: Ctrl + M).' },
      { cls: 'yellow', text: 'Kisi bhi pair par right-click → Symbols click karo (shortcut: Ctrl + U).' },
      { cls: '', text: 'Search box mein XAUUSD ya GOLD ya BTCUSD type karo (XM par kabhi GOLD# ya GOLDmicro hota hai).' },
      { cls: 'green', text: 'Symbol par click karke Show Symbol button press karo (yellow icon highlight hoga) → OK.' },
      { cls: '', text: 'Ab us symbol par right-click → Chart Window click karte hi live chart khul jayega!' }
    ],
    notes: 'Dhyan rakhna: Standard, Micro ya Ultra Low account types mein symbol names ke aage # ya micro suffix ho sakta hai!'
  },
  {
    id: 9, section: 'CHART SETUP', trans: 'morph',
    title: 'Clean Pro Chart Setup (Save Template)',
    subtitle: 'Default black-green chart ki jagah clean, distraction-free light chart banao.',
    chart: () => window.MT5Charts.cleanChartCompare(),
    steps: [
      { cls: '', text: 'Chart par right-click → Properties (shortcut: F8) → Colors tab.' },
      { cls: 'green', text: 'Background: White | Foreground: Black | Grid: None | Bull Candle: Green | Bear Candle: Red.' },
      { cls: 'yellow', text: 'Save karo: Right-click → Templates → Save Template → "CleanPro" naam se save!' }
    ],
    notes: 'Ek baar template save karne ke baad kisi bhi naye chart par 2 second mein same clean look apply kar sakte ho.'
  },
  {
    id: 10, section: 'TOOLBAR & TOOLS', trans: 'fade',
    title: 'Essential MT5 Shortcuts & Drawing Tools',
    subtitle: 'Ye 6 tools & shortcuts aapki daily analysis speed 3x kar dete hain.',
    cards: [
      { cls: 'blue', label: 'CTRL + F', title: 'Crosshair Tool', text: 'Price, date aur pips/points measure karne ke liye.' },
      { cls: 'yellow', label: 'LINES', title: 'Horizontal & Trendline', text: 'PDH/PDL, Support/Resistance aur trendlines draw karo.' },
      { cls: 'green', label: 'SHAPES', title: 'Rectangle Tool', text: 'FVG, Order Block aur Supply/Demand zones mark karne ke liye.' },
      { cls: 'red', label: 'F9 / CTRL+M / CTRL+T', title: 'Power Shortcuts', text: 'F9 = New Order | Ctrl+M = Market Watch | Ctrl+T = Toolbox.' },
      { cls: 'blue', label: 'TIMEFRAMES', title: 'M1 to MN Bar', text: 'HTF bias (D1/H4) aur LTF entry (M15/M5) quick switch.' },
      { cls: 'yellow', label: 'FIBONACCI', title: 'Fib Retracement', text: '38.2%, 50%, 61.8% pullback levels mark karne ke liye.' }
    ],
    notes: 'Chart par upar-neeche clean zoom karne ke liye + / - buttons ya right price scale drag karo.'
  },
  {
    id: 11, section: 'ORDER TYPES', trans: 'morph',
    title: 'Market vs Pending Orders Explained',
    subtitle: 'Instant entry ya predefined price level par automatic entry.',
    chart: () => window.MT5Charts.orderTypesDiagram(),
    notes: 'Market Execution turant current price par fill hota hai. Pending orders (Limit & Stop) tab trigger hote hain jab price aapke exact level par pahunche.'
  },
  {
    id: 12, section: 'PLACING A TRADE', trans: 'zoom',
    title: 'How to Place Your First Trade (F9)',
    subtitle: 'Order Ticket ko dhyaan se check karke hi BUY ya SELL click karo.',
    chart: () => window.MT5Charts.orderTicketMockup(),
    caption: 'NEW ORDER (F9)',
    notes: 'Har trade se pehle 4 cheezein double-check karo: 1) Correct Symbol 2) Exact Lot Size (0.01) 3) Stop-Loss 4) Take-Profit!'
  },
  {
    id: 13, section: 'RISK & LOTS', trans: 'morph',
    title: 'Lot Size Safety on MT5 (Gold Example)',
    subtitle: 'Ek chhoti typo mistake (1.00 instead of 0.01) account blow kar sakti hai!',
    chart: () => window.MT5Charts.lotSizeBars(),
    quotes: [
      { cls: 'red', text: '*Standard contract size (100 oz Gold) ke approx values hain — Micro / Crypto / Forex contract specifications alag hoti hain. Always check broker spec!' }
    ],
    notes: 'Beginners hamesha Demo account par 0.01 lot se start karein jab tak execution muscle memory na ban jaye.'
  },
  {
    id: 14, section: 'TRADE MANAGEMENT', trans: 'fade',
    title: 'Managing Open Trades (Toolbox → Trade)',
    subtitle: 'Open position ko modify, partial close ya breakeven par shift kaise karein.',
    chart: () => window.MT5Charts.tradeTabMockup(),
    cards: [
      { cls: 'blue', label: 'MODIFY', title: 'Move SL to Breakeven', text: 'SL line ko drag karke Entry price par lao ya Right-click → Modify.' },
      { cls: 'yellow', label: 'PARTIAL CLOSE', title: 'Book Partial Profit', text: 'Double-click trade → Volume mein half lot daal kar Close button.' },
      { cls: 'red', label: 'EXIT', title: 'Instant Close', text: 'Trade row ke end mein ✕ click karke turant position band karo.' }
    ],
    notes: 'MT5 desktop mein aap chart par directly SL/TP horizontal dotted lines pakad kar drag & move bhi kar sakte ho!'
  },
  {
    id: 15, section: 'MOBILE + MISTAKES', trans: 'fade',
    title: 'MT5 Mobile Setup & Common Mistakes',
    subtitle: 'Phone par connect karna aur beginner traps se bachna.',
    bullets: [
      ['Mobile App (3 Steps)', 'Settings → Manage Accounts → + icon → XM ya CMS Prime search → Login + Master Password + Server!'],
      ['Wrong Server / Suffix Trap', 'Always match exact server number aur symbol suffix (e.g. GOLD vs GOLD#).'],
      ['0.01 vs 1.00 Lot Mistake', 'Confirm button dabane se pehle Volume box 2 baar check karo.'],
      ['Trading Without Stop-Loss', 'News spikes ke time bina SL ke account wipe ho sakta hai.'],
      ['One-Click Trading Accident', 'Beginners ke liye One-Click off rakho taaki galti se order na lage.']
    ],
    notes: 'Mobile app trades monitoring aur alerts ke liye best hai — deep chart analysis desktop par karo.'
  },
  {
    id: 16, section: 'SUMMARY', trans: 'fade', type: 'final',
    title: 'YOUR MT5 QUICK-START ROADMAP',
    subtitle: 'Real money lagane se pehle har step Demo account par practice karo — safe execution hi consistent trading ki neev hai.',
    flow: [
      { cls: 'b-blue', text: '1. XM / CMS Account' },
      { cls: 'b-yellow', text: '2. Connect MT5 (Green Bars)' },
      { cls: 'b-green', text: '3. Add XAUUSD / BTCUSD' },
      { cls: 'b-blue', text: '4. Clean Template (F8)' },
      { cls: 'b-red', text: '5. Demo 0.01 + SL/TP' }
    ],
    caption: 'READY TO TRADE',
    notes: 'Is MT5 guide ko save kar lo! Kisi bhi broker login ya trade step par confusion ho toh Notes aur Grid se wapas slide check kar sakte ho.'
  }
];
