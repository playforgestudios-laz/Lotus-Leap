/*
  Lotus Leap  -  (c) 2026 PlayForge Studios. All rights reserved.
  A PlayForge Studios game. Graphics are drawn in code (canvas 2D + WebGL water), audio is synthesised in code.
*/
const VERSION='2.0';
const LOGO='data:image/jpeg;base64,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';
document.body.insertAdjacentHTML('afterbegin',`<canvas id="c"></canvas>
<div id="hud">
 <div class="pill"><b id="sc">0</b><small><span id="t-best-hud">Best</span> <span id="bs">0</span></small></div>
 <div class="pill" id="ht"></div>
 <div class="pill hide" id="wd" title="Gentle Breeze" style="font-size:15px;padding:6px 11px"></div>
 <div class="pill hide" id="stk" style="font-size:14px;padding:6px 11px"></div>
 <div id="grp"><div class="pill"><span class="coin-ic"></span> <b id="co">0</b></div><button class="rb" id="bw" aria-label="Weather" title="Weather: Auto"></button><button class="rb" id="bsn" aria-label="Sound">🔊</button><button class="rb hide" id="bi" aria-label="Pond Guide" style="font-family:Georgia,serif;font-style:italic;font-weight:700">i</button><button class="rb hide" id="bfs" aria-label="Fullscreen" title="Fullscreen"><svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="rb" id="bm" aria-label="Pause">☰</button></div>
</div>
<div id="pw"><i id="pf"></i></div>
<div id="hint">Tap anywhere to leap!</div>
<div class="ov" id="menu"><div class="card mcard">
 <div class="mtop"><button class="lang-chip" id="blg" aria-label="Language"></button><button class="gear" id="bset" aria-label="Settings"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" d="M10.02 4.04 L10.45 1.11 L13.55 1.11 L13.98 4.04 L16.23 4.97 L18.60 3.20 L20.80 5.40 L19.03 7.77 L19.96 10.02 L22.89 10.45 L22.89 13.55 L19.96 13.98 L19.03 16.23 L20.80 18.60 L18.60 20.80 L16.23 19.03 L13.98 19.96 L13.55 22.89 L10.45 22.89 L10.02 19.96 L7.77 19.03 L5.40 20.80 L3.20 18.60 L4.97 16.23 L4.04 13.98 L1.11 13.55 L1.11 10.45 L4.04 10.02 L4.97 7.77 L3.20 5.40 L5.40 3.20 L7.77 4.97Z M8.40 12a3.6 3.6 0 1 0 7.20 0a3.6 3.6 0 1 0 -7.20 0Z"/></svg></button></div>
 <div class="mgrid">
  <div class="mcol mleft">
   <h1><svg class="ico" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 10c6 10 9 20 0 34-9-14-6-24 0-34z" fill="#ff7eb6"/><path d="M18 18c9 6 15 15 14 28-11-5-16-16-14-28z" fill="#ff9cc6"/><path d="M46 18c-9 6-15 15-14 28 11-5 16-16 14-28z" fill="#ff9cc6"/><path d="M8 30c10 1 19 6 24 17-12 1-21-5-24-17z" fill="#ff5c9f"/><path d="M56 30c-10 1-19 6-24 17 12 1 21-5 24-17z" fill="#ff5c9f"/><ellipse cx="32" cy="49" rx="22" ry="7" fill="#4cbf62"/></svg> <span id="t-title">Lotus Leap</span></h1><p id="t-sub">Hop across the pond and make a splash of fun!</p>
   <div class="mcoins"><span class="coin-ic"></span> <b id="mco">0</b></div>
   <button class="play" id="play">Play!</button>
   <button class="play sec hide" id="restart">Restart</button>
   <div class="seg"><button class="ch" id="norm-btn"></button><button class="ch" id="zen-btn"></button></div>
   <div class="extras" id="adrow"><button class="gift hide" id="gift"></button><button class="gift adbtn hide" id="adcoins"></button><button class="gift adbtn hide" id="adboost"></button><button class="ch" id="buy-heart"></button></div>
  </div>
  <div class="mcol mright">
   <div class="tabs" id="mtabs">
    <button class="tab on" data-t="0" id="tb0">🐸 Frogs</button><button class="tab" data-t="1" id="tb1">Ponds</button><button class="tab" data-t="2" id="tb2">✨ Trails</button><button class="tab" data-t="3" id="tb3">🏆 Badges</button>
   </div>
   <div class="pane" id="p0"><div class="row" id="skins"></div><div style="margin-top:10px"><button class="play sec" id="open-ward" style="margin-top:0;font-size:17px;padding:9px 14px">👗 Dressing Room</button></div><div class="row hide" id="hats"></div></div>
   <div class="pane hide" id="p1"><div class="row" id="scenes"></div></div>
   <div class="pane hide" id="p2"><div class="row" id="trails"></div></div>
   <div class="pane hide" id="p3"><div class="ach-list" id="achs"></div></div>
  </div>
 </div>
 <div class="foot"><img class="flogo" alt="" data-logo><span id="t-by">A PlayForge Studios game</span><span id="t-copy" class="hide"></span></div>
</div></div>
<div class="ov hide" id="over"><div class="card">
 <h1 id="ot">Splash!</h1><p id="t-ysc">Your score</p><div class="big" id="os">0</div>
 <p><span id="t-ob">Best</span>: <b id="ob">0</b> &nbsp; <span id="t-oc">Coins won</span>: <b id="oc">0</b> <span class="coin-ic"></span></p><p id="orun" style="font-size:13px;opacity:.85;margin:-2px 0 8px"></p><p id="on"></p>
 <button class="play hide" id="revive" style="background:linear-gradient(#ffd45a,#f5a623);box-shadow:0 6px 0 #b87300;color:#4a2c00;font-size:22px;margin-bottom:4px">❤️ Revive (+1) — <span class="coin-ic"></span></button><button class="play adr hide" id="revive-ad"></button><button class="play add hide" id="dbl-ad"></button><button class="play" id="again">Play again</button><button class="play sec" id="tomenu">Frogs &amp; ponds</button>
</div></div>
<div class="ov hide" id="guide-ov"><div class="card" style="max-width:410px">
 <h1 id="gd-t" style="font-size:26px">Pond Guide</h1>
 <div class="ach-info" id="gd-list" style="margin-bottom:14px;display:flex;flex-direction:column;gap:6px"></div>
 <button class="play" id="gd-ok" style="padding:10px 32px;font-size:20px">OK</button>
</div></div>
<div class="ov hide" id="rot-ov" style="z-index:20"><div class="card" style="max-width:360px">
 <svg viewBox="0 0 80 80" width="76" height="76" style="margin:0 auto 6px;display:block"><rect x="24" y="12" width="32" height="56" rx="6" fill="#2b3a55"/><rect x="28" y="18" width="24" height="42" rx="2" fill="#7ad4ff"/><path d="M12 42a28 28 0 0 1 28-28" fill="none" stroke="#4cbf62" stroke-width="4" stroke-linecap="round"/><polygon points="44,14 36,9 36,19" fill="#4cbf62"/></svg>
 <h1 id="rt-t" style="font-size:24px">Please Rotate Your Phone</h1>
 <p id="rt-s">Lotus Leap plays best in fullscreen landscape mode!</p>
</div></div>
<div class="ov hide" id="fs-ov" style="z-index:71"><div class="card fs-card"><button class="fs-enable" id="fs-enable" aria-label="Enable fullscreen"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 24V8h16M40 8h16v16M56 40v16H40M24 56H8V40" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><span>ENABLE FULLSCREEN</span></button></div></div>
 <div class="ov hide" id="ward-ov" style="z-index:15"><div class="card" style="max-width:520px;padding:16px">
 <h1 id="wd-title" style="font-size:25px;margin-bottom:8px">Frog Dressing Room</h1>
 <div style="position:relative;border-radius:20px;overflow:hidden;border:2px solid rgba(110,224,128,.6);margin-bottom:10px;background:linear-gradient(#5cc9f5,#c9f2ff 52%,#2ca8b8 53%,#156b7a)">
  <canvas id="wd-cvs" width="460" height="210" style="width:100%;max-height:34vh;aspect-ratio:460/210;object-fit:contain;display:block;cursor:pointer"></canvas>
  <button id="wd-snap" class="ch" style="position:absolute;bottom:8px;right:8px;background:rgba(255,255,255,.92);color:#2b3a55;font-size:13px;padding:6px 12px;box-shadow:0 3px 0 rgba(0,0,0,.18)">📸 Snapshot &amp; Share</button>
  <div id="wd-msg" class="hide" style="position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#ffd45a;color:#4a2c00;font-weight:700;font-size:12px;padding:4px 12px;border-radius:99px"></div>
 </div>
 <div id="wd-lists" style="display:flex;flex-direction:column;gap:8px;max-height:200px;overflow:auto;text-align:start;padding-right:2px"></div>
 <button class="play" id="wd-close" style="margin-top:10px;padding:10px;font-size:20px">OK</button>
</div></div>
<div class="ov hide" id="lang-ov"><div class="card">
 <h1 id="lg-t">Choose Language</h1>
 <p id="lg-s">Pick your preferred language to start hopping!</p>
 <div class="lg-grid" id="lgs"></div>
</div></div>
<div class="ov hide" id="cred-ov" style="z-index:16"><div class="card" style="max-width:420px"><h1 id="cr-t" style="font-size:26px"></h1><div class="ach-info" id="cr-b" style="margin:12px 0 14px"></div><button class="play" id="cr-ok" style="padding:10px 32px;font-size:20px">OK</button></div></div>
<div id="toast" class="hide"></div>
<div class="ov hide" id="set-ov" style="z-index:14"><div class="card" style="max-width:480px">
 <h1 id="st-t" style="font-size:26px">Settings</h1>
 <div class="srows"><button class="ch" id="s-snd"></button><button class="ch" id="s-mus"></button><button class="ch" id="s-gfx"></button><button class="ch" id="night-btn"></button><button class="ch" id="ghost-btn"></button><button class="ch" id="s-lang"></button></div>
 <div class="srow2"><button class="ch" id="s-tut"></button><button class="ch menu-i" id="menu-guide-btn" aria-label="Pond Guide">i</button></div>
 <div class="foot"><button class="lnk" id="credits-btn"></button></div>
 <button class="play" id="st-ok" style="padding:10px 32px;font-size:20px">OK</button>
</div></div>
<div id="tut" class="hide"><div class="tbox"><div id="tut-txt"></div><button id="tut-skip">Skip</button></div></div>
<div id="splash"><img alt="PlayForge Studios" data-logo><div id="sp-by">A PlayForge Studios game</div><div id="sp-pre"></div><div id="sp-tap" class="hide"></div><div id="sp-copy"></div></div>
<div id="nl-ov" class="hide"></div>`);
document.querySelectorAll('img[data-logo]').forEach(i=>i.src=LOGO);
/* ====== PlayForge Custom Glossy Vector Icon Pack (Zero OS Emoji Void Boxes) ====== */
const ICO_SVG={
 '🐸':'<ellipse cx="12" cy="14" rx="9" ry="7" fill="#52cf65" stroke="#1e5c2c" stroke-width="1.3"/><circle cx="7.2" cy="7.6" r="3.6" fill="#52cf65" stroke="#1e5c2c" stroke-width="1.2"/><circle cx="16.8" cy="7.6" r="3.6" fill="#52cf65" stroke="#1e5c2c" stroke-width="1.2"/><circle cx="7.2" cy="7.6" r="1.9" fill="#fff"/><circle cx="16.8" cy="7.6" r="1.9" fill="#fff"/><circle cx="7.5" cy="7.4" r="1.1" fill="#18242e"/><circle cx="17.1" cy="7.4" r="1.1" fill="#18242e"/><circle cx="5.5" cy="14.5" r="1.6" fill="#ff8ab8" opacity=".6"/><circle cx="18.5" cy="14.5" r="1.6" fill="#ff8ab8" opacity=".6"/><path d="M8.5 15.8q3.5 3 7 0" fill="none" stroke="#1e5c2c" stroke-width="1.4" stroke-linecap="round"/>',
 '❤':'<path d="M12 20.5S3.5 15 3.5 8.8A4.8 4.8 0 0 1 12 5.9a4.8 4.8 0 0 1 8.5 2.9C20.5 15 12 20.5 12 20.5z" fill="#ff4d6d" stroke="#b81d3d" stroke-width="1.2"/><path d="M7.5 7.4a2 2 0 0 1 2.2-1.1" fill="none" stroke="#ffd6e0" stroke-width="1.5" stroke-linecap="round"/>',
 '💗':'<path d="M12 20S4 14.8 4 9a4.4 4.4 0 0 1 8-2.6A4.4 4.4 0 0 1 20 9c0 5.8-8 11-8 11z" fill="#ff7ab8" stroke="#c93b7f" stroke-width="1.2"/><path d="M12 16.5s-4.2-2.8-4.2-6a2.3 2.3 0 0 1 4.2-1.3 2.3 2.3 0 0 1 4.2 1.3c0 3.2-4.2 6-4.2 6z" fill="#ffb8db"/>',
 '💜':'<path d="M12 20.5S3.5 15 3.5 8.8A4.8 4.8 0 0 1 12 5.9a4.8 4.8 0 0 1 8.5 2.9C20.5 15 12 20.5 12 20.5z" fill="#9b6bff" stroke="#5b32b8" stroke-width="1.2"/><path d="M7.5 7.4a2 2 0 0 1 2.2-1.1" fill="none" stroke="#e4d6ff" stroke-width="1.5" stroke-linecap="round"/>',
 '✨':'<path d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1z" fill="#ffd84d" stroke="#c98700" stroke-width="1"/><path d="M18.5 3l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="#fff099"/>',
 '⭐':'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9z" fill="#ffd43b" stroke="#c47f00" stroke-width="1.2" stroke-linejoin="round"/><path d="M12 5l1.8 3.7" stroke="#fff9c4" stroke-width="1.3" stroke-linecap="round"/>',
 '🌟':'<circle cx="12" cy="12" r="9.5" fill="#ffe97d" opacity=".4"/><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="#ffcf33" stroke="#bf7b00" stroke-width="1.1" stroke-linejoin="round"/>',
 '🌠':'<path d="M3 18L15 8" stroke="#ffe066" stroke-width="2.6" stroke-linecap="round" opacity=".75"/><path d="M5 12l7-5" stroke="#fff6b8" stroke-width="1.5" stroke-linecap="round" opacity=".7"/><path d="M17 3l1.6 3.5L22 8l-3.4 1.5L17 13l-1.6-3.5L12 8l3.4-1.5z" fill="#ffd84d" stroke="#b87800" stroke-width="1"/>',
 '🏆':'<path d="M6 4h12v5a6 6 0 0 1-12 0z" fill="#ffc933" stroke="#a66900" stroke-width="1.2"/><path d="M6 6H3.5a2.5 2.5 0 0 0 2.8 4M18 6h2.5a2.5 2.5 0 0 1-2.8 4" fill="none" stroke="#c98500" stroke-width="1.5"/><rect x="10.2" y="14.5" width="3.6" height="4" fill="#d99100"/><rect x="7" y="18.2" width="10" height="2.8" rx="1.2" fill="#b87200"/><path d="M9 6.5v3" stroke="#fff5a8" stroke-width="1.4" stroke-linecap="round"/>',
 '👑':'<path d="M3 17L4.5 7l4.5 4.5L12 5l3 6.5L19.5 7 21 17z" fill="#ffd43b" stroke="#b37400" stroke-width="1.2" stroke-linejoin="round"/><rect x="3" y="17" width="18" height="3" rx="1.2" fill="#e8a100"/><circle cx="12" cy="14" r="1.4" fill="#ff4d6d"/><circle cx="7.2" cy="14.5" r="1.1" fill="#4dabf7"/><circle cx="16.8" cy="14.5" r="1.1" fill="#4dabf7"/>',
 '🎁':'<rect x="3" y="9" width="18" height="12" rx="2" fill="#ff7eb6" stroke="#b83b72" stroke-width="1.2"/><rect x="2" y="6" width="20" height="4.5" rx="1.2" fill="#ff5c9f" stroke="#b83b72" stroke-width="1.1"/><rect x="10.5" y="6" width="3" height="15" fill="#ffd43b"/><path d="M12 6C9.5 1.8 6 2.5 7 5.5s4 .5 5 .5zm0 0c2.5-4.2 6-3.5 5-.5s-4 .5-5 .5z" fill="#ffd43b" stroke="#c48200" stroke-width=".9"/>',
 '🎉':'<path d="M3 20l6-14 8 8z" fill="#ff8f3d" stroke="#b5520c" stroke-width="1.1" stroke-linejoin="round"/><path d="M5.5 14l4.5 4.5M7.5 9.5l6.5 6.5" stroke="#ffe066" stroke-width="1.6"/><circle cx="16.5" cy="4.5" r="1.6" fill="#ff4d6d"/><circle cx="20.5" cy="9" r="1.4" fill="#4dabf7"/><circle cx="13" cy="3.5" r="1.2" fill="#52cf65"/><circle cx="19.5" cy="14.5" r="1.2" fill="#b197fc"/>',
 '🔥':'<path d="M12 2c2 3.8 6 6.2 6 11a6 6 0 0 1-12 0c0-3.2 2-5.8 3.2-7-.2 1.8.8 2.6 1.2 2.6C10.5 6.5 12 4.5 12 2z" fill="#ff7b29" stroke="#b83800" stroke-width="1.1"/><path d="M12 9.5c1.5 2 3 3.5 3 5.8a3 3 0 0 1-6 0c0-2.1 1.6-3.8 3-5.8z" fill="#ffe047"/>',
 '💧':'<path d="M12 2.5S5.5 10.2 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10.2 12 2.5 12 2.5z" fill="#4dabf7" stroke="#1864ab" stroke-width="1.2"/><path d="M9 13.5a3 3 0 0 0 1.8 3" fill="none" stroke="#d0ebff" stroke-width="1.6" stroke-linecap="round"/>',
 '☀':'<circle cx="12" cy="12" r="5" fill="#ffd43b" stroke="#c98500" stroke-width="1.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="#f59f00" stroke-width="2" stroke-linecap="round"/>',
 '🌅':'<path d="M3 16h18M5 19h14" stroke="#ff922b" stroke-width="2" stroke-linecap="round"/><path d="M6.5 16a5.5 5.5 0 0 1 11 0z" fill="#ffd43b" stroke="#e8590c" stroke-width="1.1"/><path d="M12 5v2.5M6 8l1.6 1.6M18 8l-1.6 1.6" stroke="#f59f00" stroke-width="1.8" stroke-linecap="round"/>',
 '🌙':'<path d="M16.5 15.8A7.2 7.2 0 0 1 8.2 7.5 7.4 7.4 0 0 1 10 3a8.2 8.2 0 1 0 11 11 7.4 7.4 0 0 1-4.5 1.8z" fill="#ffd43b" stroke="#c28000" stroke-width="1.2"/>',
 '🌈':'<path d="M3 18a9 9 0 0 1 18 0" fill="none" stroke="#ff6b6b" stroke-width="2.2"/><path d="M5.5 18a6.5 6.5 0 0 1 13 0" fill="none" stroke="#ffd43b" stroke-width="2.2"/><path d="M8 18a4 4 0 0 1 8 0" fill="none" stroke="#4dabf7" stroke-width="2.2"/>',
 '❄':'<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" stroke="#339af0" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="#a5d8ff"/>',
 '☂':'<path d="M12 4a8.5 8.5 0 0 1 8.5 8H3.5A8.5 8.5 0 0 1 12 4z" fill="#ff7eb6" stroke="#b83b72" stroke-width="1.2"/><path d="M12 12v6.5a2 2 0 0 1-4 0" fill="none" stroke="#7a4a2a" stroke-width="2" stroke-linecap="round"/>',
 '🌀':'<path d="M12 12a2 2 0 1 1 2 2 4.2 4.2 0 0 1-4.2-4.2A6.5 6.5 0 0 1 16.3 3.3 9 9 0 0 0 3.3 12 9 9 0 0 0 12 21" fill="none" stroke="#339af0" stroke-width="2.1" stroke-linecap="round"/>',
 '🌪':'<path d="M4 5h16M6 9h12M8.5 13h7M10 17h4.5M11.5 20.5h2" stroke="#6c8fa8" stroke-width="2.3" stroke-linecap="round"/>',
 '🌺':'<circle cx="12" cy="6.8" r="3.6" fill="#ff6aa3"/><circle cx="17" cy="10.4" r="3.6" fill="#ff6aa3"/><circle cx="15" cy="16.2" r="3.6" fill="#ff6aa3"/><circle cx="9" cy="16.2" r="3.6" fill="#ff6aa3"/><circle cx="7" cy="10.4" r="3.6" fill="#ff6aa3"/><circle cx="12" cy="12" r="2.7" fill="#ffd43b"/>',
 '🌸':'<circle cx="12" cy="6.8" r="3.5" fill="#ffa8cc"/><circle cx="16.8" cy="10.3" r="3.5" fill="#ffa8cc"/><circle cx="14.9" cy="16" r="3.5" fill="#ffa8cc"/><circle cx="9.1" cy="16" r="3.5" fill="#ffa8cc"/><circle cx="7.2" cy="10.3" r="3.5" fill="#ffa8cc"/><circle cx="12" cy="12" r="2.2" fill="#ffe066"/>',
 '🌷':'<path d="M12 21v-8" stroke="#37b24d" stroke-width="2.2" stroke-linecap="round"/><path d="M12 18c-3.5 0-5.5-2.5-5.5-2.5S9 14 12 15.5c3-1.5 5.5 0 5.5 0S15.5 18 12 18z" fill="#51cf66"/><path d="M7.5 6.5L10 9l2-5 2 5 2.5-2.5C17 11.5 15 14 12 14s-5-2.5-4.5-7.5z" fill="#ff6b9d" stroke="#b82f62" stroke-width="1"/>',
 '🌿':'<path d="M4 20c5-1 11-7 16-16" fill="none" stroke="#2f9e44" stroke-width="2" stroke-linecap="round"/><ellipse cx="10" cy="13" rx="3.4" ry="1.8" transform="rotate(-40 10 13)" fill="#51cf66"/><ellipse cx="14.5" cy="9.5" rx="3" ry="1.6" transform="rotate(-40 14.5 9.5)" fill="#69db7c"/>',
 '🍀':'<circle cx="9" cy="9" r="3.8" fill="#40c057"/><circle cx="15" cy="9" r="3.8" fill="#40c057"/><circle cx="9" cy="15" r="3.8" fill="#40c057"/><circle cx="15" cy="15" r="3.8" fill="#40c057"/><path d="M12 15l-1 6" stroke="#2b8a3e" stroke-width="2" stroke-linecap="round"/>',
 '🍃':'<path d="M5 19c1-9 7-14 14-14-1 8-6 13-14 14z" fill="#69db7c" stroke="#2b8a3e" stroke-width="1.2"/><path d="M5 19L16 8" stroke="#2b8a3e" stroke-width="1.4" stroke-linecap="round"/>',
 '🍁':'<path d="M12 2l1.8 4.2 3.2-1.4-1.2 3.8 4.2-.6-2.4 3.4 2.4 2.1-4.8.5 1 2.5L12 16l-4.2.5 1-2.5-4.8-.5 2.4-2.1L4 8l4.2.6L7 4.8l3.2 1.4z" fill="#e8590c" stroke="#9c3200" stroke-width=".9"/><path d="M12 16v5" stroke="#9c3200" stroke-width="1.8" stroke-linecap="round"/>',
 '🌴':'<path d="M12 21c0-5 1-9 1-12" stroke="#8d5a2b" stroke-width="2.8" stroke-linecap="round"/><path d="M13 9c-4-3-8-2-10 1 3-1 6-1 10 0zm0 0c4-3 8-2 10 1-3-1-6-1-10 0zm0 0c-3-5-6-6-8-5 3 .5 6 2 8 5zm0 0c3-5 6-6 8-5-3 .5-6 2-8 5z" fill="#40c057" stroke="#237032" stroke-width=".8"/>',
 '🎋':'<path d="M9 21V3M15 21V6" stroke="#37b24d" stroke-width="2.6" stroke-linecap="round"/><path d="M6 14h6M12 11h6M6 7h6" stroke="#2b8a3e" stroke-width="1.2"/><path d="M15 8l4-3-1 5z" fill="#ff7eb6"/>',
 '🏜':'<rect x="2" y="13" width="20" height="8" rx="3" fill="#f4b961"/><path d="M2 16c5-4 10-4 20 0v5H2z" fill="#e09a3e"/><circle cx="17" cy="7" r="3" fill="#ffd43b"/>',
 '🏮':'<ellipse cx="12" cy="12" rx="6.5" ry="7.5" fill="#ff5c5c" stroke="#a61e1e" stroke-width="1.2"/><ellipse cx="12" cy="12" rx="3" ry="7.3" fill="none" stroke="#ffd43b" stroke-width="1.1"/><rect x="8.5" y="3.2" width="7" height="2" rx="1" fill="#3a2c20"/><rect x="8.5" y="18.8" width="7" height="2" rx="1" fill="#3a2c20"/>',
 '🐞':'<ellipse cx="12" cy="13" rx="6.8" ry="7.2" fill="#fa5252" stroke="#991b1b" stroke-width="1.2"/><path d="M7.5 8a4.5 4.5 0 0 1 9 0z" fill="#222"/><path d="M12 8v12" stroke="#222" stroke-width="1.3"/><circle cx="9" cy="12" r="1.1" fill="#222"/><circle cx="15" cy="12" r="1.1" fill="#222"/><circle cx="9.2" cy="16" r="1.1" fill="#222"/><circle cx="14.8" cy="16" r="1.1" fill="#222"/>',
 '🐬':'<path d="M3 15c4-7 11-9 16-5l2 2-3 1c-4-1-8 0-11 3l-1 3-1.5-2.5z" fill="#4dabf7" stroke="#1c649e" stroke-width="1.2" stroke-linejoin="round"/><circle cx="15.8" cy="10.2" r="1" fill="#10202b"/>',
 '🐱':'<path d="M5 9l1-5 4 3h4l4-3 1 5a7 7 0 0 1-14 0z" fill="#ffd4a8" stroke="#a86832" stroke-width="1.2"/><circle cx="9.5" cy="12" r="1.2" fill="#223"/><circle cx="14.5" cy="12" r="1.2" fill="#223"/><path d="M11 14.5l1 1 1-1" stroke="#c95b7b" stroke-width="1.2" fill="none"/>',
 '🍓':'<path d="M12 20.5c-4.5-2-6.5-6.2-6-10C6.5 7 9 6 12 6s5.5 1 6 4.5c.5 3.8-1.5 8-6 10z" fill="#ff4d6d" stroke="#b81d3d" stroke-width="1.2"/><path d="M8 6.5l4 1.5 4-1.5-2-2.5-2 1.5-2-1.5z" fill="#40c057"/><circle cx="10" cy="11" r=".8" fill="#fff099"/><circle cx="14" cy="11" r=".8" fill="#fff099"/><circle cx="12" cy="15" r=".8" fill="#fff099"/>',
 '🍭':'<path d="M12 13v8.5" stroke="#e9ecef" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="9" r="6.2" fill="#ff8fc4" stroke="#c93b7f" stroke-width="1.1"/><path d="M12 9a2.5 2.5 0 1 1 2.5 2.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>',
 '🎀':'<path d="M12 11c-3-4-7.5-4.5-7.5-1S9 13 12 11zm0 0c3-4 7.5-4.5 7.5-1S15 13 12 11z" fill="#ff7eb6" stroke="#c22d6f" stroke-width="1.1"/><path d="M10.5 12.5L8 20M13.5 12.5L16 20" stroke="#ff5c9f" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="11.2" r="2" fill="#ff4d94"/>',
 '👒':'<ellipse cx="12" cy="15.5" rx="9.5" ry="3.6" fill="#ffd88a" stroke="#b88128" stroke-width="1.2"/><path d="M6.8 14.2a5.2 5.2 0 0 1 10.4 0z" fill="#ffe4a8" stroke="#b88128" stroke-width="1.1"/><path d="M7.2 13.5h9.6" stroke="#ff6b9d" stroke-width="2"/>',
 '👗':'<path d="M9 4h6l-1 4 5 12H5l5-12z" fill="#ff8fc4" stroke="#b83b72" stroke-width="1.2" stroke-linejoin="round"/><path d="M9 9h6" stroke="#ffe066" stroke-width="1.6"/>',
 '👘':'<path d="M6 4l6 3 6-3 2 5-3 1.5V21H7V10.5L4 9z" fill="#ffa8d0" stroke="#b83b72" stroke-width="1.2" stroke-linejoin="round"/><rect x="7" y="12.5" width="10" height="2.6" fill="#ffd43b"/>',
 '👻':'<path d="M6 19V11a6 6 0 0 1 12 0v8l-2-1.8-2 1.8-2-1.8-2 1.8-2-1.8z" fill="#eefaff" stroke="#5c9ab8" stroke-width="1.2" stroke-linejoin="round"/><circle cx="9.8" cy="11" r="1.3" fill="#2b4c5e"/><circle cx="14.2" cy="11" r="1.3" fill="#2b4c5e"/><ellipse cx="12" cy="14" rx="1.4" ry="1.8" fill="#5c9ab8"/>',
 '💃':'<circle cx="12" cy="5.5" r="2.6" fill="#f5b895"/><path d="M9 9.5h6l-1 4 4.5 6.5h-13L10 13.5z" fill="#ff4d6d" stroke="#a61e3a" stroke-width="1.1" stroke-linejoin="round"/>',
 '💎':'<path d="M6 4h12l3 5-9 11L3 9z" fill="#72e0ff" stroke="#1b7ca8" stroke-width="1.2" stroke-linejoin="round"/><path d="M3 9h18M9 9l3 11 3-11M6 4l3 5 3-5 3 5 3-5" fill="none" stroke="#e0f9ff" stroke-width="1" opacity=".8"/>',
 '💰':'<path d="M9 5l1.5-2h3L15 5z" fill="#f5c04e"/><circle cx="12" cy="13.5" r="7" fill="#ffd45a" stroke="#b57400" stroke-width="1.2"/><text x="12" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#6e3b00" font-family="sans-serif">₹</text>',
 '📸':'<rect x="3" y="7" width="18" height="12.5" rx="2.5" fill="#495057" stroke="#212529" stroke-width="1.2"/><rect x="8.5" y="4.8" width="7" height="2.6" rx="1" fill="#495057"/><circle cx="12" cy="13.2" r="4" fill="#74c0fc" stroke="#fff" stroke-width="1.5"/>',
 '📺':'<rect x="3" y="6" width="18" height="13" rx="2.2" fill="#495057" stroke="#212529" stroke-width="1.2"/><rect x="5" y="8" width="14" height="9" rx="1" fill="#74c0fc"/><path d="M8.5 3l3.5 3 3.5-3" fill="none" stroke="#495057" stroke-width="1.6" stroke-linecap="round"/>',
 '🔄':'<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5" fill="none" stroke="#2f9e44" stroke-width="2.1" stroke-linecap="round"/><path d="M20 4.5v4h-4M4 19.5v-4h4" fill="none" stroke="#2f9e44" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 '🔊':'<path d="M4 9.5h3.8L13 5v14l-5.2-4.5H4z" fill="#495057"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="#339af0" stroke-width="2" stroke-linecap="round"/>',
 '🔇':'<path d="M4 9.5h3.8L13 5v14l-5.2-4.5H4z" fill="#868e96"/><path d="M16 9l5 6M21 9l-5 6" stroke="#fa5252" stroke-width="2.1" stroke-linecap="round"/>',
 '🔒':'<rect x="5" y="11" width="14" height="10" rx="2.2" fill="#ffd43b" stroke="#b37400" stroke-width="1.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#868e96" stroke-width="2.2" stroke-linecap="round"/>',
 '✅':'<circle cx="12" cy="12" r="9" fill="#40c057" stroke="#237032" stroke-width="1.2"/><path d="M7.5 12.2l3.1 3.1 6-6.2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
 '❗':'<rect x="10.2" y="3" width="3.6" height="11.5" rx="1.8" fill="#fa5252" stroke="#991b1b" stroke-width="1"/><circle cx="12" cy="18.8" r="2.1" fill="#fa5252" stroke="#991b1b" stroke-width="1"/>',
 '🎯':'<circle cx="12" cy="12" r="9" fill="#ff6b6b"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ff6b6b"/>',
 '😎':'<circle cx="12" cy="12" r="9" fill="#ffd43b" stroke="#b87800" stroke-width="1.2"/><rect x="5" y="9" width="6" height="4" rx="1.5" fill="#223"/><rect x="13" y="9" width="6" height="4" rx="1.5" fill="#223"/><path d="M11 10.5h2" stroke="#223" stroke-width="1.5"/><path d="M8.5 15.8q3.5 2.5 7 0" fill="none" stroke="#663c00" stroke-width="1.5" stroke-linecap="round"/>',
 '🦸':'<circle cx="12" cy="7.5" r="3" fill="#f5b895"/><path d="M6 12l6-2 6 2 1 8H5z" fill="#e03131" stroke="#8a1414" stroke-width="1.1" stroke-linejoin="round"/><path d="M9.5 12l2.5 3 2.5-3" fill="#ffd43b"/>',
 '🧘':'<circle cx="12" cy="6.2" r="2.6" fill="#94d82d"/><path d="M6.5 16.5c1.5-4.5 3.5-6.5 5.5-6.5s4 2 5.5 6.5z" fill="#63e6be" stroke="#188664" stroke-width="1.1"/><ellipse cx="12" cy="18.2" rx="7" ry="2.2" fill="#38d9a9" stroke="#188664" stroke-width="1"/>',
 '🧙':'<path d="M12 3l6 13H6z" fill="#7048e8" stroke="#3b1f99" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="12" cy="16.2" rx="9" ry="2.6" fill="#7950f2" stroke="#3b1f99" stroke-width="1.1"/><path d="M12 8.2l.8 2 2 .3-1.5 1.3.4 2L12 12.7l-1.7 1.1.4-2-1.5-1.3 2-.3z" fill="#ffd43b"/>',
 '🧣':'<rect x="4" y="6" width="16" height="5" rx="2.5" fill="#ff6b6b" stroke="#b52626" stroke-width="1.1"/><path d="M14 10v9M16.8 10v7" stroke="#ff6b6b" stroke-width="3" stroke-linecap="round"/>',
 '🧤':'<path d="M7 19V11a2 2 0 0 1 4 0v-1a2 2 0 0 1 4 0v2a2 2 0 0 1 3 1.7V19a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" fill="#4dabf7" stroke="#1c649e" stroke-width="1.1"/>',
 '🧥':'<path d="M7 4h10l3 6-3 1.5V21H7v-9.5L4 10z" fill="#ff922b" stroke="#a84c00" stroke-width="1.1" stroke-linejoin="round"/><path d="M12 5v16" stroke="#a84c00" stroke-width="1.2"/>',
 '🧲':'<path d="M6 4v7a6 6 0 0 0 12 0V4" fill="none" stroke="#fa5252" stroke-width="3.6" stroke-linecap="butt"/><path d="M6 4v3M18 4v3" stroke="#dee2e6" stroke-width="3.6"/>',
 '☰':'<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 '⛶':'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
 '♪':'<path d="M10 17V6l9-2v11" fill="none" stroke="#7048e8" stroke-width="2"/><circle cx="7.8" cy="17.2" r="2.6" fill="#7048e8"/><circle cx="16.8" cy="15.2" r="2.6" fill="#7048e8"/>',
 '⬜':'<rect x="4" y="4" width="16" height="16" rx="3" fill="#f1f3f5" stroke="#adb5bd" stroke-width="1.4"/>'
,'🍂':'<path d="M5 18c-1-8 5-14 15-14 0 9-6 15-15 14z" fill="#f08c2e" stroke="#9c4a00" stroke-width="1.2" stroke-linejoin="round"/><path d="M5 18L15 9M10 13l-3-.5M13 10.5l-.5-3" stroke="#9c4a00" stroke-width="1.3" stroke-linecap="round" fill="none"/>'
,'🐟':'<path d="M3 12c3-5 9-6 13-2l5-3v10l-5-3c-4 4-10 3-13-2z" fill="#4dabf7" stroke="#1c649e" stroke-width="1.2" stroke-linejoin="round"/><circle cx="8" cy="11" r="1.1" fill="#10202b"/><path d="M11 9.500c1 1.500 1 3.500 0 5" stroke="#1c649e" stroke-width="1" fill="none" stroke-linecap="round"/>'
,'🪷':'<g transform="scale(.375)"><path d="M32 10c6 10 9 20 0 34-9-14-6-24 0-34z" fill="#ff7eb6"/><path d="M18 18c9 6 15 15 14 28-11-5-16-16-14-28z" fill="#ff9cc6"/><path d="M46 18c-9 6-15 15-14 28 11-5 16-16 14-28z" fill="#ff9cc6"/><path d="M8 30c10 1 19 6 24 17-12 1-21-5-24-17z" fill="#ff5c9f"/><path d="M56 30c-10 1-19 6-24 17 12 1 21-5 24-17z" fill="#ff5c9f"/><ellipse cx="32" cy="49" rx="22" ry="7" fill="#4cbf62"/></g>'
,'💦':'<path d="M9 3c3 4 5 6.500 5 9a5 5 0 0 1-10 0c0-2.500 2-5 5-9z" fill="#4dabf7" stroke="#1c649e" stroke-width="1.100"/><path d="M17.500 11c2 2.500 3 4 3 5.500a3 3 0 0 1-6 0c0-1.500 1-3 3-5.500z" fill="#74c0fc" stroke="#1c649e" stroke-width="1"/>'
,'🌊':'<path d="M2 9c2.500-3 4.500-3 7 0s4.500 3 7 0 4-3 6 0M2 15c2.500-3 4.500-3 7 0s4.500 3 7 0 4-3 6 0" fill="none" stroke="#228be6" stroke-width="2.200" stroke-linecap="round"/>'
,'🫧':'<circle cx="9" cy="14" r="6" fill="#d0ebff" stroke="#339af0" stroke-width="1.300"/><circle cx="17" cy="7" r="3.400" fill="#e7f5ff" stroke="#339af0" stroke-width="1.200"/><path d="M6.500 12a3 3 0 0 1 2-2" stroke="#fff" stroke-width="1.500" fill="none" stroke-linecap="round"/>'
,'📖':'<path d="M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2z" fill="#f4f7ff" stroke="#4263eb" stroke-width="1.500" stroke-linejoin="round"/><path d="M12 6v14M5.500 8c2 0 3.500.3 5 1M5.500 11.500c2 0 3.500.3 5 1M18.500 8c-2 0-3.500.3-5 1M18.500 11.500c-2 0-3.500.3-5 1" stroke="#4263eb" stroke-width="1.100" fill="none" stroke-linecap="round"/>'
,'📅':'<rect x="3" y="5" width="18" height="16" rx="3" fill="#fff" stroke="#c92a2a" stroke-width="1.400"/><path d="M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2.500H3z" fill="#fa5252"/><path d="M8 3v4M16 3v4" stroke="#495057" stroke-width="2" stroke-linecap="round"/><circle cx="8.500" cy="14.500" r="1.300" fill="#495057"/><circle cx="12" cy="14.500" r="1.300" fill="#495057"/><circle cx="15.500" cy="14.500" r="1.300" fill="#495057"/><circle cx="8.500" cy="18" r="1.300" fill="#495057"/><circle cx="12" cy="18" r="1.300" fill="#495057"/>'
,'🏅':'<path d="M8 2l4 7 4-7" fill="#ff6b6b" stroke="#a61e1e" stroke-width="1" stroke-linejoin="round"/><circle cx="12" cy="15" r="6.500" fill="#ffd43b" stroke="#b37400" stroke-width="1.400"/><path d="M12 11.500l1.100 2.300 2.500.3-1.800 1.700.5 2.500L12 17l-2.300 1.300.5-2.500-1.800-1.700 2.500-.3z" fill="#f59f00"/>'
,'🦘':'<circle cx="5" cy="18" r="2.300" fill="#40c057" stroke="#237032" stroke-width="1"/><path d="M5.500 15.500C8 4 16 4 18.500 14" fill="none" stroke="#2f9e44" stroke-width="2.200" stroke-linecap="round" stroke-dasharray="1 3.600"/><path d="M19 19l-3.600-4.500 5.200-.6z" fill="#2f9e44"/>'
,'🚀':'<path d="M12 2c4 3 5.500 8 4 13H8c-1.500-5 0-10 4-13z" fill="#e9ecef" stroke="#495057" stroke-width="1.200" stroke-linejoin="round"/><circle cx="12" cy="9.500" r="2" fill="#4dabf7" stroke="#1c649e"/><path d="M8 12l-3.500 4.500L8 15zM16 12l3.500 4.500L16 15z" fill="#fa5252"/><path d="M10 17.500c.5 2 1 3 2 4.500 1-1.500 1.500-2.500 2-4.500z" fill="#ffa94d"/>'
,'🛒':'<path d="M2 4h3l2.500 11h11l2-8H6.500" fill="none" stroke="#495057" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 7h13l-2 7H8.500z" fill="#ffd43b"/><circle cx="9.500" cy="19.500" r="1.800" fill="#495057"/><circle cx="17" cy="19.500" r="1.800" fill="#495057"/>'
};
const ICO_RE=new RegExp('('+Object.keys(ICO_SVG).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?','g');
function icoSVG(ch){const b=ICO_SVG[ch]||ICO_SVG[ch.replace(/\uFE0F/g,'')];return b?'<svg class="ico ico-c" viewBox="0 0 24 24" aria-hidden="true">'+b+'</svg>':ch}
const EMOJI_OK=(()=>{try{const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d',{willReadFrequently:true});x.textBaseline='top';x.font='18px sans-serif';x.fillText('\u{1F438}',0,2);const d=x.getImageData(0,0,24,24).data;for(let i=0;i<d.length;i+=4)if(d[i+3]>60&&(Math.abs(d[i]-d[i+1])>30||Math.abs(d[i+1]-d[i+2])>30))return true;return false}catch(e){return true}})();
const ANY_EMOJI=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2705}\u{2728}\u{274C}\u{274E}\u{2753}-\u{2755}\u{2757}\u{2764}\u{2B50}\u{2B55}]\uFE0F?/gu;
const _icoImgCache={};
function getIcoImg(ch){ch=ch.replace(/️/g,'');if(_icoImgCache[ch])return _icoImgCache[ch];const b=ICO_SVG[ch];if(!b)return null;const im=new Image();im.src='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'+b+'</svg>');_icoImgCache[ch]=im;return im}
function drawRichText(ctx,str,x,y,sz){
 const parts=[];let last=0,m;ICO_RE.lastIndex=0;
 while((m=ICO_RE.exec(str))){if(m.index>last)parts.push([0,str.slice(last,m.index)]);parts.push([1,m[1]]);last=ICO_RE.lastIndex}
 if(last<str.length)parts.push([0,str.slice(last)]);
 const isz=sz*1.02;let tw=0;parts.forEach(([k,v])=>{tw+=k?isz+2:ctx.measureText(v).width});
 let cx=x-tw/2;const pa=ctx.textAlign;ctx.textAlign='left';
 parts.forEach(([k,v])=>{if(k){const im=getIcoImg(v);if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,cx,y-isz*.78,isz,isz);cx+=isz+2}
  else{ctx.strokeText(v,cx,y);ctx.fillText(v,cx,y);cx+=ctx.measureText(v).width}});
 ctx.textAlign=pa;
}
function icoifyNode(root){if(!root||icoifyNode.busy)return;icoifyNode.busy=1;try{
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];let n;
 while(n=w.nextNode()){if(n.parentNode&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.tagName)&&ICO_RE.test(n.nodeValue))list.push(n);ICO_RE.lastIndex=0}
 for(const tn of list){const span=document.createElement('span');span.className='ico-wrap';span.innerHTML=tn.nodeValue.replace(ICO_RE,(_,ch)=>icoSVG(ch));tn.parentNode.replaceChild(span,tn)}
 if(!EMOJI_OK){const w2=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const l2=[];let n2;while(n2=w2.nextNode()){if(n2.parentNode&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n2.parentNode.tagName)){ANY_EMOJI.lastIndex=0;if(ANY_EMOJI.test(n2.nodeValue))l2.push(n2)}}l2.forEach(t=>{ANY_EMOJI.lastIndex=0;t.nodeValue=t.nodeValue.replace(ANY_EMOJI,'').replace(/^\s+/,'')})}
}finally{icoifyNode.busy=0}}
document.addEventListener('DOMContentLoaded',()=>{icoifyNode(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(x=>{if(x.nodeType===1)icoifyNode(x);else if(x.nodeType===3&&x.parentNode)icoifyNode(x.parentNode)});else if(m.type==='characterData'&&m.target.parentNode)icoifyNode(m.target.parentNode)}}).observe(document.body,{childList:true,subtree:true,characterData:true})});

const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d');
const S={mus:1,gfx:'high',tut:0,best:0,bestPad:0,zBest:0,zBestPad:0,coins:0,crowns:0,owned:[0,1],skin:1,hats:[0],hat:0,outfits:[0],outfit:0,jewels:[0],jewel:0,zen:false,ghost:false,bestRun:[],zBestRun:[],scene:0,sceneAuto:true,snd:1,gift:'',trails:[0],trail:0,lang:'',ach:[],bugs:0,dflips:0,dm:{d:'',p:[0,0,0],c:0}};
const SAVE_KEY=window.LL_SAVE_KEY||'lotusleap_release_v2';let MP_SAVE_BLOCK=false;try{Object.assign(S,JSON.parse(localStorage.getItem(SAVE_KEY)||'{}'))}catch(e){}
if(!Number.isFinite(S.crowns)||S.crowns<0)S.crowns=0;if(!Array.isArray(S.owned))S.owned=[0,1];if(!Array.isArray(S.hats))S.hats=[0];if(S.hat==null)S.hat=0;if(!Array.isArray(S.outfits))S.outfits=[0];if(S.outfit==null)S.outfit=0;if(!Array.isArray(S.jewels))S.jewels=[0];if(S.jewel==null)S.jewel=0;S.zen=false;if(S.ghost==null)S.ghost=false;if(!Array.isArray(S.bestRun))S.bestRun=[];if(!Array.isArray(S.zBestRun))S.zBestRun=[];if(S.zBest==null)S.zBest=0;if(S.zBestPad==null)S.zBestPad=0;if(!Array.isArray(S.trails))S.trails=[0];if(!Array.isArray(S.ach))S.ach=[];if(!S.dm||S.dm.d!=new Date().toDateString())S.dm={d:new Date().toDateString(),p:[0,0,0],c:0};
function saveNow(){if(MP_SAVE_BLOCK)return;clearTimeout(saveNow.h);saveNow.h=0;S.t=Date.now();CG.queueSave();if(!CG.dataReady){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){try{localStorage.setItem(SAVE_KEY,JSON.stringify(Object.assign({},S,{bestRun:[],zBestRun:[]})))}catch(e2){}}}}
const save=()=>{if(!saveNow.h)saveNow.h=setTimeout(saveNow,700)};addEventListener('pagehide',()=>{saveNow();CG.queueSave(true)});
const curBest=()=>S.zen?(S.zBest||0):S.best,curBestPad=()=>S.zen?(S.zBestPad||0):S.bestPad;

/* ====== CrazyGames SDK v3 integration, monetisation, audio gating ====== */
let boostNext=false,adRevs=0,dblUsed=false,needAd=false,adBusy=false,cgMuted=false,playGate=false,gpOn=false,splashGone=false;
console.log('%cLotus Leap%c (c) 2026 PlayForge Studios','font-weight:700;color:#ff7eb6','');
const AD_L={
en:{rev:'📺 Watch ad: Free revive',dbl:'📺 Watch ad: Double coins',coins:'📺 Free +50 coins',boost:'📺 Power Start',boostOn:'✅ Power Start ready!',na:'Ad not available right now',wait:'Next free ad in ',thx:'+50 coins!',dbld:'Coins doubled!',cred:'Credits',copy:'© 2026 PlayForge Studios. All rights reserved.',art:'All artwork, animations and sound effects in Lotus Leap are original works created by PlayForge Studios. Copying or redistributing them without permission is prohibited.',pre:'presents',tap:'Tap to start'},
hi:{rev:'📺 विज्ञापन देखें: मुफ़्त पुनर्जीवन',dbl:'📺 विज्ञापन देखें: सिक्के दोगुने',coins:'📺 मुफ़्त +50 सिक्के',boost:'📺 पावर स्टार्ट',boostOn:'✅ पावर स्टार्ट तैयार!',na:'अभी विज्ञापन उपलब्ध नहीं है',wait:'अगला मुफ़्त विज्ञापन: ',thx:'+50 सिक्के!',dbld:'सिक्के दोगुने!',cred:'क्रेडिट्स',copy:'© 2026 PlayForge Studios. सर्वाधिकार सुरक्षित।',art:'Lotus Leap की सारी कलाकृति, एनिमेशन और ध्वनि प्रभाव PlayForge Studios की मौलिक रचनाएँ हैं। बिना अनुमति नकल या पुनर्वितरण वर्जित है।',pre:'प्रस्तुत करता है',tap:'शुरू करने के लिए टैप करें'},
es:{rev:'📺 Ver anuncio: Revivir gratis',dbl:'📺 Ver anuncio: Monedas dobles',coins:'📺 +50 monedas gratis',boost:'📺 Inicio Potente',boostOn:'✅ ¡Inicio Potente listo!',na:'Anuncio no disponible ahora',wait:'Próximo anuncio gratis en ',thx:'¡+50 monedas!',dbld:'¡Monedas duplicadas!',cred:'Créditos',copy:'© 2026 PlayForge Studios. Todos los derechos reservados.',art:'Todas las ilustraciones, animaciones y efectos de sonido de Lotus Leap son obras originales de PlayForge Studios. Queda prohibido copiarlos o redistribuirlos sin permiso.',pre:'presenta',tap:'Toca para empezar'},
fr:{rev:'📺 Voir une pub : Revivre gratuit',dbl:'📺 Voir une pub : Pièces x2',coins:'📺 +50 pièces gratuites',boost:'📺 Départ Boosté',boostOn:'✅ Départ Boosté prêt !',na:'Aucune pub disponible pour le moment',wait:'Prochaine pub gratuite dans ',thx:'+50 pièces !',dbld:'Pièces doublées !',cred:'Crédits',copy:'© 2026 PlayForge Studios. Tous droits réservés.',art:'Les illustrations, animations et effets sonores de Lotus Leap sont des œuvres originales de PlayForge Studios. Toute copie ou redistribution sans autorisation est interdite.',pre:'présente',tap:'Touche pour commencer'},
ja:{rev:'📺 広告を見て無料復活',dbl:'📺 広告を見てコイン2倍',coins:'📺 無料で +50 コイン',boost:'📺 パワースタート',boostOn:'✅ パワースタート準備OK！',na:'今は広告を表示できません',wait:'次の無料広告まで ',thx:'+50 コイン！',dbld:'コイン2倍！',cred:'クレジット',copy:'© 2026 PlayForge Studios. 無断転載を禁じます。',art:'Lotus Leap のイラスト、アニメーション、効果音はすべて PlayForge Studios のオリジナル作品です。無断での複製・再配布は禁止されています。',pre:'提供',tap:'タップしてスタート'},
de:{rev:'📺 Werbung ansehen: Gratis-Wiederbelebung',dbl:'📺 Werbung ansehen: Münzen verdoppeln',coins:'📺 Gratis +50 Münzen',boost:'📺 Power-Start',boostOn:'✅ Power-Start bereit!',na:'Gerade keine Werbung verfügbar',wait:'Nächste Gratis-Werbung in ',thx:'+50 Münzen!',dbld:'Münzen verdoppelt!',cred:'Mitwirkende',copy:'© 2026 PlayForge Studios. Alle Rechte vorbehalten.',art:'Alle Grafiken, Animationen und Soundeffekte in Lotus Leap sind Originalwerke von PlayForge Studios. Kopieren oder Weiterverbreiten ohne Erlaubnis ist untersagt.',pre:'präsentiert',tap:'Tippen zum Starten'},
pt:{rev:'📺 Ver anúncio: Reviver grátis',dbl:'📺 Ver anúncio: Moedas em dobro',coins:'📺 +50 moedas grátis',boost:'📺 Início Turbo',boostOn:'✅ Início Turbo pronto!',na:'Anúncio indisponível no momento',wait:'Próximo anúncio grátis em ',thx:'+50 moedas!',dbld:'Moedas dobradas!',cred:'Créditos',copy:'© 2026 PlayForge Studios. Todos os direitos reservados.',art:'Todas as ilustrações, animações e efeitos sonoros de Lotus Leap são obras originais da PlayForge Studios. É proibido copiar ou redistribuir sem autorização.',pre:'apresenta',tap:'Toque para começar'},
zh:{rev:'📺 观看广告：免费复活',dbl:'📺 观看广告：金币翻倍',coins:'📺 免费 +50 金币',boost:'📺 强力开局',boostOn:'✅ 强力开局已就绪！',na:'暂无可用广告',wait:'下次免费广告：',thx:'+50 金币！',dbld:'金币翻倍！',cred:'制作信息',copy:'© 2026 PlayForge Studios. 保留所有权利。',art:'《荷塘跳跃》中的所有美术、动画和音效均为 PlayForge Studios 原创作品。未经许可，禁止复制或转载。',pre:'出品',tap:'点击开始'},
ko:{rev:'📺 광고 보고 무료 부활',dbl:'📺 광고 보고 코인 2배',coins:'📺 무료 +50 코인',boost:'📺 파워 스타트',boostOn:'✅ 파워 스타트 준비 완료!',na:'지금은 광고를 볼 수 없어요',wait:'다음 무료 광고까지 ',thx:'+50 코인!',dbld:'코인 2배!',cred:'크레딧',copy:'© 2026 PlayForge Studios. 모든 권리 보유.',art:'연꽃 점프의 모든 그림, 애니메이션, 효과음은 PlayForge Studios의 오리지널 작품입니다. 무단 복제 및 재배포를 금지합니다.',pre:'제공',tap:'탭해서 시작'},
it:{rev:'📺 Guarda un annuncio: Rivivi gratis',dbl:'📺 Guarda un annuncio: Monete doppie',coins:'📺 +50 monete gratis',boost:'📺 Partenza Potenziata',boostOn:'✅ Partenza Potenziata pronta!',na:'Annuncio non disponibile al momento',wait:'Prossimo annuncio gratuito tra ',thx:'+50 monete!',dbld:'Monete raddoppiate!',cred:'Crediti',copy:'© 2026 PlayForge Studios. Tutti i diritti riservati.',art:'Tutte le illustrazioni, animazioni ed effetti sonori di Lotus Leap sono opere originali di PlayForge Studios. È vietato copiarli o ridistribuirli senza autorizzazione.',pre:'presenta',tap:'Tocca per iniziare'},
ar:{rev:'📺 شاهد إعلانًا: إحياء مجاني',dbl:'📺 شاهد إعلانًا: عملات مضاعفة',coins:'📺 +50 عملة مجانًا',boost:'📺 بداية قوية',boostOn:'✅ البداية القوية جاهزة!',na:'لا يتوفر إعلان الآن',wait:'الإعلان المجاني التالي بعد ',thx:'+50 عملة!',dbld:'تضاعفت العملات!',cred:'الشكر والتقدير',copy:'© 2026 PlayForge Studios. جميع الحقوق محفوظة.',art:'جميع الرسومات والحركات والمؤثرات الصوتية في قفزة اللوتس أعمال أصلية من PlayForge Studios. يُمنع النسخ أو إعادة التوزيع دون إذن.',pre:'تقدّم',tap:'انقر للبدء'},
ru:{rev:'📺 Смотреть рекламу: бесплатное возрождение',dbl:'📺 Смотреть рекламу: монеты x2',coins:'📺 Бесплатно +50 монет',boost:'📺 Мощный старт',boostOn:'✅ Мощный старт готов!',na:'Реклама сейчас недоступна',wait:'Следующая бесплатная реклама через ',thx:'+50 монет!',dbld:'Монеты удвоены!',cred:'Создатели',copy:'© 2026 PlayForge Studios. Все права защищены.',art:'Вся графика, анимация и звуковые эффекты в «Прыжке Лотоса» — оригинальные произведения PlayForge Studios. Копирование и распространение без разрешения запрещены.',pre:'представляет',tap:'Нажмите, чтобы начать'}};
const AD=()=>AD_L[S.lang]||AD_L.en;
const sndOn=()=>S.snd&&!cgMuted&&!adBusy;
function syncAudio(){if(!ac)return;try{if(sndOn()){if(ac.state=='suspended')ac.resume()}else if(ac.state=='running')ac.suspend()}catch(e){}}
const adsOK=()=>CG.ready&&!CG.noAds;
const setT=(id,t)=>{const e=$(id);if(e)e.textContent=t};
function toast(t){const e=$('toast');e.textContent=t;e.classList.remove('hide');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.add('hide'),2400)}
const CG={sdk:null,ready:false,dataReady:false,noAds:false,pending:false,pendingStop:false,dt:0,
 async init(){
  const s=window.CrazyGames&&window.CrazyGames.SDK;if(!s){refreshAdUI();return}
  try{
   await Promise.race([s.init(),new Promise((_,rj)=>setTimeout(()=>rj('timeout'),9000))]);
   const env=s.environment||'crazygames';
   if(env=='disabled'){refreshAdUI();return}
   this.sdk=s;this.ready=true;
   // Probe the Data Module: it can be disabled in the submission settings.
   try{s.data.getItem('lotusleap_release_v2_cg');this.dataReady=true}catch(e){this.dataReady=false;console.warn('CrazyGames Data Module unavailable; using browser LocalStorage.',e)}
   try{s.game.loadingStart();if(splashGone)s.game.loadingStop();else this.pendingStop=true}catch(e){}
   try{this.noAds=!!(await s.ad.hasAdblock())}catch(e){}
   try{const f=m=>{cgMuted=!!(m&&m.muteAudio);syncAudio()};f(s.game.settings);s.game.addSettingsChangeListener(f)}catch(e){}
   try{this.restore()}catch(e){}
  }catch(e){}
  refreshAdUI()},
 ad(type){return new Promise(res=>{
  if(!this.ready||this.noAds||adBusy||this.pending){res(false);return}
  this.pending=true;let done=false;
  const end=(ok,err)=>{if(done)return;done=true;this.pending=false;adBusy=false;syncAudio();if(document.activeElement)document.activeElement.blur();
   if(err&&err.code=='adblock'){this.noAds=true;refreshAdUI()}res(ok)};
  try{this.sdk.ad.requestAd(type,{adStarted:()=>{adBusy=true;syncAudio()},adFinished:()=>end(true),adError:e=>end(false,e)})}catch(e){end(false)}})},
 gp(on){if(!this.ready||gpOn===on)return;gpOn=on;try{on?this.sdk.game.gameplayStart():this.sdk.game.gameplayStop()}catch(e){}},
 happy(){if(this.ready)try{this.sdk.game.happytime()}catch(e){}},
 queueSave(immediate=false){if(!this.dataReady)return;clearTimeout(this.dt);const write=()=>{try{this.sdk.data.setItem('lotusleap_release_v2_cg',JSON.stringify(Object.assign({},S,{bestRun:undefined,zBestRun:undefined})))}catch(e){console.warn('CrazyGames cloud save failed; the game will keep its local fallback when available.',e)}};if(immediate)write();else this.dt=setTimeout(write,1000)},
 restore(){if(!this.dataReady)return;let r=null;try{r=this.sdk.data.getItem('lotusleap_release_v2_cg')}catch(e){this.dataReady=false;return}
  // CrazyGames owns account/guest switching. If cloud data exists, it is authoritative;
  // otherwise migrate the player's existing browser save into the Data Module.
  if(!r){this.queueSave(true);return}const o=JSON.parse(r);
  Object.assign(S,o);S.zen=false;if(!Array.isArray(S.bestRun))S.bestRun=[];if(!Array.isArray(S.zBestRun))S.zBestRun=[];if(!SK[S.skin]||!S.owned.includes(S.skin))S.skin=0;
  if(!S.dm||S.dm.d!=new Date().toDateString())S.dm={d:new Date().toDateString(),p:[0,0,0],c:0};
  if(S.lang&&!$('lang-ov').classList.contains('hide')){$('lang-ov').classList.add('hide')}
  if(st=='menu'){applyLang();openMenu(true)}hud()}
};
function refreshAdUI(){const ok=adsOK(),a=AD();
 ['adcoins','adboost'].forEach(i=>$(i).classList.toggle('hide',!ok));
 $('adboost').classList.toggle('on',boostNext);
 if(!ok){$('revive-ad').classList.add('hide');$('dbl-ad').classList.add('hide')}
 setT('adcoins',a.coins);setT('adboost',boostNext?a.boostOn:a.boost);setT('revive-ad',a.rev);setT('credits-btn',a.cred);setT('t-copy',a.copy);setT('sp-pre',a.pre);setT('sp-tap',a.tap);setT('sp-copy',a.copy)}
async function rewarded(onOK){if(!adsOK()){toast(AD().na);return}const ok=await CG.ad('rewarded');if(ok)onOK();else toast(AD().na);refreshAdUI()}
const jingle=()=>[0,1,2].forEach(i=>tone(PENT[i+2],.3,'triangle',.18,0,i*.08));
const FLAGS={
 en:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6.5"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.6"/></svg>',
 hi:'<svg viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#ff9933"/><rect y="6.7" width="30" height="6.6" fill="#fff"/><rect y="13.3" width="30" height="6.7" fill="#138808"/><circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" stroke-width="1"/></svg>',
 es:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/></svg>',
 fr:'<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ef4135"/></svg>',
 ja:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5.5" fill="#bc002d"/></svg>',
 de:'<svg viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#000"/><rect y="6.7" width="30" height="6.6" fill="#dd0000"/><rect y="13.3" width="30" height="6.7" fill="#ffce00"/></svg>',
 pt:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#009b3a"/><polygon points="15,2 27,10 15,18 3,10" fill="#fedf00"/><circle cx="15" cy="10" r="4.2" fill="#002776"/></svg>',
 zh:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#de2910"/><polygon points="6.0,3.1 6.8,5.4 9.2,5.4 7.2,6.9 8.0,9.3 6.0,7.8 4.0,9.3 4.8,6.9 2.8,5.4 5.2,5.4" fill="#ffde00"/><polygon points="11.5,1.5 11.7,2.3 12.5,2.3 11.9,2.7 12.1,3.5 11.5,3.0 10.9,3.5 11.1,2.7 10.5,2.3 11.3,2.3" fill="#ffde00"/><polygon points="13.5,4.1 13.7,4.9 14.5,4.9 13.9,5.3 14.1,6.1 13.5,5.6 12.9,6.1 13.1,5.3 12.5,4.9 13.3,4.9" fill="#ffde00"/><polygon points="13.5,7.3 13.7,8.1 14.5,8.1 13.9,8.5 14.1,9.3 13.5,8.8 12.9,9.3 13.1,8.5 12.5,8.1 13.3,8.1" fill="#ffde00"/><polygon points="11.5,9.9 11.7,10.7 12.5,10.7 11.9,11.1 12.1,11.9 11.5,11.4 10.9,11.9 11.1,11.1 10.5,10.7 11.3,10.7" fill="#ffde00"/></svg>',
 ko:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><path d="M15 5a5 5 0 0 1 0 10a2.5 2.5 0 0 1 0-5a2.5 2.5 0 0 0 0-5z" fill="#cd2e3a"/><path d="M15 15a5 5 0 0 1 0-10a2.5 2.5 0 0 1 0 5a2.5 2.5 0 0 0 0 5z" fill="#0047a0"/></svg>',
 it:'<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce2b37"/></svg>',
 ar:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#1f8a6a"/><text x="15" y="15.5" font-size="14" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="700">ع</text></svg>',
 ru:'<svg viewBox="0 0 30 20"><rect width="30" height="6.7" fill="#fff"/><rect y="6.7" width="30" height="6.6" fill="#0039a6"/><rect y="13.3" width="30" height="6.7" fill="#d52b1e"/></svg>'
};
const LANGS={
 en:{name:'English',sub:'Hop across the pond and make a splash of fun!',frog:'Pick your frog',pond:'Pick your pond',trail:'Pick your trail',gift:'🎁 Daily gift: +50 coins!',play:'Play!',resume:'Resume!',restart:'Restart',best:'Best',hint:'Tap anywhere to leap!',ysc:'Your score',coinsWon:'Coins won',again:'Play again',toMenu:'Frogs & ponds',revive:'❤️ Revive (+1) — ',auto:'🔄 Auto',
  skins:['Leafy','Rosie','Bluey','Goldie','Lilac'],scenes:['Sunny Day','Sunset','Twilight','Candy Dream','Cherry Blossom','Misty Bamboo','Autumn Maple','Crystal Glacier','Deep Jungle'],trails:['Classic','Rainbow','Starlight','Sakura','Ember','Frost','Lotus'],
  perf:['Perfect!','Wow!','Super!','Amazing!'],good:['Nice!','Good hop!','Yay!'],lotus:'Lotus bonus!',superLeap:'Super Leap! +5',hooray:'Hooray! ',tooShort:'Too short! Try again',oops:'Oops! Splash!',splash:'Splash!',newBest:'New best!',greatTry:'Great try!',unlockTip:'🎉 You can unlock ',inMenu:' in the menu!',bestMsg:'🏆 New best score!',encourage:'Every hop makes you better!',need:'Need ',needA:' more'},
 hi:{name:'हिन्दी',sub:'तालाब में छलांग लगाएं और मज़े करें!',frog:'अपना मेंढक चुनें',pond:'अपना तालाब चुनें',trail:'अपना ट्रेल चुनें',gift:'🎁 दैनिक उपहार: +50 सिक्के!',play:'खेलें!',resume:'जारी रखें!',restart:'फिर से शुरू करें',best:'सर्वश्रेष्ठ',hint:'छलांग लगाने के लिए कहीं भी टैप करें!',ysc:'आपका स्कोर',coinsWon:'मिले सिक्के',again:'फिर से खेलें',toMenu:'मेंढक और तालाब',revive:'❤️ दोबारा जीवन (+1) — ',auto:'🔄 ऑटो',
  skins:['लीफी','रोज़ी','ब्लूई','गोल्डी','लाइलैक'],scenes:['धूप का दिन','सूर्यास्त','संध्या','कैंडी ड्रीम','चेरी ब्लॉसम','धुंधला बांस','पतझड़ मेपल','बर्फीला ग्लेशियर','गहरा जंगल'],trails:['क्लासिक','इंद्रधनुष','स्टारलाइट','सकुरा','अंगारा','हिमकण','कमल'],
  perf:['परफेक्ट!','वाह!','सुपर!','कमाल!'],good:['बढ़िया!','अच्छी छलांग!','शाबाश!'],lotus:'कमल बोनस!',superLeap:'सुपर लीप! +5',hooray:'हुर्रे! ',tooShort:'बहुत छोटा! फिर कोशिश करें',oops:'ओह! छपाक!',splash:'छपाक!',newBest:'नया रिकॉर्ड!',greatTry:'अच्छी कोशिश!',unlockTip:'🎉 आप अनलॉक कर सकते हैं: ',inMenu:'',bestMsg:'🏆 नया सर्वश्रेष्ठ स्कोर!',encourage:'हर छलांग आपको बेहतर बनाती है!',need:'',needA:' और चाहिए'},
 es:{name:'Español',sub:'¡Salta por el estanque y diviértete!',frog:'Elige tu rana',pond:'Elige tu estanque',trail:'Elige tu estela',gift:'🎁 Regalo diario: ¡+50 monedas!',play:'¡Jugar!',resume:'¡Continuar!',restart:'Reiniciar',best:'Mejor',hint:'¡Toca en cualquier lugar para saltar!',ysc:'Tu puntuación',coinsWon:'Monedas ganadas',again:'Jugar de nuevo',toMenu:'Ranas y estanques',revive:'❤️ Revivir (+1) — ',auto:'🔄 Auto',
  skins:['Hoja','Rosita','Azul','Dorada','Lila'],scenes:['Día soleado','Atardecer','Crepúsculo','Sueño dulce','Flor de Cerezo','Bambú Brumoso','Arce Otoñal','Glaciar de Cristal','Selva Profunda'],trails:['Clásico','Arcoíris','Estrellas','Sakura','Brasas','Escarcha','Loto'],
  perf:['¡Perfecto!','¡Guau!','¡Súper!','¡Increíble!'],good:['¡Bien!','¡Buen salto!','¡Genial!'],lotus:'¡Bono de loto!',superLeap:'¡Súper salto! +5',hooray:'¡Hurra! ',tooShort:'¡Muy corto! Intenta otra vez',oops:'¡Ups! ¡Chapuzón!',splash:'¡Chapuzón!',newBest:'¡Nuevo récord!',greatTry:'¡Buen intento!',unlockTip:'🎉 Puedes desbloquear ',inMenu:' en el menú!',bestMsg:'🏆 ¡Nueva mejor puntuación!',encourage:'¡Cada salto te hace mejor!',need:'Faltan '},
 fr:{name:'Français',sub:'Saute à travers l’étang et amuse-toi !',frog:'Choisis ta grenouille',pond:'Choisis ton étang',trail:'Choisis ta traînée',gift:'🎁 Cadeau du jour : +50 pièces !',play:'Jouer !',resume:'Reprendre !',restart:'Recommencer',best:'Record',hint:'Touche n’importe où pour sauter !',ysc:'Ton score',coinsWon:'Pièces gagnées',again:'Rejouer',toMenu:'Grenouilles & étangs',revive:'❤️ Revivre (+1) — ',auto:'🔄 Auto',
  skins:['Feuille','Rosie','Bleue','Dorée','Lilas'],scenes:['Jour ensoleillé','Coucher de soleil','Crépuscule','Rêve sucré','Cerisiers en fleurs','Bambou brumeux','Érable d’automne','Glacier de cristal','Jungle profonde'],trails:['Classique','Arc-en-ciel','Étoiles','Sakura','Braises','Givre','Lotus'],
  perf:['Parfait !','Waouh !','Super !','Incroyable !'],good:['Bien !','Joli saut !','Youpi !'],lotus:'Bonus lotus !',superLeap:'Super saut ! +5',hooray:'Hourra ! ',tooShort:'Trop court ! Réessaie',oops:'Oups ! Plouf !',splash:'Plouf !',newBest:'Nouveau record !',greatTry:'Bel essai !',unlockTip:'🎉 Tu peux débloquer ',inMenu:' dans le menu !',bestMsg:'🏆 Nouveau meilleur score !',encourage:'Chaque saut te rend meilleur !',need:'Manque '},
 ja:{name:'日本語',sub:'池をぴょんと跳んで楽しもう！',frog:'カエルを選ぶ',pond:'池を選ぶ',trail:'トレイルを選ぶ',gift:'🎁 今日のギフト: +50 コイン！',play:'あそぶ！',resume:'つづける！',restart:'やり直す',best:'ベスト',hint:'タップしてジャンプ！',ysc:'スコア',coinsWon:'獲得コイン',again:'もう一回',toMenu:'カエルと池',revive:'❤️ 復活 (+1) — ',auto:'🔄 オート',
  skins:['リーフィー','ロージー','ブルーイ','ゴールディ','ライラック'],scenes:['晴れの日','夕焼け','トワイライト','キャンディ','桜の春','霧の竹林','紅葉の森','氷河の泉','深いジャングル'],trails:['クラシック','レインボー','スター','さくら','エンバー','フロスト','ロータス'],
  perf:['パーフェクト！','すごい！','スーパー！','最高！'],good:['いいね！','ナイス！','やったね！'],lotus:'ロータスボーナス！',superLeap:'スーパージャンプ！ +5',hooray:'やったー！ ',tooShort:'短いよ！もう一回',oops:'おっと！ドボン！',splash:'ドボン！',newBest:'新記録！',greatTry:'おしい！',unlockTip:'🎉 メニューで解放できます: ',inMenu:'',bestMsg:'🏆 ハイスコア更新！',encourage:'跳ぶたびに上手くなるよ！',need:'あと '},
 de:{name:'Deutsch',sub:'Hüpfe über den Teich und hab Spaß!',frog:'Wähle deinen Frosch',pond:'Wähle deinen Teich',trail:'Wähle deine Spur',gift:'🎁 Tagesgeschenk: +50 Münzen!',play:'Spielen!',resume:'Weiter!',restart:'Neu starten',best:'Rekord',hint:'Tippe irgendwo zum Springen!',ysc:'Dein Punktestand',coinsWon:'Münzen',again:'Nochmal spielen',toMenu:'Frösche & Teiche',revive:'❤️ Wiederbeleben (+1) — ',auto:'🔄 Auto',
  skins:['Blatt','Rosie','Blau','Goldie','Flieder'],scenes:['Sonnentag','Sonnenuntergang','Dämmerung','Zuckertraum','Kirschblüte','Nebel-Bambus','Herbst-Ahorn','Kristall-Gletscher','Tiefer Dschungel'],trails:['Klassisch','Regenbogen','Sternenlicht','Sakura','Glut','Frost','Lotus'],
  perf:['Perfekt!','Wow!','Super!','Wahnsinn!'],good:['Schön!','Guter Sprung!','Juhu!'],lotus:'Lotus-Bonus!',superLeap:'Supersprung! +5',hooray:'Hurra! ',tooShort:'Zu kurz! Nochmal',oops:'Ups! Platsch!',splash:'Platsch!',newBest:'Neuer Rekord!',greatTry:'Guter Versuch!',unlockTip:'🎉 Freischaltbar im Menü: ',inMenu:'',bestMsg:'🏆 Neuer Bestwert!',encourage:'Jeder Sprung macht dich besser!',need:'Noch '},
 pt:{name:'Português',sub:'Salte pela lagoa e divirta-se muito!',frog:'Escolha seu sapo',pond:'Escolha sua lagoa',trail:'Escolha seu rastro',gift:'🎁 Presente diário: +50 moedas!',play:'Jogar!',resume:'Continuar!',restart:'Reiniciar',best:'Melhor',hint:'Toque em qualquer lugar para pular!',ysc:'Sua pontuação',coinsWon:'Moedas ganhas',again:'Jogar de novo',toMenu:'Sapos e lagoas',revive:'❤️ Reviver (+1) — ',auto:'🔄 Auto',
  skins:['Folha','Rosie','Azul','Dourado','Lilás'],scenes:['Dia de Sol','Pôr do Sol','Crepúsculo','Sonho Doce','Flor de Cerejeira','Bambu Nebuloso','Bordo de Outono','Geleira de Cristal','Selva Profunda'],trails:['Clássico','Arco-íris','Estrelas','Sakura','Brasas','Geada','Lótus'],
  perf:['Perfeito!','Uau!','Super!','Incrível!'],good:['Legal!','Bom salto!','Eba!'],lotus:'Bônus de lótus!',superLeap:'Super Salto! +5',hooray:'Viva! ',tooShort:'Curto demais! Tente de novo',oops:'Ops! Tchibum!',splash:'Tchibum!',newBest:'Novo recorde!',greatTry:'Boa tentativa!',unlockTip:'🎉 Você pode desbloquear ',inMenu:' no menu!',bestMsg:'🏆 Nova melhor pontuação!',encourage:'Cada salto te deixa melhor!',need:'Faltam '},
 zh:{name:'中文',sub:'在荷塘里跳跃，享受快乐时光！',frog:'选择你的青蛙',pond:'选择你的池塘',trail:'选择你的拖尾',gift:'🎁 每日礼物：+50 金币！',play:'开始游戏！',resume:'继续！',restart:'重新开始',best:'最高分',hint:'点击任意位置跳跃！',ysc:'你的得分',coinsWon:'获得金币',again:'再玩一次',toMenu:'青蛙与池塘',revive:'❤️ 复活 (+1) — ',auto:'🔄 自动',
  skins:['绿叶','粉粉','蓝宝','金宝','紫丁香'],scenes:['晴朗白天','日落黄昏','暮色夜晚','糖果梦境','樱花春色','迷雾竹林','秋日枫林','冰晶雪原','幽深丛林'],trails:['经典','彩虹','星光','樱花','烈焰','冰霜','莲花'],
  perf:['完美！','哇！','超级棒！','太厉害了！'],good:['不错！','跳得好！','耶！'],lotus:'莲花奖励！',superLeap:'超级跳跃！+5',hooray:'好耶！',tooShort:'太短了！再试一次',oops:'哎呀！落水了！',splash:'落水了！',newBest:'新纪录！',greatTry:'很棒的尝试！',unlockTip:'🎉 可在菜单中解锁：',inMenu:'',bestMsg:'🏆 新最高分！',encourage:'每一次跳跃都会让你更棒！',need:'还差 '},
 ko:{name:'한국어',sub:'연못을 뛰어다니며 신나게 놀아요!',frog:'개구리 선택',pond:'연못 선택',trail:'트레일 선택',gift:'🎁 일일 선물: +50 코인!',play:'플레이!',resume:'계속하기!',restart:'다시 시작',best:'최고',hint:'아무 곳이나 탭해서 점프하세요!',ysc:'점수',coinsWon:'획득 코인',again:'다시 하기',toMenu:'개구리와 연못',revive:'❤️ 부활 (+1) — ',auto:'🔄 자동',
  skins:['리피','로지','블루이','골디','라일락'],scenes:['맑은 날','노을','황혼','캔디 드림','벚꽃 봄','안개 대나무','가을 단풍','수정 빙하','깊은 정글'],trails:['클래식','무지개','별빛','벚꽃','불씨','서리','연꽃'],
  perf:['완벽해요!','와우!','슈퍼!','대단해요!'],good:['좋아요!','좋은 점프!','야호!'],lotus:'연꽃 보너스!',superLeap:'슈퍼 점프! +5',hooray:'만세! ',tooShort:'너무 짧아요! 다시 해보세요',oops:'앗! 풍덩!',splash:'풍덩!',newBest:'신기록!',greatTry:'좋은 시도!',unlockTip:'🎉 메뉴에서 잠금 해제 가능: ',inMenu:'',bestMsg:'🏆 최고 점수 달성!',encourage:'점프할수록 더 잘하게 돼요!',need:'필요: '},
 it:{name:'Italiano',sub:'Salta nello stagno e divertiti!',frog:'Scegli la rana',pond:'Scegli lo stagno',trail:'Scegli la scia',gift:'🎁 Regalo del giorno: +50 monete!',play:'Gioca!',resume:'Riprendi!',restart:'Ricomincia',best:'Record',hint:'Tocca ovunque per saltare!',ysc:'Il tuo punteggio',coinsWon:'Monete vinte',again:'Gioca ancora',toMenu:'Rane e stagni',revive:'❤️ Rivivi (+1) — ',auto:'🔄 Auto',
  skins:['Foglia','Rosie','Blu','Oro','Lilla'],scenes:['Giorno di Sole','Tramonto','Crepuscolo','Sogno Dolce','Fior di Ciliegio','Bambù Nebbioso','Acero Autunnale','Ghiacciaio di Cristallo','Giungla Profonda'],trails:['Classico','Arcobaleno','Stelle','Sakura','Brace','Brina','Loto'],
  perf:['Perfetto!','Wow!','Super!','Incredibile!'],good:['Bene!','Bel salto!','Evviva!'],lotus:'Bonus loto!',superLeap:'Super Salto! +5',hooray:'Urrà! ',tooShort:'Troppo corto! Riprova',oops:'Ops! Splash!',splash:'Splash!',newBest:'Nuovo record!',greatTry:'Bel tentativo!',unlockTip:'🎉 Puoi sbloccare ',inMenu:' nel menu!',bestMsg:'🏆 Nuovo punteggio record!',encourage:'Ogni salto ti rende migliore!',need:'Mancano '},
 ar:{name:'العربية',sub:'اقفز عبر البركة واستمتع بالمرح!',frog:'اختر ضفدعك',pond:'اختر البركة',trail:'اختر الأثر',gift:'🎁 هدية يومية: +50 عملات!',play:'العب!',resume:'استمرار!',restart:'إعادة',best:'الأفضل',hint:'انقر في أي مكان للقفز!',ysc:'نتيجتك',coinsWon:'العملات المكتسبة',again:'العب مجدداً',toMenu:'الضفادع والبرك',revive:'❤️ إحياء (+1) — ',auto:'🔄 تلقائي',
  skins:['ليفي','روزي','بلوي','غولدي','ليلك'],scenes:['يوم مشمس','غروب','غسق','حلم الحلوى','أزهار الكرز','خيزران ضبابي','قيقب الخريف','نهر جليدي','أدغال عميقة'],trails:['كلاسيكي','قوس قزح','نجوم','ساكورا','جمر','صقيع','لوتس'],
  perf:['ممتاز!','واو!','رائع!','مذهل!'],good:['جيد!','قفزة جميلة!','ياي!'],lotus:'مكافأة اللوتس!',superLeap:'قفزة خارقة! +5',hooray:'مرحى! ',tooShort:'قصير جداً! حاول مجدداً',oops:'أوبس! طرطشة!',splash:'طرطشة!',newBest:'رقم قياسي جديد!',greatTry:'محاولة رائعة!',unlockTip:'🎉 يمكنك فتح ',inMenu:' في القائمة!',bestMsg:'🏆 أعلى نتيجة جديدة!',encourage:'كل قفزة تجعلك أفضل!',need:'تحتاج '},
 ru:{name:'Русский',sub:'Прыгай по пруду и веселись!',frog:'Выбери лягушку',pond:'Выбери пруд',trail:'Выбери след',gift:'🎁 Ежедневный подарок: +50 монет!',play:'Играть!',resume:'Продолжить!',restart:'Заново',best:'Рекорд',hint:'Нажми в любом месте для прыжка!',ysc:'Твой счёт',coinsWon:'Монет',again:'Играть снова',toMenu:'Лягушки и пруды',revive:'❤️ Ожить (+1) — ',auto:'🔄 Авто',
  skins:['Листик','Рози','Блюи','Голди','Сирень'],scenes:['Солнечно','Закат','Сумерки','Сладкий сон','Цветущая сакура','Туманный бамбук','Осенний клён','Ледник','Густые джунгли'],trails:['Классика','Радуга','Звёзды','Сакура','Угольки','Иней','Лотос'],
  perf:['Идеально!','Вау!','Супер!','Потрясающе!'],good:['Хорошо!','Отличный прыжок!','Ура!'],lotus:'Бонус лотоса!',superLeap:'Супер-прыжок! +5',hooray:'Ура! ',tooShort:'Слишком коротко!',oops:'Ой! Бултых!',splash:'Бултых!',newBest:'Новый рекорд!',greatTry:'Хорошая попытка!',unlockTip:'🎉 Можно открыть ',inMenu:' в меню!',bestMsg:'🏆 Новый лучший счёт!',encourage:'Каждый прыжок делает тебя лучше!',need:'Нужно '}
};
/* ====== Lotus Leap 1.0 additions: new UI strings (12 languages) ====== */
const NEW_L={
en:{set:'Settings',snd:'Sound',mus:'Music',gfx:'Graphics',gq:['Auto','High','Low'],on:'ON',off:'OFF',normal:'Normal',tut:'Tutorial',skip:'Skip',buy:'Tap again to buy',by:'A PlayForge Studios game',lives:'Lives',tornado:'Tornado!',cyclone:'Cyclone!',
 t:['The bar rises and falls. Tap when the ring sits on the next leaf!','Nice leap! Land near the centre of a leaf for a Perfect ✨','Catch bugs, stars and bubbles in the air for coins!','Missing a leaf costs a ❤️. Every 10 points gives one back. Have fun!']},
hi:{set:'सेटिंग्स',snd:'ध्वनि',mus:'संगीत',gfx:'ग्राफ़िक्स',gq:['ऑटो','हाई','लो'],on:'चालू',off:'बंद',normal:'सामान्य',tut:'ट्यूटोरियल',skip:'छोड़ें',buy:'खरीदने के लिए फिर टैप करें',by:'A PlayForge Studios game',lives:'जीवन',tornado:'बवंडर!',cyclone:'चक्रवात!',
 t:['बार ऊपर-नीचे चलता है। जब घेरा अगले पत्ते पर हो, तब टैप करें!','बढ़िया छलांग! परफेक्ट ✨ के लिए पत्ते के बीच में उतरें','सिक्कों के लिए हवा में कीड़े, तारे और बुलबुले पकड़ें!','पत्ता चूकने पर एक ❤️ जाता है। हर 10 अंक पर एक वापस मिलता है। मज़े करें!']},
es:{set:'Ajustes',snd:'Sonido',mus:'Música',gfx:'Gráficos',gq:['Auto','Alta','Baja'],on:'SÍ',off:'NO',normal:'Normal',tut:'Tutorial',skip:'Saltar',buy:'Toca otra vez para comprar',by:'A PlayForge Studios game',lives:'Vidas',tornado:'¡Tornado!',cyclone:'¡Ciclón!',
 t:['La barra sube y baja. ¡Toca cuando el aro esté sobre la siguiente hoja!','¡Buen salto! Cae cerca del centro de la hoja para un Perfecto ✨','¡Atrapa insectos, estrellas y burbujas en el aire para ganar monedas!','Fallar una hoja cuesta un ❤️. Cada 10 puntos recuperas uno. ¡Diviértete!']},
fr:{set:'Réglages',snd:'Son',mus:'Musique',gfx:'Graphismes',gq:['Auto','Élevés','Bas'],on:'OUI',off:'NON',normal:'Normal',tut:'Tutoriel',skip:'Passer',buy:'Touche encore pour acheter',by:'A PlayForge Studios game',lives:'Vies',tornado:'Tornade !',cyclone:'Cyclone !',
 t:['La barre monte et descend. Touche quand l’anneau est sur la feuille suivante !','Joli saut ! Atterris au centre d’une feuille pour un Parfait ✨','Attrape insectes, étoiles et bulles en l’air pour gagner des pièces !','Rater une feuille coûte un ❤️. Tous les 10 points, tu en récupères un. Amuse-toi !']},
ja:{set:'設定',snd:'サウンド',mus:'音楽',gfx:'グラフィック',gq:['自動','高','低'],on:'ON',off:'OFF',normal:'ノーマル',tut:'チュートリアル',skip:'スキップ',buy:'もう一度タップで購入',by:'A PlayForge Studios game',lives:'ライフ',tornado:'竜巻！',cyclone:'つむじ風！',
 t:['バーが上下します。リングが次の葉っぱに重なったらタップ！','ナイスジャンプ！葉っぱの真ん中に着地するとパーフェクト ✨','空中の虫・星・シャボン玉を取ってコインを集めよう！','葉っぱを外すと ❤️ が1つ減ります。10点ごとに1つ回復。楽しんでね！']},
de:{set:'Einstellungen',snd:'Ton',mus:'Musik',gfx:'Grafik',gq:['Auto','Hoch','Niedrig'],on:'AN',off:'AUS',normal:'Normal',tut:'Tutorial',skip:'Überspringen',buy:'Nochmal tippen zum Kaufen',by:'A PlayForge Studios game',lives:'Leben',tornado:'Tornado!',cyclone:'Wirbelsturm!',
 t:['Die Leiste steigt und fällt. Tippe, wenn der Ring auf dem nächsten Blatt liegt!','Schöner Sprung! Lande nah an der Blattmitte für ein Perfekt ✨','Fang Insekten, Sterne und Blasen in der Luft für Münzen!','Ein verfehltes Blatt kostet ein ❤️. Alle 10 Punkte gibt es eins zurück. Viel Spaß!']},
pt:{set:'Configurações',snd:'Som',mus:'Música',gfx:'Gráficos',gq:['Auto','Alta','Baixa'],on:'LIG',off:'DES',normal:'Normal',tut:'Tutorial',skip:'Pular',buy:'Toque de novo para comprar',by:'A PlayForge Studios game',lives:'Vidas',tornado:'Tornado!',cyclone:'Ciclone!',
 t:['A barra sobe e desce. Toque quando o anel estiver na próxima folha!','Belo salto! Caia perto do centro da folha para um Perfeito ✨','Pegue insetos, estrelas e bolhas no ar para ganhar moedas!','Errar uma folha custa um ❤️. A cada 10 pontos você ganha um de volta. Divirta-se!']},
zh:{set:'设置',snd:'声音',mus:'音乐',gfx:'画质',gq:['自动','高','低'],on:'开',off:'关',normal:'普通',tut:'新手教程',skip:'跳过',buy:'再点一次购买',by:'A PlayForge Studios game',lives:'生命',tornado:'龙卷风！',cyclone:'旋风！',
 t:['力量条会上下移动。当圆圈落在下一片荷叶上时点击！','跳得好！落在荷叶中心可获得完美 ✨','在空中抓住虫子、星星和泡泡来获得金币！','没跳上荷叶会失去一颗 ❤️，每得10分恢复一颗。玩得开心！']},
ko:{set:'설정',snd:'소리',mus:'음악',gfx:'그래픽',gq:['자동','높음','낮음'],on:'켬',off:'끔',normal:'일반',tut:'튜토리얼',skip:'건너뛰기',buy:'한 번 더 누르면 구매',by:'A PlayForge Studios game',lives:'생명',tornado:'토네이도!',cyclone:'회오리!',
 t:['게이지가 오르내려요. 고리가 다음 연잎에 닿을 때 탭하세요!','멋진 점프! 연잎 가운데에 착지하면 퍼펙트 ✨','공중의 벌레, 별, 비눗방울을 잡아 코인을 모으세요!','연잎을 놓치면 ❤️ 하나를 잃어요. 10점마다 하나 회복돼요. 즐겁게 놀아요!']},
it:{set:'Impostazioni',snd:'Suono',mus:'Musica',gfx:'Grafica',gq:['Auto','Alta','Bassa'],on:'SÌ',off:'NO',normal:'Normale',tut:'Tutorial',skip:'Salta',buy:'Tocca ancora per comprare',by:'A PlayForge Studios game',lives:'Vite',tornado:'Tornado!',cyclone:'Ciclone!',
 t:['La barra sale e scende. Tocca quando l’anello è sulla foglia successiva!','Bel salto! Atterra al centro della foglia per un Perfetto ✨','Prendi insetti, stelle e bolle in aria per guadagnare monete!','Mancare una foglia costa un ❤️. Ogni 10 punti ne recuperi uno. Divertiti!']},
ar:{set:'الإعدادات',snd:'الصوت',mus:'الموسيقى',gfx:'الرسومات',gq:['تلقائي','عالية','منخفضة'],on:'تشغيل',off:'إيقاف',normal:'عادي',tut:'الشرح',skip:'تخطٍّ',buy:'انقر مرة أخرى للشراء',by:'A PlayForge Studios game',lives:'الأرواح',tornado:'إعصار!',cyclone:'زوبعة!',
 t:['الشريط يرتفع وينخفض. انقر عندما تكون الحلقة على الورقة التالية!','قفزة رائعة! اهبط قرب منتصف الورقة لتحصل على مثالية ✨','اجمع الحشرات والنجوم والفقاعات في الهواء لتربح العملات!','تفويت الورقة يكلّفك ❤️. كل 10 نقاط تستعيد واحدة. استمتع!']},
ru:{set:'Настройки',snd:'Звук',mus:'Музыка',gfx:'Графика',gq:['Авто','Высокая','Низкая'],on:'ВКЛ',off:'ВЫКЛ',normal:'Обычный',tut:'Обучение',skip:'Пропустить',buy:'Нажми ещё раз, чтобы купить',by:'A PlayForge Studios game',lives:'Жизни',tornado:'Торнадо!',cyclone:'Вихрь!',
 t:['Шкала растёт и падает. Нажми, когда кольцо окажется на следующем листе!','Отличный прыжок! Приземлись в центр листа — будет Идеально ✨','Лови жуков, звёзды и пузыри в воздухе, чтобы получать монеты!','Промах мимо листа стоит ❤️. Каждые 10 очков одна возвращается. Удачи!']}
};
const NL=()=>NEW_L[S.lang]||NEW_L.en;

const FT_L={
 en:{tour:["💦 A fountain! Jump into the spray and it launches you far ahead.", "🍂 Withered leaf! Its bar empties fast, so leap off before it sinks.", "🧲 Glowing leaves give power-ups: magnet, lucky clover and slow-time.", "🐟 Later you'll meet drifting and shrinking leaves, snapping fish and gusts. Every 25 leaps the pond changes. Have fun!"],h:{wither:'🍂 Withered leaf! It sinks soon after you land. Leap off fast!',drift:'🌊 Drifting pad! The current carries it, so time your leap.',shrink:'🫧 Shrinking pad! It breathes in and out. Land when it is big.',fish:'🐟 Snapping fish! Watch the bubbles, then hop over when it dives.',wind:'🍃 Gust! The wind pushes your jump. Follow the leaves.',glily:'🪷 Golden lily! Land on it for bonus coins.'},
  ph:['Sunny Day','Cherry Blossom','Sunset','Starry Night','Sunrise','Gentle Rain','First Snow'],leaps:'{n} leaps!',
  alb:'Album',albT:'Pond Album',albS:'Spot pond friends while you play to unlock gifts.',cre:['Koi','Dragonfly','Butterfly','Firefly','Turtle','Dolphin','Snapping Fish','Golden Koi','Snow Owl'],
  how:['Score 10 points','Catch a dragonfly','Catch a butterfly','Catch a firefly at night','3 perfect landings in a row','Make a dolphin flip','See a snapping fish leap','Land on a golden lily','Reach First Snow'],
  newC:'New pond friend:',gift:'Gift',found:'found',
  stT:'Daily Streak',stS:'Come back every day. Day 7 gives a rare frog!',day:'Day',claim:'Claim',rare:'Rare frog',tmr:'See you tomorrow!',
  wk:'Weekly Pond',wkS:'The same pond for everyone this week. Reach {t} for a badge!',best:'Best',play:'Play',badge:'Badge earned!',badges:'Badges',
  ph2:'Photo',save:'Save photo',close:'Close',hold:'Tip: you can also right-click or long-press the photo.',lock:{streak:'Day 7 streak',album:'Complete album'}},
 hi:{tour:["💦 फव्वारा! इसकी फुहार में कूदो, यह तुम्हें बहुत दूर उछाल देगा।", "🍂 सूखा पत्ता! इसका बार जल्दी खत्म होता है, डूबने से पहले कूद जाओ।", "🧲 चमकते पत्ते पावर-अप देते हैं: चुंबक, लकी क्लोवर और धीमा समय।", "🐟 आगे बहते और सिकुड़ते पत्ते, चटपटी मछली और हवा के झोंके मिलेंगे। हर 25 छलांग पर तालाब बदलता है। मज़े करो!"],h:{wither:'🍂 सूखा पत्ता! उतरते ही डूबने लगता है। जल्दी कूदो!',drift:'🌊 बहता पत्ता! धारा इसे खिसकाती है, सही समय पर कूदो।',shrink:'🫧 सिकुड़ता पत्ता! बड़ा हो तब उतरो।',fish:'🐟 चटपटी मछली! बुलबुले देखो, डुबकी लगाए तब कूदो।',wind:'🍃 हवा का झोंका! हवा तुम्हारी छलांग धकेलती है।',glily:'🪷 सुनहरी लिली! इस पर उतरो, बोनस सिक्के पाओ।'},
  ph:['धूप का दिन','चेरी ब्लॉसम','सूर्यास्त','तारों भरी रात','सूर्योदय','हल्की बारिश','पहली बर्फ़'],leaps:'{n} छलांगें!',
  alb:'एल्बम',albT:'तालाब एल्बम',albS:'खेलते हुए तालाब के दोस्त खोजो और उपहार पाओ।',cre:['कोई मछली','ड्रैगनफ़्लाई','तितली','जुगनू','कछुआ','डॉल्फ़िन','चटपटी मछली','सुनहरी कोई','बर्फ़ीला उल्लू'],
  how:['10 अंक बनाओ','ड्रैगनफ़्लाई पकड़ो','तितली पकड़ो','रात में जुगनू पकड़ो','लगातार 3 परफ़ेक्ट','डॉल्फ़िन से कलाबाज़ी','चटपटी मछली देखो','सुनहरी लिली पर उतरो','पहली बर्फ़ तक पहुँचो'],
  newC:'नया दोस्त:',gift:'उपहार',found:'मिले',
  stT:'रोज़ाना स्ट्रीक',stS:'रोज़ आओ। 7वें दिन दुर्लभ मेंढक!',day:'दिन',claim:'लो',rare:'दुर्लभ मेंढक',tmr:'कल मिलते हैं!',
  wk:'साप्ताहिक तालाब',wkS:'इस हफ़्ते सबके लिए एक ही तालाब। बैज के लिए {t} बनाओ!',best:'सर्वश्रेष्ठ',play:'खेलो',badge:'बैज मिला!',badges:'बैज',
  ph2:'फ़ोटो',save:'फ़ोटो सेव करो',close:'बंद',hold:'टिप: फ़ोटो पर राइट-क्लिक या देर तक दबाकर भी सेव कर सकते हो।',lock:{streak:'7 दिन स्ट्रीक',album:'पूरा एल्बम'}},
 es:{tour:["💦 ¡Una fuente! Salta al chorro y te lanzará muy lejos.", "🍂 ¡Hoja marchita! Su barra baja rápido, salta antes de que se hunda.", "🧲 Las hojas brillantes dan poderes: imán, trébol de la suerte y tiempo lento.", "🐟 Luego verás hojas a la deriva y que encogen, peces saltarines y ráfagas. Cada 25 saltos cambia el estanque. ¡Diviértete!"],h:{wither:'🍂 ¡Hoja marchita! Se hunde poco después de aterrizar. ¡Salta rápido!',drift:'🌊 ¡Hoja a la deriva! La corriente la mueve.',shrink:'🫧 ¡Hoja que encoge! Aterriza cuando sea grande.',fish:'🐟 ¡Pez saltarín! Mira las burbujas y salta cuando se sumerja.',wind:'🍃 ¡Ráfaga! El viento empuja tu salto.',glily:'🪷 ¡Lirio dorado! Aterriza para monedas extra.'},
  ph:['Día soleado','Cerezos en flor','Atardecer','Noche estrellada','Amanecer','Lluvia suave','Primera nieve'],leaps:'¡{n} saltos!',
  alb:'Álbum',albT:'Álbum del estanque',albS:'Descubre amigos del estanque para ganar regalos.',cre:['Koi','Libélula','Mariposa','Luciérnaga','Tortuga','Delfín','Pez saltarín','Koi dorado','Búho nival'],
  how:['Haz 10 puntos','Atrapa una libélula','Atrapa una mariposa','Atrapa una luciérnaga de noche','3 perfectos seguidos','Haz saltar a un delfín','Ve saltar al pez','Aterriza en un lirio dorado','Llega a la primera nieve'],
  newC:'Nuevo amigo:',gift:'Regalo',found:'encontrados',
  stT:'Racha diaria',stS:'Vuelve cada día. ¡El día 7 da una rana rara!',day:'Día',claim:'Cobrar',rare:'Rana rara',tmr:'¡Hasta mañana!',
  wk:'Estanque semanal',wkS:'El mismo estanque para todos esta semana. ¡Llega a {t} para una insignia!',best:'Récord',play:'Jugar',badge:'¡Insignia ganada!',badges:'Insignias',
  ph2:'Foto',save:'Guardar foto',close:'Cerrar',hold:'Consejo: también puedes hacer clic derecho o mantener pulsada la foto.',lock:{streak:'Racha de 7 días',album:'Completa el álbum'}},
 fr:{tour:["💦 Une fontaine ! Saute dans le jet, elle t'envoie très loin.", "🍂 Feuille fanée ! Sa barre baisse vite, saute avant qu'elle coule.", "🧲 Les feuilles brillantes donnent des bonus : aimant, trèfle et ralenti.", "🐟 Plus tard : feuilles à la dérive ou qui rétrécissent, poissons sauteurs et rafales. Tous les 25 sauts la mare change. Amuse-toi !"],h:{wither:'🍂 Feuille fanée ! Elle coule peu après ton atterrissage. Saute vite !',drift:'🌊 Feuille à la dérive ! Le courant la déplace.',shrink:'🫧 Feuille qui rétrécit ! Atterris quand elle est grande.',fish:'🐟 Poisson sauteur ! Regarde les bulles, saute quand il plonge.',wind:'🍃 Rafale ! Le vent pousse ton saut.',glily:'🪷 Nénuphar doré ! Atterris dessus pour des pièces bonus.'},
  ph:['Journée ensoleillée','Cerisiers en fleurs','Coucher de soleil','Nuit étoilée','Lever du soleil','Pluie douce','Première neige'],leaps:'{n} sauts !',
  alb:'Album',albT:'Album de la mare',albS:'Repère les amis de la mare pour gagner des cadeaux.',cre:['Koï','Libellule','Papillon','Luciole','Tortue','Dauphin','Poisson sauteur','Koï doré','Harfang'],
  how:['Fais 10 points','Attrape une libellule','Attrape un papillon','Attrape une luciole la nuit','3 parfaits de suite','Fais sauter un dauphin','Vois le poisson sauter','Atterris sur un nénuphar doré','Atteins la première neige'],
  newC:'Nouvel ami :',gift:'Cadeau',found:'trouvés',
  stT:'Série quotidienne',stS:'Reviens chaque jour. Le jour 7 offre une grenouille rare !',day:'Jour',claim:'Prendre',rare:'Grenouille rare',tmr:'À demain !',
  wk:'Mare de la semaine',wkS:'La même mare pour tous cette semaine. Atteins {t} pour un badge !',best:'Record',play:'Jouer',badge:'Badge gagné !',badges:'Badges',
  ph2:'Photo',save:'Enregistrer',close:'Fermer',hold:'Astuce : clic droit ou appui long sur la photo.',lock:{streak:'Série de 7 jours',album:'Album complet'}},
 de:{tour:["💦 Ein Springbrunnen! Spring in die Fontäne und sie schleudert dich weit nach vorn.", "🍂 Welkes Blatt! Sein Balken leert sich schnell, spring weiter, bevor es sinkt.", "🧲 Leuchtende Blätter geben Boni: Magnet, Glücksklee und Zeitlupe.", "🐟 Später kommen treibende und schrumpfende Blätter, Schnappfische und Böen. Alle 25 Sprünge ändert sich der Teich. Viel Spaß!"],h:{wither:'🍂 Welkes Blatt! Es sinkt kurz nach der Landung. Schnell weiter!',drift:'🌊 Treibendes Blatt! Die Strömung bewegt es.',shrink:'🫧 Schrumpfendes Blatt! Lande, wenn es groß ist.',fish:'🐟 Schnappfisch! Achte auf die Blasen, spring, wenn er abtaucht.',wind:'🍃 Windböe! Der Wind schiebt deinen Sprung.',glily:'🪷 Goldene Lilie! Lande darauf für Bonusmünzen.'},
  ph:['Sonniger Tag','Kirschblüte','Sonnenuntergang','Sternennacht','Sonnenaufgang','Sanfter Regen','Erster Schnee'],leaps:'{n} Sprünge!',
  alb:'Album',albT:'Teich-Album',albS:'Entdecke Teichfreunde und schalte Geschenke frei.',cre:['Koi','Libelle','Schmetterling','Glühwürmchen','Schildkröte','Delfin','Schnappfisch','Goldkoi','Schneeeule'],
  how:['10 Punkte','Fang eine Libelle','Fang einen Schmetterling','Fang nachts ein Glühwürmchen','3 Perfekte in Folge','Lass einen Delfin springen','Sieh den Schnappfisch springen','Lande auf einer goldenen Lilie','Erreiche den ersten Schnee'],
  newC:'Neuer Freund:',gift:'Geschenk',found:'gefunden',
  stT:'Tägliche Serie',stS:'Komm jeden Tag. Tag 7 bringt einen seltenen Frosch!',day:'Tag',claim:'Holen',rare:'Seltener Frosch',tmr:'Bis morgen!',
  wk:'Wochenteich',wkS:'Diese Woche für alle derselbe Teich. Erreiche {t} für ein Abzeichen!',best:'Rekord',play:'Spielen',badge:'Abzeichen erhalten!',badges:'Abzeichen',
  ph2:'Foto',save:'Foto speichern',close:'Schließen',hold:'Tipp: Rechtsklick oder lange auf das Foto drücken.',lock:{streak:'7-Tage-Serie',album:'Album komplett'}},
 pt:{tour:["💦 Uma fonte! Pule no jato e ela te lança bem longe.", "🍂 Folha murcha! A barra acaba rápido, pule antes que afunde.", "🧲 Folhas brilhantes dão poderes: ímã, trevo da sorte e câmera lenta.", "🐟 Depois virão folhas à deriva e que encolhem, peixes saltadores e rajadas. A cada 25 pulos a lagoa muda. Divirta-se!"],h:{wither:'🍂 Folha murcha! Afunda logo depois de pousar. Pule rápido!',drift:'🌊 Folha à deriva! A correnteza a move.',shrink:'🫧 Folha que encolhe! Pouse quando estiver grande.',fish:'🐟 Peixe saltador! Veja as bolhas e pule quando ele mergulhar.',wind:'🍃 Rajada! O vento empurra seu pulo.',glily:'🪷 Lírio dourado! Pouse nele para moedas extras.'},
  ph:['Dia de sol','Cerejeiras','Pôr do sol','Noite estrelada','Nascer do sol','Chuva leve','Primeira neve'],leaps:'{n} pulos!',
  alb:'Álbum',albT:'Álbum da lagoa',albS:'Encontre amigos da lagoa para ganhar presentes.',cre:['Koi','Libélula','Borboleta','Vaga-lume','Tartaruga','Golfinho','Peixe saltador','Koi dourado','Coruja-das-neves'],
  how:['Faça 10 pontos','Pegue uma libélula','Pegue uma borboleta','Pegue um vaga-lume à noite','3 perfeitos seguidos','Faça um golfinho pular','Veja o peixe saltar','Pouse num lírio dourado','Chegue à primeira neve'],
  newC:'Novo amigo:',gift:'Presente',found:'encontrados',
  stT:'Sequência diária',stS:'Volte todo dia. O dia 7 dá um sapo raro!',day:'Dia',claim:'Pegar',rare:'Sapo raro',tmr:'Até amanhã!',
  wk:'Lagoa semanal',wkS:'A mesma lagoa para todos esta semana. Chegue a {t} para um emblema!',best:'Recorde',play:'Jogar',badge:'Emblema ganho!',badges:'Emblemas',
  ph2:'Foto',save:'Salvar foto',close:'Fechar',hold:'Dica: clique com o botão direito ou segure a foto.',lock:{streak:'Sequência de 7 dias',album:'Álbum completo'}},
 it:{tour:["💦 Una fontana! Salta nel getto e ti lancia lontanissimo.", "🍂 Foglia appassita! La barra cala in fretta, salta prima che affondi.", "🧲 Le foglie luminose danno poteri: calamita, quadrifoglio e rallentatore.", "🐟 Più avanti: foglie alla deriva e che si restringono, pesci saltatori e raffiche. Ogni 25 salti lo stagno cambia. Divertiti!"],h:{wither:'🍂 Foglia appassita! Affonda poco dopo l\'atterraggio. Salta via!',drift:'🌊 Foglia alla deriva! La corrente la sposta.',shrink:'🫧 Foglia che si restringe! Atterra quando è grande.',fish:'🐟 Pesce saltatore! Guarda le bolle e salta quando si immerge.',wind:'🍃 Raffica! Il vento spinge il salto.',glily:'🪷 Ninfea dorata! Atterraci per monete bonus.'},
  ph:['Giornata di sole','Ciliegi in fiore','Tramonto','Notte stellata','Alba','Pioggia leggera','Prima neve'],leaps:'{n} salti!',
  alb:'Album',albT:'Album dello stagno',albS:'Trova gli amici dello stagno per sbloccare regali.',cre:['Koi','Libellula','Farfalla','Lucciola','Tartaruga','Delfino','Pesce saltatore','Koi dorata','Civetta delle nevi'],
  how:['Fai 10 punti','Prendi una libellula','Prendi una farfalla','Prendi una lucciola di notte','3 perfetti di fila','Fai saltare un delfino','Vedi il pesce saltare','Atterra su una ninfea dorata','Arriva alla prima neve'],
  newC:'Nuovo amico:',gift:'Regalo',found:'trovati',
  stT:'Serie giornaliera',stS:'Torna ogni giorno. Il giorno 7 dà una rana rara!',day:'Giorno',claim:'Prendi',rare:'Rana rara',tmr:'A domani!',
  wk:'Stagno settimanale',wkS:'Lo stesso stagno per tutti questa settimana. Arriva a {t} per un distintivo!',best:'Record',play:'Gioca',badge:'Distintivo ottenuto!',badges:'Distintivi',
  ph2:'Foto',save:'Salva foto',close:'Chiudi',hold:'Suggerimento: clic destro o tieni premuta la foto.',lock:{streak:'Serie di 7 giorni',album:'Album completo'}},
 ru:{tour:["💦 Фонтан! Прыгни в струю, и он забросит тебя далеко вперёд.", "🍂 Увядший лист! Полоска быстро тает, прыгай, пока он не утонул.", "🧲 Светящиеся листья дают бонусы: магнит, клевер удачи и замедление.", "🐟 Дальше будут плавучие и сжимающиеся листья, рыбы-кусаки и порывы ветра. Каждые 25 прыжков пруд меняется. Удачи!"],h:{wither:'🍂 Увядший лист! Тонет вскоре после приземления. Прыгай скорее!',drift:'🌊 Плавучий лист! Его несёт течение.',shrink:'🫧 Сжимающийся лист! Прыгай, когда он большой.',fish:'🐟 Рыба-кусака! Следи за пузырями и прыгай, когда она нырнёт.',wind:'🍃 Порыв ветра! Ветер толкает прыжок.',glily:'🪷 Золотая лилия! Приземлись за бонусными монетами.'},
  ph:['Солнечный день','Цветение сакуры','Закат','Звёздная ночь','Рассвет','Тихий дождь','Первый снег'],leaps:'{n} прыжков!',
  alb:'Альбом',albT:'Альбом пруда',albS:'Находи друзей пруда и открывай подарки.',cre:['Кои','Стрекоза','Бабочка','Светлячок','Черепаха','Дельфин','Рыба-кусака','Золотой кои','Полярная сова'],
  how:['Набери 10 очков','Поймай стрекозу','Поймай бабочку','Поймай светлячка ночью','3 идеальных подряд','Заставь дельфина прыгнуть','Увидь прыжок рыбы','Приземлись на золотую лилию','Дойди до первого снега'],
  newC:'Новый друг:',gift:'Подарок',found:'найдено',
  stT:'Ежедневная серия',stS:'Заходи каждый день. На 7-й день редкая лягушка!',day:'День',claim:'Забрать',rare:'Редкая лягушка',tmr:'До завтра!',
  wk:'Пруд недели',wkS:'Один пруд для всех на этой неделе. Набери {t} для значка!',best:'Рекорд',play:'Играть',badge:'Значок получен!',badges:'Значки',
  ph2:'Фото',save:'Сохранить фото',close:'Закрыть',hold:'Совет: можно нажать правой кнопкой или удерживать фото.',lock:{streak:'Серия 7 дней',album:'Полный альбом'}},
 ja:{tour:["💦 噴水だ！しぶきに飛び込むと、ずっと先まで飛ばしてくれるよ。", "🍂 しおれた葉！バーがすぐ減るから、沈む前に跳ぼう。", "🧲 光る葉はパワーアップ：マグネット、四つ葉、スロー。", "🐟 この先は流れる葉、縮む葉、パクパク魚、突風が登場。25ジャンプごとに池が変わるよ。楽しんでね！"],h:{wither:'🍂 しおれた葉！着地するとすぐ沈むよ。急いで跳ぼう！',drift:'🌊 流れる葉！水の流れで動くよ。',shrink:'🫧 縮む葉！大きい時に着地しよう。',fish:'🐟 パクパク魚！泡を見て、潜ったら跳ぼう。',wind:'🍃 突風！風がジャンプを押すよ。',glily:'🪷 金のスイレン！着地でボーナスコイン。'},
  ph:['晴れの日','桜','夕焼け','星空の夜','朝焼け','やさしい雨','初雪'],leaps:'{n}ジャンプ！',
  alb:'図鑑',albT:'池の図鑑',albS:'池の仲間を見つけてプレゼントをもらおう。',cre:['コイ','トンボ','チョウ','ホタル','カメ','イルカ','パクパク魚','金のコイ','シロフクロウ'],
  how:['10点取る','トンボをつかまえる','チョウをつかまえる','夜にホタルをつかまえる','パーフェクト3連続','イルカをジャンプさせる','魚のジャンプを見る','金のスイレンに着地','初雪までたどり着く'],
  newC:'新しい仲間：',gift:'プレゼント',found:'発見',
  stT:'ログインボーナス',stS:'毎日来てね。7日目はレアなカエル！',day:'日目',claim:'受け取る',rare:'レアなカエル',tmr:'また明日！',
  wk:'週替わりの池',wkS:'今週はみんな同じ池。{t}点でバッジ！',best:'ベスト',play:'プレイ',badge:'バッジ獲得！',badges:'バッジ',
  ph2:'写真',save:'写真を保存',close:'閉じる',hold:'ヒント：写真を右クリックか長押しでも保存できます。',lock:{streak:'7日連続',album:'図鑑コンプリート'}},
 zh:{tour:["💦 喷泉！跳进水柱，它会把你弹得很远。", "🍂 枯叶！它的进度条很快耗尽，沉下去之前快跳。", "🧲 发光的叶子有道具：磁铁、幸运草和慢动作。", "🐟 之后会遇到漂流叶、缩小叶、跳跳鱼和阵风。每25次跳跃池塘都会变化。玩得开心！"],h:{wither:'🍂 枯叶！落上去后很快会下沉，快跳！',drift:'🌊 漂流叶！水流会推动它。',shrink:'🫧 缩小叶！趁它变大时落下。',fish:'🐟 跳跳鱼！看气泡，等它潜下去再跳。',wind:'🍃 阵风！风会推动你的跳跃。',glily:'🪷 金色睡莲！落上去得额外金币。'},
  ph:['晴天','樱花','日落','星空之夜','日出','细雨','初雪'],leaps:'{n} 次跳跃！',
  alb:'图鉴',albT:'池塘图鉴',albS:'游戏中发现池塘伙伴，解锁礼物。',cre:['锦鲤','蜻蜓','蝴蝶','萤火虫','乌龟','海豚','跳跳鱼','金锦鲤','雪鸮'],
  how:['得到10分','抓到蜻蜓','抓到蝴蝶','夜晚抓到萤火虫','连续3次完美','让海豚翻跳','看到跳跳鱼跃起','落在金色睡莲上','到达初雪'],
  newC:'新伙伴：',gift:'礼物',found:'已发现',
  stT:'每日签到',stS:'每天回来！第7天送稀有青蛙！',day:'第',claim:'领取',rare:'稀有青蛙',tmr:'明天见！',
  wk:'每周池塘',wkS:'本周所有人同一个池塘。达到{t}分获得徽章！',best:'最佳',play:'开始',badge:'获得徽章！',badges:'徽章',
  ph2:'拍照',save:'保存照片',close:'关闭',hold:'提示：也可以右键或长按照片保存。',lock:{streak:'连续7天',album:'集齐图鉴'}},
 ko:{tour:["💦 분수다! 물보라에 뛰어들면 멀리 날려 줘요.", "🍂 시든 잎! 바가 빨리 줄어드니 가라앉기 전에 뛰어요.", "🧲 빛나는 잎은 파워업: 자석, 행운 클로버, 슬로우.", "🐟 앞으로 떠다니는 잎, 줄어드는 잎, 덥석 물고기, 돌풍이 나와요. 25번 점프마다 연못이 바뀌어요. 즐겁게 놀아요!"],h:{wither:'🍂 시든 잎! 착지하면 곧 가라앉아요. 빨리 뛰어요!',drift:'🌊 떠다니는 잎! 물살에 움직여요.',shrink:'🫧 줄어드는 잎! 클 때 착지하세요.',fish:'🐟 덥석 물고기! 거품을 보고 잠수할 때 뛰어요.',wind:'🍃 돌풍! 바람이 점프를 밀어요.',glily:'🪷 황금 연꽃잎! 착지하면 보너스 코인.'},
  ph:['맑은 날','벚꽃','노을','별이 빛나는 밤','해돋이','보슬비','첫눈'],leaps:'{n}번 점프!',
  alb:'도감',albT:'연못 도감',albS:'연못 친구를 찾아 선물을 받으세요.',cre:['비단잉어','잠자리','나비','반딧불이','거북이','돌고래','덥석 물고기','황금 잉어','흰올빼미'],
  how:['10점 달성','잠자리 잡기','나비 잡기','밤에 반딧불이 잡기','퍼펙트 3연속','돌고래 점프시키기','물고기 점프 보기','황금 연꽃잎에 착지','첫눈까지 가기'],
  newC:'새 친구:',gift:'선물',found:'발견',
  stT:'출석 보상',stS:'매일 오세요. 7일째엔 희귀 개구리!',day:'일',claim:'받기',rare:'희귀 개구리',tmr:'내일 만나요!',
  wk:'주간 연못',wkS:'이번 주는 모두 같은 연못. {t}점이면 배지!',best:'최고',play:'플레이',badge:'배지 획득!',badges:'배지',
  ph2:'사진',save:'사진 저장',close:'닫기',hold:'팁: 사진을 우클릭하거나 길게 눌러도 저장돼요.',lock:{streak:'7일 연속',album:'도감 완성'}},
 ar:{tour:["💦 نافورة! اقفز في رذاذها لتقذفك بعيدًا إلى الأمام.", "🍂 ورقة ذابلة! شريطها ينفد بسرعة، فاقفز قبل أن تغرق.", "🧲 الأوراق المتوهجة تمنح قوى: مغناطيس وبرسيم الحظ وإبطاء الوقت.", "🐟 لاحقًا ستقابل أوراقًا طافية ومنكمشة وأسماكًا قافزة وهبات ريح. كل 25 قفزة تتغير البركة. استمتع!"],h:{wither:'🍂 ورقة ذابلة! تغرق بعد هبوطك بقليل. اقفز بسرعة!',drift:'🌊 ورقة طافية! التيار يحركها.',shrink:'🫧 ورقة تنكمش! اهبط عندما تكبر.',fish:'🐟 سمكة قافزة! راقب الفقاعات واقفز عندما تغوص.',wind:'🍃 هبة ريح! الريح تدفع قفزتك.',glily:'🪷 زنبقة ذهبية! اهبط عليها لعملات إضافية.'},
  ph:['يوم مشمس','أزهار الكرز','الغروب','ليلة مرصعة بالنجوم','الشروق','مطر خفيف','أول ثلج'],leaps:'{n} قفزة!',
  alb:'الألبوم',albT:'ألبوم البركة',albS:'اكتشف أصدقاء البركة لتفتح الهدايا.',cre:['كوي','يعسوب','فراشة','يراعة','سلحفاة','دلفين','سمكة قافزة','كوي ذهبي','بومة الثلج'],
  how:['اجمع 10 نقاط','امسك يعسوبًا','امسك فراشة','امسك يراعة ليلًا','3 هبوطات مثالية متتالية','اجعل دلفينًا يقفز','شاهد السمكة تقفز','اهبط على زنبقة ذهبية','اوصل إلى أول ثلج'],
  newC:'صديق جديد:',gift:'هدية',found:'تم العثور',
  stT:'السلسلة اليومية',stS:'عد كل يوم. اليوم 7 يمنح ضفدعًا نادرًا!',day:'يوم',claim:'استلم',rare:'ضفدع نادر',tmr:'نراك غدًا!',
  wk:'بركة الأسبوع',wkS:'نفس البركة للجميع هذا الأسبوع. اوصل إلى {t} لتنال شارة!',best:'الأفضل',play:'العب',badge:'حصلت على شارة!',badges:'الشارات',
  ph2:'صورة',save:'احفظ الصورة',close:'إغلاق',hold:'نصيحة: يمكنك أيضًا النقر بزر الفأرة الأيمن أو الضغط المطوّل على الصورة.',lock:{streak:'سلسلة 7 أيام',album:'أكمل الألبوم'}}
};
const FTL=()=>FT_L[S.lang]||FT_L.en;
const L=()=>LANGS[S.lang]||LANGS.en;
const EXTRA_L={
 en:{title:'Lotus Leap',tabs:['Frogs','Ponds','Trails','Badges'],golden:'🌟 Golden x2!',shield:'Bubble Shield!',saved:'Bubble Saved!',ach:[['Pond Explorer','Reach score 10 in a run'],['Zen Master (5x)','5 Perfect jumps in a row'],['Night Hopper','Land a hop at Twilight'],['Bug Catcher (5)','Catch 5 mid-air bugs'],['Coin Hoarder (100)','Hold 100+ coins at once'],['Dolphin Friend','Trigger 5 dolphin flips'],['Long Jumper','Skip 2+ pads in a leap'],['Rocket Frog','Ride a fountain 18+ pads']]},
 hi:{title:'कमल छलांग',tabs:['मेंढक','तालाब','ट्रेल','बैज'],golden:'🌟 सुनहरा x2!',shield:'बबल शील्ड!',saved:'बबल ने बचाया!',ach:[['तालाब खोजकर्ता','एक बार में 10 स्कोर करें'],['ज़ेन मास्टर (5x)','लगातार 5 परफेक्ट छलांग'],['रात्रि छलांग','संध्या में छलांग लगाएं'],['कीट पकड़ने वाला (5)','हवा में 5 कीट पकड़ें'],['सिक्का संग्रह (100)','100+ सिक्के जमा करें'],['डॉल्फ़िन मित्र','5 डॉल्फ़िन फ्लिप कराएं'],['लंबी छलांग','एक छलांग में 2+ पैड पार करें'],['रॉकेट मेंढक','फव्वारे से 18+ पैड उड़ें']]},
 es:{title:'Salto de Loto',tabs:['Ranas','Estanques','Estelas','Logros'],golden:'🌟 ¡Dorado x2!',shield:'¡Escudo Burbuja!',saved:'¡Burbuja Salvadora!',ach:[['Explorador','Alcanza 10 puntos'],['Maestro Zen (5x)','5 saltos perfectos seguidos'],['Saltador Nocturno','Salta en el Crepúsculo'],['Cazabichos (5)','Atrapa 5 insectos'],['Coleccionista (100)','Ten 100+ monedas'],['Amigo Delfín','Logra 5 saltos de delfín'],['Saltador Largo','Salta 2+ hojas de una vez'],['Rana Cohete','Vuela 18+ hojas en fuente']]},
 fr:{title:'Saut du Lotus',tabs:['Grenouilles','Étangs','Traînées','Badges'],golden:'🌟 Doré x2 !',shield:'Bouclier Bulle !',saved:'Sauvé par la Bulle !',ach:[['Explorateur','Atteins 10 points'],['Maître Zen (5x)','5 sauts parfaits de suite'],['Sauteur de Nuit','Saute au Crépuscule'],['Chasseur (5)','Attrape 5 insectes'],['Riche (100)','Possède 100+ pièces'],['Ami Dauphin','Déclenche 5 sauts de dauphin'],['Grand Sauteur','Saute 2+ nénuphars d\'un coup'],['Grenouille Fusée','Vole 18+ nénuphars en fontaine']]},
 ja:{title:'ロータス・リープ',tabs:['カエル','池','トレイル','バッジ'],golden:'🌟 ゴールデン x2!',shield:'バブルシールド！',saved:'バブルでセーフ！',ach:[['池の探検家','スコア10を達成'],['禅マスター (5x)','5連続パーフェクト'],['ナイトホッパー','トワイライトで着地'],['虫取り名人 (5)','空中で5匹キャッチ'],['コイン長者 (100)','100コイン以上所持'],['イルカの友達','イルカのジャンプを5回'],['ロングジャンパー','一度に2枚以上スキップ'],['ロケットガエル','噴水で18枚以上ジャンプ']]},
 de:{title:'Lotussprung',tabs:['Frösche','Teiche','Spuren','Abzeichen'],golden:'🌟 Gold x2!',shield:'Blasenschild!',saved:'Blase gerettet!',ach:[['Teich-Entdecker','Erreiche 10 Punkte'],['Zen-Meister (5x)','5 Perfekte in Folge'],['Nachthüpfer','Springe in der Dämmerung'],['Käferfänger (5)','Fange 5 Insekten'],['Münzsammler (100)','Besitze 100+ Münzen'],['Delfinfreund','Löse 5 Delfinsprünge aus'],['Weitspringer','Überspringe 2+ Blätter'],['Raketenfrosch','Fliege 18+ Blätter mit Fontäne']]},
 pt:{title:'Salto de Lótus',tabs:['Sapos','Lagoas','Rastros','Medalhas'],golden:'🌟 Dourado x2!',shield:'Escudo Bolha!',saved:'Bolha Salvou!',ach:[['Explorador','Alcance 10 pontos'],['Mestre Zen (5x)','5 saltos perfeitos seguidos'],['Saltador Noturno','Pule no Crepúsculo'],['Caça-insetos (5)','Pegue 5 insetos'],['Colecionador (100)','Tenha 100+ moedas'],['Amigo Golfinho','Ative 5 saltos de golfinho'],['Saltador Longo','Pule 2+ folhas de uma vez'],['Sapo Foguete','Voe 18+ folhas na fonte']]},
 zh:{title:'荷塘跳跃',tabs:['青蛙','池塘','拖尾','徽章'],golden:'🌟 金叶 x2!',shield:'泡泡护盾！',saved:'泡泡救了你！',ach:[['池塘探险家','单局达到10分'],['禅意大师 (5x)','连续5次完美跳跃'],['夜行跳跳','在暮色中跳跃'],['捕虫达人 (5)','空中捕捉5只虫子'],['金币大亨 (100)','拥有100+金币'],['海豚之友','触发5次海豚跃起'],['跳远健将','一跃跳过2+片荷叶'],['火箭青蛙','借喷泉飞越18+片荷叶']]},
 ko:{title:'연꽃 점프',tabs:['개구리','연못','트레일','배지'],golden:'🌟 골든 x2!',shield:'버블 쉴드!',saved:'버블 세이브!',ach:[['연못 탐험가','한 판에 10점 달성'],['젠 마스터 (5x)','5연속 퍼펙트 점프'],['나이트 호퍼','황혼에서 점프 착지'],['벌레 잡기 (5)','공중에서 벌레 5마리'],['코인 부자 (100)','코인 100개 이상 보유'],['돌고래 친구','돌고래 점프 5회 발동'],['멀리뛰기','한 번에 2장 이상 건너뛰기'],['로켓 개구리','분수로 18장 이상 점프']]},
 it:{title:'Salto del Loto',tabs:['Rane','Stagni','Scie','Medaglie'],golden:'🌟 Oro x2!',shield:'Scudo Bolla!',saved:'Salvato dalla Bolla!',ach:[['Esploratore','Raggiungi 10 punti'],['Maestro Zen (5x)','5 salti perfetti di fila'],['Salto Notturno','Salta al Crepuscolo'],['Cacciatore (5)','Prendi 5 insetti'],['Collezionista (100)','Possiedi 100+ monete'],['Amico Delfino','Attiva 5 salti di delfino'],['Salto Lungo','Salta 2+ foglie insieme'],['Rana Razzo','Vola 18+ foglie con fontana']]},
 ar:{title:'قفزة اللوتس',tabs:['الضفادع','البرك','الأثر','الأوسمة'],golden:'🌟 ذهبي x2!',shield:'درع الفقاعة!',saved:'أنقذتك الفقاعة!',ach:[['مستكشف البركة','احصل على 10 نقاط'],['معلم الزن (5x)','5 قفزات مثالية متتالية'],['قافز الليل','اقفز في الغسق'],['صائد الحشرات (5)','اصطد 5 حشرات'],['جامع العملات (100)','امتلك 100+ عملة'],['صديق الدلفين','فعّل 5 قفزات دلفين'],['قافز بعيد','تخطَّ ورقتين في قفزة'],['ضفدع الصاروخ','طر 18+ ورقة بالنافورة']]},
 ru:{title:'Прыжок Лотоса',tabs:['Лягушки','Пруды','Следы','Значки'],golden:'🌟 Золотой x2!',shield:'Пузырь-щит!',saved:'Пузырь спас!',ach:[['Исследователь','Набери 10 очков'],['Дзен-мастер (5x)','5 идеальных подряд'],['Ночной прыгун','Прыгни в сумерках'],['Ловец (5)','Поймай 5 жуков в воздухе'],['Богач (100)','Накопи 100+ монет'],['Друг дельфина','Вызови 5 прыжков дельфина'],['Прыгун в длину','Перепрыгни 2+ листа сразу'],['Лягушка-ракета','Пролети 18+ листов на фонтане']]}
};
const LE=()=>EXTRA_L[S.lang]||EXTRA_L.en;
const SKIP_UI={
 en:{pads:'Pads',perf:'Perfects',bestSkip:'Best skip',padsW:'pads',fountain:'Fountain!'},
 hi:{pads:'पैड',perf:'परफेक्ट',bestSkip:'सर्वश्रेष्ठ छलांग',padsW:'पैड',fountain:'फव्वारा!'},
 es:{pads:'Hojas',perf:'Perfectos',bestSkip:'Mejor salto',padsW:'hojas',fountain:'¡Fuente!'},
 fr:{pads:'Nénuphars',perf:'Parfaits',bestSkip:'Meilleur saut',padsW:'nénuphars',fountain:'Fontaine !'},
 ja:{pads:'ハス',perf:'パーフェクト',bestSkip:'最大スキップ',padsW:'枚',fountain:'噴水！'},
 de:{pads:'Blätter',perf:'Perfekt',bestSkip:'Bester Sprung',padsW:'Blätter',fountain:'Fontäne!'},
 pt:{pads:'Folhas',perf:'Perfeitos',bestSkip:'Melhor salto',padsW:'folhas',fountain:'Fonte!'},
 zh:{pads:'荷叶',perf:'完美',bestSkip:'最大连跳',padsW:'片',fountain:'喷泉！'},
 ko:{pads:'연잎',perf:'퍼펙트',bestSkip:'최대 점프',padsW:'장',fountain:'분수!'},
 it:{pads:'Foglie',perf:'Perfetti',bestSkip:'Miglior salto',padsW:'foglie',fountain:'Fontana!'},
 ar:{pads:'أوراق',perf:'مثالية',bestSkip:'أفضل قفزة',padsW:'أوراق',fountain:'نافورة!'},
 ru:{pads:'Листья',perf:'Идеально',bestSkip:'Лучший прыжок',padsW:'лист.',fountain:'Фонтан!'}
};
const SU=()=>SKIP_UI[S.lang]||SKIP_UI.en;
const DM_L={
 en:{fever:'🔥 FEVER x2!',dm:'Daily Missions',m:['Catch 2 bugs','Score 15 in a run','Land 3 Perfects'],chest:'🎁 Daily Missions +60!'},
 hi:{fever:'🔥 फीवर x2!',dm:'दैनिक मिशन',m:['2 कीट पकड़ें','15 स्कोर करें','3 परफेक्ट छलांग'],chest:'🎁 दैनिक मिशन +60!'},
 es:{fever:'🔥 ¡FIEBRE x2!',dm:'Misiones Diarias',m:['Atrapa 2 insectos','Logra 15 puntos','3 saltos perfectos'],chest:'🎁 ¡Misiones +60!'},
 fr:{fever:'🔥 FIÈVRE x2 !',dm:'Missions du Jour',m:['Attrape 2 insectes','Atteins 15 points','3 sauts parfaits'],chest:'🎁 Missions +60 !'},
 ja:{fever:'🔥 フィーバー x2!',dm:'デイリーミッション',m:['虫を2匹キャッチ','スコア15達成','パーフェクト3回'],chest:'🎁 ミッション +60!'},
 de:{fever:'🔥 FIEBER x2!',dm:'Tagesmissionen',m:['Fange 2 Insekten','Erreiche 15 Punkte','3 Perfekte Sprünge'],chest:'🎁 Missionen +60!'},
 pt:{fever:'🔥 FEBRE x2!',dm:'Missões Diárias',m:['Pegue 2 insetos','Faça 15 pontos','3 saltos perfeitos'],chest:'🎁 Missões +60!'},
 zh:{fever:'🔥 狂热 x2!',dm:'每日任务',m:['捕捉2只虫子','单局达到15分','3次完美跳跃'],chest:'🎁 每日任务 +60!'},
 ko:{fever:'🔥 피버 x2!',dm:'일일 미션',m:['벌레 2마리 잡기','15점 달성','퍼펙트 3회'],chest:'🎁 일일 미션 +60!'},
 it:{fever:'🔥 FEBBRE x2!',dm:'Missioni del Giorno',m:['Prendi 2 insetti','Fai 15 punti','3 salti perfetti'],chest:'🎁 Missioni +60!'},
 ar:{fever:'🔥 حمى x2!',dm:'المهام اليومية',m:['اصطد حشرتين','احصل على 15 نقطة','3 قفزات مثالية'],chest:'🎁 المهام +60!'},
 ru:{fever:'🔥 ЛИХОРАДКА x2!',dm:'Дневные миссии',m:['Поймай 2 жуков','Набери 15 очков','3 идеальных прыжка'],chest:'🎁 Миссии +60!'}
};
const LD=()=>DM_L[S.lang]||DM_L.en;
const GUIDE_L={
 en:{t:'Pond Guide',ok:'Got it!',items:[['🍃 → ←','Gentle Breeze','Appears in Rain, Petals, or at score 5+. Gently nudges your jump (shown in the dotted arc).'],['🌟','Gold Leaf','Awards 2x points and coins.'],['❄️','Bubble Leaf','Shields you from 1 water splash.'],['🏮','Best Lantern','Marks your previous best-run leaf.'],['🔥','Fever (5x Perfect)','Golden glow and 2x coins.'],['🐞','Bugs & Bubbles','Mid-air bugs (+3) or tap/leap bubbles (+4).']]},
 hi:{t:'तालाब गाइड',ok:'समझ गया!',items:[['🍃 → ←','हल्की हवा','बारिश, पंखुड़ियों या 5+ स्कोर पर दिखती है। छलांग को हल्का मोड़ती है (बिंदु-रेखा में दिखता है)।'],['🌟','सुनहरा पत्ता','2x अंक और सिक्के मिलते हैं।'],['❄️','बबल पत्ता','1 बार पानी में गिरने से बचाता है।'],['🏮','सर्वश्रेष्ठ लालटेन','आपके पिछले सर्वश्रेष्ठ पत्ते को दिखाती है।'],['🔥','फीवर (5x परफेक्ट)','सुनहरी चमक और 2x सिक्के।'],['🐞','कीट और बुलबुले','हवा में कीट (+3) या बुलबुले (+4)।']]},
 es:{t:'Guía del Estanque',ok:'¡Entendido!',items:[['🍃 → ←','Brisa Suave','Aparece con Lluvia, Pétalos o 5+ puntos. Empuja un poco tu salto (incluido en el arco).'],['🌟','Hoja Dorada','Da el doble de puntos y monedas.'],['❄️','Hoja Burbuja','Te protege de 1 caída al agua.'],['🏮','Farol Récord','Marca la hoja de tu mejor racha.'],['🔥','Fiebre (5x Perfecto)','Brillo dorado y monedas x2.'],['🐞','Insectos y Burbujas','Insectos (+3) o burbujas (+4).']]},
 fr:{t:'Guide de l’Étang',ok:'Compris !',items:[['🍃 → ←','Brise Douce','Apparaît sous la Pluie, les Pétales ou dès 5 pts. Décale légèrement le saut (visible sur l’arc).'],['🌟','Feuille Dorée','Double les points et les pièces.'],['❄️','Feuille Bulle','Protège contre 1 chute dans l’eau.'],['🏮','Lanterne Record','Marque la feuille de ton meilleur score.'],['🔥','Fièvre (5x Parfait)','Lueur dorée et pièces x2.'],['🐞','Insectes & Bulles','Insectes (+3) ou bulles (+4).']]},
 ja:{t:'池ガイド',ok:'わかった！',items:[['🍃 → ←','そよ風','雨・花びら・スコア5以上で出現。ジャンプを少し押し流します（点線に表示）。'],['🌟','金の葉','ポイントとコインが2倍！'],['❄️','バブルの葉','1回だけ落水を防ぎます。'],['🏮','ベスト灯籠','自己ベストの葉を示します。'],['🔥','フィーバー (5連続)','黄金のオーラ＆コイン2倍！'],['🐞','虫とバブル','空中の虫 (+3) やバブル (+4)。']]},
 de:{t:'Teich-Guide',ok:'Verstanden!',items:[['🍃 → ←','Sanfte Brise','Erscheint bei Regen, Blüten oder ab 5 Punkten. Lenkt den Sprung leicht ab (im Bogen sichtbar).'],['🌟','Goldblatt','Doppelte Punkte und Münzen.'],['❄️','Blasenblatt','Schützt vor 1 Wasser-Platscher.'],['🏮','Rekord-Laterne','Markiert das Blatt deines Rekords.'],['🔥','Fieber (5x Perfekt)','Goldener Schein & 2x Münzen.'],['🐞','Käfer & Blasen','Käfer (+3) oder Blasen (+4).']]},
 pt:{t:'Guia da Lagoa',ok:'Entendi!',items:[['🍃 → ←','Brisa Suave','Aparece na Chuva, Pétalas ou com 5+ pontos. Desvia de leve o salto (visível no arco).'],['🌟','Folha Dourada','Dobra os pontos e moedas.'],['❄️','Folha Bolha','Protege contra 1 queda na água.'],['🏮','Lanterna Recorde','Marca a folha do seu melhor recorde.'],['🔥','Febre (5x Perfeito)','Brilho dourado e moedas x2.'],['🐞','Insetos e Bolhas','Insetos (+3) ou bolhas (+4).']]},
 zh:{t:'池塘指南',ok:'知道了！',items:[['🍃 → ←','微风','在雨天、花瓣或5分以上出现，轻推跳跃方向（虚线已包含）。'],['🌟','金叶','双倍得分与金币。'],['❄️','泡泡叶','抵挡1次落水。'],['🏮','最佳灯笼','标记你最高纪录的那片荷叶。'],['🔥','狂热 (5连完美)','金色光环与双倍金币。'],['🐞','虫子与泡泡','空中捕虫 (+3) 或泡泡 (+4)。']]},
 ko:{t:'연못 가이드',ok:'알겠어요!',items:[['🍃 → ←','산들바람','비, 꽃잎 또는 5점 이상에서 등장. 점프를 살짝 밀어줍니다 (점선에 표시).'],['🌟','황금 잎','점수와 코인 2배!'],['❄️','버블 잎','물 빠짐 1회 방어.'],['🏮','최고 등불','이전 최고 기록 잎을 표시합니다.'],['🔥','피버 (5연속 퍼펙트)','황금 빛과 코인 2배!'],['🐞','벌레와 버블','공중 벌레 (+3) 또는 버블 (+4).']]},
 it:{t:'Guida dello Stagno',ok:'Capito!',items:[['🍃 → ←','Brezza Leggera','Appare con Pioggia, Petali o da 5+ punti. Sposta di poco il salto (già nell’arco).'],['🌟','Foglia d’Oro','Raddoppia punti e monete.'],['❄️','Foglia Bolla','Protegge da 1 caduta in acqua.'],['🏮','Lanterna Record','Segna la foglia del tuo record.'],['🔥','Febbre (5x Perfetto)','Bagliore dorato e monete x2.'],['🐞','Insetti e Bolle','Insetti (+3) o bolle (+4).']]},
 ar:{t:'دليل البركة',ok:'فهمت!',items:[['🍃 → ←','نسيم لطيف','يظهر مع المطر أو البتلات أو عند 5+ نقاط. يدفع القفزة قليلاً (موضح في القوس).'],['🌟','ورقة ذهبية','نقاط وعملات مضاعفة.'],['❄️','ورقة الفقاعة','تحميك من السقوط في الماء مرة واحدة.'],['🏮','فانوس الرقم القياسي','يشير إلى ورقة أفضل نتيجة لك.'],['🔥','حمى (5x ممتاز)','توهج ذهبي وعملات x2.'],['🐞','الحشرات والفقاعات','حشرات (+3) أو فقاعات (+4).']]},
 ru:{t:'Гид по пруду',ok:'Понятно!',items:[['🍃 → ←','Лёгкий ветер','Появляется в дождь, при лепестках или с 5+ очков. Слегка сдвигает прыжок (учтено в дуге).'],['🌟','Золотой лист','Удваивает очки и монеты.'],['❄️','Пузырь-лист','Спасает от 1 падения в воду.'],['🏮','Фонарь рекорда','Отмечает лист лучшего забега.'],['🔥','Лихорадка (5x Идеально)','Золотое сияние и x2 монет.'],['🐞','Жуки и пузыри','Жуки (+3) или пузыри (+4).']]}
};
const LG=()=>GUIDE_L[S.lang]||GUIDE_L.en;
const FEAT_L={
 en:{bounce:'Boing! +3',zen:'🧘 Zen Mode (No Game Over)',zenSave:'Soft splash! Try again',hats:['No Hat','Sunhat','Flower Crown','Cool Shades','Cozy Scarf']},
 hi:{bounce:'उछाल! +3',zen:'🧘 ज़ेन मोड (कोई हार नहीं)',zenSave:'हल्का छपाक! फिर कूदें',hats:['बिना टोपी','सनहैट','फूलों का ताज','चश्मा','गर्म मफलर']},
 es:{bounce:'¡Boing! +3',zen:'🧘 Modo Zen (Sin Fin)',zenSave:'¡Salpicón suave! Intenta otra vez',hats:['Sin Sombrero','Sombrero de Sol','Corona Floral','Gafas','Bufanda']},
 fr:{bounce:'Boing ! +3',zen:'🧘 Mode Zen (Sans Fin)',zenSave:'Doux plouf ! Réessaie',hats:['Sans Chapeau','Chapeau de paille','Couronne de fleurs','Lunettes','Écharpe']},
 ja:{bounce:'ぽよん！+3',zen:'🧘 禅モード（ゲームオーバーなし）',zenSave:'そっと着水！もう一回',hats:['なし','麦わら帽子','花かんむり','サングラス','マフラー']},
 de:{bounce:'Boing! +3',zen:'🧘 Zen-Modus (Endlos)',zenSave:'Sanfter Platscher! Nochmal',hats:['Kein Hut','Sonnenhut','Blumenkranz','Sonnenbrille','Schal']},
 pt:{bounce:'Boing! +3',zen:'🧘 Modo Zen (Sem Fim)',zenSave:'Tchibum leve! Tente de novo',hats:['Sem Chapéu','Chapéu de Palha','Coroa de Flores','Óculos','Cachecol']},
 zh:{bounce:'弹跳！+3',zen:'🧘 禅意模式（无限畅玩）',zenSave:'轻轻落水！再来一次',hats:['无帽子','草帽','花环','墨镜','围巾']},
 ko:{bounce:'통통! +3',zen:'🧘 젠 모드 (무한 연습)',zenSave:'살짝 풍덩! 다시 해봐요',hats:['모자 없음','밀짚모자','화관','선글라스','목도리']},
 it:{bounce:'Boing! +3',zen:'🧘 Modo Zen (Senza Fine)',zenSave:'Tuffo dolce! Riprova',hats:['Nessuno','Cappello di Paglia','Corona di Fiori','Occhiali','Sciarpa']},
 ar:{bounce:'قفزة! +3',zen:'🧘 وضع الزن (بلا نهاية)',zenSave:'طرطشة لطيفة! حاول مجدداً',hats:['بلا قبعة','قبعة شمس','إكليل زهور','نظارة','وشاح']},
 ru:{bounce:'Прыг! +3',zen:'🧘 Дзен-режим (Без проигрыша)',zenSave:'Мягкий плюх! Попробуй ещё',hats:['Без шляпы','Шляпа','Венок','Очки','Шарф']}
};
const LF=()=>FEAT_L[S.lang]||FEAT_L.en;
const ROT_L={
 en:{t:'Please Rotate Your Device',s:'Lotus Leap plays best in fullscreen landscape mode!'},
 hi:{t:'कृपया अपना फ़ोन घुमाएँ',s:'कमल छलांग लैंडस्केप (आड़े) मोड में सबसे अच्छा चलता है!'},
 es:{t:'Gira tu Teléfono',s:'¡Salto de Loto se juega en modo horizontal a pantalla completa!'},
 fr:{t:'Tourne ton Téléphone',s:'Saut du Lotus se joue en mode paysage plein écran !'},
 ja:{t:'スマホを横向きにしてください',s:'ロータス・リープは横画面・フルスクリーンで遊べます！'},
 de:{t:'Bitte Handy drehen',s:'Lotussprung spielt sich am besten im Querformat-Vollbild!'},
 pt:{t:'Gire seu Celular',s:'Salto de Lótus é melhor no modo paisagem em tela cheia!'},
 zh:{t:'请将手机横过来',s:'《荷塘跳跃》需要横屏全屏游玩！'},
 ko:{t:'화면을 가로로 돌려주세요',s:'연꽃 점프는 가로 전체 화면에서 가장 잘 작동해요!'},
 it:{t:'Ruota il Telefono',s:'Salto del Loto si gioca in orizzontale a schermo intero!'},
 ar:{t:'يرجى تدوير الهاتف',s:'تُلعب قفزة اللوتس بالوضع الأفقي بملء الشاشة!'},
 ru:{t:'Поверните телефон',s:'Прыжок Лотоса работает в горизонтальном полноэкранном режиме!'}
};
const LR=()=>ROT_L[S.lang]||ROT_L.en;
const HAS_FS=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||document.body?.requestFullscreen);const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ROT2={en:'Lotus Leap plays best in landscape mode!',hi:'कमल छलांग लैंडस्केप (आड़े) मोड में सबसे अच्छा चलता है!',es:'¡Salto de Loto se juega mejor en modo horizontal!',fr:'Saut du Lotus se joue mieux en mode paysage !',ja:'ロータス・リープは横画面で遊べます！',de:'Lotussprung spielt sich am besten im Querformat!',pt:'Salto de Lótus é melhor no modo paisagem!',zh:'《荷塘跳跃》需要横屏游玩！',ko:'연꽃 점프는 가로 화면에서 가장 잘 작동해요!',it:'Salto del Loto si gioca meglio in orizzontale!',ar:'تُلعب قفزة اللوتس بشكل أفضل بالوضع الأفقي!',ru:'Прыжок Лотоса лучше работает в горизонтальном режиме!'};
const CONC_L={
 en:{geyser:'Geyser Boost!',rainbow:'🌈 Rainbow Stars!',star:'+5 ⭐',firefly:'✨ Firefly +5!'},
 hi:{geyser:'गीज़र उछाल!',rainbow:'🌈 इंद्रधनुष तारे!',star:'+5 ⭐',firefly:'✨ जुगनू +5!'},
 es:{geyser:'¡Impulso Géiser!',rainbow:'🌈 ¡Estrellas Arcoíris!',star:'+5 ⭐',firefly:'✨ ¡Luciérnaga +5!'},
 fr:{geyser:'Boost Geyser !',rainbow:'🌈 Étoiles Arc-en-ciel !',star:'+5 ⭐',firefly:'✨ Luciole +5 !'},
 ja:{geyser:'間欠泉ブースト！',rainbow:'🌈 虹のスター！',star:'+5 ⭐',firefly:'✨ ホタル +5!'},
 de:{geyser:'Geysir-Schub!',rainbow:'🌈 Regenbogen-Sterne!',star:'+5 ⭐',firefly:'✨ Glühwürmchen +5!'},
 pt:{geyser:'Impulso Gêiser!',rainbow:'🌈 Estrelas Arco-íris!',star:'+5 ⭐',firefly:'✨ Vagalume +5!'},
 zh:{geyser:'喷泉助推！',rainbow:'🌈 彩虹星星！',star:'+5 ⭐',firefly:'✨ 萤火虫 +5!'},
 ko:{geyser:'간헐천 부스트!',rainbow:'🌈 무지개 별!',star:'+5 ⭐',firefly:'✨ 반딧불이 +5!'},
 it:{geyser:'Spinta Geyser!',rainbow:'🌈 Stelle Arcobaleno!',star:'+5 ⭐',firefly:'✨ Lucciola +5!'},
 ar:{geyser:'دفعة النبع!',rainbow:'🌈 نجوم قوس قزح!',star:'+5 ⭐',firefly:'✨ يراعة +5!'},
 ru:{geyser:'Гейзер-прыжок!',rainbow:'🌈 Радужные звёзды!',star:'+5 ⭐',firefly:'✨ Светлячок +5!'}
};
const LC2=()=>CONC_L[S.lang]||CONC_L.en;
const WISH_L={en:'🌠 Wish +5!',hi:'🌠 इच्छा +5!',es:'🌠 ¡Deseo +5!',fr:'🌠 Vœu +5 !',ja:'🌠 願い事 +5!',de:'🌠 Wunsch +5!',pt:'🌠 Desejo +5!',zh:'🌠 许愿 +5!',ko:'🌠 소원 +5!',it:'🌠 Desiderio +5!',ar:'🌠 أمنية +5!',ru:'🌠 Желание +5!'};
const LW=()=>WISH_L[S.lang]||WISH_L.en;
const POW_L={
 en:{mag:'🧲 Coin Magnet!',luck:'🍀 2x Luck!',slow:'❄️ Calm Slow-Mo!'},
 hi:{mag:'🧲 कॉइन मैग्नेट!',luck:'🍀 2x भाग्य!',slow:'❄️ शांत स्लो-मो!'},
 es:{mag:'🧲 ¡Imán Monedas!',luck:'🍀 ¡Suerte x2!',slow:'❄️ ¡Cámara Lenta!'},
 fr:{mag:'🧲 Aimant Pièces !',luck:'🍀 Chance x2 !',slow:'❄️ Ralenti Doux !'},
 ja:{mag:'🧲 コイン磁石！',luck:'🍀 ラッキー x2!',slow:'❄️ スロータイム！'},
 de:{mag:'🧲 Münzmagnet!',luck:'🍀 Glück x2!',slow:'❄️ Zeitlupe!'},
 pt:{mag:'🧲 Imã de Moedas!',luck:'🍀 Sorte x2!',slow:'❄️ Câmera Lenta!'},
 zh:{mag:'🧲 金币磁铁！',luck:'🍀 双倍幸运！',slow:'❄️ 舒缓慢动作！'},
 ko:{mag:'🧲 코인 자석!',luck:'🍀 행운 x2!',slow:'❄️ 슬로우 모션!'},
 it:{mag:'🧲 Calamita Monete!',luck:'🍀 Fortuna x2!',slow:'❄️ Rallentatore!'},
 ar:{mag:'🧲 مغناطيس العملات!',luck:'🍀 حظ x2!',slow:'❄️ حركة بطيئة!'},
 ru:{mag:'🧲 Магнит монет!',luck:'🍀 Удача x2!',slow:'❄️ Замедление!'}
};
const LP=()=>POW_L[S.lang]||POW_L.en;
const WARD_L={
 en:{btn:'👗 Dressing Room',title:'Frog Dressing Room',snap:'📸 Snapshot & Share',saved:'📸 Photo saved! Share it!',outfits:['No Outfit','Indian Saree','Sailor Uniform','Kawaii Dress','Cozy Scarf','Royal Lehenga','Princess Gown','Sakura Kimono','Fairy Dress'],hats:['No Hat','Sunhat','Flower Crown','Cool Shades','Kawaii Ears'],jewels:['No Jewelry','Gold Jhumkas','Nath & Bindi','Royal Bridal Set'],sec:['Frogs','Outfits','Hats','Jewelry']},
 hi:{btn:'👗 ड्रेसिंग रूम',title:'मेंढक ड्रेसिंग रूम',snap:'📸 फ़ोटो लें और शेयर करें',saved:'📸 फ़ोटो सेव हुई! शेयर करें!',outfits:['बिना पोशाक','भारतीय साड़ी','सेलर यूनिफ़ॉर्म','कवाई ड्रेस','गर्म मफलर','शाही लहंगा','प्रिंसेस गाउन','साकुरा किमोनो','परी ड्रेस'],hats:['बिना टोपी','सनहैट','फूलों का ताज','चश्मा','कवाई कान'],jewels:['बिना गहने','सोने के झुमके','नथ और बिंदी','शाही सेट'],sec:['मेंढक','पोशाक','टोपी','गहने']},
 es:{btn:'👗 Vestidor',title:'Vestidor de Rana',snap:'📸 Foto y Compartir',saved:'📸 ¡Foto guardada!',outfits:['Sin Atuendo','Sari Indio','Uniforme Marinero','Vestido Kawaii','Bufanda','Lehenga Real','Vestido Princesa','Kimono Sakura','Vestido Hada'],hats:['Sin Sombrero','Sombrero de Sol','Corona Floral','Gafas','Orejas Kawaii'],jewels:['Sin Joyas','Aretes Jhumka','Nath y Bindi','Set Real'],sec:['Ranas','Ropa','Sombreros','Joyas']},
 fr:{btn:'👗 Dressing',title:'Dressing Grenouille',snap:'📸 Photo & Partager',saved:'📸 Photo enregistrée !',outfits:['Aucune Tenue','Sari Indien','Uniforme Marin','Robe Kawaii','Écharpe','Lehenga Royal','Robe Princesse','Kimono Sakura','Robe Fée'],hats:['Sans Chapeau','Chapeau de paille','Couronne de fleurs','Lunettes','Oreilles Kawaii'],jewels:['Sans Bijoux','Boucles Jhumka','Nath & Bindi','Parure Royale'],sec:['Grenouilles','Tenues','Chapeaux','Bijoux']},
 ja:{btn:'👗 きせかえルーム',title:'カエルのきせかえ',snap:'📸 撮影＆シェア',saved:'📸 写真を保存しました！',outfits:['なし','インドのサリー','セーラー服','かわいいドレス','マフラー','豪華レヘンガ','プリンセスドレス','桜の着物','妖精ドレス'],hats:['なし','麦わら帽子','花かんむり','サングラス','ネコミミ'],jewels:['なし','金のジュムカ','ノーズリング＆ビンディ','豪華セット'],sec:['カエル','ふく','ぼうし','アクセサリー']},
 de:{btn:'👗 Ankleide',title:'Frosch-Ankleide',snap:'📸 Foto & Teilen',saved:'📸 Foto gespeichert!',outfits:['Kein Outfit','Indischer Sari','Matrosen-Look','Kawaii-Kleid','Schal','Königliche Lehenga','Prinzessinnenkleid','Sakura-Kimono','Feen-Kleid'],hats:['Kein Hut','Sonnenhut','Blumenkranz','Sonnenbrille','Kawaii-Ohren'],jewels:['Kein Schmuck','Gold-Jhumkas','Nath & Bindi','Königs-Set'],sec:['Frösche','Outfits','Hüte','Schmuck']},
 pt:{btn:'👗 Camarim',title:'Camarim do Sapo',snap:'📸 Foto e Compartilhar',saved:'📸 Foto salva!',outfits:['Nenhuma','Sari Indiano','Uniforme Marinheiro','Vestido Kawaii','Cachecol','Lehenga Real','Vestido Princesa','Kimono Sakura','Vestido Fada'],hats:['Sem Chapéu','Chapéu de Palha','Coroa de Flores','Óculos','Orelhas Kawaii'],jewels:['Sem Joias','Brincos Jhumka','Nath e Bindi','Kit Real'],sec:['Sapos','Roupas','Chapéus','Joias']},
 zh:{btn:'👗 换装间',title:'青蛙换装间',snap:'📸 拍照分享',saved:'📸 照片已保存！',outfits:['无服装','印度纱丽','水手服','可爱连衣裙','围巾','皇家舞裙','公主礼服','樱花和服','仙子花裙'],hats:['无帽子','草帽','花环','墨镜','萌猫耳'],jewels:['无饰品','金耳坠','鼻环与额饰','皇家套装'],sec:['青蛙','服装','帽子','首饰']},
 ko:{btn:'👗 드레스룸',title:'개구리 드레스룸',snap:'📸 사진 찍기 & 공유',saved:'📸 사진이 저장되었어요!',outfits:['기본','인도 사리','세일러복','카와이 드레스','목도리','로열 레헹가','프린세스 드레스','사쿠라 기모노','요정 드레스'],hats:['모자 없음','밀짚모자','화관','선글라스','고양이 귀'],jewels:['장신구 없음','금 줌카 귀걸이','코걸이 & 빈디','로열 세트'],sec:['개구리','의상','모자','장신구']},
 it:{btn:'👗 Camerino',title:'Camerino Rana',snap:'📸 Foto e Condividi',saved:'📸 Foto salvata!',outfits:['Nessuno','Sari Indiano','Divisa Marinaio','Abito Kawaii','Sciarpa','Lehenga Reale','Abito Principessa','Kimono Sakura','Abito Fata'],hats:['Nessuno','Cappello di Paglia','Corona di Fiori','Occhiali','Orecchie Kawaii'],jewels:['Nessuno','Orecchini Jhumka','Nath e Bindi','Set Reale'],sec:['Rane','Abiti','Cappelli','Gioielli']},
 ar:{btn:'👗 غرفة الملابس',title:'غرفة تبديل الضفدع',snap:'📸 صورة ومشاركة',saved:'📸 تم حفظ الصورة!',outfits:['بلا زي','ساري هندي','زي بحار','فستان كاواي','وشاح','ليهينجا ملكية','فستان أميرة','كيمونو ساكورا','فستان جنية'],hats:['بلا قبعة','قبعة شمس','إكليل زهور','نظارة','آذان لطيفة'],jewels:['بلا مجوهرات','أقراط جومكا','حلقة أنف وبندي','طقم ملكي'],sec:['الضفادع','الملابس','القبعات','المجوهرات']},
 ru:{btn:'👗 Примерочная',title:'Примерочная лягушки',snap:'📸 Снимок и Поделиться',saved:'📸 Фото сохранено!',outfits:['Без наряда','Индийское сари','Матроска','Каваи-платье','Шарф','Королевская лехенга','Платье принцессы','Кимоно сакура','Платье феи'],hats:['Без шляпы','Шляпа','Венок','Очки','Ушки'],jewels:['Без украшений','Серьги Джумка','Натх и Бинди','Королевский набор'],sec:['Лягушки','Одежда','Шляпы','Украшения']}
};
const LWD=()=>WARD_L[S.lang]||WARD_L.en;


const GHOST_L={en:'👻 Best-Run Ghost',hi:'👻 बेस्ट-रन घोस्ट',es:'👻 Fantasma Récord',fr:'👻 Fantôme Record',ja:'👻 ベストゴースト',de:'👻 Rekord-Geist',pt:'👻 Fantasma Recorde',zh:'👻 最佳幽灵',ko:'👻 최고 기록 고스트',it:'👻 Fantasma Record',ar:'👻 شبح أفضل جولة',ru:'👻 Призрак рекорда'};
const LGH=()=>GHOST_L[S.lang]||GHOST_L.en;
const UI_L={en:{w:'Weather',s:'Sound',g:'Pond Guide',f:'Fullscreen',m:'Menu',l:'Language',wind:'Gentle Breeze',wm:['Auto','Clear','Rain','Mist','Petals']},
hi:{w:'मौसम',s:'ध्वनि',g:'तालाब गाइड',f:'फ़ुलस्क्रीन',m:'मेनू',l:'भाषा',wind:'हल्की हवा',wm:['ऑटो','साफ़','बारिश','धुंध','पंखुड़ियाँ']},
es:{w:'Clima',s:'Sonido',g:'Guía del Estanque',f:'Pantalla completa',m:'Menú',l:'Idioma',wind:'Brisa Suave',wm:['Auto','Despejado','Lluvia','Niebla','Pétalos']},
fr:{w:'Météo',s:'Son',g:'Guide de l’Étang',f:'Plein écran',m:'Menu',l:'Langue',wind:'Brise Douce',wm:['Auto','Dégagé','Pluie','Brume','Pétales']},
ja:{w:'天気',s:'サウンド',g:'池ガイド',f:'全画面',m:'メニュー',l:'言語',wind:'そよ風',wm:['オート','晴れ','雨','霧','花びら']},
de:{w:'Wetter',s:'Ton',g:'Teich-Guide',f:'Vollbild',m:'Menü',l:'Sprache',wind:'Sanfte Brise',wm:['Auto','Klar','Regen','Nebel','Blüten']},
pt:{w:'Clima',s:'Som',g:'Guia da Lagoa',f:'Tela cheia',m:'Menu',l:'Idioma',wind:'Brisa Suave',wm:['Auto','Limpo','Chuva','Névoa','Pétalas']},
zh:{w:'天气',s:'声音',g:'池塘指南',f:'全屏',m:'菜单',l:'语言',wind:'微风',wm:['自动','晴朗','下雨','薄雾','花瓣']},
ko:{w:'날씨',s:'소리',g:'연못 가이드',f:'전체 화면',m:'메뉴',l:'언어',wind:'산들바람',wm:['자동','맑음','비','안개','꽃잎']},
it:{w:'Meteo',s:'Suono',g:'Guida dello Stagno',f:'Schermo intero',m:'Menu',l:'Lingua',wind:'Brezza Leggera',wm:['Auto','Sereno','Pioggia','Nebbia','Petali']},
ar:{w:'الطقس',s:'الصوت',g:'دليل البركة',f:'ملء الشاشة',m:'القائمة',l:'اللغة',wind:'نسيم لطيف',wm:['تلقائي','صافٍ','مطر','ضباب','بتلات']},
ru:{w:'Погода',s:'Звук',g:'Гид по пруду',f:'Полный экран',m:'Меню',l:'Язык',wind:'Лёгкий ветер',wm:['Авто','Ясно','Дождь','Туман','Лепестки']}};
const UI=()=>UI_L[S.lang]||UI_L.en;
Object.values(LANGS).forEach(l=>{if(l.scenes)l.scenes=l.scenes.concat(['Lavender Fields','Golden Dunes'])});
Object.values(UI_L).forEach(u=>{if(u.wm)u.wm=u.wm.concat(['Thunderstorm','Golden Glow'])});
Object.values(WARD_L).forEach(o=>{o.outfits=o.outfits.concat(['Rain Coat','Snow Jacket','Hero Cape']);o.hats=o.hats.concat(['Party Hat','Wizard Hat','Umbrella'])});
const needS=n=>{const l=L();return l.need+n+(l.needA||'')+' <span class="coin-ic"></span>'};
function applyUI(){const u=UI(),rtl=S.lang=='ar';document.documentElement.lang=S.lang||'en';document.querySelectorAll('.card').forEach(c=>c.dir=rtl?'rtl':'ltr');
 $('bw').setAttribute('aria-label',u.w);$('bsn').setAttribute('aria-label',u.s);$('bi').setAttribute('aria-label',u.g);$('bfs').setAttribute('aria-label',u.f);$('bfs').title=u.f;$('bm').setAttribute('aria-label',u.m);$('blg').setAttribute('aria-label',u.l);$('wd').title=u.wind;
 const phoneFS=HAS_FS&&isSmartphone();document.body.classList.toggle('phone-fs-enabled',!!phoneFS);$('bfs').classList.toggle('hide',!phoneFS);setWBtn()}



const isTouch=()=>matchMedia('(pointer:coarse)').matches||Math.min(innerWidth,innerHeight)<620;
// Fullscreen gating is deliberately limited to phones; touch-enabled PCs and tablets are not forced into it.
const isSmartphone=()=>{const ua=navigator.userAgent||'';return navigator.userAgentData?.mobile===true||/iPhone|iPod|Android.*Mobile|Mobile.*Android/i.test(ua)};
function enterFS(){if(!isSmartphone())return;try{const el=document.documentElement;const r=el.requestFullscreen||el.webkitRequestFullscreen||document.body?.requestFullscreen;if(r&&!document.fullscreenElement){const p=r.call(el);if(p&&p.then)p.then(()=>{try{screen.orientation?.lock?.('landscape').catch(()=>{})}catch(e){}checkRot()}).catch(()=>checkRot())}else if(screen.orientation?.lock){screen.orientation.lock('landscape').catch(()=>{})}}catch(e){checkRot()}}
function checkRot(){const o=$('rot-ov'),f=$('fs-ov');if(!o)return;const mobile=isSmartphone(),ready=!!S.lang&&$('lang-ov').classList.contains('hide'),portrait=mobile&&innerHeight>innerWidth,showRotate=ready&&portrait;o.classList.toggle('hide',!showRotate);if(showRotate){const lr=LR();$('rt-t').textContent=lr.t;$('rt-s').textContent=HAS_FS?lr.s:(ROT2[S.lang]||ROT2.en)}const needFS=ready&&mobile&&HAS_FS&&!portrait&&!document.fullscreenElement;if(f)f.classList.toggle('hide',!needFS)}
document.addEventListener('fullscreenchange',()=>{checkRot();if(isSmartphone()&&document.fullscreenElement){try{screen.orientation?.lock?.('landscape').catch(()=>{})}catch(e){}}});



function applyLang(){try{MP.applyLang()}catch(_e){}const l=L();applyUI();
 const le=LE();$('t-title').textContent=le.title;document.title=le.title;
 $('tb0').textContent='🐸 '+le.tabs[0];
 $('tb1').innerHTML='<svg class="ico" viewBox="0 0 24 24"><ellipse cx="12" cy="15" rx="9" ry="5" fill="#4cbf62"/><path d="M12 6c2.5 3.5 3.5 6 0 10-3.5-4-2.5-6.5 0-10z" fill="#ff7eb6"/></svg> '+le.tabs[1];
 $('tb2').textContent='✨ '+le.tabs[2];
 $('tb3').textContent='🏆 '+le.tabs[3];
 $('t-best-hud').textContent=l.best;$('t-sub').textContent=l.sub;
 $('gift').textContent=l.gift;$('restart').textContent=l.restart;$('hint').textContent=l.hint;$('t-ysc').textContent=l.ysc;$('t-ob').textContent=l.best;
 $('t-oc').textContent=l.coinsWon;$('again').textContent=l.again;$('tomenu').textContent=l.toMenu;
 $('revive').innerHTML=l.revive+(REV_COSTS[revives]||'')+' <span class="coin-ic"></span>';
 $('play').textContent=paused?l.resume:l.play;
 $('blg').innerHTML=(FLAGS[S.lang]||FLAGS.en)+' '+(S.lang||'en').toUpperCase();
 const zb=$('zen-btn');if(zb){zb.textContent=S.zen?ZU().bOn:ZU().bOff;zb.classList.toggle('on',!!S.zen)};syncNightLight()
 const gb=$('ghost-btn');if(gb){gb.textContent=LGH();gb.classList.toggle('on',!!S.ghost)}
 const ow=$('open-ward');if(ow)ow.textContent=LWD().btn;
 if(st=='menu'){skins();hats();scenes();trails();achs()}applyLang2()}
function openLang(){const b=$('lgs');b.innerHTML='';Object.keys(LANGS).forEach(code=>{const e=document.createElement('button');e.className='lg-btn'+(S.lang==code?' on':'');
 e.innerHTML=FLAGS[code]+'<span>'+LANGS[code].name+'</span>';
 e.onclick=()=>{au();S.lang=code;save();$('lang-ov').classList.add('hide');applyLang();if(st=='menu'||st=='over')openMenu(true);checkRot()};b.append(e)});
 $('lang-ov').classList.remove('hide')}
const SK=[
{n:'Leafy',b:'#5fcf6a',d:'#2f9a4a',v:'#eaffca',cost:0,x:[]},
{n:'Rosie',b:'#ff8fc4',d:'#e0559a',v:'#ffe3f1',cost:0,x:['bow'],lash:1},
{n:'Bluey',b:'#58b8ff',d:'#2f7fd6',v:'#e0f4ff',cost:150,x:['spots','cap']},
{n:'Goldie',b:'#ffd45a',d:'#e0a21d',v:'#fff6cf',cost:450,x:['crown']},
{n:'Lilac',b:'#c59bff',d:'#8d62dd',v:'#f1e6ff',cost:800,x:['tiara'],lash:1}];
const SC=[
{n:'Sunny Day',e:'☀️',t:'#3c9ef0',b:'#d2f1ff',w1:'#36b8c9',w2:'#167d9c',h:['#32823d','#4cb354','#74d468'],gt:'#a6ed7e',rd:'#4a3623',cs:'rgba(205,228,248,.7)',sh:'rgba(210,252,255,.28)',orb:'#fff6b8',cl:1},
{n:'Sunset',e:'🌅',t:'#eb7872',b:'#ffd699',w1:'#d97ea4',w2:'#6f4794',h:['#446939','#5f8c4c','#83b35f'],gt:'#c7cc70',rd:'#4a3525',cs:'rgba(255,192,182,.75)',sh:'rgba(255,214,170,.26)',orb:'#ffe6a3',cl:1},
{n:'Twilight',e:'🌙',t:'#081523',b:'#1a3c4d',w1:'#113e44',w2:'#09272e',h:['#15382a','#1f4f38','#2a6646'],gt:'#3d825d',rd:'#182920',cs:'rgba(120,150,180,.4)',sh:'rgba(108,230,192,.22)',orb:'#f3fbe8',ff:1,st:1,mn:1},
{n:'Candy Dream',e:'🍭',t:'#9e74f0',b:'#ffc4ea',w1:'#ee8ec6',w2:'#8e5cd4',h:['#4ba68c','#67c7aa','#8fe3c6'],gt:'#b8f5df',rd:'#5c4266',cs:'rgba(255,210,242,.7)',sh:'rgba(255,228,248,.28)',orb:'#fff6fb',cl:1,st:1},
{n:'Cherry Blossom',e:'🌸',t:'#f59eb8',b:'#ffe3ec',w1:'#5ec7c4',w2:'#2d8796',h:['#4f8f5c','#6cb577','#98d99c'],gt:'#ffd6e6',rd:'#6b4252',cs:'rgba(255,225,235,.78)',sh:'rgba(255,220,238,.28)',orb:'#fff6f9',cl:1},
{n:'Misty Bamboo',e:'🎋',t:'#589186',b:'#c8ebe0',w1:'#2b8a78',w2:'#16544a',h:['#1e5942','#2c7858','#409c72'],gt:'#9ce6be',rd:'#2d4a3a',cs:'rgba(210,245,235,.68)',sh:'rgba(180,245,225,.26)',orb:'#f2fff8',cl:1},
{n:'Autumn Maple',e:'🍁',t:'#e07a5f',b:'#ffd8a8',w1:'#2a7f8e',w2:'#144552',h:['#8c3b2b','#b85a2a','#e08e36'],gt:'#ffd166',rd:'#592b1e',cs:'rgba(255,215,180,.72)',sh:'rgba(255,220,160,.26)',orb:'#fff2cc',cl:1},
{n:'Crystal Glacier',e:'❄️',t:'#62a8d4',b:'#e2f4ff',w1:'#48b8d0',w2:'#1d6f8c',h:['#4f7a94','#74a3bf','#b8dcf0'],gt:'#ffffff',rd:'#3b5a70',cs:'rgba(240,250,255,.8)',sh:'rgba(220,252,255,.35)',orb:'#ffffff',cl:1},
{n:'Deep Jungle',e:'🌴',t:'#133d28',b:'#4f8c5a',w1:'#1e7a5c',w2:'#0d4233',h:['#123b24','#1d5734','#2d7845'],gt:'#78cf69',rd:'#3d2718',cs:'rgba(140,210,165,.45)',sh:'rgba(165,245,180,.24)',orb:'#fff2a8',cl:0},
{n:'Lavender Fields',e:'💜',t:'#7a5cc8',b:'#f2d9ff',w1:'#8f7be0',w2:'#4b3b99',h:['#6b4fa3','#8e6fc4','#b99be3'],gt:'#e6cfff',rd:'#4a3a66',cs:'rgba(240,220,255,.75)',sh:'rgba(235,215,255,.28)',orb:'#fff3ff',cl:1},
{n:'Golden Dunes',e:'🏜️',t:'#ffb347',b:'#fff0c2',w1:'#3fb6a8',w2:'#1d7a78',h:['#c98a3c','#e0a955','#f2c879'],gt:'#ffe3a0',rd:'#7a4a22',cs:'rgba(255,240,205,.7)',sh:'rgba(255,236,180,.3)',orb:'#fffbe0',cl:1}];
function lerpCol(a,b,t){const p=x=>parseInt(x.slice(1),16),ca=p(a),cb=p(b);
 const r=Math.round(((ca>>16)&255)*(1-t)+((cb>>16)&255)*t),g2=Math.round(((ca>>8)&255)*(1-t)+((cb>>8)&255)*t),bl=Math.round((ca&255)*(1-t)+(cb&255)*t);
 return'#'+((1<<24)+(r<<16)+(g2<<8)+bl).toString(16).slice(1)}
const BIOME_LEN=4050,BIOME_BLEND=900,AUTO_BIOMES=[0,9,8,4,5,10,6,1,2,7];
function worldBiome(wx){
 if(!S.sceneAuto)return{a:SC[S.scene],b:SC[S.scene],t:0,ia:S.scene,ib:S.scene};
 const idx=Math.max(0,Math.floor(wx/BIOME_LEN)),ia=AUTO_BIOMES[idx%AUTO_BIOMES.length],ib=AUTO_BIOMES[(idx+1)%AUTO_BIOMES.length];
 const loc=wx-idx*BIOME_LEN,raw=loc>BIOME_LEN-BIOME_BLEND?Math.min(1,(loc-(BIOME_LEN-BIOME_BLEND))/BIOME_BLEND):0;
 const t=raw*raw*(3-2*raw);
 return{a:SC[ia],b:SC[ib],t,ia,ib};
}

const PENT=[523,587,659,784,880,1047,1175,1319];
let ac,rainGain,windGain,waterGain;
const au=()=>{if(!sndOn())return null;if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();mkBus();
 const bs=ac.sampleRate*3,bf=ac.createBuffer(1,bs,ac.sampleRate),da=bf.getChannelData(0);let lo=0;
 for(let i=0;i<bs;i++){const w=Math.random()*2-1;lo=(lo+.02*w)/1.02;da[i]=lo*2.8}
 // 1. Soft pond water ambience
 const ws=ac.createBufferSource();ws.buffer=bf;ws.loop=true;
 const wf=ac.createBiquadFilter();wf.type='lowpass';wf.frequency.value=380;
 waterGain=ac.createGain();waterGain.gain.value=.12;
 ws.connect(wf).connect(waterGain).connect(OUT);ws.start();
 // 2. ASMR Rain patter (warm bandpass + soft shimmer)
 const rs=ac.createBufferSource();rs.buffer=bf;rs.loop=true;
 const rf=ac.createBiquadFilter();rf.type='bandpass';rf.frequency.value=1650;rf.Q.value=.55;
 const rl=ac.createBiquadFilter();rl.type='lowpass';rl.frequency.value=4200;
 rainGain=ac.createGain();rainGain.gain.value=.0001;
 rs.connect(rf).connect(rl).connect(rainGain).connect(OUT);rs.start();
 // 3. ASMR Wind flow sound (sweeping bandpass breeze with slow LFO)
 const wns=ac.createBufferSource();wns.buffer=bf;wns.loop=true;
 const wnf=ac.createBiquadFilter();wnf.type='bandpass';wnf.frequency.value=340;wnf.Q.value=1.5;
 const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.13;lg.gain.value=140;
 lfo.connect(lg).connect(wnf.frequency);lfo.start();
 windGain=ac.createGain();windGain.gain.value=.08;
 wns.connect(wnf).connect(windGain).connect(OUT);wns.start();
}catch(e){return null}}if(ac.state=='suspended')ac.resume();return ac};
function tone(f,d=.2,ty='sine',v=.15,to,at=0){const a=au();if(!a)return;const t=a.currentTime+at,o=a.createOscillator(),n=a.createGain();if(ty=='square'||ty=='sawtooth'){ty='triangle';v*=.6}o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);n.gain.setValueAtTime(.0001,t);n.gain.linearRampToValueAtTime(v,t+Math.min(.012,d*.25));n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n).connect(OUT);o.start(t);o.stop(t+d)}
function splashSnd(){const a=au();if(!a)return;const n=a.sampleRate*.4|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/n*5);const s=a.createBufferSource(),f=a.createBiquadFilter(),n2=a.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=900;n2.gain.value=.5;s.connect(f).connect(n2).connect(OUT);s.start();tone(300,.25,'sine',.2,120)}

function croak(){tone(125,.07,'triangle',.075,185);tone(145,.06,'triangle',.055,210,.075)}
const lit=(h,t)=>lerpCol(h,'#ffffff',t),shd=(h,t)=>lerpCol(h,'#14301f',t);
const MOODS=['idle','wink','sparkle','blep','sleepy','love','smug','idle'];
function moodFor(k){const h=Math.floor(T/3.4+(k.n.charCodeAt(0)||0)*.37);return MOODS[((h*2654435761)>>>0)%MOODS.length]}

function frog(c,x,y,s,k,pose,blink=0,crouch=0,hatId=S.hat,expr='idle',outfitId=S.outfit,jewelId=S.jewel){
 c.save();c.translate(x,y);
 const sx=s*(1+crouch*.42),sy=s*(1-crouch);
 c.scale(sx,sy);
  if(expr=='idle')expr=moodFor(k);
  const E=(a,b,rx,ry,f)=>{if(rx>=9&&(f===k.b||f===k.d||f===k.v)){const q=c.createRadialGradient(a-rx*.35,b-ry*.45,Math.min(rx,ry)*.12,a,b,Math.max(rx,ry)*1.08);q.addColorStop(0,lit(f,.4));q.addColorStop(.55,f);q.addColorStop(1,shd(f,.3));c.fillStyle=q}else c.fillStyle=f;c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()};
 const P=(f,pts)=>{c.fillStyle=f;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.fill()};
 if(pose==2){E(-24,-4,9,22,k.d);E(24,-4,9,22,k.d);E(-24,16,14,6,k.d);E(24,16,14,6,k.d)}
 else{E(-34,-12,18,13,k.d);E(34,-12,18,13,k.d);E(-38,-2,17,7,k.b);E(38,-2,17,7,k.b)}
  if(outfitId==11){const cg=c.createLinearGradient(0,-40,0,12);cg.addColorStop(0,'#ff4d6d');cg.addColorStop(1,'#b5179e');P(cg,[[-26,-38],[26,-38],[46,12],[-46,12]]);c.strokeStyle='#ffd45a';c.lineWidth=2;c.beginPath();c.moveTo(-46,12);c.lineTo(46,12);c.stroke()}
 if(outfitId==8){
  [-1,1].forEach(d=>{
   c.save();c.translate(d*24,-34);c.rotate(d*.28);
   const wg=c.createRadialGradient(d*12,-6,2,d*12,-6,24);
   wg.addColorStop(0,'rgba(255,240,255,.85)');wg.addColorStop(.6,'rgba(168,238,255,.58)');wg.addColorStop(1,'rgba(200,175,255,.22)');
   c.fillStyle=wg;c.beginPath();c.ellipse(d*14,-10,18,10,d*-.35,0,7);c.fill();
   c.strokeStyle='rgba(255,255,255,.78)';c.lineWidth=1.2;c.stroke();
   c.beginPath();c.ellipse(d*11,4,13,7.5,d*.3,0,7);c.fill();c.stroke();
   c.restore();
  });
 }
 E(0,-30,35,29,k.b);E(0,-24,23,19,k.v);E(-22,-6,7,10,k.b);E(22,-6,7,10,k.b);
  c.fillStyle='rgba(0,50,30,.13)';c.beginPath();c.ellipse(0,-3,26,5,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-18,-48,12,4.6,-.6,0,7);c.fill();c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.ellipse(-8,-20,6,10,.5,0,7);c.fill();
 if(k.x.includes('spots'))[[-18,-44,5],[20,-40,4],[10,-52,3]].forEach(a=>E(a[0],a[1],a[2],a[2],k.d));
  c.save();{const cp=new Path2D();cp.ellipse(0,-30,36.5,30.5,0,0,7);if(outfitId==5||outfitId==6||outfitId==7||outfitId==12){const p2=new Path2D();p2.ellipse(0,-2,outfitId==7?34:39,8,0,0,7);cp.addPath(p2)}c.clip(cp)}
 if(outfitId==1){
  const sg=c.createLinearGradient(-32,-26,32,-2);sg.addColorStop(0,'#c9184a');sg.addColorStop(.5,'#ff4d6d');sg.addColorStop(1,'#9e0b38');
  P(sg,[[-29,-24],[29,-24],[34,-4],[0,2],[-34,-4]]);
  c.strokeStyle='#ffd45a';c.lineWidth=2.6;c.beginPath();c.moveTo(-33,-4);c.quadraticCurveTo(0,4,33,-4);c.stroke();
  const dg=c.createLinearGradient(-22,-32,26,-4);dg.addColorStop(0,'#ff758f');dg.addColorStop(1,'#c9184a');
  P(dg,[[-24,-30],[-10,-32],[28,-6],[16,-2]]);
  c.strokeStyle='#ffe066';c.lineWidth=2;c.beginPath();c.moveTo(-22,-30);c.lineTo(26,-6);c.stroke();
  [-8,2,12].forEach(qx=>{E(qx,-16+qx*.3,1.8,1.8,'#fff3b0')});
  E(-17,-29,4,4,'#ffd45a');E(-17,-29,2,2,'#47d67a');
 }else if(outfitId==2){
  P('#1d3557',[[-30,-23],[30,-23],[34,-4],[0,1],[-34,-4]]);
  P('#162944',[[-25,-28],[25,-28],[18,-15],[0,-11],[-18,-15]]);
  c.strokeStyle='#f8fafc';c.lineWidth=1.8;c.beginPath();c.moveTo(-22,-26);c.lineTo(-16,-16);c.lineTo(0,-12);c.lineTo(16,-16);c.lineTo(22,-26);c.stroke();
  P('#ff4d6d',[[-8,-16],[-14,-11],[-12,-5],[-2,-13]]);P('#ff4d6d',[[8,-16],[14,-11],[12,-5],[2,-13]]);
  P('#e0244a',[[-2,-14],[2,-14],[7,-2],[3,-1],[0,-10],[-3,-1],[-7,-2]]);E(0,-14,3.2,3.2,'#ff758f');
 }else if(outfitId==3){
  const kg=c.createLinearGradient(0,-26,0,2);kg.addColorStop(0,'#ff9ec4');kg.addColorStop(1,'#ff6fa8');
  P(kg,[[-30,-24],[30,-24],[35,-3],[0,2],[-35,-3]]);
  for(let lx=-28;lx<=28;lx+=9)E(lx,-2,5,4,'#fff5f8');
  P('#fff5f8',[[-14,-24],[14,-24],[11,-8],[-11,-8]]);
  E(0,-19,2.2,2.2,'#ff4d6d');E(0,-12,2.2,2.2,'#ff4d6d');
 }else if(outfitId==4){
  const fg=c.createLinearGradient(-28,-22,28,-8);fg.addColorStop(0,'#ff4d5a');fg.addColorStop(.5,'#ff7580');fg.addColorStop(1,'#d62839');
  E(0,-14,29,7.5,fg);c.strokeStyle='#ffe3e6';c.lineWidth=1.8;c.beginPath();c.moveTo(-18,-15);c.lineTo(-14,-12);c.moveTo(0,-16);c.lineTo(4,-12);c.moveTo(16,-15);c.lineTo(19,-12);c.stroke();
  P('#d62839',[[12,-14],[23,-11],[27,7],[15,6]]);c.strokeStyle='#ffe3e6';c.lineWidth=1.5;c.beginPath();c.moveTo(16,6);c.lineTo(16,10);c.moveTo(21,6);c.lineTo(22,10);c.moveTo(26,7);c.lineTo(27,11);c.stroke();
 }else if(outfitId==5){
  const lg=c.createLinearGradient(0,-25,0,4);lg.addColorStop(0,'#e63946');lg.addColorStop(.55,'#b5179e');lg.addColorStop(1,'#7209b7');
  P(lg,[[-26,-23],[26,-23],[38,4],[0,7],[-38,4]]);
  c.strokeStyle='rgba(70,0,45,.32)';c.lineWidth=1.4;
  [-18,-9,0,9,18].forEach(px=>{c.beginPath();c.moveTo(px*.6,-22);c.lineTo(px*1.5,4);c.stroke()});
  c.strokeStyle='#ffd45a';c.lineWidth=2.6;c.beginPath();c.moveTo(-37,3);c.quadraticCurveTo(0,8,37,3);c.stroke();
  [-24,-12,0,12,24].forEach(mx=>{E(mx,2,2.2,2.2,'#72efdd');E(mx,2,1,1,'#fff')});
  P('#d90429',[[-22,-28],[22,-28],[19,-20],[-19,-20]]);
  c.strokeStyle='#ffd45a';c.lineWidth=1.6;c.beginPath();c.moveTo(-18,-20);c.lineTo(18,-20);c.stroke();
  const dg=c.createLinearGradient(-24,-32,28,2);dg.addColorStop(0,'rgba(255,180,210,.72)');dg.addColorStop(1,'rgba(255,220,130,.48)');
  P(dg,[[-24,-30],[-11,-32],[30,0],[18,4]]);
  c.strokeStyle='#ffe066';c.lineWidth=1.5;c.beginPath();c.moveTo(-23,-30);c.lineTo(29,0);c.stroke();
 }else if(outfitId==6){
  const pg=c.createLinearGradient(0,-26,0,5);pg.addColorStop(0,'#c77dff');pg.addColorStop(.5,'#9d4edd');pg.addColorStop(1,'#7b2cbf');
  P(pg,[[-25,-23],[25,-23],[39,3],[0,7],[-39,3]]);
  for(let lx=-32;lx<=32;lx+=9)E(lx,3,5.5,4,'#f8edeb');
  E(-26,-27,8,7,'#e0aaff');E(26,-27,8,7,'#e0aaff');
  P('#e0aaff',[[-19,-27],[19,-27],[15,-16],[-15,-16]]);
  c.strokeStyle='#fff';c.lineWidth=1.8;c.beginPath();c.moveTo(-16,-16);c.lineTo(16,-16);c.stroke();
  E(0,-16,3.5,3.5,'#ff4d8d');E(0,-16,1.5,1.5,'#ffd6e8');
  [[-16,-6],[14,-4],[0,-1]].forEach(sp=>{c.strokeStyle='#fff8e7';c.lineWidth=1.4;c.beginPath();c.moveTo(sp[0]-3,sp[1]);c.lineTo(sp[0]+3,sp[1]);c.moveTo(sp[0],sp[1]-3);c.lineTo(sp[0],sp[1]+3);c.stroke()});
 }else if(outfitId==7){
  const kg=c.createLinearGradient(0,-27,0,4);kg.addColorStop(0,'#ff8fab');kg.addColorStop(.6,'#fb6f92');kg.addColorStop(1,'#e63973');
  P(kg,[[-33,-25],[33,-25],[35,3],[0,5],[-35,3]]);
  P('#fff8fa',[[-15,-27],[0,-15],[15,-27],[10,-27],[0,-19],[-10,-27]]);
  const og=c.createLinearGradient(-24,-18,24,-8);og.addColorStop(0,'#ffb703');og.addColorStop(1,'#fb8500');
  P(og,[[-26,-17],[26,-17],[28,-9],[-28,-9]]);
  c.strokeStyle='#fff3b0';c.lineWidth=1.5;c.beginPath();c.moveTo(-26,-13);c.lineTo(26,-13);c.stroke();
  E(0,-13,4.2,3.6,'#ffd166');
  [[-16,-3],[14,-2],[-4,0]].forEach(fl=>{for(let a=0;a<5;a++){const ang=a*Math.PI*2/5;E(fl[0]+Math.cos(ang)*2.5,fl[1]+Math.sin(ang)*2.5,1.6,1.6,'#fff0f5')}E(fl[0],fl[1],1.4,1.4,'#ffd166')});
 }else if(outfitId==8){
  const fg=c.createLinearGradient(0,-24,0,4);fg.addColorStop(0,'#74c69d');fg.addColorStop(1,'#40916c');
  P(fg,[[-26,-23],[26,-23],[35,2],[0,5],[-35,2]]);
  [-24,-12,0,12,24].forEach((px,pi)=>{const c1=pi%2?'#ff85a1':'#52b788';E(px,-3,8,7,c1)});
  P('#ff758f',[[-18,-26],[18,-26],[14,-15],[-14,-15]]);
  [-10,-3,4,11].forEach(dx=>E(dx,-15,2,2,'#fff8e7'));
  for(let a=0;a<5;a++){const ang=a*Math.PI*2/5;E(Math.cos(ang)*3,-21+Math.sin(ang)*3,2,2,'#ffd6e8')}
  E(0,-21,1.8,1.8,'#ffd45a');
  }else if(outfitId==9){
   const yg=c.createLinearGradient(0,-28,0,2);yg.addColorStop(0,'#ffe066');yg.addColorStop(1,'#ffb703');
   P(yg,[[-32,-25],[32,-25],[36,-2],[0,3],[-36,-2]]);P('#ffc21a',[[-15,-28],[15,-28],[10,-17],[-10,-17]]);
   c.strokeStyle='#b87300';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-17);c.lineTo(0,3);c.stroke();
   [-10,-3,4].forEach(by=>E(0,by-4,2.2,2.2,'#fff7d6'));[[-18,-12],[18,-9],[-14,-1],[14,-1]].forEach(d=>{E(d[0],d[1],2,2.6,'#58b8ff')});
  }else if(outfitId==10){
   const bg2=c.createLinearGradient(0,-28,0,3);bg2.addColorStop(0,'#74c0fc');bg2.addColorStop(1,'#3b82d6');
   P(bg2,[[-32,-25],[32,-25],[36,-2],[0,3],[-36,-2]]);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.6;[-16,-8,0].forEach(y=>{c.beginPath();c.moveTo(-34,y);c.quadraticCurveTo(0,y+4,34,y);c.stroke()});
   for(let lx=-26;lx<=26;lx+=8)E(lx,-26,5.5,5,'#f8fbff');c.strokeStyle='#e7f5ff';c.lineWidth=1.8;c.beginPath();c.moveTo(0,-22);c.lineTo(0,3);c.stroke();E(0,-3,2,2.6,'#ffd45a');
  }else if(outfitId==11){
   const hg=c.createLinearGradient(0,-28,0,3);hg.addColorStop(0,'#4dabf7');hg.addColorStop(1,'#1c64c8');P(hg,[[-32,-25],[32,-25],[36,-2],[0,3],[-36,-2]]);
   P('#ffd45a',[[-30,-9],[30,-9],[31,-4],[-31,-4]]);P('#ff4d6d',[[-12,-27],[12,-27],[7,-18],[-7,-18]]);
   c.fillStyle='#ffd45a';c.beginPath();for(let i=0;i<10;i++){const r=i%2?3.4:8,a=-Math.PI/2+i*Math.PI/5;c.lineTo(Math.cos(a)*r,-14+Math.sin(a)*r)}c.closePath();c.fill();
  }else if(outfitId==12){
    P('#fff6e0',[[-35,-18],[35,-18],[37,-1],[14,5],[0,-3],[-14,5],[-37,-1]]);
    c.strokeStyle='#d9c59a';c.lineWidth=1.3;[-1,1].forEach(d=>{[14,23].forEach(x=>{c.beginPath();c.moveTo(d*8,-15);c.quadraticCurveTo(d*x,-10,d*(x+5),0);c.stroke()})});
    P('#fdeac2',[[-7,-17],[7,-17],[5,4],[0,7],[-5,4]]);c.beginPath();[-2.5,2.5].forEach(x=>{c.moveTo(x,-15);c.lineTo(x*.6,4)});c.stroke();
    P('#e0852b',[[-35,-20],[35,-20],[35,-16],[-35,-16]]);c.strokeStyle='#d4a017';c.lineWidth=2;c.beginPath();c.moveTo(-37,-2);c.lineTo(-14,3.5);c.lineTo(0,-4);c.lineTo(14,3.5);c.lineTo(37,-2);c.stroke();
   }
  c.restore();
  c.lineCap='round';c.strokeStyle='#223';
  [-1,1].forEach(d=>{const ex=d*17;const isSh=expr.startsWith('shock');E(ex,-56,isSh?15.5:14,isSh?15.5:14,k.b);E(ex,-57,isSh?12.2:10.5,isSh?12.2:10.5,'#fff');
   const shut=expr=='happy'||(expr=='wink'&&d==1);
   if(shut){c.lineWidth=3;c.beginPath();c.arc(ex,-54,6.5,Math.PI*1.15,Math.PI*1.85);c.stroke()}
   else if(expr=='dizzy'){c.lineWidth=2.6;c.beginPath();c.moveTo(ex-4,-61);c.lineTo(ex+4,-53);c.moveTo(ex+4,-61);c.lineTo(ex-4,-53);c.stroke()}
   else if(blink>.5||expr=='sleepy'){c.lineWidth=3;c.beginPath();c.moveTo(ex-7,-57);c.quadraticCurveTo(ex,expr=='sleepy'?-52:-57,ex+7,-57);c.stroke()}
   else if(expr=='love'){c.fillStyle='#ff4d6d';c.beginPath();c.moveTo(ex,-50);c.bezierCurveTo(ex-10,-57,ex-4,-65,ex,-59);c.bezierCurveTo(ex+4,-65,ex+10,-57,ex,-50);c.fill();E(ex-2.5,-58,1.6,1.6,'#fff')}
   else if(expr=='shock'){const jx=Math.sin(T*55+d)*1.1,jy=Math.cos(T*47)*1.0;E(ex+jx,-57+jy,3.4,3.4,'#223');E(ex+jx+1.2,-58.2+jy,1.3,1.3,'#fff');c.lineWidth=2.6;c.beginPath();c.moveTo(ex-7,-71);c.quadraticCurveTo(ex,-77,ex+7,-71);c.stroke()}
   else if(expr=='shock1'){c.lineWidth=2.4;const sp=T*14*d;c.beginPath();for(let a=0;a<12;a++){const r=1.5+a*.78,ang=sp+a*.9;a?c.lineTo(ex+Math.cos(ang)*r,-57+Math.sin(ang)*r):c.moveTo(ex+Math.cos(ang)*r,-57+Math.sin(ang)*r)}c.stroke();c.beginPath();c.moveTo(ex-7,-73);c.lineTo(ex+7,-70);c.stroke()}
   else if(expr=='shock2'){if(d==-1){c.lineWidth=3;c.beginPath();c.moveTo(ex-6,-62);c.lineTo(ex+5,-57);c.lineTo(ex-6,-52);c.stroke()}else{const jx=Math.sin(T*42)*1.2;E(ex+jx,-57,3.1,3.1,'#223');E(ex+jx+1,-58.2,1.2,1.2,'#fff');c.lineWidth=2.6;c.beginPath();c.moveTo(ex-6,-72);c.quadraticCurveTo(ex,-78,ex+7,-72);c.stroke()}}
   else if(expr=='shock3'){E(ex,-56.5,2.2,2.2,'#223');c.lineWidth=2.2;c.beginPath();c.moveTo(ex-8,-71);c.lineTo(ex+8,-71);c.stroke()}
   else{const bh=expr=='charge'?.62:(expr=='smug'||expr=='taunt')?.7:expr=='angry'?.78:1-blink*1.6;E(ex+1,-56,expr=='jump'||expr=='sparkle'?7.6:6.8,Math.max(.8,7.2*bh),'#223');
    if(bh>.4){E(ex+3.2,-59,2.9,2.9*bh,'#fff');E(ex-2,-53,1.5,1.5,'#fff');
     if(expr=='sparkle'){c.fillStyle='#fff';c.beginPath();c.moveTo(ex-3,-64);c.lineTo(ex-2,-61);c.lineTo(ex+1,-60);c.lineTo(ex-2,-59);c.lineTo(ex-3,-56);c.lineTo(ex-4,-59);c.lineTo(ex-7,-60);c.lineTo(ex-4,-61);c.closePath();c.fill()}}}
   if(expr=='charge'){c.lineWidth=2.5;c.beginPath();c.moveTo(ex-d*7,-65);c.lineTo(ex+d*5,-62);c.stroke()}
   if(expr=='smug'||expr=='taunt'){c.lineWidth=2.4;c.beginPath();c.moveTo(ex-7,-64+d*1.5);c.lineTo(ex+7,-66-d*1.5);c.stroke()}
   if(expr=='angry'){c.lineWidth=3.2;c.strokeStyle='#5a1a1a';c.beginPath();c.moveTo(ex+d*9,-73);c.lineTo(ex-d*6,-63);c.stroke();c.strokeStyle='#223'}
   if(k.lash){c.lineWidth=2.5;c.beginPath();c.moveTo(ex+d*9,-63);c.lineTo(ex+d*16,-69);c.moveTo(ex+d*11,-58);c.lineTo(ex+d*19,-60);c.stroke()}});
  {const ba=expr=='love'?.7:.45;E(-24,-38,6.5,4.2,'rgba(255,80,140,'+ba+')');E(24,-38,6.5,4.2,'rgba(255,80,140,'+ba+')')}
  c.strokeStyle='#223';
  if(expr=='shock'){E(0,-35,6.2,8.4,'#223');E(0,-34,4.2,6.2,'#ff5e7e');E(0,-31,3.2,2.4,'#ff9eb8');
   c.fillStyle='#72d6ff';c.beginPath();c.moveTo(27,-71);c.quadraticCurveTo(33,-60,27,-57);c.quadraticCurveTo(21,-60,27,-71);c.fill();E(25.6,-62,1.2,2.2,'rgba(255,255,255,.8)');
   c.strokeStyle='#ffe84d';c.lineWidth=2.8;[[-36,-76,-46,-83],[-38,-66,-49,-68],[36,-76,46,-83],[38,-66,49,-68]].forEach(([a,b,cc,dd])=>{c.beginPath();c.moveTo(a,b);c.lineTo(cc,dd);c.stroke()});c.strokeStyle='#223'}
  else if(expr=='shock1'){c.lineWidth=2.8;c.beginPath();c.moveTo(-10,-36);c.quadraticCurveTo(-5,-42,0,-35);c.quadraticCurveTo(5,-29,10,-36);c.stroke();
   c.fillStyle='#72d6ff';[[-30,-68],[32,-62],[24,-78]].forEach(([sx,sy],i)=>{const yy=sy+((T*40+i*12)%14);c.beginPath();c.moveTo(sx,yy-6);c.quadraticCurveTo(sx+4,yy+1,sx,yy+3);c.quadraticCurveTo(sx-4,yy+1,sx,yy-6);c.fill()})}
  else if(expr=='shock2'){c.lineWidth=2.6;c.beginPath();c.moveTo(-7,-34);c.quadraticCurveTo(0,-39,8,-35);c.stroke();
   c.fillStyle='#72d6ff';c.beginPath();c.moveTo(28,-70);c.quadraticCurveTo(33,-60,28,-57);c.quadraticCurveTo(23,-60,28,-70);c.fill()}
  else if(expr=='shock3'){E(0,-34,3.2,4,'#ff6b8b');c.strokeStyle='#7cb8f0';c.lineWidth=2;[-16,-8,0,8,16].forEach(lx=>{c.beginPath();c.moveTo(lx,-84);c.lineTo(lx,-72);c.stroke()});c.strokeStyle='#223'}
  else if(expr=='jump'){E(0,-36,5.5,6.5,'#ff6b8b');E(0,-34,3.5,3,'#ff9eb8')}
  else if(expr=='dizzy'){c.lineWidth=2.4;c.beginPath();c.moveTo(-8,-37);c.quadraticCurveTo(-4,-41,0,-37);c.quadraticCurveTo(4,-33,8,-37);c.stroke()}
  else if(expr=='charge'){c.lineWidth=2.6;c.beginPath();c.moveTo(-7,-38);c.lineTo(7,-38);c.stroke()}
  else if(expr=='sleepy'){E(0,-37,2.8,3.3,'#ff6b8b');c.fillStyle='rgba(255,255,255,.9)';c.font='700 15px Fredoka,sans-serif';c.fillText('z',26,-78);c.font='700 10px Fredoka,sans-serif';c.fillText('z',36,-88)}
  else if(expr=='smug'){c.lineWidth=2.6;c.beginPath();c.moveTo(-8,-38);c.quadraticCurveTo(2,-33,10,-42);c.stroke()}
  else if(expr=='angry'){c.lineWidth=2.8;c.beginPath();c.moveTo(-10,-33);c.quadraticCurveTo(0,-43,10,-33);c.stroke();E(-24,-38,7,4.6,'rgba(255,40,40,.55)');E(24,-38,7,4.6,'rgba(255,40,40,.55)');c.strokeStyle='#ff3b3b';c.lineWidth=2.6;c.beginPath();c.moveTo(27,-80);c.lineTo(33,-86);c.moveTo(33,-80);c.lineTo(27,-86);c.moveTo(30,-90);c.lineTo(30,-76);c.stroke();c.strokeStyle='#223'}
  else{c.lineWidth=2.6;c.beginPath();c.arc(0,-40,expr=='love'?10:9,.15*Math.PI,.85*Math.PI);c.stroke();if(expr=='blep'||expr=='taunt'){E(4,-31,3.6,5,'#ff7f9f');c.lineWidth=1;c.beginPath();c.moveTo(4,-34);c.lineTo(4,-29);c.stroke()}}












 k.x.forEach(x=>{
  if(x=='bow'){P('#ff3d8b',[[-24,-72],[-40,-80],[-40,-64]]);P('#ff3d8b',[[-24,-72],[-8,-80],[-8,-64]]);E(-24,-72,4.5,4.5,'#ffd1e6')}
  if(x=='crown'){P('#ffbd1a',[[-13,-66],[-13,-84],[-6,-75],[0,-88],[6,-75],[13,-84],[13,-66]]);E(0,-72,3,3,'#ff4d6d')}
  if(x=='tiara'){P('#e8e4ff',[[-12,-66],[-10,-78],[-4,-71],[0,-82],[4,-71],[10,-78],[12,-66]]);E(0,-71,3.2,3.2,'#ff6ab0')}
  if(x=='cap'){P('#ff7a3d',[[-11,-67],[0,-92],[11,-67]]);P('#fff',[[-6,-77],[6,-77],[8,-72],[-8,-72]]);E(0,-93,4,4,'#ffd23d')}});
 if(jewelId==1||jewelId==3){
  [-1,1].forEach(d=>{const jx=d*33,jy=-42;
   const jg=c.createLinearGradient(jx-5,jy,jx+5,jy+16);jg.addColorStop(0,'#fff3a8');jg.addColorStop(.5,'#ffd23d');jg.addColorStop(1,'#b87300');
   E(jx,jy,3.6,3.6,'#ffd23d');E(jx,jy,1.8,1.8,'#e6194b');
   P(jg,[[jx-1,jy+3],[jx+1,jy+3],[jx+6,jy+13],[jx-6,jy+13]]);
   [-4,0,4].forEach(px=>E(jx+px,jy+15,1.6,1.6,'#fff8eb'))});
 }
 if(jewelId==2||jewelId==3){
  E(0,-54,2.8,2.8,'#d90429');E(0,-54,1.2,1.2,'#ffd45a');
  c.strokeStyle='#ffd23d';c.lineWidth=2.2;c.beginPath();c.arc(-8,-38,7.5,0.1,Math.PI*1.65);c.stroke();
  E(-14,-34,2.2,2.2,'#fff');E(-12,-31,1.7,1.7,'#ff4d6d');
  c.strokeStyle='rgba(255,220,100,.85)';c.lineWidth=1.1;c.beginPath();c.moveTo(-15,-39);c.quadraticCurveTo(-24,-34,-32,-42);c.stroke();
 }
 if(jewelId==3){
  c.strokeStyle='#ffd23d';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-69);c.lineTo(0,-58);c.stroke();
  E(0,-58,4.2,4.2,'#ffd23d');E(0,-58,2.1,2.1,'#ff3d8b');E(-1,-59,.9,.9,'#fff');
 }
 if(hatId==1){E(0,-69,33,6.5,'#f4cf6d');c.strokeStyle='#d4a030';c.lineWidth=1.2;c.stroke();P('#e6b84c',[[-16,-70],[-12,-85],[12,-85],[16,-70]]);c.fillStyle='#ff6b7a';c.fillRect(-13,-74,26,4);E(12,-72,3,3,'#ff9ec4')}
 else if(hatId==2){[[-14,-68,'#ff7eb6'],[0,-71,'#ffd45a'],[14,-68,'#c59bff']].forEach(([fx2,fy2,fc])=>{for(let a=0;a<5;a++){const ag=a*1.26;E(fx2+Math.cos(ag)*4.5,fy2+Math.sin(ag)*4.5,3,3,fc)}E(fx2,fy2,2.5,2.5,'#fff')})}
 else if(hatId==3){const lg2=c.createLinearGradient(0,-63,0,-50);lg2.addColorStop(0,'#374151');lg2.addColorStop(1,'#111827');c.fillStyle=lg2;c.beginPath();c.roundRect(-29,-63,24,13,4);c.roundRect(5,-63,24,13,4);c.fill();c.fillStyle='#ffd23d';c.fillRect(-6,-59,12,3);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(-24,-60);c.lineTo(-18,-53);c.moveTo(10,-60);c.lineTo(16,-53);c.stroke()}
 else if(hatId==4){
  [[-16,-70,-.3],[16,-70,.3]].forEach(([ex,ey,er])=>{c.save();c.translate(ex,ey);c.rotate(er);P('#ff9ec4',[[-10,6],[0,-16],[10,6]]);P('#ffd6e8',[[-5,4],[0,-9],[5,4]]);c.restore()});
  E(0,-67,3.5,3.5,'#ffd23d');E(-1,-68,1.2,1.2,'#fff');
  }else if(hatId==5){const pg=c.createLinearGradient(-12,-98,12,-67);pg.addColorStop(0,'#ff7eb6');pg.addColorStop(1,'#c77dff');P(pg,[[-13,-67],[0,-99],[13,-67]]);c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(-9,-76);c.lineTo(8,-82);c.moveTo(-5,-86);c.lineTo(4,-90);c.stroke();E(0,-100,4.4,4.4,'#ffd23d');E(-5,-73,1.6,1.6,'#ffd23d');E(6,-72,1.6,1.6,'#58b8ff')}
  else if(hatId==6){E(0,-68,31,6.5,'#5b2ea6');const wg=c.createLinearGradient(0,-104,0,-68);wg.addColorStop(0,'#8b5cf6');wg.addColorStop(1,'#5b2ea6');P(wg,[[-16,-69],[-2,-100],[10,-108],[8,-96],[16,-69]]);c.strokeStyle='#ffd23d';c.lineWidth=2.4;c.beginPath();c.moveTo(-15,-73);c.lineTo(15,-73);c.stroke();E(-1,-86,2.6,2.6,'#ffe066');E(5,-79,1.6,1.6,'#fff')}
  else if(hatId==7){c.strokeStyle='#8a5a2b';c.lineWidth=2.2;c.beginPath();c.moveTo(0,-66);c.lineTo(0,-96);c.stroke();const ug=c.createLinearGradient(-32,-96,32,-96);ug.addColorStop(0,'#ff8fb3');ug.addColorStop(.5,'#ffd6e8');ug.addColorStop(1,'#ff8fb3');c.fillStyle=ug;c.beginPath();c.arc(0,-96,32,Math.PI,0);c.quadraticCurveTo(21,-90,10,-96);c.quadraticCurveTo(0,-90,-10,-96);c.quadraticCurveTo(-21,-90,-32,-96);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.4;c.beginPath();c.moveTo(-10,-96);c.quadraticCurveTo(-9,-110,0,-127);c.moveTo(10,-96);c.quadraticCurveTo(9,-110,0,-127);c.stroke()}
 c.restore()}

let W,H,DPR,WY,BY,bg,fs,sceneBlend=1,prevScene=0;
const bgc=document.createElement('canvas'),bgPrev=document.createElement('canvas');
const bCvs=document.createElement('canvas');bCvs.width=256;bCvs.height=128;let bCvsIdx=-1;
const wGlints=[...Array(24)].map(()=>({x:Math.random(),y:Math.random(),ph:Math.random()*6,sp:.7+Math.random()*1.2}));
let grass=[],grassKey='';
function buildGrass(){grass=[];const step=LOWG?9:(W<600?6:5);for(let x=-8;x<W+12;x+=step){const ho=Math.sin(x*.018+.8)*4,rl=Math.random(),tr=rl>.88,cl=!tr&&rl>.8;
 grass.push({x:x+(Math.random()-.5)*3,y:BY+ho+(Math.random()*8-5),h:tr?34+Math.random()*32:14+Math.random()*20,w:tr?2.6:1.4+Math.random()*1.3,
  bl:(Math.random()-.4)*5,fl:tr?1.4:.7+Math.random()*.6,ph:Math.random()*6,tn:Math.random(),tr,cl})}}
function buildBg(fade=false){
 if(fade&&bgc.width>0&&bgc.height>0){bgPrev.width=bgc.width;bgPrev.height=bgc.height;bgPrev.getContext('2d').drawImage(bgc,0,0);sceneBlend=0}else{sceneBlend=1}
 const k=SC[S.scene],c=bgc.getContext('2d');bgc.width=W*DPR;bgc.height=H*DPR;c.setTransform(DPR,0,0,DPR,0,0);
 let q=c.createLinearGradient(0,0,0,BY);q.addColorStop(0,k.t);q.addColorStop(1,k.b);c.fillStyle=q;c.fillRect(0,0,W,BY+4);
 const ox=W*.76,oy=BY*.43,or=Math.min(28,H*.04);
 q=c.createRadialGradient(ox,oy,or*.2,ox,oy,W*.22);q.addColorStop(0,k.mn?'rgba(225,250,240,.5)':'rgba(255,248,195,.75)');q.addColorStop(.35,k.mn?'rgba(180,230,220,.16)':'rgba(255,220,140,.25)');q.addColorStop(1,'rgba(255,255,230,0)');
 c.fillStyle=q;c.fillRect(0,0,W,BY+30);
 if(!k.mn){c.save();c.translate(ox,oy);for(let i=0;i<10;i++){c.rotate(Math.PI/5);const rg=c.createLinearGradient(0,0,or*3.2,0);rg.addColorStop(0,'rgba(255,246,190,.18)');rg.addColorStop(1,'rgba(255,246,190,0)');c.fillStyle=rg;c.beginPath();c.moveTo(0,-or*.25);c.lineTo(or*3.2,-or*.7);c.lineTo(or*3.2,or*.7);c.lineTo(0,or*.25);c.fill()}c.restore()}
 const og=c.createRadialGradient(ox-or*.25,oy-or*.25,or*.1,ox,oy,or);og.addColorStop(0,'#ffffff');og.addColorStop(.65,k.orb);og.addColorStop(1,k.mn?'#cde3d0':'#ffd269');
 c.fillStyle=og;c.beginPath();c.arc(ox,oy,or,0,7);c.fill();
 if(k.mn){c.fillStyle='rgba(140,175,165,.28)';[[ox-or*.3,oy-or*.15,or*.22],[ox+or*.28,oy+or*.2,or*.16],[ox+or*.05,oy-or*.4,or*.12]].forEach(m=>{c.beginPath();c.arc(m[0],m[1],m[2],0,7);c.fill()})}
 if(!GLW.on){
 // Rich multi-stop water depth gradient
 q=c.createLinearGradient(0,BY,0,H);q.addColorStop(0,k.w1);q.addColorStop(.45,k.w1);q.addColorStop(1,k.w2);c.fillStyle=q;c.fillRect(0,BY,W,H-BY);
 // Soft underwater depth shadow near bank & lower pond
 const bs=c.createLinearGradient(0,BY,0,BY+48);bs.addColorStop(0,'rgba(4,22,26,.28)');bs.addColorStop(1,'rgba(4,22,26,0)');c.fillStyle=bs;c.fillRect(0,BY,W,48);
 // Shimmering orb reflection column on water
 const rf=c.createRadialGradient(ox,BY+52,10,ox,BY+90,W*.22);rf.addColorStop(0,'rgba(255,250,220,.30)');rf.addColorStop(.5,'rgba(255,250,220,.10)');rf.addColorStop(1,'rgba(255,250,220,0)');
 c.fillStyle=rf;c.fillRect(0,BY,W,H-BY);}

 const ms=c.createLinearGradient(0,BY-8,0,BY+26);ms.addColorStop(0,'rgba(255,255,255,0)');ms.addColorStop(.35,'rgba(215,250,238,.14)');ms.addColorStop(1,'rgba(255,255,255,0)');
 c.fillStyle=ms;c.fillRect(0,BY-8,W,34);{const gk=W+'x'+H;if(gk!=grassKey||!grass.length){grassKey=gk;buildGrass()}}}
function rs(){UIK=uiScale();W=innerWidth/UIK;H=innerHeight/UIK;DPR=gfxDPR()*UIK;document.documentElement.style.setProperty('--uiz',UIK);cv.width=W*DPR;cv.height=H*DPR;WY=H*.64;BY=H*.26;fs=W<520?.62:.8;buildBg();pads.forEach(p=>p.y=WY+p.oy);const minPY=H*.29;
 fishFams.forEach((f,i)=>f.y=Math.min(H-45,minPY+35+(i%3)*Math.max(35,(H-minPY)*.22)));
 dolphs.forEach((d,i)=>d.y=Math.min(H-60,minPY+28+i*48));
 mist.forEach(m=>m.y=minPY+Math.random()*Math.max(40,H-minPY-40));lanterns.forEach((l,i)=>l.y=minPY+16+i*Math.max(14,(WY-minPY-58)/5));turtle.x=W*.16;turtle.y=minPY+32;ducks.y=minPY+22;striders.forEach((st2,i)=>st2.y=minPY+48+i*32);}
addEventListener('resize',()=>{rs();checkRot()});addEventListener('orientationchange',()=>setTimeout(()=>{rs();checkRot()},150));

const REV_COSTS=[100,250,500,1000,2000];let revives=0,st='menu',pads=[],cur=0,fx=0,fy=0,jx0,jy0,jx1,jy1,jp,jd,jh,pv=0,pph=0,pspd=.25,sc=0,cmb=0,hearts=3,earned=0,cam=0,tcam=0,T=0,stt=0,rip=[],par=[],txt=[],landed=0,bugs=[],hasShield=false,windPx=0;
function mkSprite(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x,w,h);return c}
const nemoSp=mkSprite(220,104,c=>{
 c.translate(110,52);
 c.fillStyle='rgba(4,20,22,.2)';c.beginPath();c.ellipse(-4,14,50,15,0,0,7);c.fill();
 const tg=c.createLinearGradient(-46,0,-88,0);tg.addColorStop(0,'#ff681c');tg.addColorStop(.75,'#ff8e3c');tg.addColorStop(.88,'#1a1210');tg.addColorStop(1,'#fff8f0');
 c.fillStyle=tg;c.beginPath();c.moveTo(-46,0);c.quadraticCurveTo(-70,-28,-86,-16);c.quadraticCurveTo(-92,0,-86,16);c.quadraticCurveTo(-70,28,-46,0);c.fill();
 c.fillStyle='#ff6d1f';c.beginPath();c.moveTo(22,-19);c.quadraticCurveTo(4,-40,-14,-26);c.quadraticCurveTo(-28,-36,-42,-14);c.closePath();c.fill();
 c.strokeStyle='#1b1412';c.lineWidth=2.5;c.beginPath();c.moveTo(20,-20);c.quadraticCurveTo(4,-39,-14,-26);c.quadraticCurveTo(-28,-35,-40,-15);c.stroke();
 c.fillStyle='#ff7224';c.beginPath();c.ellipse(-6,22,13,7,.45,0,7);c.fill();c.strokeStyle='#1b1412';c.lineWidth=2;c.stroke();
 const bp=()=>{c.beginPath();c.moveTo(64,2);c.quadraticCurveTo(54,-22,16,-24);c.quadraticCurveTo(-22,-23,-52,-8);c.quadraticCurveTo(-56,0,-52,8);c.quadraticCurveTo(-22,23,16,24);c.quadraticCurveTo(54,22,64,2);c.closePath()};
 bp();const bg=c.createRadialGradient(14,-8,6,4,2,68);bg.addColorStop(0,'#ffa347');bg.addColorStop(.45,'#ff6b1a');bg.addColorStop(.85,'#e6460b');bg.addColorStop(1,'#b52e04');c.fillStyle=bg;c.fill();
 c.save();bp();c.clip();
 const band=(cx,wb,bu)=>{c.fillStyle='#161110';c.beginPath();c.moveTo(cx+wb*.5+3,-30);c.quadraticCurveTo(cx+wb*.5+bu+3,0,cx+wb*.5+3,30);c.lineTo(cx-wb*.5-3,30);c.quadraticCurveTo(cx-wb*.5+bu-3,0,cx-wb*.5-3,-30);c.fill();
  c.fillStyle='#fff';c.beginPath();c.moveTo(cx+wb*.5,-30);c.quadraticCurveTo(cx+wb*.5+bu,0,cx+wb*.5,30);c.lineTo(cx-wb*.5,30);c.quadraticCurveTo(cx-wb*.5+bu,0,cx-wb*.5,-30);c.fill()};
 band(30,9.5,5);band(-3,13.5,7);band(-38,7.5,3);c.restore();
 c.save();c.translate(18,6);c.rotate(.25);c.fillStyle='rgba(255,120,40,.9)';c.beginPath();c.ellipse(-6,4,14,9,-.35,0,7);c.fill();c.strokeStyle='#18100e';c.lineWidth=1.8;c.stroke();c.restore();
 c.fillStyle='#ffb84d';c.beginPath();c.arc(47,-5,6.5,0,7);c.fill();c.fillStyle='#0d0c0c';c.beginPath();c.arc(47,-5,3.5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(45.6,-6.5,1.5,0,7);c.fill();
});
const tangSp=mkSprite(220,104,c=>{
 c.translate(110,52);
 c.fillStyle='rgba(4,20,22,.2)';c.beginPath();c.ellipse(-4,15,50,15,0,0,7);c.fill();
 const tg=c.createLinearGradient(-46,0,-88,0);tg.addColorStop(0,'#ffd43b');tg.addColorStop(.85,'#ffe066');tg.addColorStop(1,'#111827');
 c.fillStyle=tg;c.beginPath();c.moveTo(-44,0);c.lineTo(-86,-22);c.quadraticCurveTo(-78,0,-86,22);c.closePath();c.fill();
 c.fillStyle='#1d4ed8';c.beginPath();c.moveTo(26,-18);c.quadraticCurveTo(-10,-38,-46,-10);c.closePath();c.fill();
 c.beginPath();c.moveTo(14,18);c.quadraticCurveTo(-14,34,-42,10);c.closePath();c.fill();
 const bp=()=>{c.beginPath();c.moveTo(64,2);c.quadraticCurveTo(48,-26,6,-26);c.quadraticCurveTo(-28,-22,-52,-6);c.quadraticCurveTo(-52,6,-28,22);c.quadraticCurveTo(6,26,48,20);c.quadraticCurveTo(60,12,64,2);c.closePath()};
 bp();const bg=c.createRadialGradient(18,-8,6,4,0,66);bg.addColorStop(0,'#60a5fa');bg.addColorStop(.5,'#2563eb');bg.addColorStop(1,'#1e3a8a');c.fillStyle=bg;c.fill();
 c.save();bp();c.clip();
 c.fillStyle='#0f172a';c.beginPath();c.moveTo(34,-4);c.quadraticCurveTo(10,-24,-36,-12);c.quadraticCurveTo(-18,0,-36,12);c.quadraticCurveTo(10,16,22,4);c.fill();
 c.fillStyle='#3b82f6';c.beginPath();c.ellipse(-6,0,16,7,0,0,7);c.fill();c.restore();
 c.fillStyle='rgba(253,224,71,.85)';c.beginPath();c.ellipse(12,8,13,7,-.35,0,7);c.fill();
 c.fillStyle='#0f172a';c.beginPath();c.arc(46,-4,4.5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(44.8,-5.4,1.5,0,7);c.fill();
});
const goldSp=mkSprite(220,104,c=>{
 c.translate(110,52);
 const vg=c.createLinearGradient(-34,0,-98,0);vg.addColorStop(0,'rgba(251,191,36,.88)');vg.addColorStop(.6,'rgba(253,230,138,.58)');vg.addColorStop(1,'rgba(255,255,255,.16)');
 c.fillStyle=vg;c.beginPath();c.moveTo(-36,0);c.quadraticCurveTo(-68,-34,-96,-20);c.quadraticCurveTo(-76,0,-96,20);c.quadraticCurveTo(-68,34,-36,0);c.fill();
 c.fillStyle='rgba(252,211,77,.65)';c.beginPath();c.moveTo(20,-16);c.quadraticCurveTo(-18,-38,-52,-14);c.closePath();c.fill();
 const bg=c.createRadialGradient(16,-6,5,4,2,56);bg.addColorStop(0,'#fef08a');bg.addColorStop(.45,'#f59e0b');bg.addColorStop(.9,'#b45309');bg.addColorStop(1,'#78350f');
 c.fillStyle=bg;c.beginPath();c.moveTo(58,2);c.quadraticCurveTo(40,-20,4,-20);c.quadraticCurveTo(-28,-16,-42,0);c.quadraticCurveTo(-28,16,4,20);c.quadraticCurveTo(40,20,58,2);c.closePath();c.fill();
 c.fillStyle='rgba(254,240,138,.72)';c.beginPath();c.ellipse(12,8,15,7,-.4,0,7);c.fill();
 c.fillStyle='#1c1917';c.beginPath();c.arc(42,-4,4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(41,-5.2,1.4,0,7);c.fill();
});
const dolphSp=mkSprite(200,96,c=>{
 c.translate(100,52);
 // Back pectoral fin
 c.fillStyle='#446e8e';c.beginPath();c.moveTo(22,8);c.quadraticCurveTo(12,26,-1,22);c.quadraticCurveTo(9,13,12,7);c.fill();
 // Dorsal fin with wet edge
 c.fillStyle='#4c799b';c.beginPath();c.moveTo(-4,-11);c.quadraticCurveTo(-18,-39,-31,-34);c.quadraticCurveTo(-19,-18,-24,-9);c.closePath();c.fill();
 c.strokeStyle='rgba(210,242,255,.55)';c.lineWidth=1.8;c.beginPath();c.moveTo(-6,-13);c.quadraticCurveTo(-18,-35,-28,-32);c.stroke();
 // Main sleek body
 const bg=c.createLinearGradient(0,-22,0,18);bg.addColorStop(0,'#3e6c8f');bg.addColorStop(.4,'#6899bc');bg.addColorStop(.78,'#b8d9eb');bg.addColorStop(1,'#edf7fc');
 c.fillStyle=bg;c.beginPath();c.moveTo(76,3);c.quadraticCurveTo(61,-1,53,-7);c.quadraticCurveTo(25,-24,-20,-15);c.quadraticCurveTo(-56,-7,-76,6);c.quadraticCurveTo(-52,13,-18,13);c.quadraticCurveTo(26,17,58,8);c.quadraticCurveTo(70,6,76,3);c.fill();
 // Cream belly contour
 c.fillStyle='rgba(244,251,255,.86)';c.beginPath();c.moveTo(54,7);c.quadraticCurveTo(18,15,-26,11);c.quadraticCurveTo(-4,3,26,3);c.closePath();c.fill();
 // Glossy wet specular highlight along back
 c.strokeStyle='rgba(255,255,255,.62)';c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(-24,-10);c.quadraticCurveTo(14,-19,44,-7);c.stroke();
 // Tail flukes
 c.fillStyle='#456f8f';c.beginPath();c.moveTo(-74,5);c.quadraticCurveTo(-92,-13,-96,-3);c.quadraticCurveTo(-83,6,-94,18);c.quadraticCurveTo(-82,15,-74,5);c.fill();
 // Foreground pectoral fin
 c.fillStyle='#5988ab';c.beginPath();c.moveTo(15,6);c.quadraticCurveTo(3,23,-10,21);c.quadraticCurveTo(3,12,5,6);c.fill();
 // Happy smiling mouth line
 c.strokeStyle='#223b4f';c.lineWidth=1.8;c.beginPath();c.moveTo(73,3);c.quadraticCurveTo(60,7,48,3);c.stroke();
 // Expressive glossy eye
 c.fillStyle='#10202b';c.beginPath();c.arc(46,-2,2.9,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(47,-3,1.05,0,7);c.fill();
 c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(45,-1,.55,0,7);c.fill();
 // Cute blush dot
 c.fillStyle='rgba(255,150,185,.35)';c.beginPath();c.ellipse(42,3,3,1.6,0,0,7);c.fill();
});
function mkLeaf(hasFl,seed,isGold=false,isIce=false){return mkSprite(320,320,c=>{
 const cx=160,cy=160,rad=130;
 const sg=c.createRadialGradient(cx,cy+10,rad*.4,cx,cy+10,rad+18);
 sg.addColorStop(0,isGold?'rgba(80,45,0,.45)':'rgba(3,18,18,.52)');sg.addColorStop(.75,'rgba(3,18,18,.22)');sg.addColorStop(1,'rgba(3,18,18,0)');
 c.fillStyle=sg;c.beginPath();c.arc(cx,cy+10,rad+18,0,7);c.fill();
 const path=()=>{c.beginPath();for(let i=0;i<=160;i++){const a=(i/160)*Math.PI*2;
  const wv=Math.sin(a*9+seed)*3.5+Math.cos(a*5-seed)*2.2;
  let nt=0;if(a>.22&&a<.44)nt=(1-Math.abs(a-.33)/.11)*24;
  const r=rad+wv-nt,px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;i?c.lineTo(px,py):c.moveTo(px,py)}c.closePath()};
 path();const lg=c.createRadialGradient(cx-24,cy-24,8,cx,cy,rad+6);
 if(isGold){lg.addColorStop(0,'#fffce0');lg.addColorStop(.18,'#ffe36e');lg.addColorStop(.55,'#f5b82e');lg.addColorStop(.86,'#c47c0e');lg.addColorStop(1,'#7a4604')}
 else if(isIce){lg.addColorStop(0,'#f4feff');lg.addColorStop(.2,'#bdf2ff');lg.addColorStop(.58,'#62cef5');lg.addColorStop(.88,'#268cc7');lg.addColorStop(1,'#124f82')}
 else{lg.addColorStop(0,'#9be8a4');lg.addColorStop(.18,'#66c97a');lg.addColorStop(.65,'#3b9b5e');lg.addColorStop(.92,'#277045');lg.addColorStop(1,'#1b4f32')}
 c.fillStyle=lg;c.fill();
 c.save();path();c.clip();
 if(isGold){const sh=c.createLinearGradient(cx-rad,cy-rad,cx+rad,cy+rad);sh.addColorStop(0,'rgba(255,255,255,.45)');sh.addColorStop(.45,'rgba(255,245,180,.05)');sh.addColorStop(.6,'rgba(255,255,230,.38)');sh.addColorStop(1,'rgba(255,210,90,0)');c.fillStyle=sh;c.fillRect(0,0,320,320)}
 if(isIce){const sh=c.createLinearGradient(cx-rad,cy-rad,cx+rad,cy+rad);sh.addColorStop(0,'rgba(255,255,255,.55)');sh.addColorStop(.5,'rgba(190,245,255,.12)');sh.addColorStop(1,'rgba(255,255,255,.32)');c.fillStyle=sh;c.fillRect(0,0,320,320)}
 c.strokeStyle=isGold?'rgba(255,252,215,.72)':isIce?'rgba(235,252,255,.78)':'rgba(205,255,200,.35)';c.lineWidth=4;c.beginPath();c.arc(cx+3,cy+3,rad-1,Math.PI*.85,Math.PI*1.75);c.stroke();
 for(let v=0;v<18;v++){const a=(v/18)*Math.PI*2+seed*.15;if(a>.23&&a<.43)continue;
  const er=rad-6,ex=cx+Math.cos(a)*er,ey=cy+Math.sin(a)*er,kx=cx+Math.cos(a+.08)*er*.55,ky=cy+Math.sin(a+.08)*er*.55;
  c.strokeStyle=isGold?'rgba(255,246,185,.58)':isIce?'rgba(230,252,255,.62)':'rgba(182,245,185,.38)';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.quadraticCurveTo(kx,ky,ex,ey);c.stroke();
  const bx=cx+Math.cos(a)*er*.65,by=cy+Math.sin(a)*er*.65;
  c.strokeStyle=isGold?'rgba(255,246,185,.36)':isIce?'rgba(230,252,255,.38)':'rgba(182,245,185,.24)';c.lineWidth=1.2;c.beginPath();c.moveTo(bx,by);c.lineTo(cx+Math.cos(a+.14)*er*.92,cy+Math.sin(a+.14)*er*.92);c.stroke()}
 const hg=c.createRadialGradient(cx,cy,1,cx,cy,18);hg.addColorStop(0,isGold||isIce?'#ffffff':'#e8f7c8');hg.addColorStop(.5,isGold?'#ffe57f':isIce?'#b5f0ff':'#a8e6a3');hg.addColorStop(1,'rgba(255,230,140,0)');
 c.fillStyle=hg;c.beginPath();c.arc(cx,cy,18,0,7);c.fill();
 const dew=(dx,dy,dr)=>{c.fillStyle='rgba(10,40,28,.25)';c.beginPath();c.arc(dx+1.5,dy+2.5,dr,0,7);c.fill();
  const dg=c.createRadialGradient(dx-dr*.3,dy-dr*.3,.5,dx,dy,dr);dg.addColorStop(0,'rgba(255,255,255,.92)');dg.addColorStop(.45,'rgba(200,255,245,.65)');dg.addColorStop(1,'rgba(90,190,160,.35)');
  c.fillStyle=dg;c.beginPath();c.arc(dx,dy,dr,0,7);c.fill()};
 dew(cx-46,cy-34,6.5);dew(cx-56,cy-22,3.8);dew(cx+38,cy+44,5);c.restore();
 if(hasFl){const fx=cx+44,fy=cy-42;c.fillStyle='rgba(12,42,26,.32)';c.beginPath();c.ellipse(fx+3,fy+6,30,22,0,0,7);c.fill();
  const pet=(a,l,w,o,i)=>{c.save();c.translate(fx,fy);c.rotate(a);const pg=c.createLinearGradient(0,0,l,0);pg.addColorStop(0,i);pg.addColorStop(1,o);
   c.fillStyle=pg;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-w,l,0);c.quadraticCurveTo(l*.5,w,0,0);c.fill();c.restore()};
  for(let p=0;p<8;p++)pet((p/8)*Math.PI*2,30,11,'#e86f92','#fcdbe4');
  for(let p=0;p<6;p++)pet((p/6)*Math.PI*2+.25,21,8.5,'#f497b2','#fff2f6');
  const cg=c.createRadialGradient(fx,fy,1,fx,fy,10);cg.addColorStop(0,'#fff3a1');cg.addColorStop(.7,'#f5c249');cg.addColorStop(1,'#c9881e');
  c.fillStyle=cg;c.beginPath();c.arc(fx,fy,9,0,7);c.fill()}})}
const leafSp=[mkLeaf(0,1.1),mkLeaf(0,2.7),mkLeaf(1,4.2),mkLeaf(0,3.3,true),mkLeaf(0,5.1,false,true)];
const fishSp=[nemoSp,tangSp,nemoSp,goldSp];
const fishFams=fishSp.map((sp,f)=>({sp,x:110+f*310,y:0,v:.45+(f%3)*.12,ph:f*1.7,dt:f*1.9,diving:0,boost:0,
 babies:[...Array(3+(f%2))].map((_,b)=>({s:.16+(b%2)*.03,lx:36+b*19,oy:(b%2?-1:1)*(9+b*4.5),wp:b*.85}))}));
const dolphs=[0,1].map(d=>({x:d?880:320,y:0,v:.95+d*.25,ph:d*Math.PI,at:d*4.5,br:0}));
const twk=[];
function addTwk(x,y,n=5){for(let i=0;i<n;i++)twk.push({x:x+(Math.random()-.5)*28,y:y+(Math.random()-.5)*18,vx:(Math.random()-.5)*.45,vy:-.35-Math.random()*.45,l:.9+Math.random()*.5,ml:1.2,s:.45+Math.random()*.65,r:Math.random()*3,sp:(Math.random()-.5)*.08,c:i%2?'#ffe89e':'#fff'})}
const rain=[...Array(65)].map(()=>({x:Math.random()*1500,y:Math.random()*900,v:500+Math.random()*250}));
const mist=[...Array(8)].map(()=>({x:Math.random()*1500,y:0,s:1.2+Math.random(),v:12+Math.random()*16}));
const pet=[...Array(22)].map(()=>({x:Math.random()*1500,y:Math.random()*900,v:20+Math.random()*25,p:Math.random()*6}));
const ffl=[...Array(18)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*6}));
const lanterns=[...Array(5)].map((_,i)=>({x:i*260+80,y:0,v:9+i*2.5,ph:i*1.3}));
const turtle={x:140,y:0,wave:0},ducks={x:420,y:0,v:16,flap:0},striders=[0,1,2].map(i=>({x:180+i*240,y:0,vx:(i%2?1:-1)*28,ph:i*2}));
let magT=0,luckT=0,slowT=0,runT=0,recT=0,curRun=[],cbubs=[],geysers=[],starCoins=[],gflies=[],shootStars=[],rainbowT=0,wasRain=0,spotT=0,koiSwirl=0,lastTen=0,idleT=0,happyT=0,shockT=0,shockK=0,jetFly=0,jetTgt=-1,wasJet=0,cmbT=0,runMaxSkip=0,runPerfects=0;const CMB_MAX_T=6;const tadpole={x:0,y:0,heart:0};
const stars=[...Array(36)].map(()=>({x:Math.random(),y:Math.random()*.9,p:Math.random()*6}));
const clouds=[...Array(4)].map((_,i)=>({x:i*350,y:.3+Math.random()*.5,s:.8+Math.random()*.7,v:6+Math.random()*8}));
let sct=0,goalPad=0;
const WM=['auto','clear','rain','mist','petals','storm','glow'],WI={
 auto:'<svg class="ico" viewBox="0 0 24 24"><circle cx="8.5" cy="8.5" r="4" fill="#ffb830"/><path d="M7 17h9a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6-1A3.5 3.5 0 0 0 7 17z" fill="#7ec8f8"/><path d="M9 19l-1 3M13 19l-1 3M17 19l-1 3" stroke="#2f7fd6" stroke-width="2" stroke-linecap="round"/></svg>',
 clear:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.5" fill="#ffb830"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="#ffb830" stroke-width="2.2" stroke-linecap="round"/></svg>',
 rain:'<svg class="ico" viewBox="0 0 24 24"><path d="M6.5 15h11a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1A3.5 3.5 0 0 0 6.5 15z" fill="#7ec8f8"/><path d="M8.5 17.5l-1.2 3.5M12.5 17.5l-1.2 3.5M16.5 17.5l-1.2 3.5" stroke="#2f7fd6" stroke-width="2.2" stroke-linecap="round"/></svg>',
 mist:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h16M3 13h18M5 17h14" stroke="#6aa6b8" stroke-width="2.6" stroke-linecap="round"/></svg>',
 petals:'<svg class="ico" viewBox="0 0 24 24"><ellipse cx="12" cy="6.5" rx="3" ry="4.5" fill="#ff7eb6"/><ellipse cx="12" cy="17.5" rx="3" ry="4.5" fill="#ff7eb6"/><ellipse cx="6.5" cy="12" rx="4.5" ry="3" fill="#ff9cc6"/><ellipse cx="17.5" cy="12" rx="4.5" ry="3" fill="#ff9cc6"/><circle cx="12" cy="12" r="2.6" fill="#ffd23d"/></svg>'
};WI.storm='<svg class="ico" viewBox="0 0 24 24"><path d="M6.5 14h11a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6-1A3.5 3.5 0 0 0 6.5 14z" fill="#8896b3"/><path d="M13 13l-3 5h3l-2 5 6-7h-3.5l2-3z" fill="#ffd23d"/></svg>';WI.glow='<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="#ffe066"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2" stroke="#ffd23d" stroke-width="1.8" stroke-linecap="round"/><circle cx="19" cy="5" r="1.3" fill="#fff3a8"/><circle cx="5" cy="19" r="1.3" fill="#fff3a8"/></svg>';
let wm=0,wc='clear',wt=0,ri=0,mi=0,pi=0,gi=0,wIdx=0;const npcS=[...Array(5)].map(()=>({o:0}));

const maxJ=()=>W<520?Math.max(210,W*.66):Math.min(520,Math.max(290,W*.56)),minJ=()=>W<520?58:75;
function mkPad0(x,i){const sc2=W<520?.8:1,r=sc2*Math.max(42,68-i*.55)*(.95+Math.random()*.1),oy=(Math.random()-.5)*22,fl=i>0&&Math.random()<.25;
 let gold=i>1&&!fl&&Math.random()<.12,shd=i>1&&!fl&&!gold&&Math.random()<.10,bounce=i>1&&!fl&&!gold&&!shd&&Math.random()<.14,log=i>2&&!fl&&!gold&&!shd&&!bounce&&Math.random()<.11,magnet=i>1&&!fl&&!gold&&!shd&&!bounce&&!log&&Math.random()<.15,clover=i>1&&!fl&&!gold&&!shd&&!bounce&&!log&&!magnet&&Math.random()<.15,slow=i>2&&!fl&&!gold&&!shd&&!bounce&&!log&&!magnet&&!clover&&Math.random()<.14;
 if(i>1&&!fl&&!gold&&!shd&&!bounce&&!log&&!magnet&&!clover&&!slow&&i%3==0){const pk=i%9;if(pk==0)magnet=true;else if(pk==3)clover=true;else slow=true}
 const sink=i>30&&!fl&&!gold&&!shd&&!bounce&&!log&&!magnet&&!clover&&!slow&&Math.random()<.22,sinkMax=Math.max(3.5,+(7-Math.max(0,i-30)*.05).toFixed(2));return{x,r:log?r*1.22:r,oy,y:WY+oy,dx:0,fl,gold,shd,bounce,log,magnet,clover,slow,sink,sinkT:0,sinkRise:0,sinkMax,sp:gold?3:(shd?4:(fl?2:(i%2))),ph:Math.random()*6,wob:0,amp:i>6?Math.min(26,(i-6)*2):0}}
function spawnBug(x1,x2){FT.gap(x1,x2);if(!S.zen&&pads.length>2&&Math.random()<.2&&!(MP.active&&MP.settings.bugs===false))starCoins.push({x:(x1+x2)*.5+(Math.random()-.5)*36,y:WY-78-Math.random()*36,ph:Math.random()*6,got:0});const geyserRoll=MP.active?MP.padRandom(pads.length,0x00474553):Math.random(),geyserChance=MP.active?.035:(isTouch()?.045:.04),geyserPhase=MP.active?MP.padRandom(pads.length,0x00474554)*6:Math.random()*6;if(pads.length>4&&geysers.length<1&&geyserRoll<geyserChance)geysers.push({x:(x1+x2)*.5,ph:geyserPhase,used:0,erupt:0});if((S.scene==2||FT.night())&&Math.random()<.36&&gflies.length<2)gflies.push({x:(x1+x2)*.5,y:WY-75-Math.random()*45,ph:Math.random()*6,got:0});if(Math.random()>.48||(MP.active&&MP.settings.bugs===false))return;
 bugs.push({x:(x1+x2)*.5+(Math.random()-.5)*30,y:WY-95-Math.random()*55,type:Math.random()<.5?0:1,ph:Math.random()*6,got:0})}
function dmProg(idx,val,isMax=false){if(S.zen||MP.active)return;if(S.dm.d!=new Date().toDateString())S.dm={d:new Date().toDateString(),p:[0,0,0],c:0};
 S.dm.p[idx]=isMax?Math.max(S.dm.p[idx],val):S.dm.p[idx]+val;
 const tgt=[2,15,3];if(!S.dm.c&&S.dm.p[0]>=tgt[0]&&S.dm.p[1]>=tgt[1]&&S.dm.p[2]>=tgt[2]){S.dm.c=1;if(!S.zen){S.coins+=60;earned+=60;}say(fx,fy-105,LD().chest,'#ffc83d');burst(fx,fy-70,30,CONF)}save()}
function newGame(){FT.newRun();pads=[];rip=[];par=[];tpar=[];tpath=[];txt=[];bugs=[];cbubs=[];geysers=[];starCoins=[];gflies=[];shootStars=[];spotT=0;magT=0;luckT=0;slowT=0;koiSwirl=0;lastTen=0;lastBiomeTen=0;idleT=0;happyT=0;shockT=0;jetFly=0;jetTgt=-1;wasJet=0;cmbT=0;runMaxSkip=0;runPerfects=0;runT=0;recT=0;hasShield=false;let x=MP.active?160:Math.max(130,W*.22);
 for(let i=0;i<8;i++){pads.push(mkPad(x,i));if(i>0){if(MP.active)MP.withPadRandom(i,()=>spawnBug(pads[i-1].x,x));else spawnBug(pads[i-1].x,x)}x+=nextPadSpacing(i+1,true)}
 cur=0;goalPad=curBestPad();sc=0;cmb=0;hearts=maxH();earned=0;revives=0;pspd=.38;pph=0;landed=0;fx=pads[0].x;fy=pads[0].y-4;curRun=[[0,Math.round(fx),Math.round(fy)]];tadpole.x=fx-46;tadpole.y=WY+18;tadpole.heart=0;tcam=cam=pads[0].x-W*.25;if(S.sceneAuto&&S.scene!=AUTO_BIOMES[0]){prevScene=S.scene;S.scene=AUTO_BIOMES[0];buildBg(true)}if(boostNext){boostNext=false;hasShield=true;magT=25;luckT=25;refreshAdUI()}if(!S.zen&&!(MP.active&&MP.settings.bugs===false)&&pads[2])starCoins.push({x:pads[2].x,y:WY-84,ph:.5,got:0});if(!S.zen&&!(MP.active&&MP.settings.bugs===false)&&pads[5])starCoins.push({x:pads[5].x,y:WY-90,ph:2.1,got:0});adRevs=0;dblUsed=false;hud()}
const ZEN_UI={
 en:{pill:'Zen',on:'🧘 Unlimited Lives ON (No Game Over)',off:'❤️ Normal Mode — {n} lives',reset:'❤️ Restarted in Normal Mode ({n} lives)',bOn:'🧘 Unlimited Lives: ON',bOff:'🧘 Unlimited Lives: OFF'},
 hi:{pill:'ज़ेन',on:'🧘 असीमित जीवन चालू (कोई हार नहीं)',off:'❤️ सामान्य मोड — {n} जीवन',reset:'❤️ सामान्य मोड में रीस्टार्ट ({n} जीवन)',bOn:'🧘 असीमित जीवन: चालू',bOff:'🧘 असीमित जीवन: बंद'},
 es:{pill:'Zen',on:'🧘 Vidas ilimitadas ACTIVADAS (Sin fin)',off:'❤️ Modo normal — {n} vidas',reset:'❤️ Reiniciado en modo normal ({n} vidas)',bOn:'🧘 Vidas ilimitadas: ON',bOff:'🧘 Vidas ilimitadas: OFF'},
 fr:{pill:'Zen',on:'🧘 Vies illimitées ACTIVÉES (Sans fin)',off:'❤️ Mode normal — {n} vies',reset:'❤️ Redémarré en mode normal ({n} vies)',bOn:'🧘 Vies illimitées : ON',bOff:'🧘 Vies illimitées : OFF'},
 ja:{pill:'禅',on:'🧘 ライフ無限 ON（ゲームオーバーなし）',off:'❤️ 通常モード — ライフ{n}',reset:'❤️ 通常モードで再開（ライフ{n}）',bOn:'🧘 ライフ無限: ON',bOff:'🧘 ライフ無限: OFF'},
 de:{pill:'Zen',on:'🧘 Unendlich Leben AN (Kein Game Over)',off:'❤️ Normalmodus — {n} Leben',reset:'❤️ Im Normalmodus neu gestartet ({n} Leben)',bOn:'🧘 Unendlich Leben: AN',bOff:'🧘 Unendlich Leben: AUS'},
 pt:{pill:'Zen',on:'🧘 Vidas ilimitadas LIGADAS (Sem fim)',off:'❤️ Modo normal — {n} vidas',reset:'❤️ Reiniciado no modo normal ({n} vidas)',bOn:'🧘 Vidas ilimitadas: ON',bOff:'🧘 Vidas ilimitadas: OFF'},
 zh:{pill:'禅',on:'🧘 无限生命已开启（无游戏结束）',off:'❤️ 普通模式 — {n} 条生命',reset:'❤️ 已重置为普通模式（{n} 条生命）',bOn:'🧘 无限生命：开',bOff:'🧘 无限生命：关'},
 ko:{pill:'젠',on:'🧘 무한 생명 ON (게임오버 없음)',off:'❤️ 일반 모드 — 생명 {n}개',reset:'❤️ 일반 모드로 재시작 (생명 {n}개)',bOn:'🧘 무한 생명: ON',bOff:'🧘 무한 생명: OFF'},
 it:{pill:'Zen',on:'🧘 Vite illimitate ATTIVE (Senza fine)',off:'❤️ Modalità normale — {n} vite',reset:'❤️ Riavviato in modalità normale ({n} vite)',bOn:'🧘 Vite illimitate: ON',bOff:'🧘 Vite illimitate: OFF'},
 ar:{pill:'زن',on:'🧘 حياة غير محدودة مفعلة (بلا خسارة)',off:'❤️ الوضع العادي — {n} أرواح',reset:'❤️ إعادة التشغيل في الوضع العادي ({n} أرواح)',bOn:'🧘 حياة غير محدودة: تشغيل',bOff:'🧘 حياة غير محدودة: إيقاف'},
 ru:{pill:'Дзен',on:'🧘 Безлимитные жизни ВКЛ (Без проигрыша)',off:'❤️ Обычный режим — {n} жизней',reset:'❤️ Перезапуск в обычном режиме ({n} жизней)',bOn:'🧘 Безлимитные жизни: ВКЛ',bOff:'🧘 Безлимитные жизни: ВЫКЛ'}
};
const ZU=()=>ZEN_UI[S.lang]||ZEN_UI.en;
const NL_UI={
 en:{off:'🌙 Night Light: OFF',on:'🌙 Night Light: ON',tOn:'🌙 Blue-light filter ON',tOff:'🌙 Blue-light filter OFF'},
 hi:{off:'🌙 नाइट लाइट: बंद',on:'🌙 नाइट लाइट: चालू',tOn:'🌙 ब्लू-लाइट फ़िल्टर चालू',tOff:'🌙 ब्लू-लाइट फ़िल्टर बंद'},
 es:{off:'🌙 Luz nocturna: OFF',on:'🌙 Luz nocturna: ON',tOn:'🌙 Filtro de luz azul ON',tOff:'🌙 Filtro de luz azul OFF'},
 fr:{off:'🌙 Mode nuit : OFF',on:'🌙 Mode nuit : ON',tOn:'🌙 Filtre lumière bleue ON',tOff:'🌙 Filtre lumière bleue OFF'},
 ja:{off:'🌙 ナイトライト: OFF',on:'🌙 ナイトライト: ON',tOn:'🌙 ブルーライトカット ON',tOff:'🌙 ブルーライトカット OFF'},
 de:{off:'🌙 Nachtlicht: AUS',on:'🌙 Nachtlicht: AN',tOn:'🌙 Blaulichtfilter AN',tOff:'🌙 Blaulichtfilter AUS'},
 pt:{off:'🌙 Luz noturna: OFF',on:'🌙 Luz noturna: ON',tOn:'🌙 Filtro de luz azul ON',tOff:'🌙 Filtro de luz azul OFF'},
 zh:{off:'🌙 护眼夜灯：关',on:'🌙 护眼夜灯：开',tOn:'🌙 蓝光过滤已开启',tOff:'🌙 蓝光过滤已关闭'},
 ko:{off:'🌙 야간 모드: OFF',on:'🌙 야간 모드: ON',tOn:'🌙 블루라이트 차단 ON',tOff:'🌙 블루라이트 차단 OFF'},
 it:{off:'🌙 Luce notturna: OFF',on:'🌙 Luce notturna: ON',tOn:'🌙 Filtro luce blu ON',tOff:'🌙 Filtro luce blu OFF'},
 ar:{off:'🌙 الضوء الليلي: إيقاف',on:'🌙 الضوء الليلي: تشغيل',tOn:'🌙 فلتر الضوء الأزرق مفعّل',tOff:'🌙 فلتر الضوء الأزرق متوقف'},
 ru:{off:'🌙 Ночной свет: ВЫКЛ',on:'🌙 Ночной свет: ВКЛ',tOn:'🌙 Фильтр синего света ВКЛ',tOff:'🌙 Фильтр синего света ВЫКЛ'}
};
let nightLight=false;
const NLU=()=>NL_UI[S.lang]||NL_UI.en;
function syncNightLight(){const el=$('nl-ov'),b=$('night-btn');if(el)el.classList.toggle('hide',!nightLight);if(b){b.textContent=nightLight?NLU().on:NLU().off;b.classList.toggle('on',nightLight)}}

const maxH=()=>MP.active?Math.max(1,Math.min(3,(MP.settings&&MP.settings.lives)|0||1)):Math.min(5,Math.max(3,S.maxHearts||3)),HCOST={3:1500,4:4000};
const HTXT={en:['Extra life','Max lives'],hi:['अतिरिक्त जीवन','अधिकतम जीवन'],es:['Vida extra','Vidas al máximo'],fr:['Vie en plus','Vies au max'],de:['Extraleben','Max. Leben'],pt:['Vida extra','Vidas no máximo'],it:['Vita extra','Vite al massimo'],ru:['Доп. жизнь','Максимум жизней'],ja:['ライフ追加','ライフ最大'],zh:['增加生命','生命已满'],ko:['생명 추가','생명 최대'],ar:['حياة إضافية','الحد الأقصى']};
function heartBtn(){const b=$('buy-heart');if(!b)return;const m=maxH(),t=HTXT[S.lang]||HTXT.en;b.innerHTML=m>=5?'❤️ '+t[1]+' (5/5)':'❤️ '+t[0]+' ('+(m+1)+'/5) — '+HCOST[m]+' <span class="coin-ic"></span>';b.classList.toggle('on',m>=5)}
function buyHeart(){const m=maxH();if(m>=5)return;au();const c=HCOST[m];if(S.coins<c){$('buy-heart').innerHTML=needS(c-S.coins);setTimeout(heartBtn,1500);return}if(!askBuy($('buy-heart')))return;S.coins-=c;S.maxHearts=m+1;if(st!='over')hearts++;save();hud();tone(880,.3,'triangle',.18)}
function earnRunCoins(n){n=Math.max(0,Math.round(Number(n)||0));if(!n)return;if(MP.active){earned+=n;return}S.coins+=n;earned+=n}
function hud(){$('sc').textContent=sc;$('bs').textContent=curBest();$('co').textContent=S.coins;{const m=$('mco');if(m)m.textContent=S.coins;const cr=$('mcr');if(cr)cr.textContent=S.crowns||0}const hte=$('ht');hte.classList.toggle('zen-on',!!S.zen);hte.title=S.zen?ZU().on:ZU().off.replace('{n}',maxH());hte.innerHTML=S.zen?'❤️ ∞ '+ZU().pill:'❤️'.repeat(hearts)+'<span class="ht-empty">❤️</span>'.repeat(Math.max(0,maxH()-hearts));heartBtn();const sk=$('stk');if(cmb>=2){sk.classList.remove('hide');sk.innerHTML=(cmb>=5?LD().fever:'🔥 '+cmb+'x')+(S.zen?'':' <small>+'+Math.min(cmb-1,4)+'</small><span class="coin-ic"></span>');sk.style.background=cmb>=5?'linear-gradient(135deg,#ffd45a,#ff8fc4)':'rgba(255,255,255,.88)'}else{sk.classList.add('hide')}}
const ring=(x,y,m,c)=>rip.push({x,y,r:8,m,a:.8,c});const padRip=(x,y,pr,big=false,c='#dffcff')=>{const m=pr*(big?2.15:1.75);rip.push({x,y,r:pr*.72,m,a:.78,c,k:1});rip.push({x,y,r:pr*.48,m:m*.86,a:.55,c:'#fff',k:1});if(big)rip.push({x,y,r:pr*.95,m:m*1.12,a:.45,c,k:1})};
function burst(x,y,n,cols){for(let i=0;i<n;i++){const a=Math.random()*7;par.push({x,y,vx:Math.cos(a)*(1+Math.random()*3.5),vy:Math.sin(a)*(1+Math.random()*3.5)-3,l:1,c:cols[i%cols.length],r:2+Math.random()*3})}}
const say=(x,y,t,c)=>txt.push({x,y:y-60,t,c,l:1.4});
const CONF=['#ff7eb6','#ffc83d','#47d6a0','#58b8ff','#c59bff'];
const ACH=[
 {id:'first10',e:'🌿',n:'Pond Explorer',d:'Reach score 10 in a run',r:20},
 {id:'streak5',e:'✨',n:'Zen Master (5x)',d:'5 Perfect jumps in a row',r:30},
 {id:'night',e:'🌙',n:'Night Hopper',d:'Land a hop at Twilight (night)',r:20},
 {id:'bug5',e:'🐞',n:'Bug Catcher (5)',d:'Catch 5 mid-air bugs',r:30},
 {id:'rich',e:'💰',n:'Coin Hoarder (100)',d:'Hold 100+ coins at once',r:25},
 {id:'dolphin',e:'🐬',n:'Dolphin Friend',d:'Trigger 5 dolphin flips',r:30},
 {id:'longjump',e:'🦘',n:'Long Jumper',d:'Skip 2+ pads in a leap',r:30},
 {id:'rocket',e:'🚀',n:'Rocket Frog',d:'Ride a fountain 18+ pads',r:60}
];
function unlockAch(id){if(S.zen||MP.active)return;if(S.ach.includes(id))return;const a=ACH.find(x=>x.id==id);if(!a)return;
 S.ach.push(id);if(!S.zen){S.coins+=a.r;earned+=a.r;}save();hud();const ai=ACH.indexOf(a),an=LE().ach[ai][0];say(fx,fy-85,a.e+' '+an+' +'+a.r,'#ffc83d');
 burst(fx,fy-60,26,CONF);[0,1,2,3].forEach(i=>tone(PENT[i+2],.28,'triangle',.16,0,i*.07))}
const TR=[
 {n:'Classic',e:'💧',cost:0,k:'drop',rib:.45,cols:['#fff','#b6f5e0'],glow:'#ffffff'},
 {n:'Rainbow',e:'🌈',cost:150,k:'rainbow',rib:1,cols:CONF,glow:'#ffffff'},
 {n:'Starlight',e:'✨',cost:300,k:'star',rib:1,cols:['#ffe89e','#fff','#ffc83d'],glow:'#ffe27a'},
 {n:'Sakura',e:'🌸',cost:500,k:'petal',rib:.8,cols:['#ff9cc6','#ffd6e2','#ff6aa3'],glow:'#ffb3d1'},
 {n:'Ember',e:'🔥',cost:700,k:'ember',rib:1,cols:['#fff1a8','#ffc83d','#ff7a2f','#e0245e'],glow:'#ff9a3d'},
 {n:'Frost',e:'❄️',cost:900,k:'frost',rib:.9,cols:['#ffffff','#d2f4ff','#8fd8ff','#bda8ff'],glow:'#9fe3ff'},
 {n:'Lotus',e:'🌺',cost:1200,k:'lotus',rib:.8,cols:['#ffd1ea','#ff8fc4','#ffffff','#ffe08a'],glow:'#ffb0dc'}
];
/* ===== Trails 2.0 (PlayForge Studios): shaped particles, ribbons, landing bursts, menu previews ===== */
let tpar=[],tpath=[],tAcc=0;
const RB=['#ff4d6d','#ff9f43','#ffd93d','#5fd97a','#4dc3ff','#6a7cff','#b36bff'];
const trR=(a,b)=>a+Math.random()*(b-a),trPick=a=>a[Math.random()*a.length|0];
const trMk=o=>Object.assign({x:0,y:0,vx:0,vy:0,g:0,dr:1,l:1,max:1,r:4,rot:0,vr:0,c:'#fff',k:'dust',ph:Math.random()*6.28},o);
const trRGBA=(h,a)=>{if(h.length==4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'};
function trSpark(g,r){g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*.14,-r*.14,r,0);g.quadraticCurveTo(r*.14,r*.14,0,r);g.quadraticCurveTo(-r*.14,r*.14,-r,0);g.quadraticCurveTo(-r*.14,-r*.14,0,-r);g.closePath()}
function trGlow(g,r,hex){const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,trRGBA(hex,.85));q.addColorStop(.45,trRGBA(hex,.3));q.addColorStop(1,trRGBA(hex,0));g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill()}
function trPetal(g,r){g.beginPath();g.moveTo(0,r);g.bezierCurveTo(r*.95,r*.35,r*.85,-r*.85,r*.18,-r);g.lineTo(0,-r*.72);g.lineTo(-r*.18,-r);g.bezierCurveTo(-r*.85,-r*.85,-r*.95,r*.35,0,r);g.closePath()}
function trLP(g,r){g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(r*.62,-r*.45,0,-r);g.quadraticCurveTo(-r*.62,-r*.45,0,0);g.closePath()}
function drawTP(g,p){const a=Math.min(1,p.l*1.7),age=1-p.l,r=p.r*(p.k=='dust'?1:1.3);g.save();g.translate(p.x,p.y);g.rotate(p.rot);g.globalAlpha=a;
 switch(p.k){
 case 'bub':g.fillStyle='rgba(255,255,255,.16)';g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.2;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(-r*.35,-r*.35,r*.28,0,7);g.fill();break;
 case 'drop':g.fillStyle=p.c;g.beginPath();g.moveTo(0,-r*1.5);g.quadraticCurveTo(r*1.1,r*.1,0,r);g.quadraticCurveTo(-r*1.1,r*.1,0,-r*1.5);g.fill();g.fillStyle='rgba(110,196,240,.5)';g.beginPath();g.arc(0,r*.25,r*.45,0,7);g.fill();break;
 case 'spark':trGlow(g,r*2.6,p.c);g.fillStyle=p.c;trSpark(g,r*1.5);g.fill();g.fillStyle='#fff';g.rotate(.785);trSpark(g,r*.8);g.fill();break;
 case 'star':{const tw=.75+.25*Math.sin(T*18+p.ph);trGlow(g,r*3,p.c);g.fillStyle=p.c;trSpark(g,r*1.7*tw);g.fill();g.fillStyle='#fff';g.rotate(.785);trSpark(g,r*.95*tw);g.fill();break}
 case 'dust':trGlow(g,r*2.4,p.c);g.fillStyle='#fff';g.beginPath();g.arc(0,0,r*.7,0,7);g.fill();break;
 case 'petal':{g.rotate(Math.sin(T*3+p.ph)*.35);const gr=g.createLinearGradient(0,-r,0,r);gr.addColorStop(0,'#fff0f6');gr.addColorStop(1,p.c);g.fillStyle=gr;trPetal(g,r);g.fill();g.strokeStyle='rgba(224,80,140,.4)';g.lineWidth=.8;g.beginPath();g.moveTo(0,-r*.6);g.lineTo(0,r*.6);g.stroke();break}
 case 'blossom':{g.rotate(Math.sin(T*2+p.ph)*.2);for(let i=0;i<5;i++){g.save();g.rotate(i*1.2566);g.translate(0,-r*.55);g.fillStyle=i%2?p.c:'#ffd6e2';trPetal(g,r*.62);g.fill();g.restore()}g.fillStyle='#ffd45a';g.beginPath();g.arc(0,0,r*.2,0,7);g.fill();g.strokeStyle='#e0245e';g.lineWidth=.7;for(let i=0;i<5;i++){const a2=i*1.2566+.4;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a2)*r*.4,Math.sin(a2)*r*.4);g.stroke()}break}
 case 'ember':{const col=age<.25?'#fff1a8':age<.5?'#ffc83d':age<.78?'#ff7a2f':'#e0245e';trGlow(g,r*3*(1-age*.5),col);g.globalAlpha=a*(1-age*.7);g.fillStyle='#fff6c8';g.beginPath();g.arc(0,0,r*.55*(1-age*.5),0,7);g.fill();break}
 case 'smoke':g.fillStyle='rgba(80,66,92,'+(.22*p.l)+')';g.beginPath();g.arc(0,0,r*(1+age*1.8),0,7);g.fill();break;
 case 'flake':g.shadowColor='rgba(40,120,190,.55)';g.shadowBlur=4;g.strokeStyle=p.c=='#ffffff'?'#f2fbff':p.c;g.lineWidth=Math.max(1,r*.2);g.lineCap='round';for(let i=0;i<6;i++){g.save();g.rotate(i*1.0472);g.beginPath();g.moveTo(0,0);g.lineTo(0,-r);g.moveTo(0,-r*.55);g.lineTo(r*.3,-r*.8);g.moveTo(0,-r*.55);g.lineTo(-r*.3,-r*.8);g.stroke();g.restore()}break;
 case 'lpetal':{const gr=g.createLinearGradient(0,r*.3,0,-r);gr.addColorStop(0,p.c);gr.addColorStop(1,'#fff');g.translate(0,r*.5);g.fillStyle=gr;trLP(g,r*1.1);g.fill();g.strokeStyle='rgba(224,80,150,.45)';g.lineWidth=.8;g.stroke();break}
 case 'bloom':{g.translate(0,r*.55);g.rotate(Math.sin(T*2+p.ph)*.15);[-2,-1,0,1,2].forEach(i=>{g.save();g.rotate(i*.5);g.fillStyle='#ffe2f2';g.strokeStyle='rgba(224,80,150,.5)';g.lineWidth=.7;trLP(g,r*1.15);g.fill();g.stroke();g.restore()});[-1,0,1].forEach(i=>{g.save();g.rotate(i*.4);g.fillStyle=p.c;trLP(g,r*.9);g.fill();g.restore()});g.fillStyle='#ffe08a';g.beginPath();g.arc(0,-r*.12,r*.2,0,7);g.fill();break}
 }
 g.restore()}
function trRibbon(g,P,t,sc){if(P.length<3)return;g.save();g.lineCap='butt';
 for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.min(a.l,b.l);if(l<=0)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=(.3+.7*l)*sc;
  if(t.k=='rainbow'){for(let j=0;j<7;j++){const o=(j-3)*3.1*w;g.globalAlpha=Math.min(.92,l*1.4);g.strokeStyle=RB[j];g.lineWidth=3.5*w;g.beginPath();g.moveTo(a.x+nx*o,a.y+ny*o);g.lineTo(b.x+nx*o,b.y+ny*o);g.stroke()}}
  else{g.globalAlpha=l*.34*t.rib;g.strokeStyle=t.glow;g.lineWidth=11*w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.globalAlpha=l*.55*t.rib;g.strokeStyle='#fff';g.lineWidth=2.6*w;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}
 g.restore()}
function drawTrails(){const t=TR[S.trail]||TR[0];trRibbon(g,tpath,t,1);for(let i=0;i<tpar.length;i++)drawTP(g,tpar[i])}
function trailEmit(dt){const t=TR[S.trail]||TR[0],q=RM?.4:1,P=(o)=>tpar.push(trMk(o));
 tpath.push({x:fx,y:fy-13,l:1});if(tpath.length>46)tpath.shift();
 tAcc+=dt;let n=0;
 while(tAcc>FDT&&n<4){tAcc-=FDT;n++;const x=fx+trR(-6,6),y=fy-13+trR(-6,6),R=Math.random;
  switch(t.k){
  case 'drop':if(R()<.4*q)P({k:R()<.55?'bub':'drop',x,y,vx:trR(-.3,.3),vy:R()<.5?trR(-.5,-.1):trR(.1,.5),g:.004,max:trR(.7,1.1),r:trR(2,4.2),c:'#e9fbff'});break;
  case 'rainbow':if(R()<.3*q)P({k:'spark',x,y,vx:trR(-.5,.5),vy:trR(-.4,.3),g:.02,max:trR(.5,.8),r:trR(2.2,4),rot:trR(0,6),vr:trR(-.1,.1),c:trPick(CONF)});break;
  case 'star':if(R()<.5*q)P({k:'star',x,y,vx:trR(-.6,.6),vy:trR(-.5,.4),g:.015,max:trR(.7,1.1),r:trR(3,6.5),rot:trR(0,6),vr:trR(-.07,.07),c:trPick(t.cols)});if(R()<.35*q)P({k:'dust',x,y,vx:trR(-.4,.4),vy:trR(-.3,.3),max:trR(.5,.9),r:trR(1,2.2),c:'#fff1a8'});break;
  case 'petal':if(R()<.4*q)P({k:R()<.12?'blossom':'petal',x,y,vx:trR(-.6,.2),vy:trR(.1,.5),g:.006,dr:.99,max:trR(1.1,1.7),r:trR(4.5,8),rot:trR(0,6),vr:trR(-.07,.07),c:trPick(t.cols)});break;
  case 'ember':if(R()<.55*q)P({k:'ember',x,y,vx:trR(-.5,.3),vy:trR(-1,-.2),g:-.01,dr:.985,max:trR(.55,.95),r:trR(3,6.5)});if(R()<.18*q)P({k:'smoke',x,y:y-4,vx:trR(-.3,.1),vy:trR(-.6,-.2),max:trR(.9,1.3),r:trR(4,7)});break;
  case 'frost':if(R()<.35*q)P({k:'flake',x,y,vx:trR(-.5,.3),vy:trR(.15,.55),g:.004,max:trR(1,1.5),r:trR(4,8),rot:trR(0,6),vr:trR(-.05,.05),c:trPick(t.cols)});if(R()<.35*q)P({k:'dust',x,y,vx:trR(-.4,.3),vy:trR(-.2,.3),max:trR(.6,1),r:trR(1,2.2),c:'#bfeaff'});break;
  case 'lotus':if(R()<.3*q)P({k:R()<.3?'bloom':'lpetal',x,y,vx:trR(-.5,.2),vy:trR(.1,.45),g:.005,dr:.99,max:trR(1.2,1.8),r:trR(5,9),rot:trR(0,6),vr:trR(-.05,.05),c:trPick(t.cols)});if(R()<.3*q)P({k:'dust',x,y,vx:trR(-.3,.3),vy:trR(-.3,.2),max:trR(.6,1),r:trR(1,2.2),c:'#ffe08a'});break}}
 if(tpar.length>230)tpar.splice(0,tpar.length-230)}
const TRK={drop:['bub',2.5,5],rainbow:['spark',2.5,5],star:['star',4,8],petal:['petal',5,9],ember:['ember',3,6],frost:['flake',5,9],lotus:['lpetal',6,10]};
function trailBurst(x,y,n){const t=TR[S.trail]||TR[0],K=TRK[t.k];if(RM)n=Math.ceil(n*.4);
 for(let i=0;i<n;i++){const a=-Math.PI*(.08+.84*Math.random()),s=trR(1.5,4.2),light=K[0]=='petal'||K[0]=='lpetal'||K[0]=='flake';
  let k=K[0];if(k=='petal'&&Math.random()<.2)k='blossom';if(k=='lpetal'&&Math.random()<.3)k='bloom';
  tpar.push(trMk({k,x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:light?.05:.12,dr:.985,max:trR(.7,1.25),r:trR(K[1],K[2]),rot:trR(0,6),vr:trR(-.1,.1),c:trPick(t.cols)}))}
 if(tpar.length>230)tpar.splice(0,tpar.length-230)}
const TRPV={drop:['bub','drop'],rainbow:['spark'],star:['star','dust'],petal:['petal','blossom'],ember:['ember'],frost:['flake','dust'],lotus:['lpetal','bloom','dust']};
const TRSZ={bub:[2.5,4],drop:[2,3.5],spark:[2.5,4],star:[3,5.5],dust:[1,2],petal:[4.5,6.5],blossom:[5.5,7],ember:[3,5],smoke:[4,6],flake:[4,6.5],lpetal:[5,7],bloom:[5.5,7]};
function trailPreview(cv,i){const t=TR[i],c=cv.getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,88,34);
 c.fillStyle='rgba(60,140,175,.6)';c.beginPath();if(c.roundRect)c.roundRect(0,0,88,34,10);else c.rect(0,0,88,34);c.fill();
 let sd=i*977+13;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const pt=u=>({x:8+u*72,y:26-u*10-Math.sin(u*Math.PI)*12});
 const path=[];for(let j=0;j<14;j++){const u=j/13,p=pt(u);p.l=.08+.92*u;path.push(p)}
 trRibbon(c,path,t,.85);
 const kinds=TRPV[t.k],cnt=t.k=='rainbow'?7:9;
 for(let j=0;j<cnt;j++){const u=.12+.85*rn(),p=pt(u),k=kinds[j%kinds.length],sz=TRSZ[k];
  const o=trMk({k,x:p.x+(rn()-.5)*8,y:p.y+(rn()-.5)*12,r:(sz[0]+rn()*(sz[1]-sz[0]))*.68,rot:rn()*6,l:.45+.55*u,c:t.k=='rainbow'?CONF[j%5]:t.cols[j%t.cols.length],ph:rn()*6});
  if(k=='ember')o.l=.9-.5*rn();drawTP(c,o)}}

function jump(){if(st!='ready')return;idleT=0;shockT=0;au();const d=minJ()+pv*(maxJ()-minJ())+windPx+FT.push();jx0=fx;jy0=fy;jx1=fx+d;jy1=WY-6;jp=0;jd=.48+pv*.22;jh=75+pv*95;st='jump';pads[cur].wob=1;padRip(fx,pads[cur].y,pads[cur].r,false,'#dffcff');tone(300+pv*150,.2,'sine',.2,900);croak();$('hint').classList.add('hide')}
function milestone(prev){if(sc>0&&Math.floor(sc/10)>Math.floor(prev/10)){const l=L();say(fx,fy-80,l.hooray+Math.floor(sc/10)*10+'!','#ff7eb6');burst(fx,fy-50,50,CONF);if(!MP.active&&hearts<maxH()){hearts++;say(fx,fy-104,'+1 ❤️','#ff4d6d')}[0,1,2,3,4].forEach(i=>tone(PENT[i+1],.3,'triangle',.18,0,i*.08))}}
function updBest(){if(MP.active)return;if(S.zen){if(sc>(S.zBest||0)){S.zBest=sc;S.zBestPad=cur;S.zBestRun=curRun.slice()}}else if(!MP.active){if(sc>S.best){S.best=sc;S.bestPad=cur;S.bestRun=curRun.slice()}}}
function land(){let bi=-1,bd=1e9;pads.forEach((p,i)=>{const d=Math.abs(fx-(p.x+p.dx));if(d<=p.r*1.1&&d<bd){bd=d;bi=i}});
 if(bi>cur){const passed=bi-cur;if(MP.active)MP.onLand(cur,bi);cur=bi;const p=pads[bi],pf=bd<=p.r*.32;p.wob=1.2;fy=p.y-4;
  if(passed>runMaxSkip)runMaxSkip=passed;if(pf)runPerfects++;
  let pts=passed+(pf?1:0)+(p.fl?2:0),c=(pf?2:1)+(p.fl?3:0)+(passed>1?Math.floor(passed*.5):0);
  if(p.gold){pts*=2;c*=2;say(fx,fy-52,LE().golden,'#ffc83d')}
  if(p.shd){hasShield=true;p.shd=false;say(fx,fy-52,LE().shield,'#7ad4ff');tone(784,.25,'sine',.2,1175)}
  const prevSc=sc;sc+=pts;landed++;cmb=pf?cmb+1:0;cmbT=pf?CMB_MAX_T:0;
  c+=FT.onLand(p,pf,passed);if(cmb>=5){c*=2;if(cmb==5)say(fx,fy-78,LD().fever,'#ff7eb6')}
  if(luckT>0)c*=2;
  if(p.magnet){p.magnet=false;magT=10;say(fx,fy-54,LP().mag,'#7ad4ff');tone(659,.22,'sine',.2,1046)}
  if(p.clover){p.clover=false;luckT=12;say(fx,fy-54,LP().luck,'#69db7c');tone(587,.22,'triangle',.2,880)}
  if(p.slow){p.slow=false;slowT=10;say(fx,fy-54,LP().slow,'#bdeeff');tone(523,.25,'sine',.18,392)}
  const l=L(),msg=pf?l.perf[Math.min(cmb,4)-1<0?0:Math.min(cmb,4)-1]:l.good[landed%3];
  say(fx,fy,msg,pf?'#ffc83d':'#fff');if(p.fl)say(fx,fy-28,l.lotus,'#ff7eb6');if(passed>1)say(fx,fy-((p.fl||p.gold||p.shd||p.magnet||p.clover||p.slow)?76:30),'+'+pts+' ('+passed+' '+SU().padsW+'!)','#7ae8ff');if(passed>=2&&!wasJet)unlockAch('longjump');if(wasJet&&passed>=18)unlockAch('rocket');wasJet=0;
  if(pf&&cmb>0&&cmb%5==0){c+=5;say(fx,fy-52,l.superLeap,'#47d6a0');burst(fx,fy-40,40,CONF);[0,1,2,3].forEach(i=>tone(PENT[i+2],.35,'triangle',.18,0,i*.09))}
  if(Math.floor(sc/10)>lastTen){lastTen=Math.floor(sc/10);koiSwirl=2.4}
  if(S.sceneAuto){const nb=AUTO_BIOMES[Math.floor(Math.max(0,fx)/BIOME_LEN)%AUTO_BIOMES.length];if(nb!=S.scene){sct=0;prevScene=S.scene;S.scene=nb;save();buildBg(true);say(fx,fy-98,SC[S.scene].e+' '+L().scenes[S.scene],'#ffe89e')}}
  milestone(prevSc);
  if(!S.zen)earnRunCoins(c);if(S.zen){if(sc>(S.zBest||0)){S.zBest=sc;S.zBestPad=cur;S.zBestRun=curRun.slice()}}else if(!MP.active){if(sc>S.best){S.best=sc;S.bestPad=cur;S.bestRun=curRun.slice()}}
  dmProg(1,sc,true);if(pf)dmProg(2,1);
  if(Math.random()<.35&&cbubs.length<3)cbubs.push({x:fx+160+Math.random()*220,y:WY-55-Math.random()*85,r:16,ph:Math.random()*6,got:0});
  idleT=0;turtle.wave=1.2;if(pf){happyT=1.1;tadpole.heart=1.2;ducks.flap=1.2;const sh=shootStars.find(s=>!s.got);if(sh){sh.got=1;if(!S.zen)earnRunCoins(5);save();hud();say(fx,fy-66,LW(),'#ffe89e');burst(fx,fy-40,18,CONF);[0,1,2].forEach(i=>tone(PENT[i+4],.25,'triangle',.16,0,i*.06))}dolphs.forEach(d=>{if(Math.abs(d.x-(fx-cam))<260){d.at=0;S.dflips++;FT.sight('dolphin')}});fishFams.forEach(f=>{f.boost=1.8})}
  if(sc>=10)unlockAch('first10');if(cmb>=5)unlockAch('streak5');if(S.scene==2)unlockAch('night');if(S.coins>=100)unlockAch('rich');if(S.dflips>=5)unlockAch('dolphin');
  save();
  plop();padRip(fx,p.y,p.r,pf,pf?'#ffe8a3':'#dffcff');const trCols=S.trail>0?TR[S.trail].cols:(pf?['#ffc83d','#fff']:['#fff','#b6f5e0']);if(S.trail>0)trailBurst(fx,p.y-10,pf?16:8);else burst(fx,p.y-10,pf?18:9,trCols);
  tone(PENT[Math.min(cmb,7)],pf?.6:.35,'sine',pf?.28:.18);tone(PENT[Math.min(cmb,7)]*1.5,.5,'sine',.1,0,.05);
  while(pads.length-cur<7){const l=pads[pads.length-1],nx=l.x+nextPadSpacing(pads.length,false);pads.push(mkPad(nx,pads.length));if(MP.active)MP.withPadRandom(pads.length,()=>spawnBug(l.x,nx));else spawnBug(l.x,nx)}
  pspd=TUT.on?.3:Math.min(1.1,.38+sc*.005);tcam=p.x-W*.25;
  if(p.bounce){p.bounce=false;{const pb=sc;sc+=3;milestone(pb)}updBest();if(sc>=10)unlockAch('first10');if(!S.zen)earnRunCoins(4);say(fx,fy-48,LF().bounce,'#ff8fc4');tone(340,.26,'sine',.22,880);
   const tp=pads[cur+2]||pads[cur+1];jx0=fx;jy0=fy;jx1=tp.x+tp.dx;jy1=WY-6;jp=0;jd=.74;jh=155;st='jump';p.wob=1.6;hud();save();return}
  st='ready';pph=0;hud();if(TUT.on)TUT.onLand()}
 else if(bi==cur){const p=pads[cur];if(p?.sink){p.sinkT=0;p.sinkRise=0}say(fx,fy,L().tooShort,'#fff');fy=pads[cur].y-4;st='ready';pph=0}
 else if(hasShield){hasShield=false;ring(fx,WY,85,'#7ad4ff');burst(fx,WY,18,['#7ad4ff','#fff']);say(fx,WY-30,LE().saved,'#7ad4ff');tone(587,.3,'sine',.22,988);fx=pads[cur].x+pads[cur].dx;fy=pads[cur].y-4;st='ready';pph=0}
 else{st='splash';stt=0;if(!S.zen&&!TUT.on)hearts--;cmb=0;cmbT=0;splashSnd();dolphs.forEach(d=>{if(Math.abs(d.x-(fx-cam))<260)d.at=0});ring(fx,WY,100,'#fff');ring(fx,WY,64,'#b6f5e0');burst(fx,WY,22,['#fff','#b6f5e0','#7ad4ff']);say(fx,WY,S.zen?LF().zenSave:(hearts>0?L().oops:L().splash),'#fff');hud()}}
function over(){if(MP.active){MP.playerFell();return}st='over';overAt=Date.now();FT.onOver();if(TUT.on)TUT.end();saveNow();$('os').textContent=sc;$('ob').textContent=curBest();$('oc').textContent=earned;if($('orun'))$('orun').textContent=SU().pads+': '+cur+'  •  '+SU().perf+': '+runPerfects+(runMaxSkip>1?'  •  '+SU().bestSkip+': '+runMaxSkip+' '+SU().padsW:'');
 const l=L(),nx=SK.find((k,i)=>!S.owned.includes(i)&&S.coins>=k.cost);$('on').textContent=nx?l.unlockTip+l.skins[SK.indexOf(nx)]+l.inMenu:sc>=curBest()&&sc>0?l.bestMsg:l.encourage;
 $('ot').textContent=sc>=curBest()&&sc>0?l.newBest:l.greatTry;
 const rc=REV_COSTS[revives];$('revive').innerHTML=l.revive+(rc||'')+' <span class="coin-ic"></span>';$('revive').classList.toggle('hide',!rc||S.coins<rc);needAd=false;refreshAdUI();if(sc>=curBest()&&sc>0)CG.happy();$('over').classList.remove('hide')}

let gust={cd:40+Math.random()*50,t:0,a:0,k:0,x:0,d:1,w:''};
function mpStartGust(k,d,t){gust.t=t;gust.x=0;gust.k=k?1:0;gust.d=d<0?-1:1;if(st=='ready'&&idleT>5.5){shockT=2.4;shockK=Math.floor(Math.random()*4);idleT=0;say(fx,fy-74,'❗','#ffe84d');tone(520,.14,'square',.06,880)}say(fx,fy-100,gust.k?'🌀 '+NL().cyclone:'🌪️ '+NL().tornado,'#fff');whoosh(2.2)}
function gustUpdate(dt){const w=wm==0?wc:WM[wm],stormy=w=='storm';
 if(MP.active){if(gust.t>0){gust.t-=dt;gust.a+=(1-gust.a)*Math.min(1,dt*3);gust.x+=dt/4}else{gust.a*=Math.exp(-dt*.75);if(gust.a<.01)gust.a=0}return}
 if(stormy&&gust.w!='storm')gust.cd=Math.min(gust.cd,6);gust.w=w;
 if(gust.t>0){gust.t-=dt;gust.a+=(1-gust.a)*Math.min(1,dt*3);gust.x+=dt/4}
 else{gust.a*=Math.exp(-dt*.75);if(gust.a<.01)gust.a=0;gust.cd-=dt;
  if(gust.cd<=0){gust.t=3+Math.random()*1.5;gust.x=0;gust.k=Math.random()<.5?0:1;gust.d=Math.random()<.5?-1:1;gust.cd=stormy?18+Math.random()*18:70+Math.random()*80;
   if(st=='ready'&&idleT>5.5){shockT=2.4;shockK=Math.floor(Math.random()*4);idleT=0;say(fx,fy-74,'❗','#ffe84d');tone(520,.14,'square',.06,880)}
   say(fx,fy-100,gust.k?'🌀 '+NL().cyclone:'🌪️ '+NL().tornado,'#fff');whoosh(2.2)}}}
const shake=ph=>{const a=gust.a*(RM?.25:1);return[Math.sin(T*17+ph*3)*7*a,Math.sin(T*23+ph*5)*4*a]};
function drawGust(){if(gust.t<=0)return;const al=Math.min(1,gust.t,gust.x*4)*.34,x=W*(gust.d>0?-.1+gust.x*1.2:1.1-gust.x*1.2);
 g.save();g.strokeStyle='rgba(235,245,250,'+al+')';g.lineCap='round';
 for(let i=0;i<14;i++){const q=i/13,sp=T*(gust.k?5:11)+i*.9;g.lineWidth=2+q;g.beginPath();
  if(gust.k){g.ellipse(x,WY-110,14+i*9,6+i*3.6,0,sp,sp+3.6)}else{g.ellipse(x+Math.sin(T*4+i*.5)*9,WY+10-i*17,10+q*q*62,4+q*9,0,sp,sp+4.4)}g.stroke()}
 g.restore()}
function update(dt){FT.update(dt);if(S.zen){bugs.length=cbubs.length=starCoins.length=gflies.length=shootStars.length=0}if(shockT>0)shockT=Math.max(0,shockT-dt);gustUpdate(dt);
 pads.forEach((p,i)=>{p.dx=MP.active?0:(p.drift?FT.dx(p):Math.sin(T*.9+p.ph)*p.amp);p.wob*=Math.pow(.9,dt*60);if(p.sink&&p.sinkT>0&&i!==cur){p.sinkT=Math.max(0,p.sinkT-dt*1.05);if(p.sinkT<=0)p.sinkRise=0}});
 if(st=='ready'){idleT+=dt;const p=pads[cur];if(MP.active)MP.idleWither(dt,p);const dts=dt*(slowT>0?.5:1);if(cmb>0){cmbT-=dts;if(cmbT<=0){cmb=0;cmbT=0}}if(p.sink&&!S.zen){const sm=p.sinkMax||7;if(p.sinkRise){const prevR=p.sinkT;p.sinkT=Math.max(0,p.sinkT-dt*(sm*.78));if(Math.floor(p.sinkT*1.5)<Math.floor(prevR*1.5)){padRip(p.x+p.dx,p.y+4,p.r*(1-.22*(p.sinkT/sm)),false,'#c8f2ec');}if(p.sinkT<=0){p.sinkRise=0}}else{const prevS=p.sinkT;p.sinkT+=dts;if(Math.floor(p.sinkT*1.6)>Math.floor(prevS*1.6)){padRip(p.x+p.dx,p.y+4,p.r*(1-.25*(p.sinkT/sm)),false,'#c8f2ec');}if(p.sinkT>=sm){p.sinkT=sm;p.sinkRise=1;if(hasShield){hasShield=false;ring(fx,WY,85,'#7ad4ff');burst(fx,WY,18,['#7ad4ff','#fff']);say(fx,WY-30,LE().saved,'#7ad4ff');tone(587,.3,'sine',.22,988);pph=0}else{st='splash';stt=0;if(!TUT.on)hearts--;cmb=0;cmbT=0;splashSnd();ring(fx,WY,92,'#fff');burst(fx,WY,20,['#fff','#7ad4ff']);say(fx,WY,hearts>0?L().oops:L().splash,'#fff');hud()}}}}pph+=dts*pspd*(p.sink&&!S.zen?1.45:1)*(MP.active?MP.chargeK():1);pv=.04+.96*(.5-.5*Math.cos(pph*Math.PI));fx=p.x+p.dx;fy=p.y+Math.sin(T*1.8+p.ph)*2.5-4+(p.sink?Math.min(1,p.sinkT/(p.sinkMax||7))*20:0);$('pf').style.height=(pv*100)+'%'}
 else if(st=='jump'){if(jetFly&&jetTgt>=0&&pads[jetTgt]){jx1=pads[jetTgt].x+pads[jetTgt].dx;jy1=pads[jetTgt].y-4;}jp+=dt/jd;if(jp>=1){wasJet=jetFly;jetFly=0;jetTgt=-1;fx=jx1;fy=jy1;land()}else{fx=jx0+(jx1-jx0)*jp;fy=jy0+(jy1-jy0)*jp-Math.sin(jp*Math.PI)*jh;trailEmit(dt);
 cbubs.forEach(cb=>{const cr=jetFly?58:38,cv=cb.fnt?2:4;if(!cb.got&&Math.hypot(fx-cb.x,(fy-18)-cb.y)<cr){cb.got=1;if(!S.zen)earnRunCoins(cv);save();hud();say(cb.x,cb.y,'+'+cv+' ₹','#ffc83d');burst(cb.x,cb.y,cb.fnt?8:12,['#ffc83d','#fff']);tone(cb.fnt?1080:988,.16,'sine',.18,1318)}});
 geysers.forEach(gy=>{if(gy.erupt>0)gy.erupt=Math.max(0,gy.erupt-dt);if(!gy.used&&st=='jump'&&Math.abs(fx-gy.x)<58&&fy>WY-190){gy.used=1;gy.erupt=1.8;
  const skip=25+Math.floor((MP.active?MP.padRandom(cur,0x00f017a1):Math.random())*6);
  while(pads.length<=cur+skip+3){const l=pads[pads.length-1],nx=l.x+nextPadSpacing(pads.length,false);pads.push(mkPad(nx,pads.length));if(MP.active)MP.withPadRandom(pads.length,()=>spawnBug(l.x,nx));else spawnBug(l.x,nx)}
  const ti=cur+skip,tgt=pads[ti];
  jx0=fx;jy0=fy;jx1=tgt.x+tgt.dx;jy1=tgt.y-4;jp=0;jd=2.05;jh=235;jetFly=1;jetTgt=ti;
  ring(gy.x,WY,78,'#9be9ff');ring(gy.x,WY,48,'#fff');for(let fi=1;fi<=7;fi++){const ft=fi/8,cx=jx0+(jx1-jx0)*ft,cy=jy0+(jy1-jy0)*ft-Math.sin(ft*Math.PI)*jh-14;cbubs.push({x:cx,y:cy,r:13,ph:fi*.9,got:0,fnt:1});}say(gy.x,WY-64,SU().fountain+' '+skip+' '+SU().padsW+'!','#7ae8ff');
  burst(gy.x,WY-18,28,['#7ad4ff','#c8f7ff','#fff','#ffd45a']);[0,1,2].forEach(i=>tone(520+i*180,.22,'sine',.2,980+i*220,i*.07))}});
 starCoins.forEach(sc2=>{if(!sc2.got&&Math.hypot(fx-sc2.x,(fy-18)-sc2.y)<38){sc2.got=1;if(!S.zen)earnRunCoins(5);save();hud();say(sc2.x,sc2.y,LC2().star,'#ffd45a');burst(sc2.x,sc2.y,14,['#ffd45a','#fff']);tone(1046,.18,'sine',.2,1396)}});
 gflies.forEach(gf=>{if(!gf.got&&Math.hypot(fx-gf.x,(fy-18)-gf.y)<38){gf.got=1;if(!S.zen)earnRunCoins(5);spotT=10;FT.sight('firefly');save();hud();say(gf.x,gf.y,LC2().firefly,'#ffe89e');burst(gf.x,gf.y,16,['#ffe89e','#ffd45a']);tone(988,.2,'triangle',.2,1480)}});
 bugs.forEach(b=>{if(!b.got&&Math.hypot(fx-b.x,(fy-18)-b.y)<36){b.got=1;if(!S.zen)earnRunCoins(3);S.bugs++;FT.sight(b.type?'butterfly':'dragonfly');save();hud();say(b.x,b.y,'✨ +3','#ffc83d');burst(b.x,b.y,14,['#ffc83d','#ff7eb6','#7ad4ff']);tone(880,.14,'sine',.2);tone(1175,.2,'sine',.18,0,.07);dmProg(0,1);if(S.bugs>=5)unlockAch('bug5')}})}}
 else if(st=='splash'){stt+=dt;if(stt>1.1){if(hearts<=0)over();else{const p=pads[cur];fx=p.x;fy=p.y-4;st='ready';pph=0}}}
 if(st=='ready'||st=='jump'){runT+=dt;recT+=dt;if(recT>=.08){recT=0;curRun.push([+runT.toFixed(2),Math.round(fx),Math.round(fy)])}}
 if(st=='jump'&&jetFly)tcam=fx-W*.28;cam+=(tcam-cam)*Math.min(1,dt*(jetFly?8:5));turtle.wave=Math.max(0,turtle.wave-dt);ducks.flap=Math.max(0,ducks.flap-dt);ducks.x=(ducks.x+dt*ducks.v)%(W+160);striders.forEach(st2=>{st2.x+=st2.vx*dt;if(st2.x<40||st2.x>W-40)st2.vx*=-1});
 rip.forEach(r=>{if(r.k){r.r+=dt*(24+r.m*.9);r.a=.75*Math.max(0,1-r.r/r.m)}else{r.r+=dt*60;r.a-=dt*.55}});rip=rip.filter(r=>r.a>0&&r.r<r.m);
 cbubs.forEach(cb=>{cb.x-=dt*14;cb.y+=Math.sin(T*2+cb.ph)*dt*10});cbubs=cbubs.filter(cb=>!cb.got&&cb.x>cam-80);
 {const f=dt*60;par.forEach(p=>{p.x+=p.vx*f;p.y+=p.vy*f;p.vy+=.14*f;p.l-=dt*.9})};par=par.filter(p=>p.l>0);{const f=dt*60;tpar.forEach(p=>{p.x+=p.vx*f;p.y+=p.vy*f;p.vy+=p.g*f;p.vx*=Math.pow(p.dr,f);p.rot+=p.vr*f;p.l-=dt/p.max});tpar=tpar.filter(p=>p.l>0);tpath.forEach(q=>q.l-=dt*1.7);tpath=tpath.filter(q=>q.l>0)}
 txt.forEach(t=>{t.y-=dt*36;t.l-=dt});txt=txt.filter(t=>t.l>0);
 {const f=dt*60;twk.forEach(t=>{t.x+=t.vx*f;t.y+=t.vy*f;t.r+=t.sp*f;t.l-=dt})}for(let i=twk.length-1;i>=0;i--)if(twk[i].l<=0)twk.splice(i,1);
  wt+=dt;if(wm==0&&!RM&&!FT.run()&&wt>((wc=='rain'||wc=='storm')?54:44)){wt=0;const o=['clear','petals','mist','rain','glow','clear','storm'];wIdx=(wIdx+1)%o.length;wc=o[wIdx]}
 
 const w=wm==0?wc:WM[wm];ri+=(((w=='rain'||w=='storm')?1:0)-ri)*Math.min(1,dt*1.5);
 if(ri>.55)wasRain=1;if(wasRain&&ri<.18){wasRain=0;rainbowT=14;say(fx,fy-85,LC2().rainbow,'#ff8fc4');for(let i=1;i<=3;i++){const np=pads[cur+i];if(np)starCoins.push({x:np.x,y:WY-78,ph:i,got:0})}}
 if(rainbowT>0)rainbowT=Math.max(0,rainbowT-dt);if(spotT>0)spotT=Math.max(0,spotT-dt);if(magT>0)magT=Math.max(0,magT-dt);if(luckT>0)luckT=Math.max(0,luckT-dt);if(slowT>0)slowT=Math.max(0,slowT-dt);
 if(magT>0&&st=='jump'){[...bugs,...cbubs,...starCoins].forEach(it=>{if(!it.got){const d=Math.hypot(fx-it.x,(fy-18)-it.y);if(d<190){it.x+=(fx-it.x)*Math.min(1,dt*6);it.y+=((fy-18)-it.y)*Math.min(1,dt*6)}}})}if(happyT>0)happyT=Math.max(0,happyT-dt);if(koiSwirl>0)koiSwirl=Math.max(0,koiSwirl-dt);
 if(S.scene==2&&shootStars.length<1&&Math.random()<dt*.16)shootStars.push({x:W*.15+Math.random()*W*.5,y:18+Math.random()*BY*.35,vx:260,vy:95,l:1.5,got:0});
 shootStars.forEach(ss=>{ss.x+=ss.vx*dt;ss.y+=ss.vy*dt;ss.l-=dt});shootStars=shootStars.filter(ss=>ss.l>0&&!ss.got);
 tadpole.x+=((fx-44)-tadpole.x)*Math.min(1,dt*4);tadpole.y=WY+18+Math.sin(T*4)*3;if(tadpole.heart>0)tadpole.heart=Math.max(0,tadpole.heart-dt);
 geysers=geysers.filter(gy=>gy.x>cam-80);starCoins=starCoins.filter(sc2=>!sc2.got&&sc2.x>cam-80);gflies=gflies.filter(gf=>!gf.got&&gf.x>cam-80);
 const wAmp=(ri>.2||pi>.2||sc>=5)?9:0;windPx=wAmp?Math.sin(T*.45)*wAmp:0;
 FT.wdUI($('wd'));mi+=((w=='mist'?1:0)-mi)*Math.min(1,dt*1.2);pi+=((w=='petals'?1:0)-pi)*Math.min(1,dt*1.5);gi+=((w=='glow'?1:0)-gi)*Math.min(1,dt*1.5);
 if(sceneBlend<1)sceneBlend=Math.min(1,sceneBlend+dt/3.8);
 if(ac){const ct=ac.currentTime;
  if(waterGain)waterGain.gain.setTargetAtTime(sndOn()?.12:.0001,ct,.4);
  if(rainGain){const sbA=worldBiome(cam+W*.5),snA=(sbA.ia==7?1-sbA.t:0)+(sbA.ib==7?sbA.t:0);rainGain.gain.setTargetAtTime(sndOn()?Math.max(.0001,ri*(1-snA)*.28):.0001,ct,.45);}
  if(windGain){const gust=.07+.05*(.5+.5*Math.sin(T*.7))+(mi+pi+ri)*.04;windGain.gain.setTargetAtTime(sndOn()?gust:.0001,ct,.4);}
 }}

function drawLantern(g,lx,ly,sc,ph,onPad){
 const fl=.88+.12*Math.sin(T*7.5+ph),cy=ly-11*sc;
 g.save();
 const q=g.createRadialGradient(lx,cy,2*sc,lx,cy,28*sc);
 q.addColorStop(0,'rgba(255,240,160,'+(.72*fl)+')');q.addColorStop(.45,'rgba(255,175,75,'+(.28*fl)+')');q.addColorStop(1,'rgba(255,140,40,0)');
 g.fillStyle=q;g.beginPath();g.arc(lx,cy,28*sc,0,7);g.fill();
 if(!onPad){
  g.fillStyle='rgba(255,195,95,'+(.26*fl)+')';g.beginPath();g.ellipse(lx,ly+5*sc,15*sc,4.5*sc,0,0,7);g.fill();
  g.fillStyle='#235e3c';g.beginPath();g.ellipse(lx,ly+1.5*sc,12*sc,4.2*sc,0,0,7);g.fill();
  g.strokeStyle='#439e66';g.lineWidth=1.1*sc;g.stroke();
  const op=[[-1,.22],[-.5,.1],[.5,-.1],[1,-.22]];
  op.forEach(([ox,rot])=>{g.save();g.translate(lx+ox*5.5*sc,ly);g.rotate(rot);
   const pg=g.createLinearGradient(0,-11*sc,0,2*sc);pg.addColorStop(0,'#ffb870');pg.addColorStop(1,'#ff6e54');
   g.fillStyle=pg;g.beginPath();g.moveTo(0,2*sc);g.quadraticCurveTo(-4.8*sc,-4*sc,0,-11.5*sc);g.quadraticCurveTo(4.8*sc,-4*sc,0,2*sc);g.fill();g.restore()});
  [[-.35,.06],[0,0],[.35,-.06]].forEach(([ox,rot])=>{g.save();g.translate(lx+ox*4.5*sc,ly-.5*sc);g.rotate(rot);
   const pg2=g.createLinearGradient(0,-14*sc,0,1*sc);pg2.addColorStop(0,'#fff5c8');pg2.addColorStop(1,'#ffad42');
   g.fillStyle=pg2;g.beginPath();g.moveTo(0,1*sc);g.quadraticCurveTo(-4.5*sc,-6*sc,0,-14.5*sc);g.quadraticCurveTo(4.5*sc,-6*sc,0,1*sc);g.fill();g.restore()});
  g.fillStyle='#fffbe6';g.beginPath();g.ellipse(lx,ly-8*sc,2.2*sc,3.6*sc*fl,0,0,7);g.fill();
 }else{
  g.fillStyle='rgba(15,45,30,.28)';g.beginPath();g.ellipse(lx,ly+2*sc,9*sc,3.2*sc,0,0,7);g.fill();
  g.fillStyle='#5c3a21';g.beginPath();g.ellipse(lx,ly+.5*sc,7.5*sc,2.8*sc,0,0,7);g.fill();
  const bg=g.createRadialGradient(lx,cy,1.5*sc,lx,cy,10*sc);
  bg.addColorStop(0,'#fff9d6');bg.addColorStop(.5,'#ffd25a');bg.addColorStop(1,'#ff7f2a');
  g.fillStyle=bg;g.beginPath();g.ellipse(lx,cy,7*sc,9.5*sc,0,0,7);g.fill();
  g.strokeStyle='rgba(130,52,12,.38)';g.lineWidth=1*sc;g.stroke();
  g.beginPath();g.ellipse(lx,cy,3.4*sc,9.5*sc,0,0,7);g.stroke();
  g.fillStyle='#4a2c16';g.beginPath();g.roundRect(lx-5.5*sc,ly-21.5*sc,11*sc,2.6*sc,1.2*sc);g.fill();
  g.beginPath();g.roundRect(lx-4.8*sc,ly-2*sc,9.6*sc,2.4*sc,1*sc);g.fill();
  g.fillStyle='#ffd24d';g.beginPath();g.arc(lx,ly-22.8*sc,1.8*sc,0,7);g.fill();
 }
 g.restore();
}
function drawBambooStalk(c,x,yBot,w,col,lean,t,seed){
 c.save();c.fillStyle=col;c.strokeStyle=col;
 const segH=36,segs=Math.ceil((yBot+20)/segH);
 let cx=x,cy=yBot;
 for(let s=0;s<segs;s++){
  const sw=Math.sin(t*.75+seed+s*.25)*(s*.55)*lean;
  const nx=x+s*lean*3.2+sw,ny=cy-segH;
  c.lineWidth=Math.max(1.5,w*(1-s*.03));c.lineCap='butt';
  c.beginPath();c.moveTo(cx,cy);c.lineTo(nx,ny);c.stroke();
  c.lineWidth=1.4;c.beginPath();c.moveTo(nx-w*.65,ny);c.lineTo(nx+w*.65,ny);c.stroke();
  if(s>=1&&(s+Math.floor(seed))%2===0){
   const dir=(s%2?1:-1);
   for(let lf=0;lf<3;lf++){
    const ang=dir*(.45+lf*.32)+Math.sin(t*1.2+seed+lf)*.06;
    const lx=nx+Math.cos(ang-1.57)*dir*18,ly=ny+Math.sin(ang-1.57)*12+lf*3;
    c.beginPath();c.moveTo(nx,ny);c.quadraticCurveTo((nx+lx)*.5,ny-5,nx+dir*(16+lf*5),ny-4+lf*5);c.quadraticCurveTo((nx+lx)*.5,ny+2,nx,ny);c.fill();
   }
  }
  cx=nx;cy=ny;
 }
 c.restore();
}
function drawBiomeBackdrop(c,BY){
 // 1. Shadow Fight 2 style multi-layer misty bamboo grove (scId == 5)
 const bLayers=[[0.14,7,3.6,'rgba(36,88,70,.30)',190],[0.24,5,5.5,'rgba(18,56,43,.56)',245],[0.34,4,8.2,'#0e2e22',310]];
 bLayers.forEach(([px,cnt,w,col,gap],li)=>{
  const span=W+gap*2;
  for(let i=0;i<cnt;i++){
   const bx=((i*gap+li*67-cam*px)%span+span)%span-gap;
   const wb=worldBiome(bx+cam);
   const a=wb.ia==5?(1-wb.t):(wb.ib==5?wb.t:0);
   if(a>.03){c.save();c.globalAlpha=a;drawBambooStalk(c,bx,BY+10,w,col,(i%2?1:-1)*.7,T,i*3.1+li);c.restore()}
  }
 });
 const wbC=worldBiome(cam+W*.5),bMist=wbC.ia==5?(1-wbC.t):(wbC.ib==5?wbC.t:0);
 if(bMist>.03){
  c.save();c.globalAlpha=bMist*.45;
  const mg=c.createLinearGradient(0,BY-52,0,BY+8);mg.addColorStop(0,'rgba(212,246,234,0)');mg.addColorStop(.65,'rgba(212,246,234,.55)');mg.addColorStop(1,'rgba(212,246,234,0)');
  c.fillStyle=mg;c.fillRect(0,BY-52,W,60);c.restore();
 }
 // 2. Deep Jungle towering canopy covering the sky (scId == 8)
 const jSpan=W+320;
 for(let ji=0;ji<6;ji++){
  const jx=((ji*220+40-cam*.24)%jSpan+jSpan)%jSpan-140,wb=worldBiome(jx+cam);
  const ja=wb.ia==8?(1-wb.t):(wb.ib==8?wb.t:0);
  if(ja>.03){
   c.save();c.globalAlpha=ja;
   const tw=18+(ji%3)*5;
   const tg=c.createLinearGradient(jx-tw,0,jx+tw,0);tg.addColorStop(0,'#26170d');tg.addColorStop(.55,'#422a19');tg.addColorStop(1,'#1e120a');
   c.fillStyle=tg;c.fillRect(jx-tw*.5,-10,tw,BY+22);
   c.beginPath();c.moveTo(jx-tw*.5,BY-22);c.lineTo(jx-tw*1.15,BY+10);c.lineTo(jx+tw*1.15,BY+10);c.lineTo(jx+tw*.5,BY-22);c.fill();
   if(ji%2===0){c.fillStyle='rgba(255,246,178,.07)';c.beginPath();c.moveTo(jx+30,0);c.lineTo(jx+85,0);c.lineTo(jx+155,BY+12);c.lineTo(jx+70,BY+12);c.closePath();c.fill()}
   c.restore();
  }
 }
 const cSpan=W+260;
 for(let ci=0;ci<9;ci++){
  const cx=((ci*145-cam*.30)%cSpan+cSpan)%cSpan-110,wb=worldBiome(cx+cam);
  const ca=wb.ia==8?(1-wb.t):(wb.ib==8?wb.t:0);
  if(ca>.03){
   c.save();c.globalAlpha=ca;
   const cy=16+(ci%3)*18;
   c.fillStyle='#0d301a';c.beginPath();c.arc(cx,cy-12,72,0,7);c.fill();
   c.fillStyle='#164a29';c.beginPath();c.arc(cx-26,cy+10,54,0,7);c.arc(cx+28,cy+12,56,0,7);c.fill();
   c.fillStyle='#21693b';c.beginPath();c.arc(cx,cy+22,46,0,7);c.fill();
   c.fillStyle='#2f854b';c.globalAlpha=ca*.55;c.beginPath();c.arc(cx-10,cy+28,28,0,7);c.fill();
   c.globalAlpha=ca*.85;c.strokeStyle='#2d6a4f';c.lineWidth=2.2;
   const vLen=42+(ci%3)*22,vx=cx+((ci%2)?22:-24),sw=Math.sin(T*1.3+ci)*7;
   c.beginPath();c.moveTo(vx,cy+20);c.quadraticCurveTo(vx+sw*.5,cy+20+vLen*.5,vx+sw,cy+20+vLen);c.stroke();
   c.fillStyle='#52b788';
   for(let vl=1;vl<=3;vl++){const lt=vl/3.4,lx=vx+sw*lt,ly=cy+20+vLen*lt;c.beginPath();c.ellipse(lx+(vl%2?4:-4),ly,4.2,2.2,vl%2?.5:-.5,0,7);c.fill()}
   c.restore();
  }
 }
}
function drawLandAnimal(c,scId,x,y,t,seed){
 c.save();c.translate(x,y);
 const E=(a,b,rx,ry,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(a,b,rx,ry,0,0,7);c.fill()};
 const blink=((t+seed*.7)%4.2)<.16;
 E(0,2,13,3.5,'rgba(12,24,22,.28)');
 if(scId==7){
  const w=Math.sin(t*3.4+seed),tilt=w*.13,hop=Math.abs(w)*2.2;
  c.translate(0,-hop);c.rotate(tilt);
  E(-5,1,4,2.2,'#fb923c');E(5,1,4,2.2,'#fb923c');
  const pg=c.createLinearGradient(0,-24,0,2);pg.addColorStop(0,'#1e293b');pg.addColorStop(1,'#334155');
  E(0,-10,11,13,pg);E(0,-8,7.5,9.5,'#f8fafc');
  c.save();c.translate(-10,-11);c.rotate(.35+w*.22);E(0,3,3,7,'#1e293b');c.restore();
  c.save();c.translate(10,-11);c.rotate(-.35-w*.22);E(0,3,3,7,'#1e293b');c.restore();
  E(-4,-15,1.8,blink?.4:1.8,'#111827');E(4,-15,1.8,blink?.4:1.8,'#111827');
  if(!blink){E(-3.5,-15.6,.6,.6,'#fff');E(4.5,-15.6,.6,.6,'#fff')}
  E(-5.5,-12.5,2.2,1.3,'rgba(255,130,160,.5)');E(5.5,-12.5,2.2,1.3,'rgba(255,130,160,.5)');
  c.fillStyle='#fb923c';c.beginPath();c.moveTo(-2.8,-13);c.lineTo(2.8,-13);c.lineTo(0,-10);c.closePath();c.fill();
 }else if(scId==5){
  const munch=Math.sin(t*4+seed);
  E(-8,-21,4.5,4.5,'#1e293b');E(8,-21,4.5,4.5,'#1e293b');
  E(0,-7,12,10,'#f8fafc');E(0,-5,12.5,4,'#1e293b');
  E(-6,0,4,3,'#1e293b');E(6,0,4,3,'#1e293b');
  E(0,-16,10.5,8.8,'#f8fafc');
  c.save();c.translate(-4.2,-16);c.rotate(-.25);E(0,0,3.2,2.4,'#1e293b');c.restore();
  c.save();c.translate(4.2,-16);c.rotate(.25);E(0,0,3.2,2.4,'#1e293b');c.restore();
  E(-4,-16,1.1,blink?.3:1.1,'#fff');E(4,-16,1.1,blink?.3:1.1,'#fff');
  E(0,-13.5,1.8,1.2,'#1e293b');
  c.strokeStyle='#52b788';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.moveTo(5,-10+munch*.8);c.lineTo(14,-16+munch*1.4);c.stroke();
  E(3,-8,3.4,2.8,'#1e293b');
 }else if(scId==4){
  const wag=Math.sin(t*7.5+seed)*.35;
  c.save();c.translate(-10,-8);c.rotate(-.5+wag);E(-3,-4,4,8,'#e07a2f');E(-3,-9,2.8,3,'#fff3e0');c.restore();
  E(-6,0,2.5,3,'#e07a2f');E(6,0,2.5,3,'#e07a2f');
  E(0,-8,11,8,'#e07a2f');E(2,-6,6,5,'#fff3e0');
  c.fillStyle='#d96b27';c.beginPath();c.moveTo(-4,-20);c.lineTo(-8,-28);c.lineTo(0,-22);c.closePath();c.fill();
  c.beginPath();c.moveTo(5,-20);c.lineTo(9,-28);c.lineTo(1,-22);c.closePath();c.fill();
  E(2,-17,9.5,8,'#f4a261');E(4,-14.5,6.5,4.5,'#fff3e0');
  E(-1,-18,1.6,blink?.3:1.6,'#223');E(5.5,-18,1.6,blink?.3:1.6,'#223');
  E(3.5,-15.2,1.8,1.2,'#223');
  E(-1,-24,2.8,1.8,'#ff9ec4');
 }else if(scId==6){
  const bob=Math.sin(t*4.5+seed);
  c.save();c.translate(-8,-8);c.rotate(-.4+bob*.18);E(-4,-6,6.5,11,'#c85525');E(-5,-9,4,6,'#e07a38');c.restore();
  E(0,-7,8.5,8,'#d96b27');E(2,-6,5,5.5,'#fde8d7');
  c.fillStyle='#c85525';c.beginPath();c.moveTo(-2,-18);c.lineTo(-4,-24);c.lineTo(1,-19);c.closePath();c.fill();
  c.beginPath();c.moveTo(4,-18);c.lineTo(6,-24);c.lineTo(1,-19);c.closePath();c.fill();
  E(2,-15,7,6.2,'#e07a38');E(4,-16,1.4,blink?.3:1.4,'#223');E(8.2,-14.5,1.3,1,'#223');
  E(8,-7+bob*.8,3,3.5,'#6b4423');E(8,-10+bob*.8,3.6,1.8,'#4a2e16');
 }else if(scId==1){
  const sw=Math.sin(t*3+seed)*.2;
  c.save();c.translate(-11,-5);c.rotate(sw);E(-5,-2,8,4.2,'#d95326');E(-11,-2,3.5,2.8,'#fff6ec');c.restore();
  E(0,-7,12,7.5,'#e05a2b');E(5,-6,5.5,5,'#fff6ec');
  c.fillStyle='#3b2314';c.beginPath();c.moveTo(0,-17);c.lineTo(-3,-25);c.lineTo(3,-19);c.closePath();c.fill();
  c.beginPath();c.moveTo(6,-17);c.lineTo(9,-25);c.lineTo(3,-19);c.closePath();c.fill();
  E(5,-14,8.2,6.5,'#f07138');E(7,-15,1.5,blink?.3:1.5,'#223');E(12.2,-13.2,1.6,1.2,'#223');
 }else if(scId==2){
  E(0,0,12,4,'#4a3b32');
  E(0,-10,9.5,10,'#5c5470');E(0,-8,6,7,'#b8b0c8');
  c.fillStyle='#4a425c';c.beginPath();c.moveTo(-7,-18);c.lineTo(-10,-23);c.lineTo(-3,-19);c.closePath();c.fill();
  c.beginPath();c.moveTo(7,-18);c.lineTo(10,-23);c.lineTo(3,-19);c.closePath();c.fill();
  E(-3.5,-14,3.8,3.8,'#e2dce8');E(3.5,-14,3.8,3.8,'#e2dce8');
  E(-3.5,-14,2.1,blink?.4:2.1,'#ffd166');E(3.5,-14,2.1,blink?.4:2.1,'#ffd166');
  if(!blink){E(-3.5,-14,1,1,'#111');E(3.5,-14,1,1,'#111')}
  c.fillStyle='#fb923c';c.beginPath();c.moveTo(-1.8,-12);c.lineTo(1.8,-12);c.lineTo(0,-9.5);c.closePath();c.fill();
 }else if(scId==3){
  const bob=Math.abs(Math.sin(t*2.8+seed))*1.8;
  c.translate(0,-bob);
  E(-6,0,2,3.5,'#ffd166');E(6,0,2,3.5,'#ffd166');
  [[-6,-9],[6,-9],[0,-11],[-3,-5],[4,-5]].forEach(([cx,cy])=>E(cx,cy,6.5,6,'#ffd6e8'));
  E(6,-13,6.5,5.5,'#e9d8fd');
  E(1,-13,3.5,2,'#d8b4fe');E(10,-12,3,1.8,'#d8b4fe');
  E(5.5,-14,1.3,blink?.3:1.3,'#312e81');E(9,-14,1.3,blink?.3:1.3,'#312e81');
  E(3,-18,2.5,1.8,'#72efdd');
 }else if(scId==8){
  const hop=Math.abs(Math.sin(t*4.2+seed))*4;
  c.translate(0,-hop);
  c.strokeStyle='#6b3e1b';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.moveTo(-7,-5);c.quadraticCurveTo(-17,-8,-15,-18+Math.sin(t*4+seed)*3);c.stroke();
  E(-5,0,2.4,3,'#6b3e1b');E(5,0,2.4,3,'#6b3e1b');
  E(0,-7,8.5,7.5,'#7f4f24');E(1,-6,5.2,5,'#ddb892');
  E(-7,-16,3.4,3.4,'#7f4f24');E(7,-16,3.4,3.4,'#7f4f24');
  E(-7,-16,1.8,1.8,'#ddb892');E(7,-16,1.8,1.8,'#ddb892');
  E(0,-16,7.8,6.8,'#7f4f24');E(1,-14.5,5.6,4.5,'#ddb892');
  E(-2.2,-17,1.4,blink?.3:1.4,'#223');E(3.4,-17,1.4,blink?.3:1.4,'#223');
  E(1,-14,1.5,1,'#3d2410');
 }else{
  const ph=(t*2.4+seed)%3.4,hop=ph<1.1?Math.sin(ph/1.1*Math.PI)*7:0;
  c.translate(0,-hop);
  E(-9,-6,3.5,3.5,'#fff');
  E(0,-7,10,7.5,'#fffdf9');
  c.save();c.translate(2,-17);c.rotate(-.2+hop*.04);E(0,-5,2.6,6.5,'#fffdf9');E(0,-5,1.2,4.5,'#ffb3c6');c.restore();
  c.save();c.translate(6,-17);c.rotate(.15-hop*.04);E(0,-5,2.6,6.5,'#fffdf9');E(0,-5,1.2,4.5,'#ffb3c6');c.restore();
  E(5,-13,7,6,'#fffdf9');
  E(7,-14,1.4,blink?.3:1.4,'#223');E(11,-12.5,1.4,1,'#ff8fab');
  E(5.5,-11.5,2,1.2,'rgba(255,130,160,.45)');
 }
 c.restore();
}
const RD=[...Array(150)].map(()=>({x:Math.random()*1600,y:Math.random()*900,z:Math.random(),ly:0})),SF=[...Array(120)].map(()=>({x:Math.random()*1600,y:Math.random()*900,z:Math.random(),p:Math.random()*6,ly:0})),GM=[...Array(36)].map(()=>({x:Math.random(),y:Math.random(),p:Math.random()*6,z:Math.random()}));
let flashA=0,bolt=null;
function rdrop(x,y,m,c){rip.push({x,y,r:1,m,a:.75,c:c||'#e4fcff',k:1})}
function drawWeatherFx(minPY){
 const sb=worldBiome(cam+W*.5),sn=(sb.ia==7?1-sb.t:0)+(sb.ib==7?sb.t:0),ww=wm==0?wc:WM[wm],storm=ww=='storm',wet=ri*(1-sn),snw=ri*sn,dt=FDT;
 if(ri>.02){g.fillStyle=sn>.5?'rgba(190,210,235,'+(.14*ri)+')':'rgba(12,32,52,'+((storm?.3:.16)*ri)+')';g.fillRect(0,0,W,H)}
 if(wet>.02){const k=storm?1.4:1,sl=(storm?.34:.2)+windPx*.012;
  g.lineCap='round';[0,1].forEach(layer=>{g.strokeStyle='rgba('+(layer?'235,251,255':'190,226,242')+','+((layer?.62:.3)*wet)+')';g.lineWidth=layer?1.7:.9;g.beginPath();
   RD.forEach(d=>{if((d.z>.5)!=!!layer)return;const len=(8+d.z*20)*k,v=(480+d.z*480)*k;d.y+=v*dt;d.x-=v*dt*sl;
    if(!d.ly)d.ly=BY+8+(H-BY-16)*Math.pow(d.z,.85)*(.55+.45*Math.random());
    if(d.y>=d.ly){const wx=d.x+cam;rdrop(wx,d.ly,12+d.z*30);if(d.z>.45&&par.length<140)for(let i=0;i<2;i++)par.push({x:wx,y:d.ly,vx:(Math.random()-.5)*1.8,vy:-1.1-Math.random()*1.5,l:.45,c:'#f2feff',r:1+Math.random()*1.2});d.y=-30-Math.random()*60;d.x=Math.random()*(W+260);d.ly=0}
    g.moveTo(d.x,d.y);g.lineTo(d.x+len*sl,d.y-len)});g.stroke()})}
 if(snw>.02){g.save();g.lineCap='round';SF.forEach(f=>{const v=18+f.z*44;f.y+=v*dt;f.x+=(windPx*1.3-5+Math.sin(T*1.05+f.p)*(10+f.z*12))*dt;
   if(!f.ly)f.ly=BY+8+(H-BY-16)*Math.pow(f.z,.85)*(.55+.45*Math.random());
   if(f.y>=f.ly){if(f.z>.52&&Math.random()<.38)rdrop(f.x+cam,f.ly,9+f.z*11,'#eaf7ff');f.y=-24-Math.random()*60;f.x=Math.random()*(W+140);f.ly=0}
   if(f.x<-40)f.x+=W+80;else if(f.x>W+40)f.x-=W+80;
   const r=1.4+f.z*3.4,tw=.82+.18*Math.sin(T*3.2+f.p*2);
   g.globalAlpha=snw*(.42+.52*f.z)*tw;
   if(f.z>.45){const sg=g.createRadialGradient(f.x,f.y,0,f.x,f.y,r*2.1);sg.addColorStop(0,'rgba(255,255,255,.85)');sg.addColorStop(.5,'rgba(210,238,255,.32)');sg.addColorStop(1,'rgba(210,238,255,0)');g.fillStyle=sg;g.beginPath();g.arc(f.x,f.y,r*2.1,0,7);g.fill()}
   if(f.z>.52){const arm=r*2.05,rot=T*(.35+(f.p%1)*.25)+f.p;g.save();g.translate(f.x,f.y);g.rotate(rot);g.strokeStyle='#f5fbff';g.lineWidth=Math.max(.85,f.z*1.35);g.beginPath();
    for(let a=0;a<6;a++){const an=a*1.0472,cx=Math.cos(an),cy=Math.sin(an),px=-cy,py=cx;g.moveTo(0,0);g.lineTo(cx*arm,cy*arm);
     const bx=cx*arm*.58,by=cy*arm*.58,bl=arm*.32;g.moveTo(bx,by);g.lineTo(bx+(cx*.5+px*.86)*bl,by+(cy*.5+py*.86)*bl);g.moveTo(bx,by);g.lineTo(bx+(cx*.5-px*.86)*bl,by+(cy*.5-py*.86)*bl)}
    g.stroke();g.fillStyle='#ffffff';g.beginPath();g.arc(0,0,r*.42,0,7);g.fill();g.restore()}
   else{g.fillStyle='#f2f9ff';g.beginPath();g.arc(f.x,f.y,r*.85,0,7);g.fill()}});g.restore();g.globalAlpha=1}
 if(storm&&wet>.5&&flashA<=0&&Math.random()<.0035){flashA=1;const bx=W*(.15+Math.random()*.7);bolt=[[bx,0]];let y=0,x=bx;while(y<BY){y+=22+Math.random()*26;x+=(Math.random()-.5)*46;bolt.push([x,Math.min(y,BY)])}rumble()}
 if(flashA>0){g.fillStyle='rgba(235,240,255,'+(flashA*.16)+')';g.fillRect(0,0,W,H);if(bolt&&flashA>.45){g.strokeStyle='rgba(255,255,255,'+flashA+')';g.lineWidth=3;g.shadowColor='#b9d4ff';g.shadowBlur=14;g.beginPath();bolt.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.shadowBlur=0}flashA-=.04}
 if(mi>.02){mist.forEach(m=>{m.x+=m.v*FDT;if(m.x>W+200)m.x=-200;const q=g.createRadialGradient(m.x,m.y,8,m.x,m.y,110*m.s);q.addColorStop(0,'rgba(225,252,244,'+(.05*mi)+')');q.addColorStop(1,'rgba(225,252,244,0)');g.fillStyle=q;g.fillRect(m.x-120*m.s,m.y-50*m.s,240*m.s,100*m.s)})}
 if(pi>.02){pet.forEach(p=>{p.x+=(p.v+Math.sin(T+p.p)*12)*FDT;p.y+=p.v*.7*FDT;if(p.y>H||p.x>W){p.y=-10;p.x=Math.random()*W*.9}g.globalAlpha=pi*.9;g.fillStyle=p.p>3?'#ffc2dc':'#ff9cc6';g.beginPath();g.ellipse(p.x,p.y,7,4,Math.sin(T*2+p.p),0,7);g.fill()});g.globalAlpha=1}
 if(gi>.02){g.fillStyle='rgba(255,196,110,'+(.07*gi)+')';g.fillRect(0,0,W,H);for(let i=0;i<3;i++){const sx=W*(.25+i*.28)+Math.sin(T*.3+i)*20,q=g.createLinearGradient(sx,0,sx-W*.18,BY);q.addColorStop(0,'rgba(255,236,170,'+(.2*gi)+')');q.addColorStop(1,'rgba(255,236,170,0)');g.fillStyle=q;g.beginPath();g.moveTo(sx-26,0);g.lineTo(sx+26,0);g.lineTo(sx-W*.18+90,BY);g.lineTo(sx-W*.18-60,BY);g.fill()}
  GM.forEach(m=>{const x=((m.x*W+Math.sin(T*.4+m.p)*26)%W+W)%W,y=((m.y*H-T*(8+m.z*14))%H+H)%H,a=gi*(.3+.6*(.5+.5*Math.sin(T*2.4+m.p))),q=g.createRadialGradient(x,y,0,x,y,6+m.z*6);q.addColorStop(0,'rgba(255,240,170,'+a+')');q.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=q;g.fillRect(x-12,y-12,24,24)})}
}
function puGlow(x,y,rgb,ph){const a=.5+.2*Math.sin(T*3+ph),q=g.createRadialGradient(x,y-12,2,x,y-12,28);q.addColorStop(0,'rgba('+rgb+','+a+')');q.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=q;g.beginPath();g.ellipse(x,y-6,28,17,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<3;i++){const an=T*1.6+ph+i*2.09,sx=x+Math.cos(an)*20,sy=y-14+Math.sin(an)*9;g.globalAlpha=.4+.5*Math.sin(T*4+i+ph);g.beginPath();g.arc(sx,sy,1.5,0,7);g.fill()}g.globalAlpha=1}
function draw(){const k=SC[S.scene],eb=sceneBlend*sceneBlend*(3-2*sceneBlend);g.setTransform(DPR,0,0,DPR,0,0);if(GLW.on)g.clearRect(0,0,W,H);
 if(eb<1&&bgPrev.width>0){g.drawImage(bgPrev,0,0,W,H);g.globalAlpha=eb;g.drawImage(bgc,0,0,W,H);g.globalAlpha=1}else{g.drawImage(bgc,0,0,W,H)}
 const kp=SC[prevScene],stA=(kp.st?1-eb:0)+(k.st?eb:0),clA=(kp.cl?1-eb:0)+(k.cl?eb:0),ffA=(kp.ff?1-eb:0)+(k.ff?eb:0);
 if(stA>.01){stars.forEach(s=>{g.fillStyle='rgba(255,255,255,'+(stA*(.4+.5*Math.sin(T*2+s.p)))+')';g.beginPath();g.arc(s.x*W,s.y*BY,1.5,0,7);g.fill()})}
 if(S.scene==5){g.save();g.strokeStyle='rgba(20,65,50,.22)';g.lineWidth=6;for(let i=0;i<7;i++){const bx=W*(.08+i*.14);g.beginPath();g.moveTo(bx,BY+8);g.lineTo(bx+Math.sin(T*.7+i)*5,12);g.stroke()}g.restore()}
 shootStars.forEach(ss=>{g.save();const sg=g.createLinearGradient(ss.x,ss.y,ss.x-48,ss.y-18);sg.addColorStop(0,'rgba(255,250,200,.95)');sg.addColorStop(1,'rgba(255,250,200,0)');g.strokeStyle=sg;g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(ss.x,ss.y);g.lineTo(ss.x-48,ss.y-18);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(ss.x,ss.y,3.5,0,7);g.fill();g.restore()});
 if(rainbowT>0){const fi=Math.min(1,(14-rainbowT)/2.5),fo=Math.min(1,rainbowT/2.5),ra=Math.min(fi,fo)*.4,cols=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#b197fc'],rad=Math.min(W,BY*1.8)*.75;
  g.save();g.globalAlpha=ra;cols.forEach((rc,ci)=>{g.strokeStyle=rc;g.lineWidth=7;g.beginPath();g.arc(W*.52,BY+40,rad-ci*7,Math.PI,0);g.stroke()});g.restore();
  g.save();g.beginPath();g.rect(0,BY,W,H-BY);g.clip();
  const rSlices=22,rStep=(H-BY)/rSlices;
  for(let sl=0;sl<rSlices;sl++){const sy=BY+sl*rStep,p=sl/rSlices;
   const shk=Math.sin(T*3.2+sl*.62)*(2.5+sl*.48)+Math.sin(T*5.4-sl*1.1)*(1.2+p*4.2);
   g.save();g.beginPath();g.rect(0,sy,W,rStep+1.5);g.clip();
   g.globalAlpha=ra*(.38-.28*p)*(.78+.22*Math.sin(T*4.1+sl*.9));
   g.translate(W*.52+shk,BY+8);g.scale(1,-.46);
   cols.forEach((rc,ci)=>{g.strokeStyle=rc;g.lineWidth=9+p*6;g.beginPath();g.arc(0,0,rad-ci*7,Math.PI,0);g.stroke()});
   g.restore()}
  // Subtle shimmering Fresnel specular highlights across the reflection
  for(let gl=0;gl<8;gl++){const gy=BY+12+gl*18+Math.sin(T*2.2+gl)*3,gw=45+Math.sin(T*3+gl*1.7)*22,gx=W*.52+Math.sin(T*1.8+gl*2.3)*(rad*.62);
   g.fillStyle='rgba(255,255,255,'+(ra*.32*(1-gl*.1))+')';g.beginPath();g.ellipse(gx,gy,gw,1.6,0,0,7);g.fill()}
  g.restore()}
 if(clA>.01){clouds.forEach(c=>{c.x=(c.x+c.v*FDT)%(W+320);const x=c.x-160,y=c.y*BY*.75+10;
  g.save();g.globalAlpha=clA*.88;
  // Soft shaded cloud underside
  g.fillStyle=k.cs;[[0,10,24],[24,12,18],[-24,12,17]].forEach(a=>{g.beginPath();g.ellipse(x+a[0]*c.s,y+a[1]*c.s,a[2]*1.25*c.s,a[2]*.72*c.s,0,0,7);g.fill()});
  // Luminous sunlit upper cloud puffs
  const cg=g.createLinearGradient(0,y-26*c.s,0,y+16*c.s);cg.addColorStop(0,'rgba(255,255,255,.96)');cg.addColorStop(1,'rgba(240,248,255,.72)');
  g.fillStyle=cg;[[0,-2,24],[24,4,19],[-24,6,18],[11,-8,17],[-12,-5,16]].forEach(a=>{g.beginPath();g.arc(x+a[0]*c.s,y+a[1]*c.s,a[2]*c.s,0,7);g.fill()});
  g.restore()})}
 const minPY=H*.29;
 fishFams.forEach(f=>{f.x+=f.v*(1+f.boost)*FDT*60;f.boost*=Math.pow(.95,FDT*60);if(f.boost<.01)f.boost=0;if(f.x>W+180)f.x=-110;f.dt+=FDT;
  const dc=f.dt%6.5;let dd=0,dp=0;
  if(dc<1.8){const p=dc/1.8,env=Math.sin(p*Math.PI);dd=env*env*26;dp=Math.cos(p*Math.PI)*env*.34;
   if(!f.diving){f.diving=1;addTwk(f.x,Math.max(minPY+26,f.y),6);ring(f.x+cam,Math.max(minPY+26,f.y),38,'#ffe89e')}
   else if(Math.random()<.14)addTwk(f.x,Math.max(minPY+26,f.y+dd),1);
  }else f.diving=0;
  const my=Math.max(minPY+26,f.y+Math.sin(T*1.15+f.ph)*16+Math.cos(T*.55+f.ph)*9+dd);
  const tmr=Math.cos(T*1.15+f.ph)*.14+dp;if(f.ang==null)f.ang=tmr;f.ang+=(tmr-f.ang)*.08;
  const ds=1-(dd/26)*.14;
  g.save();g.translate(f.x,my);g.rotate(f.ang);g.scale(.4*ds,.4*ds);g.globalAlpha=.92-(dd/26)*.28;g.drawImage(f.sp,-110,-52);g.restore();
  f.babies.forEach(b=>{const bx=f.x-b.lx,lp=Math.max(0,Math.min(1,(dc-b.lx*.006)/1.8)),lenv=dc<2.2?Math.sin(lp*Math.PI):0,ld=lenv*lenv*20;
   const by=Math.max(minPY+14,f.y+b.oy+Math.sin(T*1.15+f.ph-b.lx*.02+b.wp*.25)*12+ld);
   const tbr=Math.cos(T*1.15+f.ph-b.lx*.02)*.14+Math.cos(lp*Math.PI)*lenv*.26;
   if(b.ang==null)b.ang=tbr;b.ang+=(tbr-b.ang)*.07;const bs=b.s*(1-(ld/26)*.14);
   g.save();g.translate(bx,by);g.rotate(b.ang);g.scale(bs,bs);g.globalAlpha=.88-(ld/26)*.26;g.drawImage(f.sp,-110,-52);g.restore()});
 });
 twk.forEach(t=>{g.save();g.translate(t.x,t.y);g.rotate(t.r);g.scale(t.s,t.s);g.globalAlpha=Math.max(0,(t.l/t.ml)*(.45+.55*(.5+.5*Math.sin(T*18))));
  g.fillStyle=t.c;g.beginPath();g.moveTo(0,-6);g.lineTo(1.6,-1.6);g.lineTo(6,0);g.lineTo(1.6,1.6);g.lineTo(0,6);g.lineTo(-1.6,1.6);g.lineTo(-6,0);g.lineTo(-1.6,-1.6);g.closePath();g.fill();g.restore()});
 dolphs.forEach(d=>{d.x+=d.v*FDT*60;if(d.x>W+120)d.x=-120;d.at+=FDT;const by=Math.max(minPY+18,d.y),cy=d.at%7.5;
  // Single continuous vertical position across swim -> breach -> dive (zero teleport!)
  let ty=by+18+Math.sin(T*1.4+d.ph)*5,ta=Math.cos(T*1.4+d.ph)*.06,al=.42,sc=.53,above=false;
  if(cy<2.2){const p=cy/2.2,s=Math.sin(p*Math.PI);
   // Smoothly arcs from submerged (+18) up above surface (-58) and smoothly back to (+18)
   const h=(18+58)*s*s;ty=by+18-h;ta=Math.cos(p*Math.PI)*s*-.52;
   above=ty<by+2;al=.42+s*.54;sc=.53+s*.06;
   if(above&&!d.br){d.br=1;ring(d.x+cam,by+6,52,'#bef7eb');burst(d.x+cam,by+6,6,['#e8fbff','#9be9ff','#fff'])}
   else if(!above&&d.br){d.br=0;ring(d.x+cam,by+6,56,'#bef7eb');burst(d.x+cam,by+6,8,['#e8fbff','#9be9ff','#fff'])}}
  else if(d.br){d.br=0;ring(d.x+cam,by+6,56,'#bef7eb')}
  d.cy=ty;d.cal=al;d.csc=sc;d.abv=above;
  if(d.ang==null)d.ang=ta;d.ang+=(ta-d.ang)*.09;
  if(!above){g.save();g.translate(d.x,ty);g.rotate(d.ang);g.globalAlpha=al;
   g.scale(sc,sc);g.drawImage(dolphSp,-100,-48);g.restore()}
 });g.globalAlpha=1;
 // Native GPU alpha-masked water transition (zero vertical bars)
 if(!GLW.on&&S.sceneAuto){const wIdx=Math.max(1,Math.floor((cam+W+BIOME_BLEND)/BIOME_LEN)),bEnd=wIdx*BIOME_LEN-cam,bStart=bEnd-BIOME_BLEND;
  if(bEnd>0&&bStart<W){const nb=SC[AUTO_BIOMES[wIdx%AUTO_BIOMES.length]],bc=bCvs.getContext('2d');
   if(bCvsIdx!=wIdx){bCvsIdx=wIdx;bc.clearRect(0,0,256,128);
    const wg=bc.createLinearGradient(0,0,0,128);wg.addColorStop(0,nb.w1);wg.addColorStop(.45,nb.w1);wg.addColorStop(1,nb.w2);
    bc.fillStyle=wg;bc.fillRect(0,0,256,128);bc.globalCompositeOperation='destination-in';
    const mg=bc.createLinearGradient(0,0,256,0);mg.addColorStop(0,'rgba(0,0,0,0)');mg.addColorStop(.5,'rgba(0,0,0,.5)');mg.addColorStop(1,'rgba(0,0,0,1)');
    bc.fillStyle=mg;bc.fillRect(0,0,256,128);bc.globalCompositeOperation='source-over'}
   const bsX=Math.floor(bStart),beX=Math.floor(bEnd);
   g.drawImage(bCvs,bsX,BY,BIOME_BLEND+3,H-BY);
   if(beX<W){const wg2=g.createLinearGradient(0,BY,0,H);wg2.addColorStop(0,nb.w1);wg2.addColorStop(.45,nb.w1);wg2.addColorStop(1,nb.w2);g.fillStyle=wg2;g.fillRect(Math.max(0,beX-2),BY,W-Math.max(0,beX-2)+2,H-BY)}}}
 // Realistic varied sky birds (Scarlet Macaw, Barn Swallow, White Egret, Kingfisher)
 {const bi=worldBiome(cam+W*.5);if(!LOWG&&ri<.4&&bi.ia!=2&&bi.ib!=2){
  const bDefs=[
   {k:0,sp:38,y0:58,amp:14,sc:.92,off:60,fr:11},   // Scarlet Macaw
   {k:1,sp:58,y0:86,amp:18,sc:.82,off:310,fr:15},  // Barn Swallow
   {k:2,sp:24,y0:44,amp:8,sc:1.05,off:560,fr:5.5}, // White Egret
   {k:3,sp:52,y0:110,amp:11,sc:.76,off:790,fr:17}  // Kingfisher
  ];
  bDefs.forEach((bd,i)=>{
   const span=W+260,bx=((T*bd.sp+bd.off)%span)-130,by=bd.y0+Math.sin(T*1.6+i*2.1)*bd.amp,wf=Math.sin(T*bd.fr+i*1.9);
   g.save();g.translate(bx,by);g.scale(bd.sc,bd.sc);
   if(bd.k==0){
    // Scarlet Macaw (long streaming tail, crimson body, gold-cobalt wing, hooked beak)
    g.fillStyle='#1e6bc4';g.beginPath();g.moveTo(-11,2);g.lineTo(-34,-2);g.lineTo(-31,3);g.lineTo(-11,5);g.fill();
    g.fillStyle='#e03131';g.beginPath();g.moveTo(-11,0);g.lineTo(-27,-5);g.lineTo(-25,0);g.fill();
    const bg=g.createLinearGradient(-10,-6,12,6);bg.addColorStop(0,'#c92a2a');bg.addColorStop(.6,'#ff4d4d');bg.addColorStop(1,'#e03131');
    g.fillStyle=bg;g.beginPath();g.ellipse(0,0,13,6.2,-.06,0,7);g.fill();
    // Wing arc
    g.fillStyle='#ffd43b';g.beginPath();g.moveTo(-6,-2);g.quadraticCurveTo(-4,-16*wf-4,8,-11*wf-1);g.quadraticCurveTo(2,-4,-1,1);g.fill();
    g.fillStyle='#1c7ed6';g.beginPath();g.moveTo(-9,-2);g.quadraticCurveTo(-12,-14*wf-2,1,-10*wf-2);g.quadraticCurveTo(-3,-3,-5,0);g.fill();
    // White face patch, eye & curved beak
    g.fillStyle='#fff9f0';g.beginPath();g.ellipse(9.5,-1.5,4,3,0,0,7);g.fill();
    g.fillStyle='#18242e';g.beginPath();g.arc(10.5,-2,1.2,0,7);g.fill();
    g.fillStyle='#3d352e';g.beginPath();g.moveTo(12.5,-2);g.quadraticCurveTo(17.5,-1.5,16,3.5);g.lineTo(12,1.5);g.closePath();g.fill();
   }else if(bd.k==1){
    // Barn Swallow (sleek navy back, forked tail, chestnut throat, cream belly)
    g.fillStyle='#1d3557';g.beginPath();g.moveTo(-9,0);g.lineTo(-24,-6);g.lineTo(-15,0);g.lineTo(-24,6);g.lineTo(-9,2);g.closePath();g.fill();
    g.fillStyle='#f4f7fb';g.beginPath();g.ellipse(0,1.5,10,4,0,0,7);g.fill();
    g.fillStyle='#1d3557';g.beginPath();g.ellipse(0,-1,11,3.5,-.05,0,7);g.fill();
    g.fillStyle='#2b4c7e';g.beginPath();g.moveTo(-2,-1);g.quadraticCurveTo(-8,-19*wf-3,7,-14*wf);g.quadraticCurveTo(3,-3,4,1);g.fill();
    g.fillStyle='#c94c2e';g.beginPath();g.ellipse(8.5,.5,3.2,2,0,0,7);g.fill();
    g.fillStyle='#111';g.beginPath();g.arc(9,-1.8,1,0,7);g.fill();g.beginPath();g.moveTo(11,-1.5);g.lineTo(15,-.5);g.lineTo(11,.5);g.fill();
   }else if(bd.k==2){
    // Graceful White Egret (slow majestic wings, long S-neck, trailing legs)
    g.strokeStyle='#4a5568';g.lineWidth=1.1;g.beginPath();g.moveTo(-10,2);g.lineTo(-26,5);g.moveTo(-9,3);g.lineTo(-24,7);g.stroke();
    g.fillStyle='#e2ecf5';g.beginPath();g.moveTo(-1,-2);g.quadraticCurveTo(-9,-22*wf-4,6,-17*wf-2);g.quadraticCurveTo(3,-4,2,1);g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(0,0,12,4.6,0,0,7);g.fill();
    g.strokeStyle='#ffffff';g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(9,-1);g.quadraticCurveTo(15,-6,19,-3);g.stroke();
    g.fillStyle='#f59f00';g.beginPath();g.moveTo(19,-3.8);g.lineTo(27,-2.2);g.lineTo(19,-1);g.closePath();g.fill();
    g.fillStyle='#18242e';g.beginPath();g.arc(18.5,-3.6,.95,0,7);g.fill();
   }else{
    // Electric Turquoise & Rust Kingfisher
    g.fillStyle='#0b7285';g.beginPath();g.moveTo(-8,0);g.lineTo(-15,-2);g.lineTo(-15,3);g.closePath();g.fill();
    g.fillStyle='#e8590c';g.beginPath();g.ellipse(1,2.2,9,4.2,0,0,7);g.fill();
    const kg=g.createLinearGradient(-8,-5,10,2);kg.addColorStop(0,'#0c8599');kg.addColorStop(.5,'#22b8cf');kg.addColorStop(1,'#15aabf');
    g.fillStyle=kg;g.beginPath();g.ellipse(0,-1,10.5,4.2,-.05,0,7);g.fill();
    g.fillStyle='#3bc9db';g.beginPath();g.moveTo(-4,-1);g.quadraticCurveTo(-9,-14*wf-2,3,-11*wf);g.quadraticCurveTo(2,-2,1,0);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(7.5,-1.5,1.2,0,7);g.fill();g.fillStyle='#18242e';g.beginPath();g.arc(8,-1.5,.9,0,7);g.fill();
    g.fillStyle='#2b303a';g.beginPath();g.moveTo(10,-1.8);g.lineTo(19,-.5);g.lineTo(10,.8);g.closePath();g.fill();
   }
   g.restore()});}}
 // Helper for organic curved shoreline meeting the water (replaces ruler-straight horizontal line)
 const shoreY=x=>{const wx=x+cam*.34;return BY+4+Math.sin(wx*.011)*5.2+Math.cos(wx*.025+.9)*2.8+Math.sin(wx*.051)*1.3};
 // Soft contoured bank reflection shadow hugging the curved shoreline
 g.save();g.beginPath();g.moveTo(0,BY+44);for(let x=0;x<=W+12;x+=12)g.lineTo(x,shoreY(x));g.lineTo(W+12,BY+44);g.closePath();
 const shRef=g.createLinearGradient(0,BY-2,0,BY+40);shRef.addColorStop(0,'rgba(6,28,28,.36)');shRef.addColorStop(.45,'rgba(6,28,28,.12)');shRef.addColorStop(1,'rgba(6,28,28,0)');
 g.fillStyle=shRef;g.fill();g.restore();
 // Underwater caustic light ribbons
 g.save();if(!GLW.on)for(let i=0;i<5;i++){const cy=BY+55+i*((H-BY-70)/4.5);g.strokeStyle=k.sh;g.globalAlpha=.22;g.lineWidth=6+i%2*3;
  g.beginPath();for(let x=0;x<=W;x+=28){const yy=cy+Math.sin(x*.012+T*.9+i*1.4)*7+Math.cos(x*.025-T*.7)*3;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}
 // Animated lapping waterline foam & shimmer hugging the organic curve
 g.strokeStyle='rgba(235,252,255,.42)';g.lineWidth=2.4;g.lineCap='round';g.beginPath();
 for(let x=0;x<=W+12;x+=12){const yy=shoreY(x)+2.2+Math.sin(x*.045+T*2.4)*1.3;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke();
 g.strokeStyle='rgba(255,255,255,.24)';g.lineWidth=1.2;g.beginPath();
 for(let x=0;x<=W+12;x+=14){const yy=shoreY(x)+6.5+Math.sin(x*.038-T*1.9)*1.6;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke();
 // Gentle surface wavelets
 if(!GLW.on){g.globalAlpha=.65;g.lineWidth=1.6;for(let i=0;i<14;i++){const x=(i*149+T*15)%(W+100)-50,y=BY+34+(i*83)%(H-BY-55),ln=36+(i*17)%44;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+ln*.5,y+Math.sin(T*2+i)*3.5,x+ln,y);g.stroke()}
 // Twinkling water surface glints
 wGlints.forEach(gl=>{const gx=((gl.x*W+T*6)%W+W)%W,gy=BY+22+gl.y*(H-BY-40),al=Math.max(0,Math.sin(T*gl.sp*2.2+gl.ph));
  if(al>.15){g.globalAlpha=al*.45;g.fillStyle='#fff';g.beginPath();g.ellipse(gx,gy,5*al,1.4*al,0,0,7);g.fill()}})}g.restore();
 const h0=eb<1?lerpCol(kp.h[0],k.h[0],eb):k.h[0],h1=eb<1?lerpCol(kp.h[1],k.h[1],eb):k.h[1],h2=eb<1?lerpCol(kp.h[2],k.h[2],eb):k.h[2],gt=eb<1?lerpCol(kp.gt,k.gt,eb):k.gt,rd=eb<1?lerpCol(kp.rd,k.rd,eb):k.rd;
 [[-28,13,.0055,.14,0],[-15,9,.0105,.24,1],[-4,4.5,.017,.34,2]].forEach(([oy2,amp,frq,px,hi])=>{
  const wb=worldBiome(cam+W*.75),col=wb.t>0?lerpCol(wb.a.h[hi],wb.b.h[hi],wb.t):wb.a.h[hi];
  g.fillStyle=col;g.beginPath();
  for(let x=0;x<=W+12;x+=12){const wx=x+cam*px;x?g.lineTo(x,BY+oy2+Math.sin(wx*frq+.8)*amp+Math.cos(wx*frq*.5)*amp*.5):g.moveTo(x,BY+oy2+Math.sin(wx*frq+.8)*amp+Math.cos(wx*frq*.5)*amp*.5)}
  for(let x=W+12;x>=0;x-=12)g.lineTo(x,hi==2?shoreY(x):BY+12);
  g.closePath();g.fill();
  // Soft illustrated contour stripes across the back rolling hills
  if(hi==0){g.save();g.clip();g.strokeStyle='rgba(255,255,220,.14)';g.lineWidth=7;
   for(let x=-20;x<=W+40;x+=36){const wx=x+cam*px;g.beginPath();g.moveTo(x-(wx%36),BY+10);g.quadraticCurveTo(x-(wx%36)+8,BY-18,x-(wx%36)+18,BY-48);g.stroke()}
   g.restore()}
  // Cozy rounded shrub/bush clusters along mid meadow ridge
  if(hi==1){const bSpots=[85,295,540,810,1120,1430],bSpan=1680;
   bSpots.forEach((off,si)=>{const bx=((off-cam*.24)%bSpan+bSpan)%bSpan-80;if(bx<-60||bx>W+60)return;
    const wb2=worldBiome(bx+cam),scId2=wb2.t>.5?wb2.ib:wb2.ia,cA=scId2==7?'#c6e6f5':scId2==10?'#c7a45e':scId2==9?'#8e75b5':'#439c4c',cB=scId2==7?'#eef8ff':scId2==10?'#e6ca86':scId2==9?'#bfa8e0':'#72c967';
    const by2=BY-14+Math.sin((bx+cam*.24)*.0105+.8)*6;
    g.save();g.fillStyle=cA;g.beginPath();g.ellipse(bx,by2,15+(si%2)*5,10,0,Math.PI,0);g.ellipse(bx-11,by2+1,9,7,0,Math.PI,0);g.ellipse(bx+11,by2+1,10,7.5,0,Math.PI,0);g.fill();
    g.fillStyle=cB;g.beginPath();g.ellipse(bx-3,by2-4,8+(si%2)*2,5,0,0,7);g.fill();g.restore()})}
  // Soft wet-edge soil/moss rim hugging the front bank curve
  if(hi==2){g.save();g.strokeStyle='rgba(24,52,38,.36)';g.lineWidth=3.6;g.beginPath();
   for(let x=0;x<=W+12;x+=12){const yy=shoreY(x)-.8;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke();
   g.strokeStyle='rgba(195,240,210,.22)';g.lineWidth=1.5;g.beginPath();
   for(let x=0;x<=W+12;x+=12){const yy=shoreY(x)-2.6;x?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke();g.restore()}
 });
 // Lush illustrated multi-faceted riverbank stone clusters hugging the curved shoreline
 {const stSpots=[45,180,350,510,710,920,1130,1360,1560,1780,1980],stSpan=2120;
  stSpots.forEach((off,si)=>{
   const sx=((off-cam*.34)%stSpan+stSpan)%stSpan-120;if(sx<-90||sx>W+90)return;
   const wb=worldBiome(sx+cam),scId=wb.t>.5?wb.ib:wb.ia,sy=shoreY(sx)-1;
   const cTop=scId==7?'#eef6fc':scId==10?'#e6be8a':scId==9?'#b9adc9':'#9aa8a4';
   const cBot=scId==7?'#95aec2':scId==10?'#b5844c':scId==9?'#716485':'#566664';
   // Soft ripple around half-submerged stone
   g.save();g.strokeStyle='rgba(235,252,255,.32)';g.lineWidth=1.1;g.beginPath();g.ellipse(sx,sy+4,18+(si%2)*6,4.5,0,0,7);g.stroke();
   const drawRock=(ox,oy,rx,ry)=>{
    const rg=g.createRadialGradient(sx+ox-rx*.3,sy+oy-ry*.4,1,sx+ox,sy+oy,rx*1.1);rg.addColorStop(0,cTop);rg.addColorStop(1,cBot);
    g.fillStyle=rg;g.beginPath();g.ellipse(sx+ox,sy+oy,rx,ry,0,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.26)';g.beginPath();g.ellipse(sx+ox-rx*.28,sy+oy-ry*.38,rx*.38,ry*.28,-.25,0,7);g.fill()};
   drawRock(0,0,12+(si%3)*3,6+(si%2)*2);
   if(si%2==0)drawRock(14,2.2,7,4);
   if(si%3==0)drawRock(-13,2.5,5.5,3.2);
   // Subtle moss patch on stones in lush biomes
   if(scId!=7&&scId!=10){g.fillStyle='rgba(92,186,102,.52)';g.beginPath();g.ellipse(sx-2,sy-3.5,6.5,2.4,-.1,0,7);g.fill()}
   g.restore()})}
 const treeSpan=W+260;
 for(let ti=0;ti<6;ti++){
  const tx=((ti*210-cam*.24)%treeSpan+treeSpan)%treeSpan-110,wx=tx+cam,wb=worldBiome(wx),scId=wb.t>.5?wb.ib:wb.ia,tc=wb.a;
  const ty=BY-14+Math.sin((tx+cam*.24)*.01+.8)*6;
  g.save();
  if(scId==5||scId==8){/* rendered by drawBiomeBackdrop */}
  else if(scId==10){g.fillStyle='#4f9d55';g.beginPath();g.roundRect(tx-5,ty-34,10,42,5);g.roundRect(tx-16,ty-22,7,5,2);g.roundRect(tx-16,ty-26,5,14,2.5);g.roundRect(tx+9,ty-18,7,5,2);g.roundRect(tx+11,ty-24,5,12,2.5);g.fill();g.fillStyle='#ff8fb3';g.beginPath();g.arc(tx,ty-35,3,0,7);g.fill()}
   else if(scId==7){g.fillStyle=tc.h[0];g.beginPath();g.moveTo(tx,ty-38);g.lineTo(tx-15,ty+8);g.lineTo(tx+15,ty+8);g.closePath();g.fill();
   g.fillStyle='#f4fbff';g.beginPath();g.moveTo(tx,ty-38);g.lineTo(tx-7,ty-18);g.lineTo(tx+7,ty-18);g.closePath();g.fill()}
  else{g.fillStyle=tc.rd;g.fillRect(tx-2.5,ty-10,5,20);
   g.fillStyle=scId==4?'#ff9ec4':scId==6?'#e0682c':scId==3?'#ff8fd4':tc.h[1];
   g.beginPath();g.arc(tx,ty-18,15,0,7);g.arc(tx-10,ty-12,10,0,7);g.arc(tx+10,ty-12,10,0,7);g.fill();
   g.fillStyle=scId==4?'#ffd1e6':scId==6?'#ffb84d':tc.gt;g.globalAlpha=.45;g.beginPath();g.arc(tx-3,ty-22,9,0,7);g.fill()}
  g.restore()}
 drawBiomeBackdrop(g,BY);
 // Animated Woodpecker drilling into a Jungle tree trunk with flying woodchips!
 {const wbJ=worldBiome(cam+W*.5);if(wbJ.ia==8||wbJ.ib==8){
  const wAlpha=(wbJ.ia==8?1-wbJ.t:0)+(wbJ.ib==8?wbJ.t:0);
  const tOff=260,tSpan=W+320,wx=((tOff-cam*.22)%tSpan+tSpan)%tSpan-80,wy=BY-56;
  if(wx>-60&&wx<W+60){
   g.save();g.globalAlpha=wAlpha;
   // Foreground mossy trunk silhouette for the woodpecker
   const trG=g.createLinearGradient(wx-11,0,wx+11,0);trG.addColorStop(0,'#2e1e12');trG.addColorStop(.55,'#573c26');trG.addColorStop(1,'#382517');
   g.fillStyle=trG;g.fillRect(wx-11,BY-148,22,156);
   g.fillStyle='rgba(75,155,72,.35)';g.beginPath();g.ellipse(wx-8,wy+18,5,26,0,0,7);g.fill();
   // Dark pecked hollow mark on bark
   g.fillStyle='#1f130b';g.beginPath();g.ellipse(wx-10,wy-2,2.5,3.8,0,0,7);g.fill();
   // Burst-pecking cycle: 1.4s fast drilling, 1.4s pause & look around
   const cy=T%2.8,drilling=cy<1.35,peck=drilling?Math.sin(T*38)*.42:0;
   if(drilling&&Math.random()<.45)par.push({x:wx+cam-12,y:wy-2,vx:1.2+Math.random()*2.2,vy:-1.8-Math.random()*1.4,l:.45,c:'#d4a46a',r:1.5+Math.random()});
   g.translate(wx+16,wy+2);g.rotate(peck-.15);
   // Braced stiff tail & clinging feet
   g.strokeStyle='#222';g.lineWidth=1.8;g.beginPath();g.moveTo(-6,6);g.lineTo(-15,8);g.moveTo(-5,2);g.lineTo(-14,2);g.stroke();
   g.fillStyle='#1f242c';g.beginPath();g.moveTo(4,6);g.lineTo(14,18);g.lineTo(2,14);g.closePath();g.fill();
   // Crisp black-and-white woodpecker body & barred wing
   g.fillStyle='#f4f6f8';g.beginPath();g.ellipse(-1,0,8.5,11,.2,0,7);g.fill();
   g.fillStyle='#1c2128';g.beginPath();g.ellipse(3,-1,5.2,9.5,.2,0,7);g.fill();
   g.fillStyle='#f4f6f8';for(let wi=0;wi<3;wi++){g.beginPath();g.ellipse(3.5,-4+wi*4,3.2,1.2,.2,0,7);g.fill()}
   // Head + bright red crown crest + sharp chiseling beak
   g.fillStyle='#1c2128';g.beginPath();g.arc(-4,-11,6.2,0,7);g.fill();
   g.fillStyle='#f4f6f8';g.beginPath();g.ellipse(-6,-10,3.8,2.6,-.2,0,7);g.fill();
   g.fillStyle='#e03131';g.beginPath();g.moveTo(-6,-16);g.quadraticCurveTo(-2,-24,5,-18);g.quadraticCurveTo(0,-14,-6,-15);g.fill();
   g.fillStyle='#8c96a3';g.beginPath();g.moveTo(-9,-12);g.lineTo(-22,-10);g.lineTo(-9,-8);g.closePath();g.fill();
   g.fillStyle='#fff';g.beginPath();g.arc(-6,-12.5,1.8,0,7);g.fill();
   g.fillStyle='#111';g.beginPath();g.arc(-6.5,-12.5,.95,0,7);g.fill();
   g.restore()}}}
 for(let ri2=0;ri2<8;ri2++){const rx=((ri2*155-cam*.34)%(W+160)+(W+160))%(W+160)-80;g.fillStyle='rgba(34,54,48,.58)';g.beginPath();g.ellipse(rx,BY+2,15+(ri2%4)*3,5.5,0,0,7);g.fill()}
  const aOffs=[65,455,795,1265,1640],aSpan=1980;
 for(let ai=0;ai<aOffs.length;ai++){
  const base=(aOffs[ai]-cam*.34)%aSpan,bx=(base<0?base+aSpan:base)-160;
  const wb=worldBiome(bx+cam),scId=wb.t>.5?wb.ib:wb.ia;



   const scA=scId==9?4:scId==10?1:scId,mobile=[0,1,3,4,7,8,9,10].includes(scId),pb=ai%5,S2=npcS[ai],ddx=(fx-cam)-bx,ph=T*.45+ai*2.17;
   if(S2.wt==null){S2.wt=1+Math.random()*4;S2.tx=0;S2.d=ai%2?1:-1;S2.md=0}
   S2.wt-=FDT;
   if(S2.wt<=0){S2.wt=2+Math.random()*5;S2.md=Math.random()<.45?0:Math.random()<.8?1:2;S2.tx=mobile&&S2.md>0?(Math.random()*130-65):S2.o}
   let ax=bx+S2.o,dir=S2.d,hop=0,rot=0,sq=1,mark='',tt=T;
   if(pb==1&&S2.md==0){sq=.95+.03*Math.sin(T*1.6+ai);tt=T*.28;mark='z'}
   else if(pb==2&&Math.abs(ddx)<160){S2.o+=(Math.max(-80,Math.min(80,ddx*.35))-S2.o)*.018;dir=ddx>=0?1:-1;S2.d=dir;ax=bx+S2.o;mark='?'}
   else if(pb==3&&Math.abs(ddx)<190&&(st=='jump'||happyT>0)){const tg=-Math.sign(ddx||1)*Math.min(90,(190-Math.abs(ddx))*.7);S2.o+=(tg-S2.o)*.055;dir=tg>S2.o?1:-1;S2.d=dir;ax=bx+S2.o;tt=T*2.2;mark='!'}
   else{const df=S2.tx-S2.o;if(Math.abs(df)>2&&mobile){const step=Math.sign(df)*Math.min(Math.abs(df),.42+(ai%3)*.12);S2.o+=step;dir=step>=0?1:-1;S2.d=dir;hop=S2.md==2?Math.abs(Math.sin(T*6+ai))*6:Math.abs(Math.sin(T*3.5+ai))*1.8;rot=S2.md==2?Math.sin(T*6+ai)*.08:0;if(S2.md==2)mark='♪'}else{tt=T*.38;sq=.98+.02*Math.sin(T*1.8+ai)}}
   ax=bx+S2.o;
   const asc=.88+((ai*7)%3)*.11;
   g.save();g.translate(ax,BY-1-hop);g.rotate(rot);g.scale(dir*asc,asc*sq);drawLandAnimal(g,scA,0,0,tt,ai*2.3);
   if(ri>.3&&pb!=1){g.globalAlpha=Math.min(1,ri*2);g.strokeStyle='#6b4a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-14);g.lineTo(0,-32);g.stroke();g.fillStyle=scA==7?'#bfe3ff':'#ff8fb3';g.beginPath();g.arc(0,-32,15,Math.PI,0);g.quadraticCurveTo(7,-28,0,-31);g.quadraticCurveTo(-7,-28,-15,-32);g.fill()}
   g.restore();
   if(mark){g.save();g.translate(ax,BY-48*asc);g.font='700 14px Fredoka,sans-serif';g.textAlign='center';g.globalAlpha=.55+.4*Math.sin(T*3+ai);g.fillStyle=mark=='!'?'#ff6b8b':'#fff';g.fillText(mark=='z'?'z z':mark,0,-Math.abs(Math.sin(T*2+ai))*5);g.restore()}

 }
g.lineCap='round';const gSpan=W+30;
 grass.forEach(b=>{const bx=((b.x-cam*.45)%gSpan+gSpan)%gSpan-15,wb=worldBiome(bx+cam),scId=wb.t>.5?wb.ib:wb.ia;
  const gh0=wb.t>0?lerpCol(wb.a.h[0],wb.b.h[0],wb.t):wb.a.h[0],gh1=wb.t>0?lerpCol(wb.a.h[1],wb.b.h[1],wb.t):wb.a.h[1],gh2=wb.t>0?lerpCol(wb.a.h[2],wb.b.h[2],wb.t):wb.a.h[2],ggt=wb.t>0?lerpCol(wb.a.gt,wb.b.gt,wb.t):wb.a.gt,grd=wb.t>0?lerpCol(wb.a.rd,wb.b.rd,wb.t):wb.a.rd;
  const gs=Math.sin(T*1.35-b.x*.009)*.65+Math.sin(T*2.5-b.x*.022+b.ph)*.35,sw=b.bl+gs*9*b.fl;
  const tx=bx+sw,ty=b.y-b.h,mx=bx+sw*.35,my=b.y-b.h*.58;
  const baseC=b.tn<.33?gh0:b.tn<.72?gh1:gh2;
  // Soft cozy rounded blade with gentle sunlit gradient (no harsh dark roots or floating shadows)
  let gGr=baseC;if(!LOWG){gGr=g.createLinearGradient(bx,b.y+3,tx,ty);gGr.addColorStop(0,baseC);gGr.addColorStop(1,b.tr?baseC:ggt)}
  g.lineCap='round';g.strokeStyle=gGr;g.lineWidth=b.w*1.12;
  g.beginPath();g.moveTo(bx,b.y+3);g.quadraticCurveTo(mx,my,tx,ty);g.stroke();
  // Companion curved blade tuft for natural softness
  if(!b.tr&&b.tn>.28){const sw2=sw*.72+(b.tn>.6?-4:4),tx2=bx+sw2,ty2=b.y-b.h*.72;
   g.strokeStyle=baseC;g.globalAlpha=.72;g.lineWidth=Math.max(1.1,b.w*.78);
   g.beginPath();g.moveTo(bx+(b.tn>.6?-1.2:1.2),b.y+3);g.quadraticCurveTo(bx+sw2*.35,b.y-b.h*.42,tx2,ty2);g.stroke();g.globalAlpha=1}
  if(b.tr){g.fillStyle=grd;g.beginPath();g.ellipse(tx,ty+4,2.6,6.6,0,0,7);g.fill();
   g.fillStyle='rgba(255,245,215,.35)';g.beginPath();g.ellipse(tx-.8,ty+3,1,4,0,0,7);g.fill()}
  else if(b.cl){g.fillStyle=scId==4?'rgba(255,195,220,.95)':scId==6?'rgba(255,180,90,.95)':'rgba(255,212,226,.9)';g.beginPath();g.arc(tx,ty,2.6,0,7);g.fill();g.fillStyle='#fff9c4';g.beginPath();g.arc(tx,ty,.95,0,7);g.fill()}});
 const ty=turtle.y+Math.sin(T*1.4)*2,tx=turtle.x,twave=turtle.wave>0?Math.sin(turtle.wave*14)*2.5:0,tBlink=((T+1.2)%4.5)<.15;
 g.save();
 // Water contact ripple under floating log
 g.strokeStyle='rgba(255,255,255,.32)';g.lineWidth=1.2;g.beginPath();g.ellipse(tx,ty+7,30,6,0,0,7);g.stroke();
 // Detailed bark log
 const logG=g.createLinearGradient(tx,ty,tx,ty+11);logG.addColorStop(0,'#8a5d3b');logG.addColorStop(.5,'#6b4528');logG.addColorStop(1,'#472b16');
 g.fillStyle=logG;g.beginPath();g.ellipse(tx,ty+5,27,7,0,0,7);g.fill();
 g.strokeStyle='rgba(40,22,10,.45)';g.lineWidth=1.2;g.beginPath();g.moveTo(tx-16,ty+4);g.lineTo(tx-4,ty+5);g.moveTo(tx+4,ty+6);g.lineTo(tx+18,ty+4);g.stroke();
 // Cute legs & tail
 g.fillStyle='#4aa358';g.beginPath();g.ellipse(tx-13,ty+1,4.5,2.6,.2,0,7);g.ellipse(tx-4,ty+2,4.5,2.8,-.1,0,7);g.ellipse(tx+9,ty+2,4.8,2.8,.15,0,7);g.fill();
 // Domed shell with bevel rim & hexagonal scutes
 const shG=g.createRadialGradient(tx+1,ty-7,2,tx+3,ty-1,14);shG.addColorStop(0,'#6ad46e');shG.addColorStop(.55,'#3d8c4a');shG.addColorStop(1,'#245c30');
 g.fillStyle=shG;g.beginPath();g.arc(tx+3,ty,12.5,Math.PI,0);g.closePath();g.fill();
 g.strokeStyle='#d4b96a';g.lineWidth=1.6;g.beginPath();g.ellipse(tx+3,ty,12.5,2.5,0,0,Math.PI);g.stroke();
 g.strokeStyle='rgba(20,55,28,.55)';g.lineWidth=1;g.beginPath();
 g.moveTo(tx-2,ty-10);g.lineTo(tx+8,ty-10);g.lineTo(tx+10,ty-5);g.lineTo(tx+3,ty-3);g.lineTo(tx-4,ty-5);g.closePath();
 g.moveTo(tx-4,ty-5);g.lineTo(tx-9,ty-1);g.moveTo(tx+10,ty-5);g.lineTo(tx+15,ty-1);g.stroke();
 // Glossy shell highlight
 g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(tx-1,ty-8,4.2,1.8,-.35,0,7);g.fill();
 // Head, neck, blinking/happy eye & smile
 const hy=ty-4-twave;
 g.fillStyle='#56bf63';g.beginPath();g.ellipse(tx+16.5,hy,5.8,4.4,-.1,0,7);g.fill();
 g.strokeStyle='#223';g.lineWidth=1.3;
 if(turtle.wave>0){g.beginPath();g.arc(tx+18.5,hy-.6,1.6,Math.PI*1.1,Math.PI*1.9);g.stroke()}
 else if(tBlink){g.beginPath();g.moveTo(tx+17,hy-1);g.lineTo(tx+20,hy-1);g.stroke()}
 else{g.fillStyle='#18252e';g.beginPath();g.arc(tx+18.5,hy-1,1.35,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(tx+18.9,hy-1.4,.5,0,7);g.fill()}
 g.beginPath();g.moveTo(tx+19,hy+1.8);g.quadraticCurveTo(tx+21,hy+2.5,tx+22,hy+1.2);g.stroke();
 g.fillStyle='rgba(255,130,160,.45)';g.beginPath();g.ellipse(tx+17,hy+1.4,1.6,1,0,0,7);g.fill();
 g.restore();
 const dx=ducks.x-80,dy=ducks.y+Math.sin(T*2.2)*2.2;
 g.save();
 [[0,1],[-24,.64],[-40,.55]].forEach(([ox,sc2],idx)=>{const bx=dx+ox,by=dy+(idx?4:0)+Math.sin(T*2.5+idx)*1.5,dBlink=((T+idx*1.3)%4)<.14;
  // Soft water wake behind duck
  g.strokeStyle='rgba(255,255,255,.32)';g.lineWidth=1.1;g.beginPath();g.ellipse(bx-6*sc2,by+4.5*sc2,14*sc2,3.5*sc2,0,0,7);g.stroke();
  // Curled tail feather
  g.fillStyle=idx?'#ffd54f':'#f2e5cb';g.beginPath();g.moveTo(bx-9*sc2,by-1*sc2);g.quadraticCurveTo(bx-16*sc2,by-7*sc2,bx-12*sc2,by+2*sc2);g.fill();
  // Layered body with belly highlight
  g.fillStyle=idx?'#ffe066':'#fff8e6';g.beginPath();g.ellipse(bx,by,12.5*sc2,7.2*sc2,0,0,7);g.fill();
  g.fillStyle=idx?'#fff0a8':'#ffffff';g.beginPath();g.ellipse(bx+2*sc2,by+2*sc2,8.5*sc2,3.2*sc2,0,0,7);g.fill();
  // Wing feather contour (flaps enthusiastically when happy!)
  const wf=ducks.flap>0?Math.abs(Math.sin(T*18))*5*sc2:0;
  g.fillStyle=idx?'#f7c93e':'#e6d5b8';g.beginPath();g.ellipse(bx-1.5*sc2,by-1.5*sc2-wf,7.5*sc2,3.8*sc2,-.22,0,7);g.fill();
  g.strokeStyle=idx?'#d9a51c':'#cbb696';g.lineWidth=.9;g.beginPath();g.arc(bx-2*sc2,by-1*sc2-wf,4.8*sc2,.2,Math.PI-.4);g.stroke();
  // Head & expressive eye
  g.fillStyle=idx?'#ffe066':'#fff8e6';g.beginPath();g.arc(bx+8.2*sc2,by-6.2*sc2,5.8*sc2,0,7);g.fill();
  if(ducks.flap>0){g.strokeStyle='#223';g.lineWidth=1.2;g.beginPath();g.arc(bx+9.4*sc2,by-6.5*sc2,1.5*sc2,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  else if(dBlink){g.strokeStyle='#223';g.lineWidth=1.2;g.beginPath();g.moveTo(bx+8*sc2,by-6.8*sc2);g.lineTo(bx+11*sc2,by-6.8*sc2);g.stroke()}
  else{g.fillStyle='#18242e';g.beginPath();g.arc(bx+9.5*sc2,by-6.8*sc2,1.25*sc2,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(bx+9.9*sc2,by-7.2*sc2,.48*sc2,0,7);g.fill()}
  // Bill & cute blush
  g.fillStyle='#ff8432';g.beginPath();g.ellipse(bx+13.8*sc2,by-5.4*sc2,4*sc2,2*sc2,0,0,7);g.fill();
  g.strokeStyle='#c95a10';g.lineWidth=.8;g.beginPath();g.moveTo(bx+11.5*sc2,by-5.2*sc2);g.lineTo(bx+16.5*sc2,by-5.2*sc2);g.stroke();
  g.fillStyle='rgba(255,140,175,.38)';g.beginPath();g.ellipse(bx+7.5*sc2,by-4.2*sc2,1.6*sc2,1*sc2,0,0,7);g.fill()});g.restore();
 // Breaching dolphins rendered above shoreline & grass using exact continuous state (zero teleport!)
 dolphs.forEach(d=>{if(d.abv){g.save();g.translate(d.x,d.cy);g.rotate(d.ang);g.globalAlpha=d.cal;
  g.scale(d.csc,d.csc);g.drawImage(dolphSp,-100,-48);g.restore();
  if(Math.random()<.22)addTwk(d.x-10,d.cy+12,1)}});
  striders.forEach(st2=>{const sy=st2.y+Math.sin(T*4+st2.ph)*1.5;g.strokeStyle='rgba(255,255,255,.38)';g.lineWidth=1;g.beginPath();g.ellipse(st2.x,sy+2,8,2.5,0,0,7);g.stroke();
  g.fillStyle='#2b4c5e';g.beginPath();g.ellipse(st2.x,sy,3,1.5,0,0,7);g.fill()});
 if(ffA>.05)lanterns.forEach(ln=>{ln.x=(ln.x+ln.v*FDT)%(W+120);const lx=ln.x-60,ly=ln.y+Math.sin(T*1.2+ln.ph)*4;
  g.save();g.globalAlpha=ffA*.92;drawLantern(g,lx,ly,1.05,ln.ph,false);g.restore()});
 g.save();g.translate(-cam,0);
  rip.forEach(r=>{g.strokeStyle=r.c;g.globalAlpha=Math.max(0,r.a);if(r.k){const q=r.r/r.m;g.lineWidth=1.7*(1-q)+.5;g.beginPath();g.ellipse(r.x,r.y,r.r,r.r*.36,0,0,7);g.stroke();if(r.r>5){g.globalAlpha=Math.max(0,r.a)*.6;g.beginPath();g.ellipse(r.x,r.y,r.r*.58,r.r*.21,0,0,7);g.stroke();g.globalAlpha=Math.max(0,r.a)*.45;g.fillStyle='#fff';g.beginPath();g.ellipse(r.x-r.r*.3,r.y-r.r*.08,r.r*.2,r.r*.05,0,0,7);g.fill()}}else{g.lineWidth=2.5;g.beginPath();g.ellipse(r.x,r.y,r.r,r.r*.42,0,0,7);g.stroke()}});g.globalAlpha=1;
 pads.forEach(p=>{if(p.x-cam<-150||p.x-cam>W+150)return;const sk=shake(p.ph),snk=p.sink?Math.min(1,p.sinkT/(p.sinkMax||7)):0,snkSh=p.sink&&snk>.45?Math.sin(T*28)*2.4*snk:0,y=p.y+Math.sin(T*1.8+p.ph)*2.5+Math.sin(T*16)*p.wob*3+sk[1]+snk*20,x=p.x+p.dx+sk[0]+snkSh,r=p.r*(p.sink?1-snk*.42:1),sq=1-p.wob*.08,wTr=p.sink&&p.wb!=null&&p.wb<1;
  g.fillStyle='rgba(4,24,30,.32)';g.beginPath();g.ellipse(x+5,y+9,r*.98,r*.42*sq,0,0,7);g.fill();
    if(p.gold){g.save();g.strokeStyle='rgba(255,228,110,'+(.55+.35*Math.sin(T*4))+')';g.lineWidth=4.5;g.beginPath();g.ellipse(x,y,r*1.04,r*.45*sq,0,0,7);g.stroke();g.restore()}
  if(p.sink){g.save();g.setLineDash([6,5]);g.strokeStyle=snk>.5?'rgba(255,107,107,'+(.65+.3*Math.sin(T*10))+')':'rgba(140,220,255,.55)';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,r*1.03,r*.44*sq,0,0,7);g.stroke();g.setLineDash([]);if(snk>0){g.strokeStyle=snk>.6?'#ff6b6b':'#ffd45a';g.lineWidth=3.5;g.beginPath();g.ellipse(x,y,r*1.12,r*.48*sq,0,-Math.PI/2,-Math.PI/2+(1-snk)*Math.PI*2);g.stroke()}g.restore()}
  if(p.shd){g.save();g.strokeStyle='rgba(122,212,255,'+(.5+.3*Math.sin(T*4))+')';g.lineWidth=4;g.beginPath();g.ellipse(x,y,r*1.04,r*.45*sq,0,0,7);g.stroke();g.restore()}
  if(p.log&&!wTr){g.save();g.fillStyle='#5c3a1e';g.beginPath();g.roundRect(x-r*.95,y-r*.22,r*1.9,r*.44,r*.2);g.fill();
   g.fillStyle='#7c512d';g.beginPath();g.roundRect(x-r*.92,y-r*.2,r*1.84,r*.28,r*.14);g.fill();
   g.fillStyle='#4fa65b';g.beginPath();g.ellipse(x-r*.35,y-r*.16,r*.26,r*.09,0,0,7);g.ellipse(x+r*.32,y-r*.15,r*.2,r*.08,0,0,7);g.fill();
   g.fillStyle='#d9b282';g.beginPath();g.ellipse(x+r*.88,y,r*.09,r*.2,0,0,7);g.fill();g.restore()}
  else if(p.sink){if(wTr&&leafSp[p.sp]){g.save();g.globalAlpha=1-p.wb;g.drawImage(leafSp[p.sp],x-r*1.23,y-r*.55*sq,r*2.46,r*1.1*sq);g.restore()}g.save();g.globalAlpha=Math.max(.38,1-snk*.48)*(wTr?p.wb:1);const wg=g.createRadialGradient(x-r*.15,y-r*.08,r*.1,x,y,r);wg.addColorStop(0,'#7b8440');wg.addColorStop(.62,'#5d5b2d');wg.addColorStop(1,'#47381f');g.fillStyle=wg;g.beginPath();g.ellipse(x,y,r,r*.44*sq,0,0.18,Math.PI*2-0.18);g.lineTo(x,y);g.closePath();g.fill();g.strokeStyle='rgba(176,142,68,.55)';g.lineWidth=1.8;g.stroke();g.strokeStyle='rgba(70,50,24,.45)';g.lineWidth=1.3;for(let vi=0;vi<6;vi++){const va=.55+vi*.88;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(va)*r*.82,y+Math.sin(va)*r*.34*sq);g.stroke()}g.fillStyle='rgba(165,122,48,.52)';g.beginPath();g.ellipse(x-r*.38,y+r*.06*sq,r*.18,r*.08*sq,.3,0,7);g.ellipse(x+r*.34,y-r*.09*sq,r*.14,r*.07*sq,-.2,0,7);g.fill();g.fillStyle='rgba(90,62,28,.5)';g.beginPath();g.ellipse(x+r*.12,y+r*.14*sq,r*.11,r*.05*sq,0,0,7);g.fill();g.restore()}else{g.drawImage(leafSp[p.sp],x-r*1.23,y-r*.55*sq,r*2.46,r*1.1*sq)}
  const _ga=g.globalAlpha;if(wTr)g.globalAlpha=_ga*(1-p.wb);
  if(p.magnet){const my=y-14+Math.sin(T*4+p.ph)*3;puGlow(x,y,'122,212,255',p.ph);g.save();g.translate(x,my);
   const mg=g.createLinearGradient(-13,0,13,0);mg.addColorStop(0,'#ff7a93');mg.addColorStop(.5,'#e11d48');mg.addColorStop(1,'#8f1034');
   g.strokeStyle='rgba(0,20,40,.35)';g.lineWidth=9.5;g.lineCap='butt';g.beginPath();g.arc(0,-1,9,0,Math.PI);g.stroke();
   g.strokeStyle=mg;g.lineWidth=7;g.beginPath();g.arc(0,-2,9,0,Math.PI);g.stroke();g.fillStyle=mg;g.fillRect(-12.5,-12,7,10.5);g.fillRect(5.5,-12,7,10.5);
   const sg=g.createLinearGradient(0,-15,0,-8);sg.addColorStop(0,'#ffffff');sg.addColorStop(1,'#94a3b8');g.fillStyle=sg;g.fillRect(-12.5,-15,7,5.5);g.fillRect(5.5,-15,7,5.5);
   g.fillStyle='rgba(30,41,59,.35)';g.fillRect(-12.5,-9.8,7,.9);g.fillRect(5.5,-9.8,7,.9);
   g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.arc(0,-2,10.6,Math.PI*.12,Math.PI*.62);g.stroke();
   g.strokeStyle='rgba(255,244,160,'+(.45+.5*Math.sin(T*9+p.ph))+')';g.lineWidth=1.5;g.beginPath();g.moveTo(-5.5,-18);g.lineTo(-2,-22);g.lineTo(0,-18);g.lineTo(3,-22);g.lineTo(5.5,-18);g.stroke();
   g.strokeStyle='rgba(122,212,255,'+(.3+.3*Math.sin(T*5))+')';g.lineWidth=1.3;[16,21].forEach(q=>{g.beginPath();g.arc(0,-6,q,Math.PI*1.18,Math.PI*1.82);g.stroke()});g.restore()}
  if(p.clover){const cy2=y-13+Math.sin(T*3.5+p.ph)*3;puGlow(x,y,'105,219,124',p.ph);g.save();g.translate(x,cy2);g.rotate(Math.sin(T*1.6+p.ph)*.08);
   g.strokeStyle='#1f7a38';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(0,2);g.quadraticCurveTo(2,10,6,13);g.stroke();
   [0,1.57,3.14,4.71].forEach(a=>{g.save();g.rotate(a+.78);const cg2=g.createRadialGradient(-2,-9,1,0,-7,10);cg2.addColorStop(0,'#c9ffd3');cg2.addColorStop(.5,'#4ade80');cg2.addColorStop(1,'#15803d');g.fillStyle=cg2;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-9,-6,-4.5,-12.5);g.quadraticCurveTo(0,-14.5,0,-9.5);g.quadraticCurveTo(0,-14.5,4.5,-12.5);g.quadraticCurveTo(9,-6,0,0);g.fill();
    g.strokeStyle='rgba(10,80,40,.45)';g.lineWidth=1;g.beginPath();g.moveTo(0,-1);g.lineTo(0,-10);g.stroke();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;g.beginPath();g.moveTo(-5,-9);g.quadraticCurveTo(-4,-11.5,-2,-12);g.stroke();g.restore()});
   g.fillStyle='#ffe066';g.beginPath();g.arc(0,0,1.8,0,7);g.fill();g.restore()}
  if(p.slow){const sy2=y-13+Math.sin(T*3+p.ph)*3;puGlow(x,y,'150,230,255',p.ph);g.save();g.translate(x,sy2);
   const ig=g.createRadialGradient(-4,-4,2,0,0,17);ig.addColorStop(0,'rgba(255,255,255,.85)');ig.addColorStop(1,'rgba(120,205,255,.35)');g.fillStyle=ig;g.beginPath();g.arc(0,0,16,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=1.6;g.stroke();
   g.strokeStyle='#2b9be0';g.lineWidth=2.2;g.lineCap='round';g.rotate(T*.35);for(let a=0;a<6;a++){g.save();g.rotate(a*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-12);g.moveTo(-3.4,-9.5);g.lineTo(0,-6.2);g.lineTo(3.4,-9.5);g.moveTo(-2.4,-5);g.lineTo(0,-2.8);g.lineTo(2.4,-5);g.stroke();g.fillStyle='#e8f9ff';g.beginPath();g.arc(0,-12.4,1.3,0,7);g.fill();g.restore()}
   g.fillStyle='#fff';g.beginPath();g.arc(0,0,3,0,7);g.fill();g.restore();g.save();g.strokeStyle='rgba(255,255,255,'+(.4+.4*Math.sin(T*6))+')';g.lineWidth=1.2;g.beginPath();g.moveTo(x+11,sy2-15);g.lineTo(x+11,sy2-9);g.moveTo(x+8,sy2-12);g.lineTo(x+14,sy2-12);g.stroke();g.restore()}
  if(p.bounce){const bs=1+Math.sin(T*5+p.ph)*.06,by=y-5+Math.sin(T*5+p.ph)*2.5;puGlow(x,y,'255,143,196',p.ph);g.save();g.translate(x,by);g.scale(1/bs,bs);
   const st3=g.createLinearGradient(-5,0,5,0);st3.addColorStop(0,'#fff8ee');st3.addColorStop(.6,'#f6dfc4');st3.addColorStop(1,'#d9b48a');g.fillStyle=st3;g.beginPath();g.roundRect(-5.5,-9,11,12,4);g.fill();
   g.fillStyle='rgba(120,70,40,.25)';g.beginPath();g.ellipse(0,-8,6,2.2,0,0,7);g.fill();
   const mg2=g.createRadialGradient(-5,-17,2,0,-9,18);mg2.addColorStop(0,'#ffc2dc');mg2.addColorStop(.5,'#ff5f9f');mg2.addColorStop(1,'#c21d5c');g.fillStyle=mg2;g.beginPath();g.moveTo(-16,-8);g.bezierCurveTo(-16,-24,16,-24,16,-8);g.quadraticCurveTo(0,-3,-16,-8);g.fill();
   [[-7,-15,3,2.4],[6,-16,2.6,2.1],[0,-20,2,1.7],[11,-11,1.6,1.3],[-12,-11,1.5,1.2]].forEach(s=>{g.fillStyle='#fff';g.beginPath();g.ellipse(s[0],s[1],s[2],s[3],0,0,7);g.fill();g.fillStyle='rgba(194,29,92,.18)';g.beginPath();g.ellipse(s[0]+.6,s[1]+.7,s[2]*.6,s[3]*.6,0,0,7);g.fill()});
   g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.arc(0,-9,12.5,Math.PI*1.08,Math.PI*1.32);g.stroke();g.restore()}
  {const _pi=pads.indexOf(p),_lm=MP.active?MP.lanternAt(_pi):'';if((goalPad>0&&_pi==goalPad&&!MP.active)||_lm){drawLantern(g,x-r*.74,y-r*.14,.85,p.ph,true);if(_lm){g.save();g.font='700 12px Fredoka,system-ui,sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(10,45,55,.75)';g.fillStyle='#fff';const _t=_lm==='me'?MP.T('youFellLbl'):MP.T('vsFellLbl');g.strokeText(_t,x-r*.74,y-r*.14-50);g.fillText(_t,x-r*.74,y-r*.14-50);g.restore()}}}
  if(p.gold){for(let s=0;s<3;s++){const sx=x+Math.cos(T*1.6+s*2.1+p.ph)*r*.58,sy=y+Math.sin(T*1.6+s*2.1+p.ph)*r*.22*sq,sa=Math.max(0,Math.sin(T*4.5+s*2+p.ph));
   if(sa>.2){g.save();g.translate(sx,sy);g.scale(sa*.9,sa*.9);g.fillStyle='#fffbe6';g.beginPath();g.moveTo(0,-6);g.lineTo(1.5,-1.5);g.lineTo(6,0);g.lineTo(1.5,1.5);g.lineTo(0,6);g.lineTo(-1.5,1.5);g.lineTo(-6,0);g.lineTo(-1.5,-1.5);g.fill();g.restore()}}}g.globalAlpha=_ga});
 // collectibles + tadpole (moved here from update(): they were painted over every frame)
 geysers.forEach(gy=>{if((gy.used&&!(gy.erupt>0))||gy.x-cam<-80||gy.x-cam>W+80)return;
  const er=gy.erupt>0?Math.min(1,gy.erupt*.8):0,gh=34+Math.sin(T*6.5+gy.ph)*9+er*145,rp=(T*1.6+gy.ph)%1;
  g.save();
  // Natural bubbling surface rings erupting right out of the pond (no stone bowl!)
  g.strokeStyle='rgba(155,232,255,'+(.82-rp*.56)+')';g.lineWidth=2.2;g.beginPath();g.ellipse(gy.x,WY+1,16+rp*26,5+rp*5.5,0,0,7);g.stroke();
  g.strokeStyle='rgba(235,252,255,.78)';g.lineWidth=1.8;g.beginPath();g.ellipse(gy.x,WY,16,5,0,0,7);g.stroke();
  // Soft frothy water crown at surface
  g.fillStyle='rgba(220,250,255,.65)';g.beginPath();g.ellipse(gy.x,WY,12+er*8,4.2+er*2.5,0,0,7);g.fill();
  // Graceful natural side fountain-jet arcs
  g.strokeStyle='rgba(205,246,255,.78)';g.lineWidth=2.2+er*1.5;g.lineCap='round';
  [-1,1].forEach(sd=>{g.beginPath();g.moveTo(gy.x,WY-2);g.quadraticCurveTo(gy.x+sd*(16+er*18),WY-gh*.72,gy.x+sd*(20+er*16),WY+1);g.stroke()});
  // Main foaming upward water jet plume
  const gg=g.createLinearGradient(gy.x,WY,gy.x,WY-gh);gg.addColorStop(0,'rgba(105,220,255,.88)');gg.addColorStop(.52,'rgba(205,248,255,.62)');gg.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gg;g.beginPath();g.moveTo(gy.x-(9+er*13),WY);g.quadraticCurveTo(gy.x-(4+er*7),WY-gh*.9,gy.x,WY-gh);g.quadraticCurveTo(gy.x+(4+er*7),WY-gh*.9,gy.x+(9+er*13),WY);g.fill();
  // Rising shimmering spray droplets
  for(let gi=0;gi<5;gi++){const gp=(T*2.3+gi*.2+gy.ph)%1,gx=gy.x+Math.sin(gp*9+gi)*(7+er*15),gyy=WY-6-gp*(gh+14);
   g.fillStyle='rgba(240,253,255,'+(1-gp)+')';g.beginPath();g.arc(gx,gyy,2+er*1.6,0,7);g.fill()}
  g.restore()});
 starCoins.forEach(sc2=>{if(sc2.got)return;const sy=sc2.y+Math.sin(T*3.5+sc2.ph)*5,rot=Math.sin(T*2+sc2.ph)*.18,sp=1+Math.sin(T*4+sc2.ph)*.05;g.save();g.translate(sc2.x,sy);
  // Soft warm dreamy halo glow
  const sg=g.createRadialGradient(0,0,2,0,0,24);sg.addColorStop(0,'rgba(255,248,195,.55)');sg.addColorStop(.5,'rgba(255,220,115,.22)');sg.addColorStop(1,'rgba(255,210,80,0)');
  g.fillStyle=sg;g.beginPath();g.arc(0,0,24,0,7);g.fill();
  g.rotate(rot);g.scale(sp,sp);
  // Soft rounded golden star with gentle pastel gradient
  const stG=g.createRadialGradient(-2.5,-3,1,0,0,14);stG.addColorStop(0,'#fff8c4');stG.addColorStop(.58,'#ffd966');stG.addColorStop(1,'#f2b632');
  g.fillStyle=stG;g.strokeStyle='rgba(255,252,228,.85)';g.lineWidth=1.8;g.lineJoin='round';
  g.beginPath();for(let i=0;i<5;i++){const a1=i*1.2566-1.5708,a2=a1+.6283;i?g.lineTo(Math.cos(a1)*13.2,Math.sin(a1)*13.2):g.moveTo(Math.cos(a1)*13.2,Math.sin(a1)*13.2);g.lineTo(Math.cos(a2)*6.6,Math.sin(a2)*6.6)}g.closePath();g.fill();g.stroke();
  // Soft warm shine dot
  g.fillStyle='rgba(255,255,255,.78)';g.beginPath();g.arc(-2,-2.6,2.3,0,7);g.fill();
  g.restore()});
 gflies.forEach(gf=>{if(gf.got)return;const gx=gf.x+Math.cos(T*2.5+gf.ph)*10,gy=gf.y+Math.sin(T*3.2+gf.ph)*8;
  const fg=g.createRadialGradient(gx,gy,2,gx,gy,22);fg.addColorStop(0,'rgba(255,240,130,.9)');fg.addColorStop(1,'rgba(255,210,70,0)');
  g.fillStyle=fg;g.beginPath();g.arc(gx,gy,22,0,7);g.fill();g.fillStyle='#fffbe6';g.beginPath();g.arc(gx,gy,4.5,0,7);g.fill()});
 {const tx=tadpole.x,ty=tadpole.y,tw=Math.sin(T*14)*4.2,tBl=((T+.8)%3.8)<.14;g.save();
  // Soft water wake ripple around tadpole
  g.strokeStyle='rgba(200,245,255,.35)';g.lineWidth=1;g.beginPath();g.ellipse(tx-4,ty+3,15,5,0,0,7);g.stroke();
  // Translucent undulating tail fin ribbon
  g.fillStyle='rgba(115,205,255,.45)';g.beginPath();g.moveTo(tx-6,ty);g.quadraticCurveTo(tx-14,ty-4+tw*.7,tx-25,ty-tw*.5);g.quadraticCurveTo(tx-14,ty+5+tw*.7,tx-6,ty);g.fill();
  g.strokeStyle='#2b75cc';g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(tx-6,ty);g.quadraticCurveTo(tx-14,ty+tw,tx-24,ty-tw*.55);g.stroke();
  // Glossy rounded tadpole body
  const tpG=g.createRadialGradient(tx+1,ty-2,1,tx,ty,9.5);tpG.addColorStop(0,'#7ed6ff');tpG.addColorStop(.55,'#2f7fd6');tpG.addColorStop(1,'#184a87');
  g.fillStyle=tpG;g.beginPath();g.ellipse(tx,ty,9,6.2,0,0,7);g.fill();
  // Body specular sheen
  g.fillStyle='rgba(255,255,255,.48)';g.beginPath();g.ellipse(tx-1,ty-2.8,3.6,1.4,-.25,0,7);g.fill();
  // Expressive blinking eye + blush
  if(tBl){g.strokeStyle='#152436';g.lineWidth=1.2;g.beginPath();g.moveTo(tx+2,ty-1.5);g.lineTo(tx+5.5,ty-1.5);g.stroke()}
  else{g.fillStyle='#fff';g.beginPath();g.arc(tx+3.6,ty-1.6,2.2,0,7);g.fill();g.fillStyle='#132233';g.beginPath();g.arc(tx+4.2,ty-1.6,1.1,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(tx+4.6,ty-2,.45,0,7);g.fill()}
  g.fillStyle='rgba(255,140,185,.5)';g.beginPath();g.ellipse(tx+2.6,ty+1.8,1.8,1,0,0,7);g.fill();
  if(tadpole.heart>0){g.globalAlpha=Math.min(1,tadpole.heart);g.fillStyle='#ff6b9d';g.font='14px sans-serif';g.fillText('💗',tx+2,ty-14-(1.2-tadpole.heart)*14)}
  g.restore()}
 bugs.forEach(b=>{if(b.got||b.x-cam<-60||b.x-cam>W+60)return;const by=b.y+Math.sin(T*3.5+b.ph)*8,bx=b.x+Math.cos(T*2+b.ph)*6,fl=Math.sin(T*20+b.ph),fl2=Math.sin(T*20+b.ph+.7);
  g.save();g.translate(bx,by);
  if(b.type==0){
   // Detailed iridescent dragonfly (4 veined wings + segmented metallic body + compound eyes)
   g.save();g.globalAlpha=.72;
   [[-1,-.35,10,3,fl*4],[-1,-.12,7.5,2.4,fl2*3],[1,.35,10,3,-fl*4],[1,.12,7.5,2.4,-fl2*3]].forEach(([d,an,rx,ry,dy])=>{
    const wg=g.createLinearGradient(0,0,d*rx*2,dy);wg.addColorStop(0,'rgba(210,252,255,.92)');wg.addColorStop(.6,'rgba(120,235,255,.55)');wg.addColorStop(1,'rgba(200,190,255,.35)');
    g.fillStyle=wg;g.strokeStyle='rgba(90,195,220,.65)';g.lineWidth=.6;g.beginPath();g.ellipse(d*(rx*.65),-3+dy,rx,ry,an,0,7);g.fill();g.stroke()});
   g.restore();
   // Segmented shimmering teal tail & thorax
   const dg=g.createLinearGradient(-11,0,6,0);dg.addColorStop(0,'#0e5a78');dg.addColorStop(.5,'#24b2c7');dg.addColorStop(1,'#6ff2ff');
   g.fillStyle=dg;g.beginPath();g.ellipse(-6,1,5.5,1.5,.08,0,7);g.ellipse(1,0,4.2,2.4,0,0,7);g.fill();
   g.fillStyle='#0c3345';g.beginPath();g.arc(5.5,-1,2.2,0,7);g.fill();
   g.fillStyle='#72f6ff';g.beginPath();g.arc(6.3,-1.6,.9,0,7);g.fill();
  }else{
   // Detailed 4-wing butterfly with gradient lobes, spots, veins & curled antennae
   const ws=.52+.48*Math.abs(fl);
   [-1,1].forEach(d=>{g.save();g.scale(d*ws,1);
    const fg=g.createRadialGradient(5,-4,1,7,-4,10);fg.addColorStop(0,'#fff0f7');fg.addColorStop(.45,'#ff8fc4');fg.addColorStop(1,'#d63f8c');
    g.fillStyle=fg;g.strokeStyle='#7a2150';g.lineWidth=.7;
    g.beginPath();g.ellipse(6.5,-4.5,8.2,5.6,-.35,0,7);g.fill();g.stroke();
    g.fillStyle='#ffafd6';g.beginPath();g.ellipse(5,2.5,5.8,4.6,.35,0,7);g.fill();g.stroke();
    g.fillStyle='#ffe066';g.beginPath();g.arc(8,-5.5,2.1,0,7);g.fill();
    g.fillStyle='#fff';g.beginPath();g.arc(8.5,-6,.8,0,7);g.fill();
    g.fillStyle='#ffd45a';g.beginPath();g.arc(5.8,3.2,1.2,0,7);g.fill();
    g.restore()});
   g.fillStyle='#3a2442';g.beginPath();g.ellipse(0,0,1.9,6.2,0,0,7);g.fill();
   g.strokeStyle='#3a2442';g.lineWidth=.9;g.beginPath();g.moveTo(-.6,-5);g.quadraticCurveTo(-4,-10,-5.5,-9);g.moveTo(.6,-5);g.quadraticCurveTo(4,-10,5.5,-9);g.stroke();
  }
  g.restore()});
 cbubs.forEach(cb=>{if(cb.got)return;g.save();g.translate(cb.x,cb.y);
  // Boosted rainbow iridescent soap bubble film (thin rim!)
  const ih=(T*72+(cb.x+cb.y)*.9)%360,ir=cb.r;
  const bg3=g.createRadialGradient(-ir*.28,-ir*.28,ir*.08,0,0,ir);
  bg3.addColorStop(0,'rgba(255,255,255,.16)');bg3.addColorStop(.44,'hsla('+ih+',100%,74%,.24)');
  bg3.addColorStop(.72,'hsla('+((ih+120)%360)+',100%,70%,.42)');bg3.addColorStop(1,'hsla('+((ih+240)%360)+',100%,72%,.66)');
  g.fillStyle=bg3;g.beginPath();g.arc(0,0,ir,0,7);g.fill();
  const rg=g.createLinearGradient(-ir,-ir,ir,ir);
  rg.addColorStop(0,'hsla('+ih+',100%,78%,.78)');rg.addColorStop(.33,'hsla('+((ih+110)%360)+',100%,74%,.72)');
  rg.addColorStop(.66,'hsla('+((ih+220)%360)+',100%,76%,.76)');rg.addColorStop(1,'hsla('+((ih+315)%360)+',100%,80%,.82)');
  g.strokeStyle=rg;g.lineWidth=1.1;g.beginPath();g.arc(0,0,ir,0,7);g.stroke();
  g.lineCap='round';g.lineWidth=2.1;
  g.strokeStyle='hsla('+((ih+160)%360)+',100%,78%,.78)';g.beginPath();g.arc(0,0,ir*.8,Math.PI*.1,Math.PI*.56);g.stroke();
  g.strokeStyle='hsla('+((ih+290)%360)+',100%,82%,.72)';g.beginPath();g.arc(0,0,ir*.76,Math.PI*1.12,Math.PI*1.55);g.stroke();
  g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(-ir*.38,-ir*.42,1.6,0,7);g.fill();
  // 3D beveled metallic Indian Rupee gold coin
  const cg=g.createRadialGradient(-2.5,-2.5,1,0,0,9.5);cg.addColorStop(0,'#fff5a8');cg.addColorStop(.52,'#ffc933');cg.addColorStop(.88,'#d48308');cg.addColorStop(1,'#8a4f00');
  g.fillStyle=cg;g.beginPath();g.arc(0,0,9.2,0,7);g.fill();
  g.strokeStyle='#ffe880';g.lineWidth=1.1;g.beginPath();g.arc(0,0,6.8,0,7);g.stroke();
  g.fillStyle='#6e3b00';g.font='700 11px Fredoka,"Noto Sans Devanagari",system-ui,sans-serif';g.textAlign='center';g.fillText('₹',0,4);
  g.restore()});
 if(st=='ready'&&(!MP.active||MP.settings.showProjectile)){const d=minJ()+pv*(maxJ()-minJ())+windPx,lx=fx+d,tp=pads.slice(cur+1).find(p=>Math.abs(lx-(p.x+p.dx))<=p.r*.92);
  // Color-match trajectory dots & landing ring to the exact pad type underneath!
  let ac='#ffffff',ac2='rgba(255,255,255,.35)';
  if(!MP.active||MP.settings.showProjectileColor){if(tp){if(tp.gold){ac='#ffd95a';ac2='rgba(255,232,120,.6)'}
   else if(tp.shd){ac='#8beaff';ac2='rgba(190,248,255,.65)'}
   else if(tp.log){ac='#d99b66';ac2='rgba(235,185,130,.55)'}
   else if(tp.sink){ac='#2e7d32';ac2='rgba(46,125,50,.55)'}
   else{ac='#82ffbe';ac2='rgba(160,255,195,.55)'}}}
  for(let s=0;s<12;s++){const t=((s+(T*3.2)%1)/12),px=fx+d*t,py=fy-Math.sin(t*Math.PI)*(75+pv*95)+(WY-6-fy)*t;
   g.globalAlpha=tp?(.92-t*.38):(.82-t*.42);g.fillStyle=ac;g.beginPath();g.arc(px,py,2.8+Math.sin(t*Math.PI)*1.6,0,7);g.fill()}
  g.globalAlpha=1;
  const pr=22+Math.sin(T*6)*3.2,pry=9+Math.sin(T*6)*1.5;
  g.save();
  if(tp){const rg=g.createRadialGradient(lx,WY,2,lx,WY,pr*1.3);rg.addColorStop(0,ac2);rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.beginPath();g.ellipse(lx,WY,pr*1.3,pry*1.3,0,0,7);g.fill()}
  g.strokeStyle=ac;g.globalAlpha=tp?.96:.84;g.lineWidth=tp?3.4:2.8;
  g.setLineDash([7,5]);g.lineDashOffset=-T*34;g.beginPath();g.ellipse(lx,WY,pr,pry,0,0,7);g.stroke();
  g.setLineDash([]);g.strokeStyle=ac2;g.lineWidth=1.6;
  g.beginPath();g.ellipse(lx,WY,pr*.6,pry*.6,0,0,7);g.stroke();g.restore()}
 if(st!='over'&&!(st=='splash'&&stt<.35)){const air=st=='jump',pose=air?2:0,sh=air?1-Math.sin(jp*Math.PI)*.45:1,gy=air?jy0+(jy1-jy0)*jp+6:fy+6;
  if(st!='splash'){g.fillStyle='rgba(0,30,30,.3)';g.beginPath();g.ellipse(fx,gy,24*fs*sh,8*fs*sh,0,0,7);g.fill()}
  const ap=st=='splash'?Math.min(1,(stt-.35)*2):1;g.globalAlpha=Math.max(0,ap);
  const bt=T%3.4;let bl=bt<.18?Math.sin((bt/.18)*Math.PI):0;if(st=='ready'&&idleT>5.5)bl=1;if(shockT>0)bl=0;
  const breath=st=='ready'?Math.sin(T*2.8)*.022:0;
  const crouch=st=='ready'?Math.max(0,(pv-.12)/.88)*.13:0;
  if(spotT>0&&st!='splash'){const sg=g.createRadialGradient(fx,fy-24*fs,8,fx,fy-24*fs,76*fs);sg.addColorStop(0,'rgba(255,245,160,.42)');sg.addColorStop(1,'rgba(255,220,90,0)');g.fillStyle=sg;g.beginPath();g.arc(fx,fy-24*fs,76*fs,0,7);g.fill()}
  if(cmb>=5&&st!='splash'){const fg=g.createRadialGradient(fx,fy-24*fs,6,fx,fy-24*fs,52*fs);fg.addColorStop(0,'rgba(255,225,100,.45)');fg.addColorStop(1,'rgba(255,126,182,0)');g.fillStyle=fg;g.beginPath();g.arc(fx,fy-24*fs,52*fs,0,7);g.fill()}
  if(cmb>0&&st!='splash'&&st!='menu'){const bw=48*fs,bh=6*fs,bx=fx-bw/2,by=fy-66*fs,br=Math.max(0,Math.min(1,cmbT/CMB_MAX_T));g.save();g.fillStyle='rgba(8,26,34,.62)';g.beginPath();g.roundRect(bx-1,by-1,bw+2,bh+2,4);g.fill();const cg=g.createLinearGradient(bx,0,bx+bw,0);if(cmb>=5){cg.addColorStop(0,'#ffc83d');cg.addColorStop(1,'#ff7eb6')}else{cg.addColorStop(0,'#47d6a0');cg.addColorStop(1,'#ffc83d')}g.fillStyle=cg;if(br>0.02){g.beginPath();g.roundRect(bx,by,bw*br,bh,3);g.fill()}g.font='bold '+Math.round(11*fs)+'px system-ui,sans-serif';g.textAlign='center';g.fillStyle=cmb>=5?'#ffe27a':'#d9fff0';g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=2.5;const lbl=cmb>=5?('🔥 '+cmb+'x ★'):(cmb+'/5');g.strokeText(lbl,fx,by-4);g.fillText(lbl,fx,by-4);g.restore()}
  if(koiSwirl>0&&pads[cur]){const kp2=pads[cur];for(let ki=0;ki<2;ki++){const ka=T*4.5+ki*Math.PI,kx=kp2.x+kp2.dx+Math.cos(ka)*(kp2.r+18),ky=kp2.y+Math.sin(ka)*(kp2.r*.42+8);g.save();g.translate(kx,ky);g.rotate(ka+1.57);g.fillStyle=ki?'#ff8c42':'#ffd45a';g.beginPath();g.ellipse(0,0,9,4,0,0,7);g.fill();g.restore()}}
  if(S.ghost&&!MP.active&&goalPad>0&&curBest()>0&&pads[goalPad]){const gp=pads[goalPad];if(gp.x-cam>-120&&gp.x-cam<W+120){const gx=gp.x+gp.dx,gy=gp.y-4+Math.sin(T*2.2+gp.ph)*2.5;
   g.save();const gg2=g.createRadialGradient(gx,gy-22*fs,4,gx,gy-22*fs,46*fs);gg2.addColorStop(0,'rgba(160,245,255,.38)');gg2.addColorStop(1,'rgba(160,245,255,0)');
   g.fillStyle=gg2;g.beginPath();g.arc(gx,gy-22*fs,46*fs,0,7);g.fill();
   g.globalAlpha=.42;frog(g,gx,gy,fs,SK[S.skin],0,0,0,S.hat,'idle');
   g.globalAlpha=.88;g.fillStyle='#ffffff';g.strokeStyle='rgba(20,60,80,.75)';g.lineWidth=3.5;g.font='700 13px Fredoka,system-ui,sans-serif';g.textAlign='center';
   const lbl='👑 BEST #'+curBest();g.strokeText(lbl,gx,gy-80*fs);g.fillText(lbl,gx,gy-80*fs);
   g.restore()}}
  drawTrails();const fExpr=(st=='splash'||st=='spectate')?'dizzy':(MP.active&&MP.tauntT>0)?'taunt':(MP.active&&MP.angryT>0)?'angry':shockT>0?(['shock','shock1','shock2','shock3'][shockK]||'shock'):happyT>0?'happy':st=='jump'?'jump':(st=='ready'&&pv>.58&&idleT<=5.5)?'charge':'idle';
  const fk=st=='ready'&&pads[cur]?shake(pads[cur].ph):[0,0];
   const sj=shockT>1.4?Math.abs(Math.sin((2.2-shockT)*9))*10*fs:0;if(air&&jetFly){const flp=-jp*Math.PI*4+Math.sin(jp*Math.PI*6)*.24,stx=1+Math.sin(jp*Math.PI*4)*.14,sty=1-Math.sin(jp*Math.PI*4)*.12;g.save();g.translate(fx,fy-20*fs);g.rotate(flp);g.scale(stx,sty);frog(g,0,20*fs,fs*(1+breath),SK[S.skin],pose,0,0,S.hat,'happy');g.restore();g.save();for(let si=0;si<4;si++){const sa=T*9+si*1.57,sr=34*fs;g.fillStyle=si%2?'#ffe89e':'#9be9ff';g.beginPath();g.arc(fx+Math.cos(sa)*sr,fy-22*fs+Math.sin(sa)*sr*.75,2.8,0,7);g.fill()}g.restore()}else{frog(g,fx+fk[0],fy+fk[1]-sj,fs*(1+breath)*(st=='splash'?.6+.4*ap:st=='spectate'?.6:1),SK[S.skin],pose,bl,crouch,S.hat,fExpr);}
  if(MP.active)MP.drawOpponent(fs);
  if(happyT>0){g.save();g.fillStyle='#ffd45a';for(let si=0;si<4;si++){const sa=T*5+si*1.57,sx=fx+Math.cos(sa)*34*fs,sy=fy-36*fs+Math.sin(sa)*18*fs;g.beginPath();g.arc(sx,sy,2.6,0,7);g.fill()}g.restore()}
  if(st=='splash'&&stt<.85){g.save();g.fillStyle='#ffe89e';for(let di=0;di<3;di++){const da=T*8+di*2.09;g.beginPath();g.arc(fx+Math.cos(da)*22*fs,fy-56*fs+Math.sin(da)*7*fs,2.8,0,7);g.fill()}g.restore()}
  if(st=='ready'&&idleT>5.5){const zp=(T*.9)%1;g.save();g.globalAlpha=1-zp;g.fillStyle='#fff';g.font='700 15px Fredoka,"Noto Sans Devanagari","Noto Sans Arabic","Noto Sans JP","Noto Sans KR","Noto Sans SC",system-ui,sans-serif';g.fillText('z',fx+22*fs,fy-58*fs-zp*22);g.restore()}
  if(hasShield&&st!='splash'){const br=68*fs,bx=fx,by=fy-38*fs,sh=(T*68)%360;
   const bg2=g.createRadialGradient(bx-br*.25,by-br*.25,br*.12,bx,by,br);
   bg2.addColorStop(0,'rgba(255,255,255,.02)');bg2.addColorStop(.56,'hsla('+sh+',100%,76%,.15)');
   bg2.addColorStop(.82,'hsla('+((sh+120)%360)+',100%,72%,.28)');bg2.addColorStop(1,'hsla('+((sh+240)%360)+',100%,75%,.44)');
   const srg=g.createLinearGradient(bx-br,by-br,bx+br,by+br);
   srg.addColorStop(0,'hsla('+sh+',100%,82%,.62)');srg.addColorStop(.33,'hsla('+((sh+115)%360)+',100%,76%,.54)');
   srg.addColorStop(.66,'hsla('+((sh+225)%360)+',100%,78%,.58)');srg.addColorStop(1,'hsla('+((sh+320)%360)+',100%,84%,.66)');
   g.fillStyle=bg2;g.strokeStyle=srg;g.lineWidth=.85;
   g.beginPath();g.arc(bx,by,br,0,7);g.fill();g.stroke();
   g.lineCap='round';
   g.strokeStyle='hsla('+((sh+175)%360)+',100%,80%,.56)';g.lineWidth=2.2;g.beginPath();g.arc(bx,by,br*.9,Math.PI*.12,Math.PI*.52);g.stroke();
   g.strokeStyle='hsla('+((sh+300)%360)+',100%,84%,.52)';g.lineWidth=2.2;g.beginPath();g.arc(bx,by,br*.84,Math.PI*1.1,Math.PI*1.5);g.stroke();
   g.strokeStyle='rgba(255,255,255,.78)';g.lineWidth=1.8;g.beginPath();g.arc(bx,by,br*.78,Math.PI*1.14,Math.PI*1.38);g.stroke()}
  // Rain strike splash effect tailored to head vs. cap/hat vs. umbrella!
  if(ri>.12&&st!='splash'){const sb2=worldBiome(cam+W*.5),sn2=(sb2.ia==7?1-sb2.t:0)+(sb2.ib==7?sb2.t:0),wet2=ri*(1-sn2);
   if(wet2>.14&&Math.random()<.35*wet2){
    const isUmb=S.hat==7,hasCap=S.hat==1||S.hat==2||S.hat==4||S.hat==5||S.hat==6;
    const hitX=fx+(Math.random()-.5)*(isUmb?58:hasCap?34:24)*fs;
    const hitY=fy-(isUmb?104-Math.abs(hitX-fx)*.22:hasCap?(S.hat==5||S.hat==6?86:76):58)*fs;
    if(par.length<160){par.push({x:hitX,y:hitY,vx:(hitX-fx)*.06+(Math.random()-.5)*1.8,vy:-1.8-Math.random()*1.4,l:.36,c:'#e6faff',r:1.5+Math.random()*1.1});
     g.strokeStyle='rgba(225,250,255,'+(.72*wet2)+')';g.lineWidth=1.2;g.beginPath();g.arc(hitX,hitY,4.5+Math.random()*3,Math.PI*1.1,Math.PI*1.9);g.stroke()}}}
  g.globalAlpha=1}
 par.forEach(p=>{const al=Math.max(0,p.l),sp=Math.hypot(p.vx,p.vy),an=Math.atan2(p.vy,p.vx),sz=p.r*(.75+.35*al);
  g.save();g.translate(p.x,p.y);g.rotate(an);g.globalAlpha=al;
  // Soft outer glow halo
  g.fillStyle=p.c;g.globalAlpha=al*.24;g.beginPath();g.ellipse(0,0,sz*1.9+sp*.22,sz*1.45,0,0,7);g.fill();
  // Glossy velocity-stretched water droplet / spark
  g.globalAlpha=al*.92;g.beginPath();g.ellipse(0,0,sz+sp*.32,Math.max(.85,sz*.82),0,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.78)';g.beginPath();g.arc(-sz*.25,-sz*.25,Math.max(.55,sz*.34),0,7);g.fill();
  g.restore()});g.globalAlpha=1;
 FT.drawWorld();g.textAlign='center';g.lineJoin='round';g.font='700 26px Fredoka,"Noto Sans Devanagari","Noto Sans Arabic","Noto Sans JP","Noto Sans KR","Noto Sans SC",system-ui,sans-serif';txt.forEach(t=>{g.globalAlpha=Math.min(1,t.l*1.5);g.strokeStyle='rgba(30,50,80,.8)';g.lineWidth=6;g.fillStyle=t.c;drawRichText(g,t.t,t.x,t.y,26)});g.globalAlpha=1;
 g.restore();
 if(ffA>.01)ffl.forEach(f=>{const x=((f.x*W+Math.sin(T*.5+f.p)*30)%W+W)%W,y=BY+20+f.y*(H-BY-40)+Math.cos(T*.6+f.p)*14,a=ffA*(.3+.6*(.5+.5*Math.sin(T*2.2+f.p)));const q=g.createRadialGradient(x,y,0,x,y,12);q.addColorStop(0,'rgba(255,245,170,'+a+')');q.addColorStop(1,'rgba(255,245,170,0)');g.fillStyle=q;g.fillRect(x-12,y-12,24,24)});
  drawWeatherFx(minPY);drawGust();
 if(mi>.02){mist.forEach(m=>{m.x+=m.v*FDT;if(m.x>W+200)m.x=-200;const q=g.createRadialGradient(m.x,m.y,8,m.x,m.y,110*m.s);q.addColorStop(0,'rgba(225,252,244,'+(.05*mi)+')');q.addColorStop(1,'rgba(225,252,244,0)');g.fillStyle=q;g.fillRect(m.x-120*m.s,m.y-50*m.s,240*m.s,100*m.s)})}
 if(pi>.02)pet.forEach(p=>{p.x+=(p.v+Math.sin(T*1.2+p.p)*16)*FDT;p.y+=p.v*.72*FDT;if(p.y>H+12||p.x>W+12){p.y=-12;p.x=Math.random()*W*.92}
  const fl=Math.sin(T*2.6+p.p);g.save();g.translate(p.x,p.y);g.rotate(fl*.9+p.p);g.scale(1,.55+.45*Math.abs(fl));
  g.globalAlpha=pi*.88;const pg=g.createLinearGradient(-7,-4,7,4);pg.addColorStop(0,'#fff0f6');pg.addColorStop(.55,'#ffb8d9');pg.addColorStop(1,'#ff7eb6');
  g.fillStyle=pg;g.beginPath();g.moveTo(0,-5);g.bezierCurveTo(6,-5,8,2,0,6);g.bezierCurveTo(-8,2,-6,-5,0,-5);g.fill();g.restore()});g.globalAlpha=1;FT.drawScreen()}

const uiHold=()=>!splashGone||FT.photo||CG.pending||!$('set-ov').classList.contains('hide')||!$('guide-ov').classList.contains('hide')||!$('rot-ov').classList.contains('hide')||($('fs-ov')&&!$('fs-ov').classList.contains('hide'))||document.hidden||adBusy;
let lt=0,FDT=1/60;function loop(ts){requestAnimationFrame(loop);const dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;T+=dt;FDT=dt||1/60;fpsWatch(dt);if(wdHappy>0)wdHappy=Math.max(0,wdHappy-dt);if(!uiHold()&&!(MP.active&&MP.finished))update(dt);MP.tick(dt);GLW.frame();draw();TUT.draw();FT.cap();CG.gp((st=='ready'||st=='jump'||st=='splash')&&!uiHold());if(st=='menu'&&curTab==0)drawSkinPrev();drawWardStage()}

let skCvs=[];
function drawSkinPrev(){skCvs.forEach((x,i)=>{const k=SK[i],o=S.owned.includes(i),sel=S.skin==i;
 x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,56,64);
 const bt=(T+i*.65)%3.3,bl=bt<.18?Math.sin((bt/.18)*Math.PI):0;
 const breath=Math.sin(T*2.8+i*.9)*.032;
 const hop=sel?Math.abs(Math.sin(T*4.2))*4.5:0;
 const crouch=sel?Math.max(0,-Math.sin(T*4.2))*.07:0;
 frog(x,28,58-hop,.62*(1+breath),k,hop>2.8?2:0,bl,crouch,pvG('hat'),'idle',pvG('outfit'),pvG('jewel'));
 if(!o){x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(30,40,60,.45)';x.fillRect(0,0,56,64);x.restore()}})}
function skins(){const b=$('skins');b.innerHTML='';skCvs=[];SK.forEach((k,i)=>{const e=document.createElement('button'),o=S.owned.includes(i);e.className='sk'+(S.skin==i?' on':'');
 const c=document.createElement('canvas');c.width=112;c.height=128;skCvs.push(c.getContext('2d'));
 const lbl=document.createElement('span');lbl.innerHTML=o?L().skins[i]:k.rare?'🔒 '+FTL().lock[k.rare]:'🔒 '+k.cost+' <span class="coin-ic"></span>';e.append(c,lbl);
 e.onclick=()=>{au();if(o)S.skin=i;else if(k.rare){toast('🔒 '+FTL().lock[k.rare]);return}else if(S.coins>=k.cost){if(!askBuy(e,{skin:i}))return;S.coins-=k.cost;S.owned.push(i);S.skin=i;[0,1,2].forEach(j=>tone(PENT[j+3],.3,'triangle',.18,0,j*.1))}else{e.lastChild.innerHTML=needS(k.cost-S.coins);return}save();skins();hud()};b.append(e)})}
function scenes(){const b=$('scenes');b.innerHTML='';
 const ae=document.createElement('button');ae.className='ch'+(S.sceneAuto?' on':'');ae.textContent=L().auto;
 ae.onclick=()=>{au();S.sceneAuto=!S.sceneAuto;sct=0;if(S.sceneAuto){const nb=AUTO_BIOMES[Math.floor(Math.max(0,fx)/BIOME_LEN)%AUTO_BIOMES.length];if(nb!=S.scene){prevScene=S.scene;S.scene=nb;buildBg(true)}}save();scenes()};b.append(ae);
 SC.forEach((k,i)=>{const e=document.createElement('button');e.className='ch'+(S.scene==i?' on':'');e.textContent=k.e+' '+L().scenes[i];
  e.onclick=()=>{au();prevScene=S.scene;S.scene=i;sct=0;S.sceneAuto=false;save();buildBg(true);scenes()};b.append(e)})}
let paused=false;
function achs(){const b=$('achs');b.innerHTML='';
 const ld=LD(),tgt=[2,15,3],dh=document.createElement('div');dh.style.cssText='font-size:12px;font-weight:700;opacity:.8;margin-bottom:2px';
 dh.textContent='🎯 '+ld.dm+(S.dm.c?' ✅':' (+60)');b.append(dh);
 [0,1,2].forEach(i=>{const done=S.dm.p[i]>=tgt[i],e=document.createElement('div');e.className='ach-item'+(done?' on':'');
  e.innerHTML='<div>'+(done?'✅ ':'⬜ ')+'<b>'+ld.m[i]+'</b></div><b>'+Math.min(S.dm.p[i],tgt[i])+'/'+tgt[i]+'</b>';b.append(e)});
 const bh=document.createElement('div');bh.style.cssText='font-size:12px;font-weight:700;opacity:.8;margin:6px 0 2px';bh.textContent='🏆 '+LE().tabs[3];b.append(bh);
 const la=LE().ach;ACH.forEach((a,i)=>{const o=S.ach.includes(a.id),e=document.createElement('div');
  e.className='ach-item'+(o?' on':' lock');
  e.innerHTML='<div>'+a.e+' <b>'+la[i][0]+'</b>'+(o?' ✅':'')+'<small>'+la[i][1]+'</small></div><b>+'+a.r+' <span class="coin-ic"></span></b>';
  b.append(e)})}
let curTab=0;
function setTab(t){curTab=t;[0,1,2,3,4].forEach(i=>{$('tb'+i).classList.toggle('on',i==t);$('p'+i).classList.toggle('hide',i!=t)})}
document.querySelectorAll('#mtabs .tab').forEach(b=>b.onclick=()=>{au();setTab(+b.dataset.t)});
const HATS=[{cost:0,ic:'🐸'},{cost:100,ic:'👒'},{cost:150,ic:'🌸'},{cost:200,ic:'😎'},{cost:260,ic:'🐱'},{cost:320,ic:'🎉'},{cost:400,ic:'🧙'},{cost:480,ic:'☂️'}];
function hats(){const b=$('hats');if(!b)return;b.innerHTML='';HATS.forEach((h,i)=>{const o=S.hats.includes(i),e=document.createElement('button');e.className='ch'+(S.hat==i?' on':'');
 e.innerHTML=h.ic+' '+LWD().hats[i]+(o?'':' — 🔒 '+h.cost+' <span class="coin-ic"></span>');
 e.onclick=()=>{au();if(o)S.hat=i;else if(S.coins>=h.cost){if(!askBuy(e,{hat:i}))return;S.coins-=h.cost;S.hats.push(i);S.hat=i;[0,1,2].forEach(j=>tone(PENT[j+3],.3,'triangle',.18,0,j*.1))}else{e.innerHTML=needS(h.cost-S.coins);return}save();hats();hud()};b.append(e)})}
function trails(){const b=$('trails');b.innerHTML='';TR.forEach((t,i)=>{const o=S.trails.includes(i),e=document.createElement('button');e.className='ch'+(S.trail==i?' on':'');
 e.innerHTML=t.e+' '+L().trails[i]+(o?'':' — 🔒 '+t.cost+' <span class="coin-ic"></span>');{const cv=document.createElement('canvas');cv.width=176;cv.height=68;cv.style.cssText='width:88px;height:34px;display:block;margin:0 auto 4px;border-radius:10px;opacity:'+(o?1:.6);trailPreview(cv,i);e.prepend(cv)}
 e.onclick=()=>{au();if(o)S.trail=i;else if(S.coins>=t.cost){if(!askBuy(e))return;S.coins-=t.cost;S.trails.push(i);S.trail=i;[0,1,2].forEach(j=>tone(PENT[j+3],.3,'triangle',.18,0,j*.1))}else{e.innerHTML=needS(t.cost-S.coins);return}save();trails();hud()};b.append(e)})}
function openMenu(fromPlay){if(MP.active){toast('Finish the 1v1 match before returning to the menu');return}if(st=='menu'&&!fromPlay&&paused){play(false);return}
 if(fromPlay===true){paused=false}else if(st=='ready'||st=='jump'||(st=='splash'&&hearts>0)){paused=true;fx=pads[cur].x+pads[cur].dx;fy=pads[cur].y-4}else if(st=='over'){paused=false}
 st='menu';skins();hats();scenes();trails();achs();$('play').textContent=paused?L().resume:L().play;$('restart').classList.toggle('hide',!paused);
 $('gift').classList.toggle('hide',S.gift==new Date().toDateString());$('over').classList.add('hide');$('menu').classList.remove('hide')}
function play(forceNew){needAd=false;au();$('menu').classList.add('hide');$('over').classList.add('hide');
 if(forceNew===true&&S.zen){S.zen=false;applyLang();toast(ZU().reset.replace('{n}',maxH()))}if(forceNew===true||!paused){newGame()}else{fx=pads[cur].x+pads[cur].dx;fy=pads[cur].y-4;hud()}
 paused=false;st='ready';$('hint').classList.remove('hide');if(document.activeElement)document.activeElement.blur()}
$('ghost-btn').onclick=()=>{au();S.ghost=!S.ghost;save();applyLang()};
$('buy-heart').onclick=buyHeart;$('zen-btn').onclick=()=>{au();S.zen=!S.zen;paused=false;$('restart').classList.add('hide');save();applyLang();hud();toast(S.zen?ZU().on+' · No coins will be earned.':ZU().off.replace('{n}',maxH()))};
$('night-btn').onclick=()=>{au();nightLight=!nightLight;syncNightLight();toast(nightLight?NLU().tOn:NLU().tOff)};
$('play').onclick=()=>play(false);$('restart').onclick=()=>play(true);$('revive').onclick=()=>{if(MP.active)return;const rc=REV_COSTS[revives];if(!rc||S.coins<rc)return;au();S.coins-=rc;revives++;needAd=false;hearts=1;save();hud();$('over').classList.add('hide');fx=pads[cur].x+pads[cur].dx;fy=pads[cur].y-4;st='ready';pph=0;if(document.activeElement)document.activeElement.blur();[0,1,2].forEach(i=>tone(PENT[i+2],.3,'triangle',.18,0,i*.08))};
$('again').onclick=()=>play(true);$('tomenu').onclick=()=>openMenu(true);$('blg').onclick=()=>{au();openLang()};
$('bfs').onclick=()=>{if(!isSmartphone())return;au();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else enterFS()};$('fs-enable').onclick=()=>{if(!isSmartphone())return;au();enterFS()};
$('bm').onclick=()=>{if(document.activeElement)document.activeElement.blur();openMenu(false)};
function openGuide(){au();if(document.activeElement)document.activeElement.blur();const lg=LG();
 const mDocs=[
  ['🐸','Frogs & Dressing Room','Pick unlocked frog skins or dress up with hats, outfits & jewelry.'],
  ['🌺','Ponds (Auto Mode)','When Auto is ON, the pond biome smoothly changes every 10 points. Pick any pond manually anytime!'],
  ['✨','Trails 2.0','Equip glowing jump trails that follow your frog through the air.'],
  ['🏆','Badges','Complete fun goals to earn coin rewards and show off badges.'],
  ['❤️','Extra Lives','Upgrade starting lives up to 5/5 in the normal game (all 5 unlocked in Unlocked).'],
  ['🧘','Unlimited Lives (Zen)','Practice with no game over. Always resets to Normal Mode when you restart!'],
  ['👻','Ghost Mode','Shows your translucent best-score frog standing on your highest lily pad so you can beat your record!'],
  ['🌙','Night Light','Warm blue-light filter to rest your eyes at night. Always starts OFF.'],
  ['☀️','Weather & Gusts','Auto cycles sunny, rain, snow, storm & golden glow. Rare tornadoes/cyclones shake the pond!']
 ];
 $('gd-t').textContent=lg.t;$('gd-ok').textContent=lg.ok;
 $('gd-list').innerHTML='<div style="font-weight:700;font-size:13px;opacity:.75;margin:2px 0 4px">GAMEPLAY &amp; POWER-UPS</div>'+
  lg.items.map(([ic,nm,ds])=>'<div style="display:block;padding:4px 0;border-bottom:1px solid rgba(40,90,60,.1)"><b>'+ic+' '+nm+'</b><div style="opacity:.82;font-size:11.5px">'+ds+'</div></div>').join('')+
  '<div style="font-weight:700;font-size:13px;opacity:.75;margin:10px 0 4px">MENU OPTIONS GUIDE</div>'+
  mDocs.map(([ic,nm,ds])=>'<div style="display:block;padding:4px 0;border-bottom:1px solid rgba(40,90,60,.1)"><b>'+ic+' '+nm+'</b><div style="opacity:.82;font-size:11.5px">'+ds+'</div></div>').join('');
 $('guide-ov').classList.remove('hide')}
$('bi').onclick=openGuide;$('menu-guide-btn').onclick=openGuide;
$('gd-ok').onclick=()=>{au();$('guide-ov').classList.add('hide')};
$('gift').onclick=()=>{au();S.coins+=50;S.gift=new Date().toDateString();save();hud();$('gift').classList.add('hide');skins();[0,1,2,3].forEach(i=>tone(PENT[i+2],.3,'triangle',.18,0,i*.08))};

const setWBtn=()=>{$('bw').innerHTML=WI[WM[wm]];$('bw').title=UI().w+': '+UI().wm[wm]};setWBtn();$('bw').onclick=()=>{if(MP.active){toast('Weather is locked by the 1v1 host');return}au();if(wm>0&&wm==4)wc=WM[wm];wm=(wm+1)%WM.length;if(wm>0)wc=WM[wm];wt=0;setWBtn()};
cv.addEventListener('pointerdown',e=>{if(uiHold())return;if(st=='ready'){const rc=cv.getBoundingClientRect(),mx=(e.clientX-rc.left)/UIK+cam,my=(e.clientY-rc.top)/UIK;
 const shHit=shootStars.find(ss=>!ss.got&&Math.hypot((e.clientX-rc.left)/UIK-ss.x,(e.clientY-rc.top)/UIK-ss.y)<34);if(shHit){au();shHit.got=1;if(!S.zen)earnRunCoins(5);save();hud();say(shHit.x+cam,shHit.y,LW(),'#ffe89e');burst(shHit.x+cam,shHit.y,18,CONF);[0,1,2].forEach(i=>tone(PENT[i+4],.25,'triangle',.16,0,i*.06));return}
 const hit=cbubs.find(cb=>!cb.got&&Math.hypot(mx-cb.x,my-cb.y)<28);
 if(hit){au();hit.got=1;if(!S.zen)earnRunCoins(4);save();hud();say(hit.x,hit.y,'+4 ₹','#ffc83d');burst(hit.x,hit.y,14,['#ffc83d','#fff']);tone(988,.16,'sine',.2,1318);return}}jump()});
addEventListener('keydown',e=>{if(!['Space','Enter','ArrowUp'].includes(e.code))return;const t=e.target;if(t&&(t.tagName=='BUTTON'||t.tagName=='A'))return;
 if($('splash')||!$('cred-ov').classList.contains('hide')||uiHold()||!$('ward-ov').classList.contains('hide')||!$('lang-ov').classList.contains('hide'))return;
 e.preventDefault();if(e.repeat)return;if(st=='ready')jump();else if(st=='over'&&Date.now()-overAt>900)play(true);else if(st=='menu'&&!$('menu').classList.contains('hide'))play(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){saveNow();if(ac&&ac.state=='running')ac.suspend().catch(()=>{});if(st=='ready'||st=='jump'||(st=='splash'&&hearts>0))openMenu(false)}else syncAudio()});
$('bsn').textContent=S.snd?'🔊':'🔇';

const OUTFITS=[{cost:0,ic:'🐸'},{cost:150,ic:'🌺'},{cost:180,ic:'🎀'},{cost:210,ic:'🍓'},{cost:240,ic:'🧣'},{cost:280,ic:'💃'},{cost:320,ic:'👗'},{cost:360,ic:'👘'},{cost:400,ic:'🌷'},{cost:450,ic:'🧥'},{cost:500,ic:'🧤'},{cost:560,ic:'🦸'},{cost:620,ic:'🌺',dhoti:1}];
const JEWELS=[{cost:0,ic:'🐸'},{cost:200,ic:'✨'},{cost:350,ic:'💎'},{cost:600,ic:'👑'}];
let wdHappy=0;
function renderWardrobe(){
 const lw=LWD(),box=$('wd-lists');if(!box)return;
 $('wd-title').textContent=lw.title;$('wd-snap').textContent=lw.snap;box.innerHTML='';
 const mkRow=(title,arr,owned,curId,names,onPick)=>{
  const h=document.createElement('div');h.style.cssText='font-size:12px;font-weight:700;opacity:.8;margin-top:2px';h.textContent=title;box.append(h);
  const r=document.createElement('div');r.className='row';r.style.justifyContent='flex-start';
  arr.forEach((it,i)=>{const o=owned.includes(i),b=document.createElement('button');b.className='ch'+(curId==i?' on':'');b.style.cssText='font-size:12.5px;padding:6px 10px';
   b.innerHTML=(it.ic||'')+' '+(it.dhoti?(S.lang=='hi'?'धोती':'Dhoti'):names[i])+(o?'':it.rare?' — 🔒 '+FTL().lock[it.rare]:' — 🔒 '+it.cost+' <span class="coin-ic"></span>');
   b.onclick=()=>{au();if(o)onPick(i);else if(it.rare){toast('🔒 '+FTL().lock[it.rare]);return}else if(S.coins>=it.cost){if(!askBuy(b,{[arr===SK?'skin':arr===OUTFITS?'outfit':arr===HATS?'hat':'jewel']:i}))return;S.coins-=it.cost;owned.push(i);onPick(i);[0,1,2].forEach(j=>tone(PENT[j+3],.3,'triangle',.18,0,j*.1))}else{b.innerHTML=needS(it.cost-S.coins);return}wdHappy=1;save();renderWardrobe();skins();hud()};
   r.append(b)});box.append(r);
 };
 mkRow(lw.sec[0],SK,S.owned,S.skin,L().skins,i=>S.skin=i);
 mkRow(lw.sec[1],OUTFITS,S.outfits,S.outfit,lw.outfits,i=>S.outfit=i);
 mkRow(lw.sec[2],HATS,S.hats,S.hat,lw.hats,i=>S.hat=i);
 mkRow(lw.sec[3],JEWELS,S.jewels,S.jewel,lw.jewels,i=>S.jewel=i);
}
function drawWardStage(){
 const wc=$('wd-cvs');if(!wc||$('ward-ov').classList.contains('hide'))return;
 const wx=wc.getContext('2d');wx.clearRect(0,0,460,210);
 wx.fillStyle='#4cbf62';wx.beginPath();wx.ellipse(230,174,95,24,0,0,7);wx.fill();
 wx.strokeStyle='#2f9a4a';wx.lineWidth=3;wx.stroke();
 const bt=T%3.2,bl=bt<.18?Math.sin((bt/.18)*Math.PI):0,hop=wdHappy>0?Math.abs(Math.sin(T*10))*14:Math.sin(T*2.5)*1.5;
 frog(wx,230,168-hop,1.38,SK[pvG('skin')],hop>6?2:0,bl,0,pvG('hat'),wdHappy>0?'happy':'idle',pvG('outfit'),pvG('jewel'));
}
$('open-ward').onclick=()=>{au();renderWardrobe();$('ward-ov').classList.remove('hide')};
$('wd-close').onclick=()=>{au();$('ward-ov').classList.add('hide')};
$('wd-cvs').onclick=()=>{au();wdHappy=.9;croak()};
$('wd-snap').onclick=()=>{au();tone(1046,.12,'sine',.2);const sc2=document.createElement('canvas');sc2.width=640;sc2.height=360;const sx=sc2.getContext('2d');
 const sg=sx.createLinearGradient(0,0,0,360);sg.addColorStop(0,'#3c9ef0');sg.addColorStop(.52,'#d2f1ff');sg.addColorStop(.53,'#36b8c9');sg.addColorStop(1,'#167d9c');sx.fillStyle=sg;sx.fillRect(0,0,640,360);
 sx.fillStyle='#4cbf62';sx.beginPath();sx.ellipse(320,275,130,34,0,0,7);sx.fill();
 frog(sx,320,264,1.95,SK[S.skin],0,0,0,S.hat,'happy',S.outfit,S.jewel);
 sx.fillStyle='#fff';sx.font='700 28px Fredoka,"Noto Sans Devanagari","Noto Sans Arabic","Noto Sans JP","Noto Sans KR","Noto Sans SC",system-ui,sans-serif';sx.textAlign='center';sx.shadowColor='rgba(0,0,0,.35)';sx.shadowBlur=6;sx.fillText(LE().title,320,44);
 sc2.toBlob(async blob=>{const file=new File([blob],'lotus-leap-frog.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:LE().title,text:LE().title});return}catch(e){}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lotus-leap-frog.png';a.click();
  const m=$('wd-msg');m.textContent=LWD().saved;m.classList.remove('hide');setTimeout(()=>m.classList.add('hide'),2400)});
};


$('revive-ad').onclick=()=>rewarded(()=>{adRevs++;needAd=false;hearts=1;save();hud();$('over').classList.add('hide');fx=pads[cur].x+pads[cur].dx;fy=pads[cur].y-4;st='ready';pph=0;jingle()});
$('dbl-ad').onclick=()=>rewarded(()=>{dblUsed=true;S.coins+=earned;earned*=2;save();hud();$('oc').textContent=earned;$('dbl-ad').classList.add('hide');toast(AD().dbld);jingle()});
$('adcoins').onclick=()=>{const left=Math.ceil(((S.lastCoinAd||0)+180000-Date.now())/1000);if(left>0){toast(AD().wait+left+'s');return}
 rewarded(()=>{S.coins+=50;S.lastCoinAd=Date.now();save();hud();skins();toast(AD().thx);jingle()})};
$('adboost').onclick=()=>{if(boostNext){toast(AD().boostOn);return}rewarded(()=>{boostNext=true;refreshAdUI();toast(AD().boostOn);jingle()})};
$('credits-btn').onclick=()=>{au();const a=AD();$('cr-t').textContent=a.cred;
 $('cr-b').innerHTML='<img src="'+LOGO+'" alt="" style="width:110px;display:block;margin:0 auto 8px;border-radius:14px"><p style="text-align:center"><b>'+NL().by+'</b></p><p>'+a.copy+'</p><p>'+a.art+'</p>';$('cred-ov').classList.remove('hide')};
$('cr-ok').onclick=()=>{au();$('cred-ov').classList.add('hide')};
addEventListener('contextmenu',e=>e.preventDefault());
{const sp=$('splash');const go=tap=>{if(splashGone)return;splashGone=true;sp.classList.add('out');setTimeout(()=>sp.remove(),650);if(tap){au();jingle()}
  if(CG.pendingStop&&CG.sdk){try{CG.sdk.game.loadingStop()}catch(e){}CG.pendingStop=false}};
 sp.onclick=()=>go(true);setTimeout(()=>go(false),2000)}
if(!SK[S.skin]||!S.owned.includes(S.skin))S.skin=0;
/* ====== Lotus Leap 1.0 additions (PlayForge Studios) ====== */
let UIK=1,overAt=0,LOWG=false,GPU_WEAK=false,fpsAcc=0,fpsN=0,fpsDown=0;

/* ---------- Graphics quality ---------- */
function uiScale(){return Math.max(1,Math.min(innerHeight/820,innerWidth/1400))}
function gfxMode(){return S.gfx=='low'?'low':'high'}
function gfxApply(){const m=gfxMode();LOWG=m=='low'||(m=='auto'&&(GPU_WEAK||fpsDown));}
function gfxDPR(){gfxApply();const d=devicePixelRatio||1;return LOWG?Math.min(d,1):gfxMode()=='high'?Math.min(d,2):Math.min(d,1.5)}
function gfxRes(){return LOWG?.5:gfxMode()=='high'?1:.75}
function gfxSet(m){S.gfx=m;fpsDown=0;save();rs();GLW.resize();setUI2()}

/* ---------- WebGL water (falls back to the 2D water when WebGL is missing or lost) ---------- */
const GLW={on:false,cv:null,gl:null,pr:null,u:{},
 init(){try{
  if(!this.cv){const c=document.createElement('canvas');c.id='gw';c.setAttribute('aria-hidden','true');cv.parentNode.insertBefore(c,cv);this.cv=c;
   c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.on=false;this.pr=null;buildBg()},false);
   c.addEventListener('webglcontextrestored',()=>{this.init();buildBg()},false)}
  const gl=this.cv.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,premultipliedAlpha:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:false});
  if(!gl)return false;this.gl=gl;
  try{const di=gl.getExtension('WEBGL_debug_renderer_info');const r=di?String(gl.getParameter(di.UNMASKED_RENDERER_WEBGL)):'';
   GPU_WEAK=(/Intel/i.test(r)&&!/Iris\(R\) Xe|Arc/i.test(r))||/SwiftShader|llvmpipe|Mali-4|Adreno \(TM\) [345]/i.test(r)||(navigator.deviceMemory&&navigator.deviceMemory<=4);GLW.renderer=r}catch(e){}
  const vs='attribute vec2 a;varying vec2 v;uniform vec2 RV;void main(){v=vec2((a.x*.5+.5)*RV.x,(.5-a.y*.5)*RV.y);gl_Position=vec4(a,0.,1.);}';
  const fs=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform vec2 R;uniform float BYp,T,CAM,BX0,BX1,ORX,Q,RAIN;uniform vec3 A1,A2,B1,B2,SH,SUN;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 p=v;float wy=p.y-BYp;if(wy<-3.){gl_FragColor=vec4(A1,1.);return;}
 float d=clamp(wy/max(1.,R.y-BYp),0.,1.);float bt=smoothstep(BX0,BX1,p.x);
 vec3 c1=mix(A1,B1,bt),c2=mix(A2,B2,bt);vec3 col=mix(c1,c2,smoothstep(.4,1.,d));
 float ps=.3+d*1.5;float wx=p.x+CAM*.9;
 vec2 w=vec2(wx/(70.*ps),wy/(16.*ps));
 float wv=n(w+vec2(T*.12,T*.05))*.6+n(w*2.1-vec2(T*.2,0.))*.4;col*=.95+.1*wv;
 vec2 cq=vec2(wx*.016,wy*.05/ps);
 float cc=sin(cq.x*3.+sin(cq.y*2.+T*.6)*1.6+T*.35)*sin(cq.y*3.6+sin(cq.x*2.2-T*.45)*1.3);
 col+=SH*pow(1.-abs(cc),8.)*.13*(1.-d*.7)*Q*(.6+.4*n(cq*1.7+T*.1));
 col*=1.-.3*exp(-max(wy,0.)/24.);
 float sx=abs(p.x-ORX)/(R.x*.05+max(wy,0.)*.32);
 float st=n(vec2(p.x*.045,wy*.3-T*1.1))*n(vec2(p.x*.1+T*.25,wy*.55));
 col+=SUN*exp(-sx*sx*2.2)*(1.-d*.65)*(.22+.85*smoothstep(.3,.72,st))*.38;
 float gn=n(vec2(wx*.07,wy*.32/ps+T*.5));col+=vec3(smoothstep(.87,.96,gn)*.2*(1.-d*.5)*Q);
 float rr=n(vec2(wx*.09,wy*.2+T*2.))*RAIN;col=mix(col,col*.88+.05,rr*.25);
 col*=1.-.1*d*d;gl_FragColor=vec4(col,1.);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 'link';gl.useProgram(pr);this.pr=pr;
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  ['R','RV','BYp','T','CAM','BX0','BX1','ORX','Q','RAIN','A1','A2','B1','B2','SH','SUN'].forEach(k=>this.u[k]=gl.getUniformLocation(pr,k));
  this.on=true;this.resize();return true}catch(e){console.warn('Lotus Leap: WebGL water off',e);this.on=false;if(this.cv)this.cv.style.display='none';return false}},
 resize(){if(!this.on||!this.cv)return;const r=gfxRes()*DPR;this.cv.width=Math.max(2,Math.round(W*r));this.cv.height=Math.max(2,Math.round(H*r));this.gl.viewport(0,0,this.cv.width,this.cv.height)},
 rgb(h){const x=parseInt(h.slice(1),16);return[(x>>16&255)/255,(x>>8&255)/255,(x&255)/255]},
 frame(){if(!this.on||!this.pr)return;const gl=this.gl;if(gl.isContextLost()){this.on=false;buildBg();return}
  const u=this.u,k=SC[S.scene],eb=sceneBlend*sceneBlend*(3-2*sceneBlend),kp=SC[prevScene];
  const w1=eb<1?lerpCol(kp.w1,k.w1,eb):k.w1,w2=eb<1?lerpCol(kp.w2,k.w2,eb):k.w2;let n1=w1,n2=w2,bx0=W*3,bx1=W*3+1;
  if(S.sceneAuto){const wIdx=Math.max(1,Math.floor((cam+W+BIOME_BLEND)/BIOME_LEN)),bEnd=wIdx*BIOME_LEN-cam,bStart=bEnd-BIOME_BLEND;
   if(bEnd>0&&bStart<W){const nb=SC[AUTO_BIOMES[wIdx%AUTO_BIOMES.length]];n1=nb.w1;n2=nb.w2;bx0=bStart;bx1=bEnd}}
  gl.uniform2f(u.R,W,H);gl.uniform2f(u.RV,W,H);gl.uniform1f(u.BYp,BY+4);gl.uniform1f(u.T,T%1000);gl.uniform1f(u.CAM,cam%6000);gl.uniform1f(u.BX0,bx0);gl.uniform1f(u.BX1,bx1);
  gl.uniform1f(u.ORX,W*.76);gl.uniform1f(u.Q,LOWG?.7:1);gl.uniform1f(u.RAIN,ri);
  gl.uniform3fv(u.A1,this.rgb(w1));gl.uniform3fv(u.A2,this.rgb(w2));gl.uniform3fv(u.B1,this.rgb(n1));gl.uniform3fv(u.B2,this.rgb(n2));
  gl.uniform3fv(u.SH,this.rgb(/^#/.test(k.sh||'')?k.sh:'#e8fbff'));gl.uniform3fv(u.SUN,k.mn?[.75,.85,1]:[1,.97,.85]);
  gl.drawArrays(gl.TRIANGLES,0,3)}};

/* ---------- Soft ASMR audio: ambient music, whoosh, rumble, plop ---------- */
let OUT=null,MUS=null,ECHO=null,noiseBuf=null;
function mkBus(){const a=ac;const comp=a.createDynamicsCompressor();comp.threshold.value=-22;comp.knee.value=20;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.35;
 const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6800;lp.Q.value=.3;OUT=a.createGain();OUT.gain.value=.85;OUT.connect(lp).connect(comp).connect(a.destination);
 MUS=a.createGain();MUS.gain.value=S.mus?.5:0;MUS.connect(OUT);
 ECHO=a.createDelay(1);ECHO.delayTime.value=.42;const fb=a.createGain();fb.gain.value=.32;const wet=a.createGain();wet.gain.value=.3;const ef=a.createBiquadFilter();ef.type='lowpass';ef.frequency.value=2200;
 ECHO.connect(ef).connect(fb).connect(ECHO);ef.connect(wet).connect(MUS);
 const n=a.sampleRate*2|0;noiseBuf=a.createBuffer(1,n,a.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}
function noiseHit(dur,f0,f1,type,vol,q){const a=au();if(!a||!noiseBuf)return;const t=a.currentTime,s=a.createBufferSource(),f=a.createBiquadFilter(),g2=a.createGain();s.buffer=noiseBuf;s.loop=true;f.type=type;f.Q.value=q||1;
 f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur*.5);f.frequency.exponentialRampToValueAtTime(f0,t+dur);
 g2.gain.setValueAtTime(.0001,t);g2.gain.linearRampToValueAtTime(vol,t+dur*.35);g2.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g2).connect(OUT);s.start(t);s.stop(t+dur+.05)}
const whoosh=d=>noiseHit(d,320,950,'bandpass',.09,.8),rumble=()=>noiseHit(1.8,90,160,'lowpass',.16,.5);
function plop(){const a=au();if(!a)return;const t=a.currentTime,o=a.createOscillator(),n=a.createGain();o.type='sine';o.frequency.setValueAtTime(780,t);o.frequency.exponentialRampToValueAtTime(240,t+.09);
 n.gain.setValueAtTime(.0001,t);n.gain.linearRampToValueAtTime(.11,t+.006);n.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(n).connect(OUT);o.start(t);o.stop(t+.16)}
const MZ={t0:0,step:0,bar:0,
 CH:[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]],
 SCL:[523.3,587.3,659.3,784,880,1046.5,1174.7],
 note(f,t,dur,vol,kind){const a=ac,o=a.createOscillator(),n=a.createGain();o.type=kind=='pad'?'triangle':'sine';o.frequency.value=f;
  if(kind=='pad'){o.detune.value=(Math.random()-.5)*8;n.gain.setValueAtTime(.0001,t);n.gain.linearRampToValueAtTime(vol,t+dur*.4);n.gain.linearRampToValueAtTime(.0001,t+dur)}
  else{n.gain.setValueAtTime(.0001,t);n.gain.linearRampToValueAtTime(vol,t+.008);n.gain.exponentialRampToValueAtTime(.0001,t+dur);
   const o2=a.createOscillator(),n2=a.createGain();o2.frequency.value=f*2.01;n2.gain.setValueAtTime(vol*.25,t);n2.gain.exponentialRampToValueAtTime(.0001,t+dur*.4);o2.connect(n2).connect(MUS);n2.connect(ECHO);o2.start(t);o2.stop(t+dur)}
  o.connect(n).connect(MUS);if(kind!='pad')n.connect(ECHO);o.start(t);o.stop(t+dur+.05)},
 tick(){if(!ac||!MUS||ac.state!='running'||!sndOn())return;const now=ac.currentTime,night=SC[S.scene]&&SC[S.scene].mn,beat=night?1.05:.88;
  if(this.t0<now)this.t0=now+.1;
  while(this.t0<now+.6){const t=this.t0,ch=this.CH[this.bar%4],oc=night?.5:1;
   if(S.mus){if(this.step%8==0)ch.forEach((f,i)=>this.note(f*oc*(i==0?.5:1),t,beat*8.6,i==0?.03:.018,'pad'));
    if(Math.random()<(this.step%2?.32:.55)){const pool=this.SCL.filter(f=>ch.some(c=>Math.abs(Math.log2(f/c)%1)<.02)||Math.random()<.35);const f=pool[Math.random()*pool.length|0]||this.SCL[0];this.note(f*oc,t,1.9,.045,'pluck')}}
   if(!night&&S.scene!=7&&Math.random()<.06&&this.step%4==1){const f=1650+Math.random()*650;tone(f,.09,'sine',.02,f*1.28,t-now);tone(f*1.15,.08,'sine',.016,f*1.4,t-now+.11)}
   if(night&&Math.random()<.05)[0,.09,.18].forEach(d=>tone(3400,.05,'sine',.012,3200,t-now+d));
   this.t0+=beat;this.step++;if(this.step%8==0)this.bar++}}};
setInterval(()=>MZ.tick(),220);
function setMusic(on){S.mus=on?1:0;save();if(MUS&&ac)MUS.gain.setTargetAtTime(on?.5:0,ac.currentTime,.4);setUI2()}

/* ---------- Tap-twice purchase confirm ---------- */
let PV={};const pvG=k=>PV[k]!=null?PV[k]:S[k];
function askBuy(el,pv){if(!el)return true;const now=Date.now();if(el._ask&&now-el._ask<4000){el._ask=0;el.classList.remove('ask');PV={};return true}
 el._ask=now;PV=pv||{};if(pv)wdHappy=1;el.dataset.ask=NL().buy;el.classList.add('ask');toast('🛒 '+NL().buy);tone(660,.12,'sine',.1);clearTimeout(el._askH);el._askH=setTimeout(()=>{el._ask=0;el.classList.remove('ask');if(PV===pv)PV={}},4000);return false}

/* ---------- First-time tutorial ---------- */
const TUT={on:false,step:0,t:0,
 start(){this.on=true;this.step=0;this.t=0;pspd=.3;this.show();$('hint').classList.add('hide');$('tut').classList.remove('hide')},
 show(){$('tut-txt').innerHTML=this.step<4?NL().t[this.step]:FTL().tour[this.step-4];setT('tut-skip',NL().skip);const b=$('tut');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')},
 go(n){if(!this.on)return;this.step=n;const np=pads[cur+1];
  if(n==4){geysers=[];if(np)geysers.push({x:np.x-np.r*.9-14,ph:0,used:0,erupt:0})}
  if(n==5&&np){Object.assign(np,{sink:true,sinkT:0,sinkRise:0,sinkMax:3.5,magnet:false,clover:false,slow:false,bounce:false,gold:false,shd:false,fl:false,log:false,drift:0,shrink:0});this.wp=cur+1}
  if(n==6&&np){Object.assign(np,{magnet:true,sink:false,bounce:false});this.mp=cur+1}
  if(n==7){clearTimeout(this.h);this.h=setTimeout(()=>this.end(),7500)}
  this.show()},
 onLand(){if(!this.on)return;
  if(this.step<3){this.step++;this.show();if(this.step==3){clearTimeout(this.h);this.h=setTimeout(()=>this.go(4),4500)}return}
  if(this.step==4){if(runMaxSkip>=10)setTimeout(()=>this.go(5),700);else this.go(4)}
  else if(this.step==5&&cur>this.wp)this.go(6);
  else if(this.step==6&&cur>=this.mp)setTimeout(()=>this.go(7),600)},
 end(){if(!this.on)return;this.on=false;clearTimeout(this.h);S.tut=1;save();$('tut').classList.add('hide');pspd=Math.min(1.1,.38+sc*.005)},
 draw(){if(!this.on||st!='ready'||(this.step>1&&this.step<4)||this.step>6)return;let np=pads[cur+1];if(!np)return;if(this.step==4){const gy=geysers.find(q=>!q.used);if(!gy)return;np={x:gy.x,dx:0,y:WY,r:30}}const x=np.x+np.dx-cam,y=np.y,p=.5+.5*Math.sin(T*5);
  g.save();g.setTransform(DPR,0,0,DPR,0,0);g.strokeStyle='rgba(255,236,140,'+(.55+.4*p)+')';g.lineWidth=4;g.setLineDash([10,8]);g.lineDashOffset=-T*30;g.beginPath();g.ellipse(x,y,np.r*1.05+p*6,np.r*.48+p*3,0,0,7);g.stroke();g.setLineDash([]);
  const bx=x,by=y-np.r*.9-26-Math.abs(Math.sin(T*3))*10;g.fillStyle='#fff';g.strokeStyle='rgba(30,60,50,.25)';g.lineWidth=3;g.beginPath();g.moveTo(bx,by+16);g.lineTo(bx-11,by);g.lineTo(bx+11,by);g.closePath();g.stroke();g.fill();g.restore()}};

/* ---------- Settings + menu wiring ---------- */
function setUI2(){const n=NL(),u=UI();setT('st-t',n.set);
 $('s-snd').innerHTML='🔊 '+u.s+': <b>'+(S.snd?n.on:n.off)+'</b>';$('s-snd').classList.toggle('on',!!S.snd);
 $('s-mus').innerHTML='♪ '+n.mus+': <b>'+(S.mus?n.on:n.off)+'</b>';$('s-mus').classList.toggle('on',!!S.mus);
 const gi=['auto','high','low'].indexOf(gfxMode());$('s-gfx').innerHTML='✨ '+n.gfx+': <b>'+n.gq[gi]+(gi==0?(LOWG?' ('+n.gq[2]+')':' ('+n.gq[1]+')'):'')+'</b>';
 $('s-lang').innerHTML=(FLAGS[S.lang]||FLAGS.en)+' '+u.l+': <b>'+(LANGS[S.lang]||LANGS.en).name+'</b>';
 $('s-tut').textContent='📖 '+n.tut;$('menu-guide-btn').textContent='ℹ️ '+u.g;setT('st-ok','OK');setT('t-by',n.by);
 $('norm-btn').textContent='❤️ '+n.normal;$('zen-btn').textContent='🧘 '+ZU().pill;$('norm-btn').classList.toggle('on',!S.zen);$('zen-btn').classList.toggle('on',!!S.zen);
 $('bset').setAttribute('aria-label',n.set);$('bsn').textContent=S.snd?'🔊':'🔇'}
function applyLang2(){setUI2()}
function openSettings(){au();if(document.activeElement)document.activeElement.blur();setUI2();$('set-ov').classList.remove('hide')}
$('bset').onclick=openSettings;
$('st-ok').onclick=()=>{au();$('set-ov').classList.add('hide')};
$('s-snd').onclick=()=>{S.snd=S.snd?0:1;save();au();syncAudio();setUI2()};
$('bsn').onclick=()=>{S.snd=S.snd?0:1;save();au();syncAudio();setUI2()};
$('s-mus').onclick=()=>{au();setMusic(!S.mus)};
$('s-gfx').onclick=()=>{au();const o=['high','low'];gfxSet(o[(o.indexOf(gfxMode())+1)%2])};
$('s-lang').onclick=()=>{au();$('set-ov').classList.add('hide');openLang()};
$('s-tut').onclick=()=>{au();$('set-ov').classList.add('hide');S.zen=false;applyLang();play(true);TUT.start()};
$('tut-skip').onclick=e=>{e.stopPropagation();au();TUT.end()};
$('norm-btn').onclick=()=>{au();if(S.zen){S.zen=false;paused=false;$('restart').classList.add('hide');save();applyLang();hud();toast(ZU().off.replace('{n}',maxH()))}};
$('zen-btn').onclick=()=>{au();if(!S.zen){S.zen=true;paused=false;$('restart').classList.add('hide');save();applyLang();hud();toast(ZU().on+' · No coins will be earned.')}};
function detectLang(){const ls=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']);
 for(const l of ls){const c=String(l).slice(0,2).toLowerCase();if(LANGS[c])return c}return 'en'}

/* ---------- FPS watchdog (Auto graphics drops to Low on slow devices) ---------- */
function fpsWatch(dt){if(gfxMode()!='auto'||LOWG||!(st=='ready'||st=='jump'))return;fpsAcc+=dt;fpsN++;
 if(fpsAcc>=5){const fps=fpsN/fpsAcc;fpsAcc=0;fpsN=0;if(fps<40){fpsDown=1;rs();GLW.resize();console.log('Lotus Leap: switched to light graphics ('+fps.toFixed(0)+' fps)')}}}

/* ====== CHALLENGES & FEATURES: hazards, gusts, combo chime, milestones, seasons, album, streak, weekly pond, photo ====== */
SK.push({n:'Koi',b:'#ff9a5c',d:'#e0612a',v:'#fff4ea',cost:1e9,x:['spots'],rare:'streak'},{n:'Aurora',b:'#7fe3d0',d:'#5a8de0',v:'#f0fbff',cost:1e9,x:['tiara'],lash:1,rare:'album'});
Object.values(LANGS).forEach(l=>{if(Array.isArray(l.skins)&&l.skins.length<7)l.skins.push('Koi','Aurora')});
if(!S.ft||typeof S.ft!='object')S.ft={};
['seen','alb'].forEach(k=>{if(!S.ft[k]||typeof S.ft[k]!='object')S.ft[k]={}});
if(!Array.isArray(S.ft.albR))S.ft.albR=[];if(!S.ft.ls)S.ft.ls={last:'',n:0};if(!S.ft.wk)S.ft.wk={id:0,best:0,got:0,badges:0};
const R=()=>FT.weekly?FT.rng():Math.random();
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const CRE=[{id:'koi',c:'#ff8a4c'},{id:'dragonfly',c:'#24b2c7'},{id:'butterfly',c:'#ff8fc4'},{id:'firefly',c:'#ffd45a'},{id:'turtle',c:'#4fa65b'},{id:'dolphin',c:'#6aa6d8'},{id:'snapper',c:'#ff6b6b'},{id:'goldkoi',c:'#ffc83d'},{id:'owl',c:'#bcd3e6'}];
const CRE_SVG={
 koi:'<ellipse cx="13" cy="12" rx="8" ry="5" fill="#fff4ea"/><path d="M8 9c2-2 6-2 8 0-2 1-6 1-8 0z" fill="#ff7a3d"/><circle cx="15" cy="14" r="2" fill="#ff7a3d"/><path d="M5 12l-4-4v8z" fill="#ff7a3d"/><circle cx="18" cy="11" r="1.1" fill="#203040"/>',
 dragonfly:'<ellipse cx="7" cy="8" rx="6" ry="2.2" fill="#bff4ff" opacity=".9"/><ellipse cx="17" cy="8" rx="6" ry="2.2" fill="#bff4ff" opacity=".9"/><ellipse cx="7" cy="12" rx="5" ry="1.8" fill="#cfe0ff" opacity=".9"/><ellipse cx="17" cy="12" rx="5" ry="1.8" fill="#cfe0ff" opacity=".9"/><rect x="11" y="4" width="2.4" height="17" rx="1.2" fill="#1f9fb8"/><circle cx="12.2" cy="4.5" r="2.3" fill="#0c3345"/>',
 butterfly:'<ellipse cx="7" cy="8" rx="5.5" ry="4.5" fill="#ff8fc4"/><ellipse cx="17" cy="8" rx="5.5" ry="4.5" fill="#ff8fc4"/><ellipse cx="8" cy="16" rx="4" ry="3.4" fill="#ffafd6"/><ellipse cx="16" cy="16" rx="4" ry="3.4" fill="#ffafd6"/><circle cx="7" cy="8" r="1.6" fill="#ffe066"/><circle cx="17" cy="8" r="1.6" fill="#ffe066"/><rect x="11.2" y="5" width="1.6" height="14" rx=".8" fill="#5a2340"/>',
 firefly:'<circle cx="12" cy="15" r="7" fill="#fff3a8" opacity=".55"/><circle cx="12" cy="15" r="3.8" fill="#ffe066"/><ellipse cx="12" cy="8.5" rx="3" ry="3.2" fill="#4a3a2a"/><ellipse cx="7.5" cy="9" rx="3.6" ry="2" fill="#dff4ff" opacity=".85"/><ellipse cx="16.5" cy="9" rx="3.6" ry="2" fill="#dff4ff" opacity=".85"/>',
 turtle:'<ellipse cx="12" cy="13" rx="8" ry="5.5" fill="#4fa65b"/><path d="M8 11h8M10 9l-1 4M14 9l1 4" stroke="#2e7d32" stroke-width="1.2"/><circle cx="20.5" cy="12" r="2.6" fill="#8bd07a"/><circle cx="21.3" cy="11.3" r=".7" fill="#203040"/><ellipse cx="7" cy="18" rx="2" ry="1.2" fill="#8bd07a"/><ellipse cx="16" cy="18" rx="2" ry="1.2" fill="#8bd07a"/>',
 dolphin:'<path d="M3 15c3-7 11-9 17-5-2 0-3 1-3 2 2 0 3 1 4 3-4-1-7 0-10 2 0-2-2-3-4-3z" fill="#6aa6d8"/><path d="M11 8l2-4 1 4z" fill="#4f86ba"/><circle cx="16.5" cy="11" r=".9" fill="#203040"/><path d="M7 15c3 0 7 0 10-1" stroke="#dff0ff" stroke-width="1.3" fill="none"/>',
 snapper:'<ellipse cx="12" cy="12" rx="8" ry="6" fill="#ff7a6b"/><ellipse cx="12" cy="14.5" rx="6" ry="3" fill="#ffd2c4"/><path d="M4 12l-3-4v8z" fill="#e8505b"/><path d="M16 12l5-3v6z" fill="#fff"/><path d="M16.5 10.5l1 1 1-1.4 1 1.2" stroke="#e8505b" stroke-width=".8" fill="none"/><circle cx="14" cy="9" r="2" fill="#fff"/><circle cx="14.4" cy="9.2" r="1" fill="#203040"/>',
 goldkoi:'<ellipse cx="13" cy="12" rx="8" ry="5" fill="#ffd45a"/><path d="M8 9c2-2 6-2 8 0-2 1-6 1-8 0z" fill="#ffb020"/><path d="M5 12l-4-4v8z" fill="#ffb020"/><circle cx="18" cy="11" r="1.1" fill="#203040"/><path d="M19 4l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" fill="#fffbe6"/>',
 owl:'<ellipse cx="12" cy="14" rx="7.5" ry="8" fill="#f5fbff"/><circle cx="9" cy="11" r="2.6" fill="#ffd45a"/><circle cx="15" cy="11" r="2.6" fill="#ffd45a"/><circle cx="9" cy="11" r="1.2" fill="#203040"/><circle cx="15" cy="11" r="1.2" fill="#203040"/><path d="M11 14l1 1.6 1-1.6z" fill="#e0a21d"/><path d="M8 18l1 .8M12 19l1 .8M15 17.5l1 .8" stroke="#9fb6c8" stroke-width="1"/>'};
const creSvg=id=>'<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">'+(CRE_SVG[id]||'<circle cx="12" cy="12" r="9" fill="#9ab0a6"/><path d="M7 12h10M12 7v10" stroke="#fff" stroke-width="2"/>')+'</svg>';
const PHS=[{w:'clear',t:[0,0,0,0]},{w:'petals',t:[255,190,220,.07]},{w:'clear',t:[255,110,70,.22]},{w:'glow',t:[10,18,58,.52],star:1,night:1},{w:'clear',t:[255,165,120,.17]},{w:'rain',t:[50,80,120,.18]},{w:'clear',t:[215,232,255,.2],snow:1}];
const FT={weekly:0,rng:Math.random,ph:0,tint:[0,0,0,0],fish:[],leaves:[],flakes:[],stars:[],wind:{t:0,T:0,d:1,cd:22},hint:null,koiWas:0,dev:0,capReq:0,photo:0,
 wkId(){return Math.floor((Date.now()/864e5+3)/7)},
 wkT:40,
 newRun(){this.rng=mulberry(this.wkId()*9301+49297);this.fish=[];this.leaves=[];this.ph=0;this.tint=PHS[0].t.slice();this.wind={t:0,T:0,d:1,cd:20+Math.random()*10};this.koiWas=0;
  if(wm==0&&(wc=='petals'||wc=='rain'||wc=='glow'||wc=='storm')){wc='clear';wt=0}
  const ch=$('ftchip');if(ch)ch.classList.toggle('hide',!this.weekly)},
 run(){return st=='ready'||st=='jump'||st=='splash'},
 night(){return PHS[this.ph].night&&this.run()},
 /* ---- pad hazards (ramp with pad index; Zen = gentle) ---- */
 pad(p,i){const plain=!(p.fl||p.gold||p.shd||p.bounce||p.log||p.magnet||p.clover||p.slow),z=S.zen||TUT.on,k=this.dev?3:1,s0=this.dev?3:0;
  p.sink=false;p.sinkMax=4;
  if(plain&&!z&&i>=(this.dev?3:12)&&Math.random()<Math.min(.24,(.08+(i-12)*.003)*k)){p.sink=true;p.sinkMax=Math.max(1.8,4-Math.max(0,i-12)*.03)}
  else if(plain&&i>=(this.dev?3:18)&&Math.random()<Math.min(.2,(.06+(i-18)*.003)*k)*(z?.5:1)){p.drift=1;p.dA=(z?32:48)+Math.min(32,i*.25);p.dsp=.45+Math.random()*.2;p.amp=0}
  else if(plain&&!z&&i>=(this.dev?3:28)&&Math.random()<Math.min(.16,(.05+(i-28)*.003)*k)){p.shrink=1;p.r0=p.r}
  if(plain&&!p.sink&&!p.shrink&&i>=6&&Math.random()<(this.dev?.25:.035))p.glily=1;
  return p},
 dx(p){return Math.sin(T*p.dsp+p.ph)*p.dA},
 gap(x1,x2){if(S.zen||TUT.on)return;const n=pads.length;if(n<(this.dev?4:40))return;if(this.fish.some(f=>Math.abs(f.x-(x1+x2)/2)<260))return;
  if(Math.random()<Math.min(.26,(.08+(n-40)*.003)*(this.dev?4:1)))this.fish.push({x:(x1+x2)/2,ph:Math.random()*3,cyc:3+Math.random()*.6,d:Math.random()<.5?-1:1,seen:0})},
 fishPos(f){const c=(T+f.ph)%f.cyc,lt=(c-(f.cyc-.95))/.95;if(lt<0)return{st:c>f.cyc-1.75?'warn':'wait',c};return{st:'leap',lt,x:f.x+(lt-.5)*70*f.d,y:WY+6-Math.sin(lt*Math.PI)*125,a:Math.atan2(-Math.cos(lt*Math.PI)*125*Math.PI,70*f.d)}},
 push(){const w=this.wind;if(w.t<=0)return 0;const e=w.T-w.t,s=Math.min(1,e/.8,w.t/.8);return w.d*s*(S.zen?20:(MP.active?MP.gustPush():Math.min(70,34+sc*.25)))},
 bonk(f,q){if(hasShield){hasShield=false;ring(fx,fy,85,'#7ad4ff');say(fx,fy-30,LE().saved,'#7ad4ff');tone(587,.3,'sine',.22,988);return}
  st='splash';stt=0;if(!S.zen&&!TUT.on)hearts--;cmb=0;cmbT=0;splashSnd();ring(q.x,WY,90,'#fff');burst(fx,fy,20,['#fff','#ffd2c4','#7ad4ff']);say(fx,fy-20,hearts>0?L().oops:L().splash,'#fff');fy=WY;hud()},
 /* ---- per-frame ---- */
 update(dt){const run=this.run();
  if(koiSwirl>0&&!this.koiWas)this.sight('koi');this.koiWas=koiSwirl>0;
  // wind gusts
  const w=this.wind;if(w.t>0){w.t-=dt;if(Math.random()<dt*(LOWG?5:9))this.leaves.push({x:w.d>0?-20:W+20,y:BY+Math.random()*(H-BY)*.8,v:(170+Math.random()*90)*w.d,ph:Math.random()*6,r:Math.random()*6,c:Math.random()<.5?'#8fd16a':'#e8c66a',l:1})}
  else if(MP.active){MP.gustTick(dt)}
   else if(run&&sc>=15&&!TUT.on){w.cd-=dt;if(w.cd<=0){w.T=w.t=4.5;w.d=Math.random()<.5?-1:1;w.cd=(S.zen?26:14)+Math.random()*12;whoosh(2.4);this.tryHint('wind')}}
  this.leaves.forEach(l=>{l.x+=l.v*dt;l.y+=Math.sin(T*2+l.ph)*dt*30;l.r+=dt*4});this.leaves=this.leaves.filter(l=>l.x>-40&&l.x<W+40);
  // shrinking pads breathe
  pads.forEach(p=>{if(p.shrink)p.r=p.r0*(.6+.4*(.5+.5*Math.sin(T*1.35+p.ph)))});
  // fish
  this.fish=this.fish.filter(f=>f.x>cam-120);
  this.fish.forEach(f=>{const q=this.fishPos(f),on=f.x-cam>-40&&f.x-cam<W+40;
   if(on&&q.st=='leap'&&!f.seen){f.seen=1;this.sight('snapper')}
   if(on&&q.st=='warn'&&Math.random()<dt*8)rip.push({x:f.x+(Math.random()-.5)*20,y:WY+6,r:2,m:26,a:.7,c:'#ffe3dc',k:1});
   if(q.st=='leap'&&!f.spl&&q.lt>.02){f.spl=1;padRip(f.x-35*f.d,WY+4,26,false,'#e4fcff')}if(q.st!='leap')f.spl=0;
   if(st=='jump'&&!jetFly&&q.st=='leap'&&Math.hypot(fx-q.x,(fy-22)-q.y)<30)this.bonk(f,q)});
  // hints for things coming into view
  if(run&&!TUT.on){for(let j=cur+1;j<Math.min(pads.length,cur+4);j++){const p=pads[j];if(p.x-cam>W*.95)break;if(p.sink)this.tryHint('wither');else if(p.drift)this.tryHint('drift');else if(p.shrink)this.tryHint('shrink');else if(p.glily)this.tryHint('glily')}
   if(this.fish.some(f=>f.x-cam<W*.9&&f.x>fx))this.tryHint('fish')}
  // seasons blend
  const tg=PHS[this.ph].t,kk=Math.min(1,dt*.6);for(let j=0;j<4;j++)this.tint[j]+=(tg[j]-this.tint[j])*kk;
  const sn=PHS[this.ph].snow&&run;if(sn&&this.flakes.length<(LOWG?40:80))this.flakes.push({x:Math.random()*W,y:-10,v:22+Math.random()*30,s:1+Math.random()*2.2,ph:Math.random()*6});
  this.flakes.forEach(f=>{f.y+=f.v*dt;f.x+=Math.sin(T+f.ph)*dt*14});this.flakes=this.flakes.filter(f=>f.y<H+10&&(sn||Math.random()>dt*1.5));
  if(this.hint){this.hint.t-=dt;if(this.hint.t<=0){$('fth').classList.add('hide');this.hint=null}}},
 tryHint(k){if(S.ft.seen[k]||TUT.on)return;S.ft.seen[k]=1;save();const e=$('fth');if(k==='shrink'){const label=FTL().h[k].replace(/^\p{Extended_Pictographic}\s*/u,'');e.innerHTML='<svg class="hint-emoji" viewBox="0 0 32 32" aria-hidden="true"><circle cx="11" cy="19" r="6" fill="#bceeff" stroke="#438fb4" stroke-width="1.5"/><circle cx="21" cy="11" r="4" fill="#d9f7ff" stroke="#438fb4" stroke-width="1.4"/><circle cx="22" cy="23" r="2.5" fill="#d9f7ff" stroke="#438fb4" stroke-width="1.2"/></svg> '+label}else e.textContent=FTL().h[k];e.classList.remove('hide');this.hint={t:5.5};tone(880,.25,'sine',.06,1100);tone(1320,.35,'sine',.04,0,.12)},
 /* ---- landing: combo bonus, chime, golden lily, milestones ---- */
 onLand(p,pf,passed){let c=0;
  if(pf&&cmb>=2){c+=Math.min(cmb-1,4);this.chime(cmb)}
  if(cmb>=3)this.sight('turtle');
  if(p.glily){p.glily=0;c+=25;this.sight('goldkoi');say(fx,fy-120,'🪷 +25','#ffd45a');burst(fx,fy-30,34,['#ffd45a','#fff6c2','#ffb020','#fff']);[0,1,2,3,4].forEach(i=>tone(PENT[i+3],.4,'sine',.07,0,i*.06))}
  if(landed>0&&landed%25==0)this.milestone();
  return c},
 chime(k){const n=Math.min(k,11),f=PENT[n%8]*(n>=8?2:1);tone(f,1.3,'sine',.055);tone(f*2,.7,'sine',.02,0,.01);tone(f*3.01,.35,'sine',.01,0,.02)},
 milestone(){const bonus=S.zen?0:20;if(bonus)earnRunCoins(bonus)
  this.setPh(this.ph+1);const P=PHS[this.ph];if(P.snow)this.sight('owl');
  const name=FTL().ph[this.ph],e=$('ftb');e.innerHTML='<small>'+FTL().leaps.replace('{n}',landed)+'</small>'+name+(bonus?'<small>+'+bonus+' <span class="coin-ic"></span></small>':'');e.classList.remove('hide','go');void e.offsetWidth;e.classList.add('go');clearTimeout(this.bh);this.bh=setTimeout(()=>e.classList.add('hide'),3200);
  burst(fx,fy-40,46,['#ffd45a','#fff6c2','#ffc83d','#ff7eb6']);for(let i=0;i<10;i++)cbubs.push({x:fx+90+i*34,y:WY-70-Math.sin(i*.7)*40,r:13,ph:i,got:0,fnt:1});
  [0,2,4,5,7].forEach((s,i)=>tone(PENT[s]||PENT[7]*1.12,.9,'sine',.07,0,i*.11));hud();save()},
 /* ---- album ---- */
 sight(id){if(MP.active)return;if(S.zen&&id!='owl'&&id!='snapper')return;const a=S.ft.alb;a[id]=(a[id]||0)+1;if(a[id]>1){if(a[id]%5==0)save();return}save();
  const i=CRE.findIndex(c=>c.id==id),n=FTL().cre[i];toast('📖 '+FTL().newC+' '+n);[0,1,2].forEach(j=>tone(PENT[j+4],.5,'sine',.06,0,j*.09));this.albRewards()},
 found(){return CRE.filter(c=>S.ft.alb[c.id]).length},
 ALBR:[{n:3,k:'hat',v:2},{n:6,k:'trail',v:3},{n:9,k:'skin',v:6}],
 albRewards(){const f=this.found();this.ALBR.forEach((r,ix)=>{if(f>=r.n&&!S.ft.albR.includes(ix)){S.ft.albR.push(ix);this.give(r)}});save()},
 give(r){let msg='';if(r.k=='hat'){if(!S.hats.includes(r.v)){S.hats.push(r.v);msg=HATS[r.v].ic}else{S.coins+=150;msg='+150'}}
  else if(r.k=='trail'){if(!S.trails.includes(r.v)){S.trails.push(r.v);msg='✨ '+L().trails[r.v]}else{S.coins+=150;msg='+150'}}
  else if(r.k=='skin'){if(!S.owned.includes(r.v)){S.owned.push(r.v);msg='🐸 '+L().skins[r.v]}else{S.coins+=300;msg='+300'}}
  else if(r.k=='coins'){S.coins+=r.v;msg='+'+r.v}
  setTimeout(()=>toast('🎁 '+FTL().gift+': '+msg),2500);hud();save()},
 /* ---- 7-day streak ---- */
 STR:[30,40,50,60,80,100,'skin'],
 streakDay(){const ls=S.ft.ls,td=new Date().toDateString();if(ls.last==td)return 0;const yd=new Date(Date.now()-864e5).toDateString();return ls.last==yd?ls.n%7+1:1},
 streakShow(force){const d=this.streakDay();if(!d&&!force)return;const l=FTL(),box=$('str-days');box.innerHTML='';const cur2=d||S.ft.ls.n;
  this.STR.forEach((r,i)=>{const e=document.createElement('div');e.className='sday'+(i+1<cur2||(!d&&i+1==cur2)?' done':'')+(d&&i+1==d?' now':'');
   e.innerHTML='<small>'+(S.lang=='ja'||S.lang=='ko'?(i+1)+l.day:S.lang=='zh'?l.day+(i+1)+'天':l.day+' '+(i+1))+'</small>'+(r=='skin'?'<b>🐸</b><small>'+l.rare+'</small>':'<b>'+r+'</b><span class="coin-ic"></span>');box.append(e)});
  setT('str-t',l.stT);setT('str-s',l.stS);const b=$('str-ok');b.textContent=d?l.claim:l.tmr;b.onclick=()=>{au();if(d)this.streakClaim(d);$('str-ov').classList.add('hide')};$('str-ov').classList.remove('hide')},
 streakClaim(d){const r=this.STR[d-1];S.ft.ls={last:new Date().toDateString(),n:d};if(r=='skin')this.give({k:'skin',v:5});else{S.coins+=r;toast('🎁 +'+r)}[0,1,2,3].forEach(j=>tone(PENT[j+2],.45,'sine',.07,0,j*.09));save();hud();this.albUI()},
 /* ---- weekly pond ---- */
 startWeekly(){au();this.weekly=1;S.zen=false;$('menu').classList.add('hide');play(true);say(fx,fy-90,'📅 '+FTL().wk,'#ffe89e')},
 onOver(){if(!this.weekly)return;const w=S.ft.wk,id=this.wkId();if(w.id!=id){w.id=id;w.best=0;w.got=0}if(sc>w.best)w.best=sc;
  if(sc>=this.wkT&&!w.got){w.got=1;w.badges=(w.badges||0)+1;S.coins+=150;earned+=150;setTimeout(()=>toast('🏅 '+FTL().badge+' +150'),600)}save()},
 /* ---- album pane (menu tab) ---- */
 albUI(){const b=$('alb');if(!b)return;const l=FTL();const tb=$('tb4');if(tb){tb.innerHTML='📖 '+(l.alb||'Album');tb.setAttribute('aria-label',l.alb||'Album')}const w=S.ft.wk,id=this.wkId(),best=w.id==id?w.best:0,got=w.id==id&&w.got;
  let h='<div class="wkc"><div><b>📅 '+l.wk+'</b><small>'+l.wkS.replace('{t}',this.wkT)+'</small><small>'+l.best+': <b>'+best+'</b> / '+this.wkT+(got?' 🏅':'')+' · '+l.badges+': '+(w.badges||0)+'</small></div><button class="play" id="wk-play">'+l.play+'</button></div>';
  const sd=this.streakDay(),n=sd?sd-1:S.ft.ls.n;h+='<div class="strk"><b>🔥 '+l.stT+'</b><small class="strn">'+Math.min(7,n)+'/7</small><div class="sdots">'+this.STR.map((r,i)=>'<i class="'+(i<n?'on':(i==n&&sd?'now':''))+'" title="'+l.day+' '+(i+1)+'">'+(r=='skin'?'🐸':(i<n?'✓':(i+1)))+'</i>').join('')+'</div></div>';
  h+='<div class="albh"><b>📖 '+l.albT+'</b> <small>'+this.found()+'/'+CRE.length+' '+l.found+'</small></div><small class="albs">'+l.albS+'</small><div class="albg">';
  CRE.forEach((c,i)=>{const o=S.ft.alb[c.id];h+='<div class="albc'+(o?' on':'')+'" title="'+l.how[i]+'">'+(o?creSvg(c.id):'<span class="q sil">'+creSvg(c.id)+'<em>🔒</em></span>')+'<small>'+(o?l.cre[i]:l.how[i])+'</small></div>'});
  h+='</div><div class="albr">'+this.ALBR.map((r,ix)=>'<span class="'+(S.ft.albR.includes(ix)?'on':'')+'">'+r.n+' → '+(r.k=='hat'?HATS[r.v].ic:r.k=='trail'?'✨':'🐸')+'</span>').join('')+'</div>';
  b.innerHTML=h;$('wk-play').onclick=()=>this.startWeekly()},
 onMenu(){this.albUI();if(st=='menu'&&!TUT.on&&(S.tut||S.best))setTimeout(()=>{if(st=='menu'&&$('set-ov').classList.contains('hide')&&$('ward-ov').classList.contains('hide')&&$('lang-ov').classList.contains('hide'))this.streakShow()},450)},
 /* ---- photo mode ---- */
 photoOpen(){if(!(st=='ready'||st=='jump'))return;au();this.photo=1;$('ph-ov').classList.remove('hide');$('hud').style.visibility='hidden';$('hint').style.visibility='hidden';$('fth').style.visibility='hidden';$('ph-img').removeAttribute('src');$('ph-img').classList.add('hide');setT('ph-save',FTL().save);setT('ph-x',FTL().close);setT('ph-tip',FTL().hold);this.capReq=1;tone(1800,.05,'sine',.05);noiseHit(.12,3000,5000,'highpass',.05,.7)},
 photoClose(){this.photo=0;$('ph-ov').classList.add('hide');$('hud').style.visibility='';$('hint').style.visibility='';$('fth').style.visibility=''},
 cap(){if(!this.capReq)return;this.capReq=0;try{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const x=c.getContext('2d');
  if(GLW.on&&GLW.cv)x.drawImage(GLW.cv,0,0,c.width,c.height);x.drawImage(cv,0,0);
  const s=c.height/720;x.font='700 '+(26*s|0)+'px Fredoka,system-ui,sans-serif';x.textAlign='right';x.lineJoin='round';x.lineWidth=6*s;x.strokeStyle='rgba(20,60,50,.55)';x.fillStyle='#fff';
  x.strokeText('Lotus Leap 🪷',c.width-18*s,c.height-18*s);x.fillText('Lotus Leap 🪷',c.width-18*s,c.height-18*s);
  const u=c.toDataURL('image/jpeg',.9),im=$('ph-img');im.src=u;im.classList.remove('hide');const a=$('ph-save');a.href=u;a.download='lotus-leap-'+Date.now()+'.jpg'}catch(e){console.warn('photo',e)}},
 /* ---- drawing ---- */
 drawWorld(){const t=this.tint;if(t[3]>.005){const c='rgba('+(t[0]|0)+','+(t[1]|0)+','+(t[2]|0)+',',q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,c+Math.min(.8,t[3]*1.35).toFixed(3)+')');q.addColorStop(.45,c+t[3].toFixed(3)+')');q.addColorStop(1,c+(t[3]*.85).toFixed(3)+')');g.fillStyle=q;g.fillRect(cam-20,-20,W+40,H+40)}
  pads.forEach((p,i)=>{if(p.x-cam<-150||p.x-cam>W+150)return;const x=p.x+p.dx,y=p.y+Math.sin(T*1.8+p.ph)*2.5;
   if(p.drift){g.save();g.strokeStyle='rgba(235,252,255,.55)';g.lineCap='round';const v=Math.cos(T*p.dsp+p.ph),dir=v>0?1:-1;for(let k=0;k<3;k++){const yy=y+p.r*.5+k*7,o=((T*40+k*23)%40)/40;g.globalAlpha=.55*(1-o)*Math.min(1,Math.abs(v)*2);g.lineWidth=2;g.beginPath();g.moveTo(x-dir*(p.r*.7+o*30),yy);g.quadraticCurveTo(x-dir*(p.r*.95+o*30),yy-3,x-dir*(p.r*1.25+o*30),yy);g.stroke()}g.restore()}
   if(p.shrink){g.save();g.setLineDash([5,6]);g.lineDashOffset=-T*12;g.strokeStyle='rgba(205,190,255,.7)';g.lineWidth=2;g.beginPath();g.ellipse(x,y,p.r0*1.02,p.r0*.44,0,0,7);g.stroke();g.restore()}
   if(p.glily&&!(i==cur&&st!='jump'))this.lotus(x+p.r*.42,y-p.r*.12,.85);
   if(p.sink&&!S.zen&&i!=cur&&p.sinkT>0){const k=1-Math.min(1,p.sinkT/(p.sinkMax||4));this.bar(x,y-p.r*.55-16,40,k,'#7ad4ff','↻')}});
  const p=pads[cur];if(p&&p.sink&&!S.zen&&st=='ready'){const k=1-Math.min(1,p.sinkT/(p.sinkMax||4)),pulse=k<.35?1+.08*Math.sin(T*18):1;this.bar(fx,fy-108*fs,62*pulse,p.sinkRise?0:k,k>.6?'#5fcf6a':k>.3?'#ffc83d':'#ff6b6b','🍂')}
  this.fish.forEach(f=>{if(f.x-cam<-60||f.x-cam>W+60)return;const q=this.fishPos(f);
   if(q.st=='warn'){const a=Math.min(1,(q.c-(f.cyc-1.75))/.4);g.save();g.globalAlpha=.35*a;g.fillStyle='#24485a';g.beginPath();g.ellipse(f.x+Math.sin(T*3)*6,WY+16,24,7,0,0,7);g.fill();g.globalAlpha=.8*a;g.fillStyle='#e8fbff';for(let b=0;b<3;b++){const bb=(T*1.6+b*.33)%1;g.beginPath();g.arc(f.x-10+b*10,WY+8-bb*16,2+b*.6,0,7);g.fill()}g.restore()}
   else if(q.st=='leap')this.drawFish(q.x,q.y,q.a,f.d)})},
 lotus(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const gl=g.createRadialGradient(0,-6,2,0,-6,26);gl.addColorStop(0,'rgba(255,230,120,.55)');gl.addColorStop(1,'rgba(255,230,120,0)');g.fillStyle=gl;g.beginPath();g.arc(0,-6,26,0,7);g.fill();
  const pc=['#ffe9a3','#ffd45a','#ffb020'];[-1.1,-.55,0,.55,1.1].forEach((a,i)=>{g.save();g.rotate(a*.9);const pg=g.createLinearGradient(0,-18,0,0);pg.addColorStop(0,'#fffbe6');pg.addColorStop(.6,pc[i%3]);pg.addColorStop(1,'#e09a1d');g.fillStyle=pg;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-7,-9,0,-19);g.quadraticCurveTo(7,-9,0,0);g.fill();g.restore()});
  g.fillStyle='#fff6c2';g.beginPath();g.arc(0,-3,3.2,0,7);g.fill();const sa=Math.max(0,Math.sin(T*4));g.globalAlpha=sa;g.fillStyle='#fff';g.beginPath();g.moveTo(10,-20);g.lineTo(11,-17);g.lineTo(14,-16);g.lineTo(11,-15);g.lineTo(10,-12);g.lineTo(9,-15);g.lineTo(6,-16);g.lineTo(9,-17);g.fill();g.restore()},
 bar(x,y,w,k,col,ic){const h=9;g.save();g.globalAlpha=.95;g.fillStyle='rgba(255,255,255,.88)';g.strokeStyle='rgba(30,60,50,.25)';g.lineWidth=2;g.beginPath();g.roundRect(x-w/2-14,y-h/2-3,w+18,h+6,9);g.fill();g.stroke();
  g.fillStyle='rgba(30,60,50,.12)';g.beginPath();g.roundRect(x-w/2+2,y-h/2,w,h,5);g.fill();if(k>0){g.fillStyle=col;g.beginPath();g.roundRect(x-w/2+2,y-h/2,Math.max(h,w*k),h,5);g.fill()}
  g.font='11px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#2f6b58';g.fillText(ic,x-w/2-6,y+.5);g.restore()},
 drawFish(x,y,a,d){g.save();g.translate(x,y);g.rotate(a);if(d<0)g.scale(1,-1);
  const bg=g.createLinearGradient(0,-14,0,14);bg.addColorStop(0,'#ff8a6b');bg.addColorStop(.6,'#ff6b6b');bg.addColorStop(1,'#ffd2c4');g.fillStyle=bg;g.beginPath();g.ellipse(0,0,22,14,0,0,7);g.fill();
  g.fillStyle='#e8505b';g.beginPath();g.moveTo(-18,0);g.lineTo(-33,-11);g.quadraticCurveTo(-28,0,-33,11);g.closePath();g.fill();g.beginPath();g.moveTo(-6,-12);g.quadraticCurveTo(2,-23,10,-12);g.fill();
  g.fillStyle='#fff';g.beginPath();g.moveTo(14,2);g.lineTo(23,-4);g.lineTo(23,7);g.closePath();g.fill();g.strokeStyle='#e8505b';g.lineWidth=1.2;g.beginPath();g.moveTo(15,1);g.lineTo(17,3);g.lineTo(19,0);g.lineTo(21,2);g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(9,-5,5.2,0,7);g.fill();g.fillStyle='#203040';g.beginPath();g.arc(10.2,-4.6,2.8,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(11,-5.8,1,0,7);g.fill();
  g.fillStyle='rgba(255,150,170,.6)';g.beginPath();g.ellipse(6,4,3.4,2,0,0,7);g.fill();g.restore();
  g.save();g.fillStyle='rgba(230,250,255,.8)';for(let i=0;i<3;i++){g.beginPath();g.arc(x-Math.cos(a)*(26+i*9),y-Math.sin(a)*(26+i*9)+4,3-i*.7,0,7);g.fill()}g.restore()},
 drawScreen(){if(this.flakes.length){g.save();g.fillStyle='#fff';this.flakes.forEach(f=>{g.globalAlpha=.85;g.beginPath();g.arc(f.x,f.y,f.s,0,7);g.fill()});g.restore()}
  const nt=Math.min(1,Math.max(0,(this.tint[3]-.25)/.2));if(nt>.02&&PHS[this.ph].star){if(!this.stars.length)for(let i=0;i<40;i++)this.stars.push({x:Math.random(),y:Math.random(),p:Math.random()*6});g.save();const mx=W*.18,my=BY*.32;const mg=g.createRadialGradient(mx,my,4,mx,my,60);mg.addColorStop(0,'rgba(255,250,220,'+(.5*nt)+')');mg.addColorStop(1,'rgba(255,250,220,0)');g.fillStyle=mg;g.fillRect(mx-60,my-60,120,120);g.globalAlpha=nt;g.fillStyle='#fffbe6';g.beginPath();g.arc(mx,my,17,0,7);g.fill();g.fillStyle='rgba(200,205,190,.5)';g.beginPath();g.arc(mx-5,my-4,4,0,7);g.arc(mx+6,my+5,3,0,7);g.fill();g.fillStyle='#fffbe6';this.stars.forEach(s=>{g.globalAlpha=nt*(.4+.5*Math.sin(T*2+s.p));g.beginPath();g.arc(s.x*W,s.y*BY*.8+6,1.3,0,7);g.fill()});g.restore()}
  if(this.leaves.length){g.save();this.leaves.forEach(l=>{g.save();g.translate(l.x,l.y);g.rotate(l.r);g.globalAlpha=.85;g.fillStyle=l.c;g.beginPath();g.moveTo(0,-6);g.quadraticCurveTo(5,0,0,6);g.quadraticCurveTo(-5,0,0,-6);g.fill();g.strokeStyle='rgba(60,90,40,.4)';g.lineWidth=1;g.beginPath();g.moveTo(0,-5);g.lineTo(0,5);g.stroke();g.restore();
   g.strokeStyle='rgba(245,252,255,.35)';g.lineWidth=1.5;g.beginPath();g.arc(l.x-Math.sign(l.v)*14,l.y,10,l.r,l.r+2.2);g.stroke()});g.restore()}},
 setPh(n){this.ph=n%PHS.length;if(wm==0){wc=PHS[this.ph].w;wt=0}},
 wdUI(wd){const v=windPx+this.push();if(Math.abs(v)>1.8){wd.classList.remove('hide');wd.textContent='🍃 '+(this.wind.t>0?(v>0?'→→':'←←'):(v>0?'→':'←'))}else wd.classList.add('hide')}};
/* markup + wiring */
document.body.insertAdjacentHTML('beforeend','<div id="fth" class="hide"></div><div id="ftb" class="hide"></div><div id="ftchip" class="hide">📅</div>'+
 '<div class="ov hide" id="str-ov" style="z-index:15"><div class="card" style="max-width:520px"><h1 id="str-t" style="font-size:26px"></h1><p id="str-s" style="margin:4px 0 10px"></p><div id="str-days"></div><button class="play" id="str-ok" style="padding:10px 32px;font-size:20px"></button></div></div>'+
 '<div id="ph-ov" class="hide"><div class="phf"></div><img id="ph-img" class="hide" alt=""><div class="phb"><a class="play" id="ph-save" href="#">Save</a><button class="play sec" id="ph-x">Close</button></div><small id="ph-tip"></small></div>');
$('bm').insertAdjacentHTML('beforebegin','<button class="rb" id="bph" aria-label="Photo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#2f6b58" d="M8.5 4.5h7l1.6 2.3H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.8a2 2 0 0 1 2-2h2.9z"/><circle cx="12" cy="13.2" r="4.3" fill="#fff"/><circle cx="12" cy="13.2" r="2.6" fill="#7ad4ff"/></svg></button>');
$('bph').onclick=e=>{e.stopPropagation();FT.photoOpen()};$('ph-x').onclick=()=>{au();FT.photoClose()};
$('ph-save').addEventListener('click',e=>{if(!$('ph-img').src||$('ph-img').classList.contains('hide'))e.preventDefault();else tone(1200,.2,'sine',.06)});
$('mtabs').insertAdjacentHTML('beforeend','<button class="tab" data-t="4" id="tb4" aria-label="Album">📖 Album</button>');$('p3').insertAdjacentHTML('afterend','<div class="pane hide" id="p4"><div id="alb"></div></div>');
$('tb4').onclick=()=>{au();setTab(4);FT.albUI()};
{const op=$('play').onclick,orr=$('restart').onclick;$('play').onclick=e=>{FT.weekly=0;op&&op(e)};$('restart').onclick=e=>{FT.weekly=0;orr&&orr(e)}}
{const om=openMenu;openMenu=function(a){om(a);FT.onMenu()}}
function mkPad(x,i){
 const make=()=>FT.pad(mkPad0(x,i),i);
 const p=MP.active?MP.withPadRandom(i,make):(()=>{const mr=Math.random;if(FT.weekly)Math.random=FT.rng;try{return make()}finally{Math.random=mr}})();
 if(MP.active){const k=MP.padK();if(k!==1){p.r*=k;if(p.r0)p.r0*=k}}
 if(MP.active&&MP.settings.hardcore){Object.assign(p,{fl:0,gold:0,shd:0,bounce:0,log:0,magnet:0,clover:0,slow:0,glily:0,drift:0,shrink:0,amp:0,sink:true,sinkT:0,sinkRise:0,sinkMax:3.5});}
 return p;
} 
function nextPadSpacing(index,initial=false){
 if(MP.active){const r=MP.padRandom(index,0x51ed270b),k=MP.gapK(),lim=k===1?1e9:maxJ()*.92;if(MP.settings.hardcore)return Math.min((178+r*42)*k,lim);
  // Wider, synchronized multiplayer gaps: less forgiving without making jumps impossible.
  return Math.min(((initial?148:150)+r*(initial?48:58))*k,lim)}
 return initial?120*(W<520?.8:1)+R()*(maxJ()*.72-100):(W<520?95:120)+R()*(maxJ()*(.55+Math.min(.27,index*.01))-100);
}


/* =====================================================================
   Lotus Leap 1v1 online room mode. Firebase handles room discovery/signaling; WebRTC carries gameplay directly.
   ===================================================================== */
// Firebase Realtime Database signaling for simple online room codes.
// Anonymous Auth is enabled in the Firebase project; gameplay still travels over WebRTC.
const LL_FIREBASE={apiKey:'AIzaSyDEWISp7WC6_aVP6KiP6GBItpGQTvozejA',databaseURL:'https://lotus-leap-multiplayer-default-rtdb.asia-southeast1.firebasedatabase.app'};
// ===== TURN relay setup (Metered Open Relay) =====
// Paste your Metered credential password between the quotes below.
const LL_TURN={username:'be595a593258d5acb7229a84',credential:'sorT4BFeBjJKlMxB'};
const LL_STUN=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}];
async function llGetIceServers(){
 if(!LL_TURN.credential||/^PASTE_/.test(LL_TURN.credential)){console.warn('[Lotus Leap WebRTC] TURN password not set; using STUN only.');return LL_STUN}
 const u=LL_TURN.username,c=LL_TURN.credential;
 const turn=[
  {urls:'turn:global.relay.metered.ca:80',username:u,credential:c},
  {urls:'turn:global.relay.metered.ca:80?transport=tcp',username:u,credential:c},
  {urls:'turn:global.relay.metered.ca:443',username:u,credential:c},
  {urls:'turns:global.relay.metered.ca:443?transport=tcp',username:u,credential:c}
 ];
 console.info('[Lotus Leap WebRTC] TURN relay configured');
 return LL_STUN.concat(turn);
}
async function llFirebaseToken(){
 if(MP.fbToken && MP.fbTokenExpiry>Date.now()+60000)return MP.fbToken;
 const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+encodeURIComponent(LL_FIREBASE.apiKey),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({returnSecureToken:true})});
 const d=await r.json();if(!r.ok)throw new Error(d.error?.message||'Firebase sign-in failed');
 MP.fbToken=d.idToken;MP.fbUid=d.localId;MP.fbTokenExpiry=Date.now()+(Number(d.expiresIn)||3600)*1000;return MP.fbToken;
}
async function llRoomRequest(code,method='GET',body){
 const token=await llFirebaseToken();const url=LL_FIREBASE.databaseURL+'/rooms/'+encodeURIComponent(code)+'.json?auth='+encodeURIComponent(token);
 const r=await fetch(url,{method,headers:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const d=await r.json().catch(()=>null);if(!r.ok)throw new Error(d?.error||('Room request failed ('+r.status+')'));return d;
}
const MP_L={
 en:{menuBtn:'👑 Play with Friend (1v1)',crowns:'Crowns',crownsTip:'Total 1v1 multiplayer wins',homeTitle:'Play with Friend',homeSub:'Online private 1v1',rulesLbl:'Rules:',rulesTxt:'The winner takes both players’ run coins and earns a Crown.',readMore:'Read more',create:'Create Room',join:'Join Room',close:'Close',back:'Back',
 rulesTitle:'How 1v1 works',rules:[
 ['Same pond for both','You and your friend hop across the same pond: the leaves, bugs, bonuses and storms are identical, and your friend’s frog is shown live on your screen.'],
 ['Lives','The host chooses 1 life (sudden death) or 2–3 lives. A frog is only out of the match when all of its lives are gone.'],
 ['How to win','When one frog falls, the other keeps hopping. The survivor wins by passing the fallen frog’s lantern 🏮 and earns both players’ run coins plus a 👑 Crown.'],
 ['If the survivor falls too','Whoever got farther wins the Crown. Both players keep only their own run coins, and the one who fell short gets no Crown. A tie is decided by score, then by who lasted longer.'],
 ['Spectating','A fallen frog stays at its fall spot with a dizzy face and a lantern. Its player watches the opponent while they are still behind the lantern.'],
 ['No stalling','Standing on any leaf (normal, golden, bubble…) for 5 seconds makes it wither smoothly. A few seconds later it sinks, so keep hopping!'],
 ['Taunts','Jump past your opponent’s live position and your frog taunts. The frog you passed turns angry. It is just for fun.'],
 ['Weather','Cyclones and tornadoes hit both players at the same moment, and the host’s weather and wind settings apply to both.'],
 ['Room and settings','The host picks the rules and the friend must tap Accept & Ready. Settings lock once accepted. After a match, both players press Rematch to play again.']],
 hostNote:'Pick the rules, then create your room. You can keep changing them until your friend accepts.',gMatch:'Match rules',gPond:'Pond',gVis:'Visibility',fLives:'Lives',fCharge:'Charge speed',fHard:'Hardcore Mode (3.5s withered leaves)',fBugs:'Bugs & bonus coins',fWeather:'Weather',fPadSize:'Pad size',fGap:'Pad distance',fGusts:'Wind gusts',fProj:'Show Projectile',fProjC:'Show Projectile Color',fOpp:'Show opponent frog',
 oLife1:'1 · sudden death',oLife2:'2 lives',oLife3:'3 lives',oSlow:'Slow',oNormal:'Normal',oFast:'Fast',wAuto:'Auto',wClear:'Clear',wRain:'Rain',wMist:'Mist',wPetals:'Petals',wStorm:'Storm',wGlow:'Glow',oBig:'Big',oSmall:'Small',oClose:'Close',oFar:'Far',oOff:'Off',oLight:'Light',oStrong:'Strong',vOn:'On',
 createOnline:'Create Online Room',copyCode:'Copy Code',hostStatus:'Create a room to get your 6-character code.',btnCreateFirst:'Create a room first',btnStart:'Start Match',btnWaitAccept:'Waiting for friend to accept…',btnWaitJoin:'Waiting for friend to join…',
 joinNote:'Enter your friend’s room code.',joinStatus:'Enter your friend’s 6-character room code.',joinErrLen:'Enter the 6-character room code.',previewTitle:'Match Settings',previewIntro:'Your friend is hosting. Check the rules, then tap <b>Accept & Ready</b>.',waitingSettings:'Waiting for host settings…',scrollHint:'⬇ Scroll to see more settings',reviewTap:'Review the settings, then tap Accept & Ready.',accept:'Accept & Ready',accepted:'✓ Accepted — waiting for host to start…',acceptedStatus:'You accepted the 1v1. Waiting for the host to start the match…',noHost:'Could not reach the host. Check your connection and try again.',
 rHard:'Hardcore',rBugs:'Bugs & coins',rProj:'Trajectory',rPadCol:'Pad colors',rOpp:'Opponent frog',lives1:'1 (sudden death)',livesN:'{n} lives',neutral:'Neutral white',visible:'Visible',hidden:'Hidden',
 resTitle:'Match complete',rematch:'Rematch',toMenu:'Return to Menu',win:'Victory! 🏆',lose:'Defeat',winOver:'You passed the fallen lantern and won! +{n} coins (both players’ run coins) and +1 👑 Crown.',winDist:'You got farther than your opponent. +{n} of your own coins and +1 👑 Crown.',loseOver:'Your opponent passed your fallen lantern and took the coins. No crown this time.',loseDist:'Your opponent went farther and earned the Crown. You keep your own {n} run coins.',
 rmReadyHost:'Your friend is ready for a rematch. Press Rematch to start.',rmReadyGuest:'Your friend wants a rematch. Press Rematch when you are ready.',rmNoConn:'The connection is no longer available. Return to the menu and create a new room.',rmWaitHost:'Waiting for your friend to request a rematch…',rmWaitGuest:'Waiting for the host to start the rematch…',
 hostGot:'Host settings received. Accept them to let the host start.',friendAccepted:'Friend accepted the settings. You can start the 1v1 match.',banAccepted:'✅ Your friend ACCEPTED the 1v1! Press Start Match when you are ready.',ntfAccepted:'✅ Friend accepted the 1v1!',banJoined:'🎮 Your friend joined the room. Waiting for them to accept your settings…',ntfJoined:'🎮 Friend joined your room',banLeft:'Your friend left the room.',connClosed:'Connection to your friend closed.',connected:'Connected to your friend.',dcError:'Data channel error. Check the browser console (F12).',
 roomCreated:'Room created! Share code {code} with your friend. Waiting for them to join…',friendFound:'Friend found! Connecting…',roomErr:'Room connection error: {e}',createFail:'Could not create room: {e}',joining:'Joining room {code}… Connecting to host.',joinFail:'Could not join room: {e}',codeCopied:'Room code copied.',copyManual:'Select and copy the room code manually.',
 errReserve:'Could not reserve a room code. Please try again.',errNoRoom:'Room not found or it is no longer available. Check the code.',errOwn:'You cannot join your own room from the same session.',errRtc:'WebRTC is not available in this browser.',connFail:'Connection failed (ICE: {ice}; candidates host {h}, srflx {s}, relay {r}). Open the browser console (F12) for diagnostics.',iceDisc:'ICE temporarily disconnected; attempting to recover…',peerDisc:'Peer connection temporarily disconnected; attempting to recover…',netOk:'Network connected; opening gameplay channel…',
 started1:'Match started! If a frog falls, the other must pass its lantern to win.',startedN:'Match started! {n} lives each. A frog is out when it loses all of them.',oppFell:'Your opponent fell!',youFell:'You fell! 👀 Spectating. Your opponent must pass your lantern to win.',withering:'🍂 Leaf is withering!',
 vsConn:'VS · Connecting…',pts:'pts',fallen:'fallen',spectating:'👀 Spectating (they must pass your 🏮)',passLantern:'🏮 pass their lantern to win',youFellLbl:'YOU FELL',vsFellLbl:'VS FELL'},
 hi:{menuBtn:'👑 दोस्त के साथ खेलें (1v1)',crowns:'ताज',crownsTip:'कुल 1v1 मल्टीप्लेयर जीत',homeTitle:'दोस्त के साथ खेलें',homeSub:'ऑनलाइन प्राइवेट 1v1',rulesLbl:'नियम:',rulesTxt:'विजेता दोनों खिलाड़ियों के सिक्के लेता है और एक ताज जीतता है।',readMore:'और पढ़ें',create:'रूम बनाएँ',join:'रूम में जुड़ें',close:'बंद करें',back:'वापस',
 rulesTitle:'1v1 कैसे काम करता है',rules:[
 ['दोनों के लिए एक ही तालाब','आप और आपका दोस्त एक ही तालाब पर कूदते हैं: पत्ते, कीड़े, बोनस और तूफ़ान बिल्कुल एक जैसे होते हैं, और दोस्त का मेंढक आपकी स्क्रीन पर लाइव दिखता है।'],
 ['जीवन','होस्ट 1 जीवन (अचानक मौत) या 2–3 जीवन चुनता है। मेंढक तभी बाहर होता है जब उसके सारे जीवन ख़त्म हो जाएँ।'],
 ['कैसे जीतें','जब एक मेंढक गिर जाता है, दूसरा खेलता रहता है। बचा हुआ मेंढक गिरे हुए मेंढक की लालटेन 🏮 को पार करके जीतता है और दोनों के सिक्के व एक 👑 ताज पाता है।'],
 ['अगर बचा हुआ भी गिर जाए','जो ज़्यादा दूर पहुँचा वह ताज जीतता है। दोनों सिर्फ़ अपने सिक्के रखते हैं, और कम दूर गिरने वाले को ताज नहीं मिलता। बराबरी पर स्कोर, फिर जो ज़्यादा देर टिका वह जीतता है।'],
 ['दर्शक मोड','गिरा हुआ मेंढक अपनी जगह पर चक्कर खाए चेहरे और लालटेन के साथ रहता है। उसका खिलाड़ी विरोधी को तब तक देखता है जब तक वह लालटेन के पीछे है।'],
 ['रुकना मना है','किसी भी पत्ते (साधारण, सुनहरा, बबल…) पर 5 सेकंड खड़े रहने से वह धीरे-धीरे सूख जाता है। कुछ सेकंड बाद वह डूब जाता है, इसलिए कूदते रहो!'],
 ['चिढ़ाना','विरोधी की लाइव जगह से आगे कूदो तो आपका मेंढक चिढ़ाता है और पीछे रह गया मेंढक ग़ुस्से में आ जाता है। यह बस मज़े के लिए है।'],
 ['मौसम','चक्रवात और बवंडर दोनों खिलाड़ियों पर एक ही समय आते हैं, और होस्ट की मौसम व हवा की सेटिंग दोनों पर लागू होती है।'],
 ['रूम और सेटिंग्स','होस्ट नियम चुनता है और दोस्त को "स्वीकार करें और तैयार" दबाना होता है। स्वीकार होने पर सेटिंग्स लॉक हो जाती हैं। मैच के बाद दोबारा खेलने के लिए दोनों रीमैच दबाते हैं।']],
 hostNote:'नियम चुनें, फिर अपना रूम बनाएँ। दोस्त के स्वीकार करने तक आप उन्हें बदल सकते हैं।',gMatch:'मैच के नियम',gPond:'तालाब',gVis:'दृश्यता',fLives:'जीवन',fCharge:'चार्ज की गति',fHard:'हार्डकोर मोड (3.5 सेकंड में सूखे पत्ते)',fBugs:'कीड़े और बोनस सिक्के',fWeather:'मौसम',fPadSize:'पत्ते का आकार',fGap:'पत्तों की दूरी',fGusts:'हवा के झोंके',fProj:'प्रक्षेप पथ दिखाएँ',fProjC:'प्रक्षेप पथ का रंग दिखाएँ',fOpp:'विरोधी मेंढक दिखाएँ',
 oLife1:'1 · अचानक मौत',oLife2:'2 जीवन',oLife3:'3 जीवन',oSlow:'धीमी',oNormal:'सामान्य',oFast:'तेज़',wAuto:'ऑटो',wClear:'साफ़',wRain:'बारिश',wMist:'धुंध',wPetals:'पंखुड़ियाँ',wStorm:'तूफ़ान',wGlow:'चमक',oBig:'बड़ा',oSmall:'छोटा',oClose:'पास',oFar:'दूर',oOff:'बंद',oLight:'हल्का',oStrong:'तेज़',vOn:'चालू',
 createOnline:'ऑनलाइन रूम बनाएँ',copyCode:'कोड कॉपी करें',hostStatus:'6 अक्षर का कोड पाने के लिए रूम बनाएँ।',btnCreateFirst:'पहले रूम बनाएँ',btnStart:'मैच शुरू करें',btnWaitAccept:'दोस्त के स्वीकार करने की प्रतीक्षा…',btnWaitJoin:'दोस्त के जुड़ने की प्रतीक्षा…',
 joinNote:'अपने दोस्त का रूम कोड डालें।',joinStatus:'अपने दोस्त का 6 अक्षर का रूम कोड डालें।',joinErrLen:'6 अक्षर का रूम कोड डालें।',previewTitle:'मैच सेटिंग्स',previewIntro:'आपका दोस्त होस्ट कर रहा है। नियम देखें, फिर <b>स्वीकार करें और तैयार</b> दबाएँ।',waitingSettings:'होस्ट की सेटिंग्स की प्रतीक्षा…',scrollHint:'⬇ और सेटिंग्स देखने के लिए स्क्रॉल करें',reviewTap:'सेटिंग्स देखें, फिर "स्वीकार करें और तैयार" दबाएँ।',accept:'स्वीकार करें और तैयार',accepted:'✓ स्वीकार किया — होस्ट के शुरू करने की प्रतीक्षा…',acceptedStatus:'आपने 1v1 स्वीकार कर लिया। होस्ट के मैच शुरू करने की प्रतीक्षा है…',noHost:'होस्ट से संपर्क नहीं हो सका। कनेक्शन जाँचकर फिर कोशिश करें।',
 rHard:'हार्डकोर',rBugs:'कीड़े और सिक्के',rProj:'प्रक्षेप पथ',rPadCol:'पत्तों के रंग',rOpp:'विरोधी मेंढक',lives1:'1 (अचानक मौत)',livesN:'{n} जीवन',neutral:'सादा सफ़ेद',visible:'दिखेगा',hidden:'छिपा',
 resTitle:'मैच पूरा हुआ',rematch:'रीमैच',toMenu:'मेन्यू पर लौटें',win:'जीत! 🏆',lose:'हार',winOver:'आपने गिरे हुए मेंढक की लालटेन पार की और जीत गए! +{n} सिक्के (दोनों खिलाड़ियों के सिक्के) और +1 👑 ताज।',winDist:'आप विरोधी से ज़्यादा दूर पहुँचे। अपने +{n} सिक्के और +1 👑 ताज।',loseOver:'विरोधी ने आपकी लालटेन पार कर ली और सिक्के ले गया। इस बार ताज नहीं।',loseDist:'विरोधी ज़्यादा दूर गया और ताज जीत गया। आप अपने {n} सिक्के रखते हैं।',
 rmReadyHost:'आपका दोस्त रीमैच के लिए तैयार है। शुरू करने के लिए रीमैच दबाएँ।',rmReadyGuest:'आपका दोस्त रीमैच चाहता है। तैयार हों तो रीमैच दबाएँ।',rmNoConn:'कनेक्शन उपलब्ध नहीं है। मेन्यू पर लौटकर नया रूम बनाएँ।',rmWaitHost:'दोस्त के रीमैच माँगने की प्रतीक्षा…',rmWaitGuest:'होस्ट के रीमैच शुरू करने की प्रतीक्षा…',
 hostGot:'होस्ट की सेटिंग्स मिल गईं। होस्ट के शुरू करने के लिए उन्हें स्वीकार करें।',friendAccepted:'दोस्त ने सेटिंग्स स्वीकार कर लीं। अब आप 1v1 मैच शुरू कर सकते हैं।',banAccepted:'✅ आपके दोस्त ने 1v1 स्वीकार कर लिया! तैयार हों तो मैच शुरू करें दबाएँ।',ntfAccepted:'✅ दोस्त ने 1v1 स्वीकार किया!',banJoined:'🎮 आपका दोस्त रूम में आ गया। आपकी सेटिंग्स स्वीकार करने की प्रतीक्षा…',ntfJoined:'🎮 दोस्त आपके रूम में आया',banLeft:'आपका दोस्त रूम छोड़कर चला गया।',connClosed:'दोस्त से कनेक्शन बंद हो गया।',connected:'दोस्त से जुड़ गए।',dcError:'डेटा चैनल में त्रुटि। ब्राउज़र कंसोल (F12) देखें।',
 roomCreated:'रूम बन गया! कोड {code} अपने दोस्त को भेजें। उनके जुड़ने की प्रतीक्षा…',friendFound:'दोस्त मिल गया! कनेक्ट हो रहा है…',roomErr:'रूम कनेक्शन त्रुटि: {e}',createFail:'रूम नहीं बन सका: {e}',joining:'रूम {code} में जुड़ रहे हैं… होस्ट से कनेक्ट हो रहा है।',joinFail:'रूम में नहीं जुड़ सके: {e}',codeCopied:'रूम कोड कॉपी हो गया।',copyManual:'रूम कोड को हाथ से चुनकर कॉपी करें।',
 errReserve:'रूम कोड सुरक्षित नहीं हो सका। कृपया फिर कोशिश करें।',errNoRoom:'रूम नहीं मिला या अब उपलब्ध नहीं है। कोड जाँचें।',errOwn:'आप उसी सेशन से अपने ही रूम में नहीं जुड़ सकते।',errRtc:'इस ब्राउज़र में WebRTC उपलब्ध नहीं है।',connFail:'कनेक्शन विफल (ICE: {ice}; उम्मीदवार host {h}, srflx {s}, relay {r})। जाँच के लिए ब्राउज़र कंसोल (F12) खोलें।',iceDisc:'ICE अस्थायी रूप से कटा; दोबारा जुड़ने की कोशिश…',peerDisc:'पीयर कनेक्शन अस्थायी रूप से कटा; दोबारा जुड़ने की कोशिश…',netOk:'नेटवर्क जुड़ गया; गेम चैनल खुल रहा है…',
 started1:'मैच शुरू! अगर एक मेंढक गिरे, तो दूसरे को जीतने के लिए उसकी लालटेन पार करनी होगी।',startedN:'मैच शुरू! हर किसी के पास {n} जीवन हैं। सारे जीवन ख़त्म होने पर मेंढक बाहर।',oppFell:'आपका विरोधी गिर गया!',youFell:'आप गिर गए! 👀 अब देखें। जीतने के लिए विरोधी को आपकी लालटेन पार करनी होगी।',withering:'🍂 पत्ता सूख रहा है!',
 vsConn:'VS · कनेक्ट हो रहा है…',pts:'अंक',fallen:'गिर गया',spectating:'👀 देख रहे हैं (उसे आपकी 🏮 पार करनी है)',passLantern:'🏮 जीतने के लिए उसकी लालटेन पार करें',youFellLbl:'आप यहाँ गिरे',vsFellLbl:'विरोधी यहाँ गिरा'},
 es:{menuBtn:'👑 Jugar con un amigo (1v1)',crowns:'Coronas',crownsTip:'Victorias totales en 1v1',homeTitle:'Jugar con un amigo',homeSub:'1v1 privado en línea',rulesLbl:'Reglas:',rulesTxt:'El ganador se lleva las monedas de ambos jugadores y gana una corona.',readMore:'Leer más',create:'Crear sala',join:'Unirse a sala',close:'Cerrar',back:'Atrás',
 rulesTitle:'Cómo funciona el 1v1',rules:[
 ['El mismo estanque para los dos','Tú y tu amigo saltáis por el mismo estanque: las hojas, los bichos, los bonus y las tormentas son idénticos, y la rana de tu amigo se ve en directo en tu pantalla.'],
 ['Vidas','El anfitrión elige 1 vida (muerte súbita) o 2–3 vidas. Una rana solo queda fuera cuando pierde todas sus vidas.'],
 ['Cómo ganar','Cuando una rana cae, la otra sigue saltando. La superviviente gana si pasa la linterna 🏮 de la rana caída y se lleva las monedas de ambos más una 👑 corona.'],
 ['Si la superviviente también cae','Gana la corona quien llegó más lejos. Cada jugador conserva solo sus monedas y quien quedó más corto no recibe corona. El empate se decide por puntuación y luego por quién aguantó más.'],
 ['Modo espectador','La rana caída se queda en su punto de caída con cara de mareo y una linterna. Su jugador mira al rival mientras siga detrás de la linterna.'],
 ['Prohibido quedarse quieto','Estar 5 segundos sobre cualquier hoja (normal, dorada, burbuja…) la marchita poco a poco. Unos segundos después se hunde, ¡así que sigue saltando!'],
 ['Burlas','Si saltas más allá de la posición en vivo de tu rival, tu rana se burla y la rana adelantada se pone furiosa. Es solo por diversión.'],
 ['Clima','Los ciclones y tornados golpean a ambos jugadores a la vez, y los ajustes de clima y viento del anfitrión valen para los dos.'],
 ['Sala y ajustes','El anfitrión elige las reglas y el amigo debe pulsar Aceptar y listo. Los ajustes se bloquean al aceptar. Tras la partida, ambos pulsan Revancha para jugar de nuevo.']],
 hostNote:'Elige las reglas y crea tu sala. Puedes cambiarlas hasta que tu amigo acepte.',gMatch:'Reglas de la partida',gPond:'Estanque',gVis:'Visibilidad',fLives:'Vidas',fCharge:'Velocidad de carga',fHard:'Modo Hardcore (hojas marchitas en 3,5 s)',fBugs:'Bichos y monedas extra',fWeather:'Clima',fPadSize:'Tamaño de hojas',fGap:'Distancia entre hojas',fGusts:'Ráfagas de viento',fProj:'Mostrar trayectoria',fProjC:'Mostrar color de la trayectoria',fOpp:'Mostrar rana rival',
 oLife1:'1 · muerte súbita',oLife2:'2 vidas',oLife3:'3 vidas',oSlow:'Lenta',oNormal:'Normal',oFast:'Rápida',wAuto:'Auto',wClear:'Despejado',wRain:'Lluvia',wMist:'Niebla',wPetals:'Pétalos',wStorm:'Tormenta',wGlow:'Brillo',oBig:'Grande',oSmall:'Pequeña',oClose:'Cerca',oFar:'Lejos',oOff:'No',oLight:'Suave',oStrong:'Fuerte',vOn:'Sí',
 createOnline:'Crear sala en línea',copyCode:'Copiar código',hostStatus:'Crea una sala para obtener tu código de 6 caracteres.',btnCreateFirst:'Crea una sala primero',btnStart:'Empezar partida',btnWaitAccept:'Esperando que el amigo acepte…',btnWaitJoin:'Esperando que el amigo se una…',
 joinNote:'Escribe el código de sala de tu amigo.',joinStatus:'Escribe el código de sala de 6 caracteres de tu amigo.',joinErrLen:'Escribe el código de sala de 6 caracteres.',previewTitle:'Ajustes de la partida',previewIntro:'Tu amigo es el anfitrión. Revisa las reglas y pulsa <b>Aceptar y listo</b>.',waitingSettings:'Esperando los ajustes del anfitrión…',scrollHint:'⬇ Desliza para ver más ajustes',reviewTap:'Revisa los ajustes y pulsa Aceptar y listo.',accept:'Aceptar y listo',accepted:'✓ Aceptado — esperando que el anfitrión empiece…',acceptedStatus:'Has aceptado el 1v1. Esperando a que el anfitrión empiece la partida…',noHost:'No se pudo contactar con el anfitrión. Revisa tu conexión e inténtalo de nuevo.',
 rHard:'Hardcore',rBugs:'Bichos y monedas',rProj:'Trayectoria',rPadCol:'Colores de hojas',rOpp:'Rana rival',lives1:'1 (muerte súbita)',livesN:'{n} vidas',neutral:'Blanco neutro',visible:'Visible',hidden:'Oculta',
 resTitle:'Partida terminada',rematch:'Revancha',toMenu:'Volver al menú',win:'¡Victoria! 🏆',lose:'Derrota',winOver:'¡Pasaste la linterna de la rana caída y ganaste! +{n} monedas (las de ambos jugadores) y +1 👑 corona.',winDist:'Llegaste más lejos que tu rival. +{n} de tus propias monedas y +1 👑 corona.',loseOver:'Tu rival pasó tu linterna y se llevó las monedas. Esta vez sin corona.',loseDist:'Tu rival llegó más lejos y ganó la corona. Conservas tus {n} monedas.',
 rmReadyHost:'Tu amigo está listo para la revancha. Pulsa Revancha para empezar.',rmReadyGuest:'Tu amigo quiere revancha. Pulsa Revancha cuando estés listo.',rmNoConn:'La conexión ya no está disponible. Vuelve al menú y crea una sala nueva.',rmWaitHost:'Esperando que tu amigo pida la revancha…',rmWaitGuest:'Esperando que el anfitrión empiece la revancha…',
 hostGot:'Ajustes del anfitrión recibidos. Acéptalos para que pueda empezar.',friendAccepted:'Tu amigo aceptó los ajustes. Ya puedes empezar el 1v1.',banAccepted:'✅ ¡Tu amigo ACEPTÓ el 1v1! Pulsa Empezar partida cuando quieras.',ntfAccepted:'✅ ¡Tu amigo aceptó el 1v1!',banJoined:'🎮 Tu amigo se unió a la sala. Esperando que acepte tus ajustes…',ntfJoined:'🎮 Un amigo se unió a tu sala',banLeft:'Tu amigo salió de la sala.',connClosed:'Se cerró la conexión con tu amigo.',connected:'Conectado con tu amigo.',dcError:'Error en el canal de datos. Mira la consola del navegador (F12).',
 roomCreated:'¡Sala creada! Comparte el código {code} con tu amigo. Esperando que se una…',friendFound:'¡Amigo encontrado! Conectando…',roomErr:'Error de conexión con la sala: {e}',createFail:'No se pudo crear la sala: {e}',joining:'Uniéndote a la sala {code}… Conectando con el anfitrión.',joinFail:'No se pudo unir a la sala: {e}',codeCopied:'Código de sala copiado.',copyManual:'Selecciona y copia el código de sala a mano.',
 errReserve:'No se pudo reservar un código de sala. Inténtalo de nuevo.',errNoRoom:'Sala no encontrada o ya no disponible. Revisa el código.',errOwn:'No puedes unirte a tu propia sala desde la misma sesión.',errRtc:'WebRTC no está disponible en este navegador.',connFail:'Falló la conexión (ICE: {ice}; candidatos host {h}, srflx {s}, relay {r}). Abre la consola del navegador (F12) para ver el diagnóstico.',iceDisc:'ICE desconectado temporalmente; intentando recuperar…',peerDisc:'Conexión entre jugadores interrumpida temporalmente; intentando recuperar…',netOk:'Red conectada; abriendo el canal de juego…',
 started1:'¡Partida iniciada! Si una rana cae, la otra debe pasar su linterna para ganar.',startedN:'¡Partida iniciada! {n} vidas cada uno. Una rana queda fuera al perderlas todas.',oppFell:'¡Tu rival cayó!',youFell:'¡Caíste! 👀 Modo espectador. Tu rival debe pasar tu linterna para ganar.',withering:'🍂 ¡La hoja se marchita!',
 vsConn:'VS · Conectando…',pts:'pts',fallen:'caída',spectating:'👀 Espectador (debe pasar tu 🏮)',passLantern:'🏮 pasa su linterna para ganar',youFellLbl:'CAÍSTE AQUÍ',vsFellLbl:'RIVAL CAYÓ AQUÍ'},
 fr:{menuBtn:'👑 Jouer avec un ami (1v1)',crowns:'Couronnes',crownsTip:'Total des victoires 1v1',homeTitle:'Jouer avec un ami',homeSub:'1v1 privé en ligne',rulesLbl:'Règles :',rulesTxt:'Le vainqueur remporte les pièces des deux joueurs et gagne une couronne.',readMore:'En savoir plus',create:'Créer un salon',join:'Rejoindre un salon',close:'Fermer',back:'Retour',
 rulesTitle:'Comment fonctionne le 1v1',rules:[
 ['Le même étang pour les deux','Ton ami et toi sautez sur le même étang : feuilles, insectes, bonus et tempêtes sont identiques, et la grenouille de ton ami s’affiche en direct sur ton écran.'],
 ['Vies','L’hôte choisit 1 vie (mort subite) ou 2 à 3 vies. Une grenouille n’est éliminée que lorsqu’elle a perdu toutes ses vies.'],
 ['Comment gagner','Quand une grenouille tombe, l’autre continue de sauter. La survivante gagne en dépassant la lanterne 🏮 de la grenouille tombée et remporte les pièces des deux joueurs plus une 👑 couronne.'],
 ['Si la survivante tombe aussi','Celui qui est allé le plus loin gagne la couronne. Chacun garde uniquement ses propres pièces et celui qui est tombé plus tôt n’a pas de couronne. Une égalité se joue au score, puis à celui qui a tenu le plus longtemps.'],
 ['Mode spectateur','La grenouille tombée reste à l’endroit de sa chute, l’air étourdi, avec une lanterne. Son joueur regarde l’adversaire tant qu’il est derrière la lanterne.'],
 ['Pas de blocage','Rester 5 secondes sur une feuille (normale, dorée, bulle…) la fait faner doucement. Quelques secondes plus tard elle coule, alors continue de sauter !'],
 ['Provocations','Si tu dépasses la position en direct de ton adversaire, ta grenouille le nargue et celle que tu as dépassée devient furieuse. C’est juste pour rire.'],
 ['Météo','Les cyclones et les tornades frappent les deux joueurs au même instant, et les réglages de météo et de vent de l’hôte valent pour les deux.'],
 ['Salon et réglages','L’hôte choisit les règles et l’ami doit appuyer sur Accepter et prêt. Les réglages sont verrouillés après acceptation. Après la partie, les deux joueurs appuient sur Revanche pour rejouer.']],
 hostNote:'Choisis les règles puis crée ton salon. Tu peux les modifier jusqu’à ce que ton ami accepte.',gMatch:'Règles de la partie',gPond:'Étang',gVis:'Visibilité',fLives:'Vies',fCharge:'Vitesse de charge',fHard:'Mode Hardcore (feuilles fanées en 3,5 s)',fBugs:'Insectes et pièces bonus',fWeather:'Météo',fPadSize:'Taille des feuilles',fGap:'Distance entre feuilles',fGusts:'Rafales de vent',fProj:'Afficher la trajectoire',fProjC:'Afficher la couleur de la trajectoire',fOpp:'Afficher la grenouille adverse',
 oLife1:'1 · mort subite',oLife2:'2 vies',oLife3:'3 vies',oSlow:'Lente',oNormal:'Normale',oFast:'Rapide',wAuto:'Auto',wClear:'Dégagé',wRain:'Pluie',wMist:'Brume',wPetals:'Pétales',wStorm:'Orage',wGlow:'Lueur',oBig:'Grandes',oSmall:'Petites',oClose:'Proche',oFar:'Loin',oOff:'Non',oLight:'Légères',oStrong:'Fortes',vOn:'Oui',
 createOnline:'Créer un salon en ligne',copyCode:'Copier le code',hostStatus:'Crée un salon pour obtenir ton code à 6 caractères.',btnCreateFirst:'Crée d’abord un salon',btnStart:'Lancer la partie',btnWaitAccept:'En attente de l’acceptation de l’ami…',btnWaitJoin:'En attente de l’ami…',
 joinNote:'Saisis le code du salon de ton ami.',joinStatus:'Saisis le code à 6 caractères du salon de ton ami.',joinErrLen:'Saisis le code du salon à 6 caractères.',previewTitle:'Réglages de la partie',previewIntro:'Ton ami est l’hôte. Vérifie les règles, puis appuie sur <b>Accepter et prêt</b>.',waitingSettings:'En attente des réglages de l’hôte…',scrollHint:'⬇ Fais défiler pour voir plus de réglages',reviewTap:'Vérifie les réglages, puis appuie sur Accepter et prêt.',accept:'Accepter et prêt',accepted:'✓ Accepté — en attente du lancement par l’hôte…',acceptedStatus:'Tu as accepté le 1v1. En attente du lancement par l’hôte…',noHost:'Impossible de joindre l’hôte. Vérifie ta connexion et réessaie.',
 rHard:'Hardcore',rBugs:'Insectes et pièces',rProj:'Trajectoire',rPadCol:'Couleurs des feuilles',rOpp:'Grenouille adverse',lives1:'1 (mort subite)',livesN:'{n} vies',neutral:'Blanc neutre',visible:'Visible',hidden:'Masquée',
 resTitle:'Partie terminée',rematch:'Revanche',toMenu:'Retour au menu',win:'Victoire ! 🏆',lose:'Défaite',winOver:'Tu as dépassé la lanterne de la grenouille tombée et gagné ! +{n} pièces (celles des deux joueurs) et +1 👑 couronne.',winDist:'Tu es allé plus loin que ton adversaire. +{n} de tes propres pièces et +1 👑 couronne.',loseOver:'Ton adversaire a dépassé ta lanterne et pris les pièces. Pas de couronne cette fois.',loseDist:'Ton adversaire est allé plus loin et gagne la couronne. Tu gardes tes {n} pièces.',
 rmReadyHost:'Ton ami est prêt pour une revanche. Appuie sur Revanche pour commencer.',rmReadyGuest:'Ton ami veut une revanche. Appuie sur Revanche quand tu es prêt.',rmNoConn:'La connexion n’est plus disponible. Retourne au menu et crée un nouveau salon.',rmWaitHost:'En attente de la demande de revanche de ton ami…',rmWaitGuest:'En attente du lancement de la revanche par l’hôte…',
 hostGot:'Réglages de l’hôte reçus. Accepte-les pour qu’il puisse lancer la partie.',friendAccepted:'Ton ami a accepté les réglages. Tu peux lancer le 1v1.',banAccepted:'✅ Ton ami a ACCEPTÉ le 1v1 ! Appuie sur Lancer la partie quand tu veux.',ntfAccepted:'✅ Ton ami a accepté le 1v1 !',banJoined:'🎮 Ton ami a rejoint le salon. En attente de l’acceptation de tes réglages…',ntfJoined:'🎮 Un ami a rejoint ton salon',banLeft:'Ton ami a quitté le salon.',connClosed:'La connexion avec ton ami est fermée.',connected:'Connecté à ton ami.',dcError:'Erreur du canal de données. Consulte la console du navigateur (F12).',
 roomCreated:'Salon créé ! Partage le code {code} avec ton ami. En attente de son arrivée…',friendFound:'Ami trouvé ! Connexion…',roomErr:'Erreur de connexion au salon : {e}',createFail:'Impossible de créer le salon : {e}',joining:'Connexion au salon {code}… Liaison avec l’hôte.',joinFail:'Impossible de rejoindre le salon : {e}',codeCopied:'Code du salon copié.',copyManual:'Sélectionne et copie le code du salon manuellement.',
 errReserve:'Impossible de réserver un code de salon. Réessaie.',errNoRoom:'Salon introuvable ou plus disponible. Vérifie le code.',errOwn:'Tu ne peux pas rejoindre ton propre salon depuis la même session.',errRtc:'WebRTC n’est pas disponible dans ce navigateur.',connFail:'Échec de la connexion (ICE : {ice} ; candidats host {h}, srflx {s}, relay {r}). Ouvre la console du navigateur (F12) pour le diagnostic.',iceDisc:'ICE temporairement déconnecté ; tentative de reconnexion…',peerDisc:'Connexion entre joueurs temporairement interrompue ; tentative de reconnexion…',netOk:'Réseau connecté ; ouverture du canal de jeu…',
 started1:'Partie lancée ! Si une grenouille tombe, l’autre doit dépasser sa lanterne pour gagner.',startedN:'Partie lancée ! {n} vies chacun. Une grenouille est éliminée quand elle les perd toutes.',oppFell:'Ton adversaire est tombé !',youFell:'Tu es tombé ! 👀 Mode spectateur. Ton adversaire doit dépasser ta lanterne pour gagner.',withering:'🍂 La feuille se fane !',
 vsConn:'VS · Connexion…',pts:'pts',fallen:'tombée',spectating:'👀 Spectateur (il doit dépasser ta 🏮)',passLantern:'🏮 dépasse sa lanterne pour gagner',youFellLbl:'TU ES TOMBÉ ICI',vsFellLbl:'CHUTE ADVERSE'},
 ja:{menuBtn:'👑 友だちと遊ぶ (1v1)',crowns:'王冠',crownsTip:'1v1 マルチプレイの通算勝利数',homeTitle:'友だちと遊ぶ',homeSub:'オンライン・プライベート1v1',rulesLbl:'ルール：',rulesTxt:'勝者は二人のコインをすべて獲得し、王冠を手に入れます。',readMore:'詳しく見る',create:'ルームを作る',join:'ルームに参加',close:'閉じる',back:'戻る',
 rulesTitle:'1v1 のルール',rules:[
 ['同じ池で勝負','あなたと友だちは同じ池を跳びます。葉っぱ、虫、ボーナス、嵐はすべて同じで、友だちのカエルがリアルタイムで画面に表示されます。'],
 ['ライフ','ホストが1ライフ（一発勝負）か2〜3ライフを選びます。カエルはすべてのライフを失った時だけ脱落します。'],
 ['勝ち方','片方のカエルが落ちても、もう片方は跳び続けます。生き残ったカエルは、落ちたカエルのランタン🏮を追い越すと勝ちで、二人のコインと👑王冠を獲得します。'],
 ['生き残った側も落ちたら','より遠くまで進んだ方が王冠を獲得します。コインはそれぞれ自分の分だけ受け取り、手前で落ちた方に王冠はありません。同点ならスコア、次に長く生き残った方が勝ちです。'],
 ['観戦','落ちたカエルは目を回した顔でその場所に残り、ランタンが灯ります。そのプレイヤーは、相手がまだランタンの手前にいる間、相手を観戦します。'],
 ['止まるのは禁止','どの葉っぱ（通常・金・バブルなど）でも5秒立ち止まると、ゆっくり枯れていきます。数秒後には沈むので、跳び続けましょう！'],
 ['挑発','相手のリアルタイムの位置を追い越すと、あなたのカエルが挑発します。追い越されたカエルは怒り顔になります。お遊び要素です。'],
 ['天気','サイクロンと竜巻は二人に同時に発生し、ホストの天気と風の設定が両方に適用されます。'],
 ['ルームと設定','ホストがルールを選び、友だちは「承認して準備完了」を押します。承認後は設定が固定されます。試合後は二人とも「再戦」を押すともう一度遊べます。']],
 hostNote:'ルールを選んでルームを作りましょう。友だちが承認するまで変更できます。',gMatch:'試合ルール',gPond:'池',gVis:'表示',fLives:'ライフ',fCharge:'チャージ速度',fHard:'ハードコアモード（3.5秒で枯れる葉）',fBugs:'虫とボーナスコイン',fWeather:'天気',fPadSize:'葉のサイズ',fGap:'葉の間隔',fGusts:'突風',fProj:'軌道を表示',fProjC:'軌道の色を表示',fOpp:'相手のカエルを表示',
 oLife1:'1・一発勝負',oLife2:'2ライフ',oLife3:'3ライフ',oSlow:'遅い',oNormal:'ふつう',oFast:'速い',wAuto:'自動',wClear:'晴れ',wRain:'雨',wMist:'霧',wPetals:'花びら',wStorm:'嵐',wGlow:'きらめき',oBig:'大きい',oSmall:'小さい',oClose:'近い',oFar:'遠い',oOff:'オフ',oLight:'弱い',oStrong:'強い',vOn:'オン',
 createOnline:'オンラインルームを作る',copyCode:'コードをコピー',hostStatus:'ルームを作ると6文字のコードが表示されます。',btnCreateFirst:'まずルームを作ってください',btnStart:'試合開始',btnWaitAccept:'友だちの承認を待っています…',btnWaitJoin:'友だちの参加を待っています…',
 joinNote:'友だちのルームコードを入力してください。',joinStatus:'友だちの6文字のルームコードを入力してください。',joinErrLen:'6文字のルームコードを入力してください。',previewTitle:'試合設定',previewIntro:'友だちがホストです。ルールを確認して<b>承認して準備完了</b>を押してください。',waitingSettings:'ホストの設定を待っています…',scrollHint:'⬇ スクロールして他の設定を見る',reviewTap:'設定を確認して「承認して準備完了」を押してください。',accept:'承認して準備完了',accepted:'✓ 承認済み — ホストの開始を待っています…',acceptedStatus:'1v1を承認しました。ホストが開始するまでお待ちください…',noHost:'ホストに接続できません。通信環境を確認してもう一度お試しください。',
 rHard:'ハードコア',rBugs:'虫とコイン',rProj:'軌道',rPadCol:'葉の色',rOpp:'相手のカエル',lives1:'1（一発勝負）',livesN:'{n}ライフ',neutral:'ニュートラル白',visible:'表示',hidden:'非表示',
 resTitle:'試合終了',rematch:'再戦',toMenu:'メニューに戻る',win:'勝利！🏆',lose:'敗北',winOver:'落ちたカエルのランタンを追い越して勝利！ +{n}コイン（二人分）と +1 👑王冠。',winDist:'相手より遠くまで進みました。自分のコイン +{n} と +1 👑王冠。',loseOver:'相手があなたのランタンを追い越し、コインを持っていきました。今回は王冠なし。',loseDist:'相手の方が遠くまで進み、王冠を獲得しました。あなたは自分の{n}コインを受け取ります。',
 rmReadyHost:'友だちは再戦の準備ができています。「再戦」を押して開始しましょう。',rmReadyGuest:'友だちが再戦したがっています。準備ができたら「再戦」を押してください。',rmNoConn:'接続が切れました。メニューに戻って新しいルームを作ってください。',rmWaitHost:'友だちの再戦リクエストを待っています…',rmWaitGuest:'ホストの再戦開始を待っています…',
 hostGot:'ホストの設定を受信しました。承認するとホストが開始できます。',friendAccepted:'友だちが設定を承認しました。1v1を開始できます。',banAccepted:'✅ 友だちが1v1を承認しました！準備ができたら試合開始を押してください。',ntfAccepted:'✅ 友だちが1v1を承認しました！',banJoined:'🎮 友だちがルームに参加しました。設定の承認を待っています…',ntfJoined:'🎮 友だちがルームに参加しました',banLeft:'友だちがルームを退出しました。',connClosed:'友だちとの接続が切れました。',connected:'友だちと接続しました。',dcError:'データチャネルのエラーです。ブラウザのコンソール(F12)を確認してください。',
 roomCreated:'ルームを作成しました！コード {code} を友だちに伝えてください。参加を待っています…',friendFound:'友だちが見つかりました！接続中…',roomErr:'ルーム接続エラー: {e}',createFail:'ルームを作成できませんでした: {e}',joining:'ルーム {code} に参加中… ホストに接続しています。',joinFail:'ルームに参加できませんでした: {e}',codeCopied:'ルームコードをコピーしました。',copyManual:'ルームコードを手動で選択してコピーしてください。',
 errReserve:'ルームコードを確保できませんでした。もう一度お試しください。',errNoRoom:'ルームが見つからないか、すでに利用できません。コードを確認してください。',errOwn:'同じセッションから自分のルームには参加できません。',errRtc:'このブラウザではWebRTCが使えません。',connFail:'接続に失敗しました（ICE: {ice}、候補 host {h}、srflx {s}、relay {r}）。詳細はブラウザのコンソール(F12)で確認してください。',iceDisc:'ICEが一時的に切断されました。復旧を試みています…',peerDisc:'ピア接続が一時的に切断されました。復旧を試みています…',netOk:'ネットワークに接続しました。ゲーム用チャネルを開いています…',
 started1:'試合開始！カエルが落ちたら、もう一方はそのランタンを追い越せば勝ちです。',startedN:'試合開始！各自{n}ライフ。すべて失うとそのカエルは脱落です。',oppFell:'相手が落ちました！',youFell:'落ちました！👀 観戦中。相手があなたのランタンを追い越せば相手の勝ちです。',withering:'🍂 葉っぱが枯れていく！',
 vsConn:'VS · 接続中…',pts:'点',fallen:'落下',spectating:'👀 観戦中（相手があなたの🏮を超えるまで）',passLantern:'🏮 相手のランタンを追い越して勝とう',youFellLbl:'ここで落ちた',vsFellLbl:'相手が落ちた'},
 de:{menuBtn:'👑 Mit Freund spielen (1v1)',crowns:'Kronen',crownsTip:'Gesamtsiege im 1v1-Mehrspielermodus',homeTitle:'Mit Freund spielen',homeSub:'Privates Online-1v1',rulesLbl:'Regeln:',rulesTxt:'Der Gewinner bekommt die Münzen beider Spieler und eine Krone.',readMore:'Mehr lesen',create:'Raum erstellen',join:'Raum beitreten',close:'Schließen',back:'Zurück',
 rulesTitle:'So funktioniert 1v1',rules:[
 ['Derselbe Teich für beide','Du und dein Freund hüpft über denselben Teich: Blätter, Käfer, Boni und Stürme sind identisch, und der Frosch deines Freundes wird live auf deinem Bildschirm angezeigt.'],
 ['Leben','Der Host wählt 1 Leben (Sudden Death) oder 2–3 Leben. Ein Frosch scheidet erst aus, wenn alle seine Leben verbraucht sind.'],
 ['So gewinnst du','Fällt ein Frosch, hüpft der andere weiter. Der Überlebende gewinnt, indem er die Laterne 🏮 des gefallenen Frosches überholt, und bekommt die Münzen beider Spieler plus eine 👑 Krone.'],
 ['Wenn der Überlebende auch fällt','Wer weiter gekommen ist, gewinnt die Krone. Beide behalten nur ihre eigenen Münzen, und wer früher gefallen ist, bekommt keine Krone. Bei Gleichstand entscheiden Punkte, dann wer länger durchgehalten hat.'],
 ['Zuschauen','Ein gefallener Frosch bleibt mit benommenem Gesicht und einer Laterne an seiner Absturzstelle. Sein Spieler schaut dem Gegner zu, solange dieser noch hinter der Laterne ist.'],
 ['Kein Stehenbleiben','Wer 5 Sekunden auf einem Blatt (normal, golden, Blase …) steht, lässt es sanft verwelken. Wenige Sekunden später sinkt es, also hüpf weiter!'],
 ['Sticheln','Überspringst du die Live-Position deines Gegners, stichelt dein Frosch, und der überholte Frosch wird wütend. Das ist nur zum Spaß.'],
 ['Wetter','Zyklone und Tornados treffen beide Spieler im selben Moment, und die Wetter- und Windeinstellungen des Hosts gelten für beide.'],
 ['Raum und Einstellungen','Der Host wählt die Regeln und der Freund muss Annehmen & bereit tippen. Nach dem Annehmen sind die Einstellungen gesperrt. Nach dem Match drücken beide Revanche, um nochmal zu spielen.']],
 hostNote:'Wähle die Regeln und erstelle deinen Raum. Du kannst sie ändern, bis dein Freund annimmt.',gMatch:'Matchregeln',gPond:'Teich',gVis:'Sichtbarkeit',fLives:'Leben',fCharge:'Ladegeschwindigkeit',fHard:'Hardcore-Modus (Blätter verwelken in 3,5 s)',fBugs:'Käfer & Bonusmünzen',fWeather:'Wetter',fPadSize:'Blattgröße',fGap:'Blattabstand',fGusts:'Windböen',fProj:'Flugbahn anzeigen',fProjC:'Flugbahnfarbe anzeigen',fOpp:'Gegnerischen Frosch anzeigen',
 oLife1:'1 · Sudden Death',oLife2:'2 Leben',oLife3:'3 Leben',oSlow:'Langsam',oNormal:'Normal',oFast:'Schnell',wAuto:'Auto',wClear:'Klar',wRain:'Regen',wMist:'Nebel',wPetals:'Blütenblätter',wStorm:'Sturm',wGlow:'Leuchten',oBig:'Groß',oSmall:'Klein',oClose:'Nah',oFar:'Weit',oOff:'Aus',oLight:'Leicht',oStrong:'Stark',vOn:'An',
 createOnline:'Online-Raum erstellen',copyCode:'Code kopieren',hostStatus:'Erstelle einen Raum, um deinen 6-stelligen Code zu bekommen.',btnCreateFirst:'Erst einen Raum erstellen',btnStart:'Match starten',btnWaitAccept:'Warte, bis der Freund annimmt…',btnWaitJoin:'Warte auf den Freund…',
 joinNote:'Gib den Raumcode deines Freundes ein.',joinStatus:'Gib den 6-stelligen Raumcode deines Freundes ein.',joinErrLen:'Gib den 6-stelligen Raumcode ein.',previewTitle:'Match-Einstellungen',previewIntro:'Dein Freund ist der Host. Prüfe die Regeln und tippe auf <b>Annehmen & bereit</b>.',waitingSettings:'Warte auf die Einstellungen des Hosts…',scrollHint:'⬇ Scrollen für weitere Einstellungen',reviewTap:'Prüfe die Einstellungen und tippe auf Annehmen & bereit.',accept:'Annehmen & bereit',accepted:'✓ Angenommen — warte auf den Start durch den Host…',acceptedStatus:'Du hast das 1v1 angenommen. Warte, bis der Host das Match startet…',noHost:'Host nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.',
 rHard:'Hardcore',rBugs:'Käfer & Münzen',rProj:'Flugbahn',rPadCol:'Blattfarben',rOpp:'Gegnerischer Frosch',lives1:'1 (Sudden Death)',livesN:'{n} Leben',neutral:'Neutrales Weiß',visible:'Sichtbar',hidden:'Versteckt',
 resTitle:'Match beendet',rematch:'Revanche',toMenu:'Zurück zum Menü',win:'Sieg! 🏆',lose:'Niederlage',winOver:'Du hast die Laterne des gefallenen Frosches überholt und gewonnen! +{n} Münzen (die beider Spieler) und +1 👑 Krone.',winDist:'Du bist weiter gekommen als dein Gegner. +{n} eigene Münzen und +1 👑 Krone.',loseOver:'Dein Gegner hat deine Laterne überholt und die Münzen genommen. Diesmal keine Krone.',loseDist:'Dein Gegner ist weiter gekommen und gewinnt die Krone. Du behältst deine {n} Münzen.',
 rmReadyHost:'Dein Freund ist bereit für eine Revanche. Drücke Revanche zum Starten.',rmReadyGuest:'Dein Freund möchte eine Revanche. Drücke Revanche, wenn du bereit bist.',rmNoConn:'Die Verbindung besteht nicht mehr. Gehe zum Menü und erstelle einen neuen Raum.',rmWaitHost:'Warte darauf, dass dein Freund die Revanche anfragt…',rmWaitGuest:'Warte, bis der Host die Revanche startet…',
 hostGot:'Einstellungen des Hosts erhalten. Nimm sie an, damit der Host starten kann.',friendAccepted:'Dein Freund hat die Einstellungen angenommen. Du kannst das 1v1 starten.',banAccepted:'✅ Dein Freund hat das 1v1 ANGENOMMEN! Drücke Match starten, wenn du bereit bist.',ntfAccepted:'✅ Freund hat das 1v1 angenommen!',banJoined:'🎮 Dein Freund ist dem Raum beigetreten. Warte, bis er deine Einstellungen annimmt…',ntfJoined:'🎮 Freund ist deinem Raum beigetreten',banLeft:'Dein Freund hat den Raum verlassen.',connClosed:'Verbindung zu deinem Freund beendet.',connected:'Mit deinem Freund verbunden.',dcError:'Datenkanal-Fehler. Sieh in die Browser-Konsole (F12).',
 roomCreated:'Raum erstellt! Teile den Code {code} mit deinem Freund. Warte auf seinen Beitritt…',friendFound:'Freund gefunden! Verbinde…',roomErr:'Raumverbindungsfehler: {e}',createFail:'Raum konnte nicht erstellt werden: {e}',joining:'Trete Raum {code} bei… Verbinde mit dem Host.',joinFail:'Raumbeitritt fehlgeschlagen: {e}',codeCopied:'Raumcode kopiert.',copyManual:'Markiere den Raumcode und kopiere ihn manuell.',
 errReserve:'Raumcode konnte nicht reserviert werden. Bitte erneut versuchen.',errNoRoom:'Raum nicht gefunden oder nicht mehr verfügbar. Prüfe den Code.',errOwn:'Du kannst deinem eigenen Raum nicht aus derselben Sitzung beitreten.',errRtc:'WebRTC ist in diesem Browser nicht verfügbar.',connFail:'Verbindung fehlgeschlagen (ICE: {ice}; Kandidaten host {h}, srflx {s}, relay {r}). Öffne die Browser-Konsole (F12) für die Diagnose.',iceDisc:'ICE vorübergehend getrennt; versuche Wiederherstellung…',peerDisc:'Peer-Verbindung vorübergehend getrennt; versuche Wiederherstellung…',netOk:'Netzwerk verbunden; öffne Spielkanal…',
 started1:'Match gestartet! Fällt ein Frosch, muss der andere seine Laterne überholen, um zu gewinnen.',startedN:'Match gestartet! Jeder hat {n} Leben. Ein Frosch scheidet aus, wenn alle weg sind.',oppFell:'Dein Gegner ist gefallen!',youFell:'Du bist gefallen! 👀 Zuschauermodus. Dein Gegner muss deine Laterne überholen, um zu gewinnen.',withering:'🍂 Das Blatt verwelkt!',
 vsConn:'VS · Verbinde…',pts:'Pkt.',fallen:'gefallen',spectating:'👀 Zuschauen (er muss deine 🏮 überholen)',passLantern:'🏮 überhole seine Laterne zum Sieg',youFellLbl:'HIER GEFALLEN',vsFellLbl:'GEGNER GEFALLEN'},
 pt:{menuBtn:'👑 Jogar com amigo (1v1)',crowns:'Coroas',crownsTip:'Total de vitórias no 1v1',homeTitle:'Jogar com amigo',homeSub:'1v1 privado online',rulesLbl:'Regras:',rulesTxt:'O vencedor leva as moedas dos dois jogadores e ganha uma coroa.',readMore:'Ler mais',create:'Criar sala',join:'Entrar na sala',close:'Fechar',back:'Voltar',
 rulesTitle:'Como funciona o 1v1',rules:[
 ['A mesma lagoa para os dois','Você e seu amigo pulam pela mesma lagoa: folhas, insetos, bônus e tempestades são idênticos, e o sapo do seu amigo aparece ao vivo na sua tela.'],
 ['Vidas','O anfitrião escolhe 1 vida (morte súbita) ou 2–3 vidas. Um sapo só sai da partida quando perde todas as vidas.'],
 ['Como vencer','Quando um sapo cai, o outro continua pulando. O sobrevivente vence ao passar a lanterna 🏮 do sapo caído e leva as moedas dos dois mais uma 👑 coroa.'],
 ['Se o sobrevivente também cair','Quem foi mais longe ganha a coroa. Cada jogador fica só com as próprias moedas, e quem caiu antes não ganha coroa. O empate é decidido pela pontuação e depois por quem durou mais.'],
 ['Modo espectador','O sapo caído fica no ponto da queda com cara de tontura e uma lanterna. O jogador assiste ao adversário enquanto ele ainda estiver atrás da lanterna.'],
 ['Sem enrolar','Ficar 5 segundos em qualquer folha (normal, dourada, bolha…) faz ela murchar suavemente. Poucos segundos depois ela afunda, então continue pulando!'],
 ['Provocações','Se você passar a posição ao vivo do adversário, seu sapo o provoca e o sapo ultrapassado fica bravo. É só diversão.'],
 ['Clima','Ciclones e tornados atingem os dois jogadores ao mesmo tempo, e as configurações de clima e vento do anfitrião valem para ambos.'],
 ['Sala e configurações','O anfitrião escolhe as regras e o amigo precisa tocar em Aceitar e pronto. As configurações travam após aceitar. Depois da partida, os dois apertam Revanche para jogar de novo.']],
 hostNote:'Escolha as regras e crie sua sala. Você pode mudá-las até seu amigo aceitar.',gMatch:'Regras da partida',gPond:'Lagoa',gVis:'Visibilidade',fLives:'Vidas',fCharge:'Velocidade de carga',fHard:'Modo Hardcore (folhas murcham em 3,5 s)',fBugs:'Insetos e moedas bônus',fWeather:'Clima',fPadSize:'Tamanho das folhas',fGap:'Distância entre folhas',fGusts:'Rajadas de vento',fProj:'Mostrar trajetória',fProjC:'Mostrar cor da trajetória',fOpp:'Mostrar sapo do adversário',
 oLife1:'1 · morte súbita',oLife2:'2 vidas',oLife3:'3 vidas',oSlow:'Lenta',oNormal:'Normal',oFast:'Rápida',wAuto:'Auto',wClear:'Limpo',wRain:'Chuva',wMist:'Névoa',wPetals:'Pétalas',wStorm:'Tempestade',wGlow:'Brilho',oBig:'Grande',oSmall:'Pequena',oClose:'Perto',oFar:'Longe',oOff:'Desl.',oLight:'Leve',oStrong:'Forte',vOn:'Lig.',
 createOnline:'Criar sala online',copyCode:'Copiar código',hostStatus:'Crie uma sala para receber seu código de 6 caracteres.',btnCreateFirst:'Crie uma sala primeiro',btnStart:'Iniciar partida',btnWaitAccept:'Aguardando o amigo aceitar…',btnWaitJoin:'Aguardando o amigo entrar…',
 joinNote:'Digite o código da sala do seu amigo.',joinStatus:'Digite o código de 6 caracteres da sala do seu amigo.',joinErrLen:'Digite o código de sala de 6 caracteres.',previewTitle:'Configurações da partida',previewIntro:'Seu amigo é o anfitrião. Confira as regras e toque em <b>Aceitar e pronto</b>.',waitingSettings:'Aguardando as configurações do anfitrião…',scrollHint:'⬇ Role para ver mais configurações',reviewTap:'Confira as configurações e toque em Aceitar e pronto.',accept:'Aceitar e pronto',accepted:'✓ Aceito — aguardando o anfitrião iniciar…',acceptedStatus:'Você aceitou o 1v1. Aguardando o anfitrião iniciar a partida…',noHost:'Não foi possível contatar o anfitrião. Verifique a conexão e tente de novo.',
 rHard:'Hardcore',rBugs:'Insetos e moedas',rProj:'Trajetória',rPadCol:'Cores das folhas',rOpp:'Sapo do adversário',lives1:'1 (morte súbita)',livesN:'{n} vidas',neutral:'Branco neutro',visible:'Visível',hidden:'Oculto',
 resTitle:'Partida encerrada',rematch:'Revanche',toMenu:'Voltar ao menu',win:'Vitória! 🏆',lose:'Derrota',winOver:'Você passou a lanterna do sapo caído e venceu! +{n} moedas (as dos dois jogadores) e +1 👑 coroa.',winDist:'Você foi mais longe que o adversário. +{n} das suas moedas e +1 👑 coroa.',loseOver:'Seu adversário passou a sua lanterna e levou as moedas. Sem coroa desta vez.',loseDist:'Seu adversário foi mais longe e ganhou a coroa. Você fica com suas {n} moedas.',
 rmReadyHost:'Seu amigo está pronto para a revanche. Aperte Revanche para começar.',rmReadyGuest:'Seu amigo quer revanche. Aperte Revanche quando estiver pronto.',rmNoConn:'A conexão não está mais disponível. Volte ao menu e crie uma nova sala.',rmWaitHost:'Aguardando seu amigo pedir a revanche…',rmWaitGuest:'Aguardando o anfitrião iniciar a revanche…',
 hostGot:'Configurações do anfitrião recebidas. Aceite para ele poder iniciar.',friendAccepted:'Seu amigo aceitou as configurações. Você já pode iniciar o 1v1.',banAccepted:'✅ Seu amigo ACEITOU o 1v1! Aperte Iniciar partida quando estiver pronto.',ntfAccepted:'✅ Amigo aceitou o 1v1!',banJoined:'🎮 Seu amigo entrou na sala. Aguardando ele aceitar suas configurações…',ntfJoined:'🎮 Um amigo entrou na sua sala',banLeft:'Seu amigo saiu da sala.',connClosed:'A conexão com seu amigo foi encerrada.',connected:'Conectado ao seu amigo.',dcError:'Erro no canal de dados. Veja o console do navegador (F12).',
 roomCreated:'Sala criada! Compartilhe o código {code} com seu amigo. Aguardando ele entrar…',friendFound:'Amigo encontrado! Conectando…',roomErr:'Erro de conexão com a sala: {e}',createFail:'Não foi possível criar a sala: {e}',joining:'Entrando na sala {code}… Conectando ao anfitrião.',joinFail:'Não foi possível entrar na sala: {e}',codeCopied:'Código da sala copiado.',copyManual:'Selecione e copie o código da sala manualmente.',
 errReserve:'Não foi possível reservar um código de sala. Tente de novo.',errNoRoom:'Sala não encontrada ou não está mais disponível. Confira o código.',errOwn:'Você não pode entrar na sua própria sala pela mesma sessão.',errRtc:'WebRTC não está disponível neste navegador.',connFail:'Falha na conexão (ICE: {ice}; candidatos host {h}, srflx {s}, relay {r}). Abra o console do navegador (F12) para o diagnóstico.',iceDisc:'ICE desconectado temporariamente; tentando recuperar…',peerDisc:'Conexão entre jogadores interrompida temporariamente; tentando recuperar…',netOk:'Rede conectada; abrindo o canal do jogo…',
 started1:'Partida iniciada! Se um sapo cair, o outro precisa passar a lanterna dele para vencer.',startedN:'Partida iniciada! {n} vidas cada. Um sapo sai quando perde todas.',oppFell:'Seu adversário caiu!',youFell:'Você caiu! 👀 Modo espectador. Seu adversário precisa passar a sua lanterna para vencer.',withering:'🍂 A folha está murchando!',
 vsConn:'VS · Conectando…',pts:'pts',fallen:'caiu',spectating:'👀 Assistindo (ele precisa passar sua 🏮)',passLantern:'🏮 passe a lanterna dele para vencer',youFellLbl:'VOCÊ CAIU AQUI',vsFellLbl:'ADVERSÁRIO CAIU'},
 zh:{menuBtn:'👑 和好友玩 (1v1)',crowns:'皇冠',crownsTip:'1v1 联机总胜场',homeTitle:'和好友玩',homeSub:'在线私人 1v1',rulesLbl:'规则：',rulesTxt:'获胜者拿走双方的金币，并获得一顶皇冠。',readMore:'了解更多',create:'创建房间',join:'加入房间',close:'关闭',back:'返回',
 rulesTitle:'1v1 玩法说明',rules:[
 ['同一片池塘','你和好友在同一片池塘上跳跃：荷叶、虫子、奖励和风暴完全相同，好友的青蛙会实时显示在你的屏幕上。'],
 ['生命','房主可选择 1 条命（猝死）或 2–3 条命。青蛙只有在所有生命用完后才会出局。'],
 ['如何获胜','一只青蛙掉落后，另一只继续跳。幸存者越过掉落青蛙的灯笼 🏮 就获胜，并获得双方的金币和一顶 👑 皇冠。'],
 ['幸存者也掉落了','跳得更远的一方获得皇冠。双方只保留自己的金币，先掉落、跳得较近的一方没有皇冠。平局时比较得分，再比较谁坚持得更久。'],
 ['旁观','掉落的青蛙会头晕目眩地留在掉落处，并点亮一盏灯笼。只要对手还在灯笼后面，该玩家就会旁观对手。'],
 ['禁止拖延','在任何荷叶（普通、金色、泡泡等）上站满 5 秒，荷叶会慢慢枯萎。几秒后它会下沉，所以要不停地跳！'],
 ['嘲讽','当你越过对手的实时位置，你的青蛙会嘲讽对方，被超过的青蛙会变得生气。这只是为了好玩。'],
 ['天气','气旋和龙卷风会同时袭击双方，房主的天气和风力设置对两人都有效。'],
 ['房间与设置','房主选择规则，好友需要点击“接受并准备”。接受后设置会被锁定。比赛结束后，双方都点击“再来一局”即可重新开始。']],
 hostNote:'选好规则后创建房间。在好友接受之前你都可以修改。',gMatch:'比赛规则',gPond:'池塘',gVis:'显示',fLives:'生命',fCharge:'蓄力速度',fHard:'硬核模式（荷叶 3.5 秒枯萎）',fBugs:'虫子与奖励金币',fWeather:'天气',fPadSize:'荷叶大小',fGap:'荷叶间距',fGusts:'阵风',fProj:'显示轨迹',fProjC:'显示轨迹颜色',fOpp:'显示对手青蛙',
 oLife1:'1 · 猝死',oLife2:'2 条命',oLife3:'3 条命',oSlow:'慢',oNormal:'普通',oFast:'快',wAuto:'自动',wClear:'晴朗',wRain:'下雨',wMist:'薄雾',wPetals:'花瓣',wStorm:'风暴',wGlow:'微光',oBig:'大',oSmall:'小',oClose:'近',oFar:'远',oOff:'关',oLight:'轻',oStrong:'强',vOn:'开',
 createOnline:'创建在线房间',copyCode:'复制房间码',hostStatus:'创建房间以获取 6 位房间码。',btnCreateFirst:'请先创建房间',btnStart:'开始比赛',btnWaitAccept:'等待好友接受…',btnWaitJoin:'等待好友加入…',
 joinNote:'输入好友的房间码。',joinStatus:'输入好友的 6 位房间码。',joinErrLen:'请输入 6 位房间码。',previewTitle:'比赛设置',previewIntro:'好友是房主。请查看规则，然后点击<b>接受并准备</b>。',waitingSettings:'等待房主的设置…',scrollHint:'⬇ 向下滑动查看更多设置',reviewTap:'查看设置，然后点击“接受并准备”。',accept:'接受并准备',accepted:'✓ 已接受 — 等待房主开始…',acceptedStatus:'你已接受 1v1。等待房主开始比赛…',noHost:'无法连接房主。请检查网络后重试。',
 rHard:'硬核',rBugs:'虫子与金币',rProj:'轨迹',rPadCol:'荷叶颜色',rOpp:'对手青蛙',lives1:'1（猝死）',livesN:'{n} 条命',neutral:'中性白',visible:'显示',hidden:'隐藏',
 resTitle:'比赛结束',rematch:'再来一局',toMenu:'返回菜单',win:'胜利！🏆',lose:'失败',winOver:'你越过了掉落青蛙的灯笼并获胜！+{n} 金币（双方金币）和 +1 👑 皇冠。',winDist:'你比对手跳得更远。获得自己的 +{n} 金币和 +1 👑 皇冠。',loseOver:'对手越过了你的灯笼并拿走了金币。这次没有皇冠。',loseDist:'对手跳得更远并获得皇冠。你保留自己的 {n} 金币。',
 rmReadyHost:'好友已准备好再来一局。点击“再来一局”开始。',rmReadyGuest:'好友想再来一局。准备好后点击“再来一局”。',rmNoConn:'连接已断开。请返回菜单并创建新房间。',rmWaitHost:'等待好友申请再来一局…',rmWaitGuest:'等待房主开始再来一局…',
 hostGot:'已收到房主的设置。接受后房主才能开始。',friendAccepted:'好友已接受设置。你可以开始 1v1 比赛了。',banAccepted:'✅ 好友已接受 1v1！准备好后点击“开始比赛”。',ntfAccepted:'✅ 好友已接受 1v1！',banJoined:'🎮 好友已加入房间。等待对方接受你的设置…',ntfJoined:'🎮 好友加入了你的房间',banLeft:'好友离开了房间。',connClosed:'与好友的连接已关闭。',connected:'已连接到好友。',dcError:'数据通道错误。请查看浏览器控制台 (F12)。',
 roomCreated:'房间已创建！把房间码 {code} 分享给好友，等待对方加入…',friendFound:'找到好友！正在连接…',roomErr:'房间连接错误：{e}',createFail:'无法创建房间：{e}',joining:'正在加入房间 {code}… 正在连接房主。',joinFail:'无法加入房间：{e}',codeCopied:'房间码已复制。',copyManual:'请手动选中并复制房间码。',
 errReserve:'无法预留房间码，请重试。',errNoRoom:'找不到房间或房间已不可用。请检查房间码。',errOwn:'不能在同一会话中加入自己的房间。',errRtc:'此浏览器不支持 WebRTC。',connFail:'连接失败（ICE：{ice}；候选 host {h}、srflx {s}、relay {r}）。请打开浏览器控制台 (F12) 查看诊断信息。',iceDisc:'ICE 暂时断开；正在尝试恢复…',peerDisc:'对等连接暂时断开；正在尝试恢复…',netOk:'网络已连接；正在打开游戏通道…',
 started1:'比赛开始！一只青蛙掉落后，另一只越过它的灯笼即可获胜。',startedN:'比赛开始！每人 {n} 条命。命用完的青蛙出局。',oppFell:'对手掉下去了！',youFell:'你掉下去了！👀 旁观中。对手越过你的灯笼就会获胜。',withering:'🍂 荷叶正在枯萎！',
 vsConn:'VS · 连接中…',pts:'分',fallen:'已掉落',spectating:'👀 旁观中（对手需越过你的 🏮）',passLantern:'🏮 越过对方的灯笼即可获胜',youFellLbl:'你掉落于此',vsFellLbl:'对手掉落于此'},
 ko:{menuBtn:'👑 친구와 플레이 (1v1)',crowns:'왕관',crownsTip:'1v1 멀티플레이 총 승리 수',homeTitle:'친구와 플레이',homeSub:'온라인 프라이빗 1v1',rulesLbl:'규칙:',rulesTxt:'승자는 두 플레이어의 코인을 모두 가져가고 왕관을 얻어요.',readMore:'자세히 보기',create:'방 만들기',join:'방 참가',close:'닫기',back:'뒤로',
 rulesTitle:'1v1 진행 방식',rules:[
 ['같은 연못에서 대결','나와 친구는 같은 연못을 건너요. 잎, 벌레, 보너스, 폭풍이 모두 똑같고 친구의 개구리가 내 화면에 실시간으로 보여요.'],
 ['목숨','방장이 목숨 1개(단판)나 2~3개를 정해요. 개구리는 목숨을 모두 잃어야 탈락해요.'],
 ['이기는 방법','한 개구리가 떨어져도 다른 개구리는 계속 뛰어요. 살아남은 개구리가 떨어진 개구리의 랜턴 🏮을 지나가면 승리해서 두 플레이어의 코인과 👑 왕관을 얻어요.'],
 ['살아남은 쪽도 떨어지면','더 멀리 간 쪽이 왕관을 얻어요. 코인은 각자 자기 것만 갖고, 먼저 짧게 떨어진 쪽은 왕관이 없어요. 동점이면 점수, 그다음은 더 오래 버틴 쪽이 이겨요.'],
 ['관전','떨어진 개구리는 어지러운 얼굴로 떨어진 자리에 남고 랜턴이 켜져요. 상대가 아직 랜턴 뒤에 있는 동안 그 플레이어는 상대를 관전해요.'],
 ['버티기 금지','어떤 잎(일반, 황금, 버블 등)이든 5초 동안 서 있으면 서서히 시들어요. 몇 초 뒤엔 가라앉으니 계속 뛰세요!'],
 ['도발','상대의 실시간 위치를 앞지르면 내 개구리가 도발하고, 추월당한 개구리는 화난 얼굴이 돼요. 재미를 위한 요소예요.'],
 ['날씨','사이클론과 토네이도는 두 플레이어에게 동시에 닥치고, 방장의 날씨와 바람 설정이 둘 다에게 적용돼요.'],
 ['방과 설정','방장이 규칙을 고르고 친구는 "수락 및 준비"를 눌러야 해요. 수락하면 설정이 잠겨요. 경기 후 둘 다 재대결을 누르면 다시 할 수 있어요.']],
 hostNote:'규칙을 고르고 방을 만드세요. 친구가 수락하기 전까지 바꿀 수 있어요.',gMatch:'경기 규칙',gPond:'연못',gVis:'표시',fLives:'목숨',fCharge:'충전 속도',fHard:'하드코어 모드 (3.5초 만에 시드는 잎)',fBugs:'벌레와 보너스 코인',fWeather:'날씨',fPadSize:'잎 크기',fGap:'잎 간격',fGusts:'돌풍',fProj:'궤적 표시',fProjC:'궤적 색상 표시',fOpp:'상대 개구리 표시',
 oLife1:'1 · 단판',oLife2:'목숨 2개',oLife3:'목숨 3개',oSlow:'느림',oNormal:'보통',oFast:'빠름',wAuto:'자동',wClear:'맑음',wRain:'비',wMist:'안개',wPetals:'꽃잎',wStorm:'폭풍',wGlow:'반짝임',oBig:'크게',oSmall:'작게',oClose:'가깝게',oFar:'멀게',oOff:'끔',oLight:'약함',oStrong:'강함',vOn:'켬',
 createOnline:'온라인 방 만들기',copyCode:'코드 복사',hostStatus:'방을 만들면 6자리 코드가 표시돼요.',btnCreateFirst:'먼저 방을 만드세요',btnStart:'경기 시작',btnWaitAccept:'친구의 수락을 기다리는 중…',btnWaitJoin:'친구의 참가를 기다리는 중…',
 joinNote:'친구의 방 코드를 입력하세요.',joinStatus:'친구의 6자리 방 코드를 입력하세요.',joinErrLen:'6자리 방 코드를 입력하세요.',previewTitle:'경기 설정',previewIntro:'친구가 방장이에요. 규칙을 확인하고 <b>수락 및 준비</b>를 누르세요.',waitingSettings:'방장의 설정을 기다리는 중…',scrollHint:'⬇ 스크롤해서 설정 더 보기',reviewTap:'설정을 확인하고 "수락 및 준비"를 누르세요.',accept:'수락 및 준비',accepted:'✓ 수락함 — 방장의 시작을 기다리는 중…',acceptedStatus:'1v1을 수락했어요. 방장이 경기를 시작하길 기다리는 중…',noHost:'방장에게 연결할 수 없어요. 연결을 확인하고 다시 시도하세요.',
 rHard:'하드코어',rBugs:'벌레와 코인',rProj:'궤적',rPadCol:'잎 색상',rOpp:'상대 개구리',lives1:'1 (단판)',livesN:'목숨 {n}개',neutral:'중립 흰색',visible:'보임',hidden:'숨김',
 resTitle:'경기 종료',rematch:'재대결',toMenu:'메뉴로 돌아가기',win:'승리! 🏆',lose:'패배',winOver:'떨어진 개구리의 랜턴을 지나 승리했어요! +{n}코인(두 플레이어의 코인)과 +1 👑 왕관.',winDist:'상대보다 더 멀리 갔어요. 내 코인 +{n}과 +1 👑 왕관.',loseOver:'상대가 내 랜턴을 지나 코인을 가져갔어요. 이번엔 왕관이 없어요.',loseDist:'상대가 더 멀리 가서 왕관을 얻었어요. 내 코인 {n}개는 그대로 가져요.',
 rmReadyHost:'친구가 재대결할 준비가 됐어요. 재대결을 눌러 시작하세요.',rmReadyGuest:'친구가 재대결을 원해요. 준비되면 재대결을 누르세요.',rmNoConn:'연결이 끊겼어요. 메뉴로 돌아가 새 방을 만드세요.',rmWaitHost:'친구의 재대결 요청을 기다리는 중…',rmWaitGuest:'방장이 재대결을 시작하길 기다리는 중…',
 hostGot:'방장의 설정을 받았어요. 수락해야 방장이 시작할 수 있어요.',friendAccepted:'친구가 설정을 수락했어요. 1v1 경기를 시작할 수 있어요.',banAccepted:'✅ 친구가 1v1을 수락했어요! 준비되면 경기 시작을 누르세요.',ntfAccepted:'✅ 친구가 1v1을 수락했어요!',banJoined:'🎮 친구가 방에 들어왔어요. 설정 수락을 기다리는 중…',ntfJoined:'🎮 친구가 방에 들어왔어요',banLeft:'친구가 방을 나갔어요.',connClosed:'친구와의 연결이 끊어졌어요.',connected:'친구와 연결됐어요.',dcError:'데이터 채널 오류예요. 브라우저 콘솔(F12)을 확인하세요.',
 roomCreated:'방이 만들어졌어요! 코드 {code}를 친구에게 알려주세요. 참가를 기다리는 중…',friendFound:'친구를 찾았어요! 연결 중…',roomErr:'방 연결 오류: {e}',createFail:'방을 만들 수 없어요: {e}',joining:'방 {code}에 참가 중… 방장에게 연결하고 있어요.',joinFail:'방에 참가할 수 없어요: {e}',codeCopied:'방 코드를 복사했어요.',copyManual:'방 코드를 직접 선택해서 복사하세요.',
 errReserve:'방 코드를 확보하지 못했어요. 다시 시도해 주세요.',errNoRoom:'방을 찾을 수 없거나 더 이상 사용할 수 없어요. 코드를 확인하세요.',errOwn:'같은 세션에서는 내 방에 참가할 수 없어요.',errRtc:'이 브라우저는 WebRTC를 지원하지 않아요.',connFail:'연결 실패 (ICE: {ice}; 후보 host {h}, srflx {s}, relay {r}). 진단은 브라우저 콘솔(F12)에서 확인하세요.',iceDisc:'ICE 연결이 잠시 끊겼어요. 복구를 시도하는 중…',peerDisc:'피어 연결이 잠시 끊겼어요. 복구를 시도하는 중…',netOk:'네트워크 연결됨. 게임 채널을 여는 중…',
 started1:'경기 시작! 한 개구리가 떨어지면 다른 개구리가 그 랜턴을 지나가야 이겨요.',startedN:'경기 시작! 각자 목숨 {n}개. 목숨을 모두 잃으면 탈락해요.',oppFell:'상대가 떨어졌어요!',youFell:'떨어졌어요! 👀 관전 중. 상대가 내 랜턴을 지나가면 상대가 이겨요.',withering:'🍂 잎이 시들고 있어요!',
 vsConn:'VS · 연결 중…',pts:'점',fallen:'추락',spectating:'👀 관전 중 (상대가 내 🏮을 지나야 해요)',passLantern:'🏮 상대의 랜턴을 지나가면 승리',youFellLbl:'여기서 추락',vsFellLbl:'상대 추락'},
 it:{menuBtn:'👑 Gioca con un amico (1v1)',crowns:'Corone',crownsTip:'Vittorie totali in 1v1',homeTitle:'Gioca con un amico',homeSub:'1v1 privato online',rulesLbl:'Regole:',rulesTxt:'Il vincitore prende le monete di entrambi i giocatori e ottiene una corona.',readMore:'Leggi di più',create:'Crea stanza',join:'Entra nella stanza',close:'Chiudi',back:'Indietro',
 rulesTitle:'Come funziona il 1v1',rules:[
 ['Lo stesso stagno per entrambi','Tu e il tuo amico saltate sullo stesso stagno: foglie, insetti, bonus e tempeste sono identici, e la rana dell’amico appare in diretta sul tuo schermo.'],
 ['Vite','L’host sceglie 1 vita (morte improvvisa) o 2–3 vite. Una rana è fuori solo quando ha perso tutte le vite.'],
 ['Come vincere','Quando una rana cade, l’altra continua a saltare. La sopravvissuta vince superando la lanterna 🏮 della rana caduta e prende le monete di entrambi più una 👑 corona.'],
 ['Se cade anche la sopravvissuta','Chi è arrivato più lontano vince la corona. Ognuno tiene solo le proprie monete e chi è caduto prima non ottiene la corona. Il pareggio si decide con il punteggio e poi con chi è durato di più.'],
 ['Modalità spettatore','La rana caduta resta dove è caduta con la faccia stordita e una lanterna. Il suo giocatore guarda l’avversario finché è ancora dietro la lanterna.'],
 ['Niente soste','Restare 5 secondi su una foglia qualsiasi (normale, dorata, bolla…) la fa appassire dolcemente. Pochi secondi dopo affonda, quindi continua a saltare!'],
 ['Sfottò','Se superi la posizione in diretta dell’avversario, la tua rana lo sfotte e quella superata si arrabbia. È solo per divertimento.'],
 ['Meteo','Cicloni e tornado colpiscono entrambi i giocatori nello stesso momento, e le impostazioni di meteo e vento dell’host valgono per tutti e due.'],
 ['Stanza e impostazioni','L’host sceglie le regole e l’amico deve toccare Accetta e pronto. Le impostazioni si bloccano dopo l’accettazione. Dopo la partita entrambi premono Rivincita per rigiocare.']],
 hostNote:'Scegli le regole e crea la stanza. Puoi cambiarle finché il tuo amico non accetta.',gMatch:'Regole della partita',gPond:'Stagno',gVis:'Visibilità',fLives:'Vite',fCharge:'Velocità di carica',fHard:'Modalità Hardcore (foglie appassite in 3,5 s)',fBugs:'Insetti e monete bonus',fWeather:'Meteo',fPadSize:'Dimensione foglie',fGap:'Distanza tra foglie',fGusts:'Raffiche di vento',fProj:'Mostra traiettoria',fProjC:'Mostra colore traiettoria',fOpp:'Mostra la rana avversaria',
 oLife1:'1 · morte improvvisa',oLife2:'2 vite',oLife3:'3 vite',oSlow:'Lenta',oNormal:'Normale',oFast:'Veloce',wAuto:'Auto',wClear:'Sereno',wRain:'Pioggia',wMist:'Nebbia',wPetals:'Petali',wStorm:'Tempesta',wGlow:'Bagliore',oBig:'Grandi',oSmall:'Piccole',oClose:'Vicine',oFar:'Lontane',oOff:'No',oLight:'Leggere',oStrong:'Forti',vOn:'Sì',
 createOnline:'Crea stanza online',copyCode:'Copia codice',hostStatus:'Crea una stanza per ottenere il codice di 6 caratteri.',btnCreateFirst:'Crea prima una stanza',btnStart:'Avvia partita',btnWaitAccept:'In attesa che l’amico accetti…',btnWaitJoin:'In attesa che l’amico entri…',
 joinNote:'Inserisci il codice stanza del tuo amico.',joinStatus:'Inserisci il codice stanza di 6 caratteri del tuo amico.',joinErrLen:'Inserisci il codice stanza di 6 caratteri.',previewTitle:'Impostazioni partita',previewIntro:'Il tuo amico è l’host. Controlla le regole e tocca <b>Accetta e pronto</b>.',waitingSettings:'In attesa delle impostazioni dell’host…',scrollHint:'⬇ Scorri per vedere altre impostazioni',reviewTap:'Controlla le impostazioni e tocca Accetta e pronto.',accept:'Accetta e pronto',accepted:'✓ Accettato — in attesa che l’host avvii…',acceptedStatus:'Hai accettato il 1v1. In attesa che l’host avvii la partita…',noHost:'Impossibile raggiungere l’host. Controlla la connessione e riprova.',
 rHard:'Hardcore',rBugs:'Insetti e monete',rProj:'Traiettoria',rPadCol:'Colori foglie',rOpp:'Rana avversaria',lives1:'1 (morte improvvisa)',livesN:'{n} vite',neutral:'Bianco neutro',visible:'Visibile',hidden:'Nascosta',
 resTitle:'Partita finita',rematch:'Rivincita',toMenu:'Torna al menu',win:'Vittoria! 🏆',lose:'Sconfitta',winOver:'Hai superato la lanterna della rana caduta e hai vinto! +{n} monete (di entrambi i giocatori) e +1 👑 corona.',winDist:'Sei arrivato più lontano dell’avversario. +{n} delle tue monete e +1 👑 corona.',loseOver:'Il tuo avversario ha superato la tua lanterna e ha preso le monete. Niente corona stavolta.',loseDist:'Il tuo avversario è arrivato più lontano e ottiene la corona. Tieni le tue {n} monete.',
 rmReadyHost:'Il tuo amico è pronto per la rivincita. Premi Rivincita per iniziare.',rmReadyGuest:'Il tuo amico vuole la rivincita. Premi Rivincita quando sei pronto.',rmNoConn:'La connessione non è più disponibile. Torna al menu e crea una nuova stanza.',rmWaitHost:'In attesa che il tuo amico chieda la rivincita…',rmWaitGuest:'In attesa che l’host avvii la rivincita…',
 hostGot:'Impostazioni dell’host ricevute. Accettale per far partire l’host.',friendAccepted:'Il tuo amico ha accettato le impostazioni. Puoi avviare il 1v1.',banAccepted:'✅ Il tuo amico ha ACCETTATO il 1v1! Premi Avvia partita quando vuoi.',ntfAccepted:'✅ L’amico ha accettato il 1v1!',banJoined:'🎮 Il tuo amico è entrato nella stanza. In attesa che accetti le tue impostazioni…',ntfJoined:'🎮 Un amico è entrato nella tua stanza',banLeft:'Il tuo amico ha lasciato la stanza.',connClosed:'Connessione con il tuo amico chiusa.',connected:'Connesso al tuo amico.',dcError:'Errore del canale dati. Controlla la console del browser (F12).',
 roomCreated:'Stanza creata! Condividi il codice {code} con il tuo amico. In attesa che entri…',friendFound:'Amico trovato! Connessione in corso…',roomErr:'Errore di connessione alla stanza: {e}',createFail:'Impossibile creare la stanza: {e}',joining:'Ingresso nella stanza {code}… Connessione all’host.',joinFail:'Impossibile entrare nella stanza: {e}',codeCopied:'Codice stanza copiato.',copyManual:'Seleziona e copia manualmente il codice stanza.',
 errReserve:'Impossibile riservare un codice stanza. Riprova.',errNoRoom:'Stanza non trovata o non più disponibile. Controlla il codice.',errOwn:'Non puoi entrare nella tua stessa stanza dalla stessa sessione.',errRtc:'WebRTC non è disponibile in questo browser.',connFail:'Connessione fallita (ICE: {ice}; candidati host {h}, srflx {s}, relay {r}). Apri la console del browser (F12) per la diagnostica.',iceDisc:'ICE temporaneamente disconnesso; provo a ripristinare…',peerDisc:'Connessione tra giocatori temporaneamente interrotta; provo a ripristinare…',netOk:'Rete connessa; apertura del canale di gioco…',
 started1:'Partita iniziata! Se una rana cade, l’altra deve superare la sua lanterna per vincere.',startedN:'Partita iniziata! {n} vite a testa. Una rana è fuori quando le perde tutte.',oppFell:'Il tuo avversario è caduto!',youFell:'Sei caduto! 👀 Modalità spettatore. Il tuo avversario deve superare la tua lanterna per vincere.',withering:'🍂 La foglia sta appassendo!',
 vsConn:'VS · Connessione…',pts:'pt',fallen:'caduta',spectating:'👀 Spettatore (deve superare la tua 🏮)',passLantern:'🏮 supera la sua lanterna per vincere',youFellLbl:'SEI CADUTO QUI',vsFellLbl:'AVVERSARIO CADUTO'},
 ar:{menuBtn:'👑 العب مع صديق (1v1)',crowns:'تيجان',crownsTip:'إجمالي انتصارات 1v1 متعدد اللاعبين',homeTitle:'العب مع صديق',homeSub:'1v1 خاص عبر الإنترنت',rulesLbl:'القواعد:',rulesTxt:'الفائز يأخذ عملات اللاعبين معًا ويحصل على تاج.',readMore:'اقرأ المزيد',create:'إنشاء غرفة',join:'الانضمام إلى غرفة',close:'إغلاق',back:'رجوع',
 rulesTitle:'كيف يعمل 1v1',rules:[
 ['البركة نفسها للاثنين','أنت وصديقك تقفزان عبر البركة نفسها: الأوراق والحشرات والمكافآت والعواصف متطابقة، وتظهر ضفدعة صديقك مباشرة على شاشتك.'],
 ['الأرواح','يختار المضيف روحًا واحدة (موت مفاجئ) أو 2–3 أرواح. لا يخرج الضفدع من المباراة إلا بعد فقدان كل أرواحه.'],
 ['كيف تفوز','عندما يسقط ضفدع يواصل الآخر القفز. يفوز الناجي بتجاوز فانوس 🏮 الضفدع الساقط ويحصل على عملات اللاعبين معًا وتاج 👑.'],
 ['إذا سقط الناجي أيضًا','من وصل أبعد يفوز بالتاج. يحتفظ كل لاعب بعملاته فقط، ومن سقط أقرب لا يحصل على تاج. يُحسم التعادل بالنقاط ثم بمن صمد أطول.'],
 ['المشاهدة','يبقى الضفدع الساقط في مكان سقوطه بوجه دائخ وبجانبه فانوس. ويشاهد لاعبه خصمه ما دام الخصم خلف الفانوس.'],
 ['ممنوع التأخير','الوقوف 5 ثوانٍ على أي ورقة (عادية أو ذهبية أو فقاعة…) يجعلها تذبل تدريجيًا. وبعد ثوانٍ تغرق، فاستمر في القفز!'],
 ['الاستفزاز','إذا تجاوزت موضع خصمك المباشر يستفزه ضفدعك، ويغضب الضفدع الذي تجاوزته. هذا للمرح فقط.'],
 ['الطقس','تضرب الأعاصير والزوابع اللاعبين في اللحظة نفسها، وتُطبَّق إعدادات الطقس والرياح التي يختارها المضيف على الاثنين.'],
 ['الغرفة والإعدادات','يختار المضيف القواعد ويجب على الصديق الضغط على «قبول وجاهز». تُقفل الإعدادات بعد القبول. وبعد المباراة يضغط الاثنان على «إعادة» للعب مجددًا.']],
 hostNote:'اختر القواعد ثم أنشئ غرفتك. يمكنك تغييرها حتى يقبل صديقك.',gMatch:'قواعد المباراة',gPond:'البركة',gVis:'الظهور',fLives:'الأرواح',fCharge:'سرعة الشحن',fHard:'وضع الهاردكور (أوراق تذبل في 3.5 ثانية)',fBugs:'حشرات وعملات إضافية',fWeather:'الطقس',fPadSize:'حجم الأوراق',fGap:'المسافة بين الأوراق',fGusts:'هبّات الرياح',fProj:'إظهار المسار',fProjC:'إظهار لون المسار',fOpp:'إظهار ضفدع الخصم',
 oLife1:'1 · موت مفاجئ',oLife2:'روحان',oLife3:'3 أرواح',oSlow:'بطيء',oNormal:'عادي',oFast:'سريع',wAuto:'تلقائي',wClear:'صافٍ',wRain:'مطر',wMist:'ضباب',wPetals:'بتلات',wStorm:'عاصفة',wGlow:'توهج',oBig:'كبيرة',oSmall:'صغيرة',oClose:'قريبة',oFar:'بعيدة',oOff:'إيقاف',oLight:'خفيفة',oStrong:'قوية',vOn:'تشغيل',
 createOnline:'إنشاء غرفة عبر الإنترنت',copyCode:'نسخ الرمز',hostStatus:'أنشئ غرفة لتحصل على رمز من 6 خانات.',btnCreateFirst:'أنشئ غرفة أولًا',btnStart:'ابدأ المباراة',btnWaitAccept:'بانتظار قبول الصديق…',btnWaitJoin:'بانتظار انضمام الصديق…',
 joinNote:'أدخل رمز غرفة صديقك.',joinStatus:'أدخل رمز غرفة صديقك المكوّن من 6 خانات.',joinErrLen:'أدخل رمز الغرفة المكوّن من 6 خانات.',previewTitle:'إعدادات المباراة',previewIntro:'صديقك هو المضيف. راجع القواعد ثم اضغط <b>قبول وجاهز</b>.',waitingSettings:'بانتظار إعدادات المضيف…',scrollHint:'⬇ مرّر لرؤية المزيد من الإعدادات',reviewTap:'راجع الإعدادات ثم اضغط «قبول وجاهز».',accept:'قبول وجاهز',accepted:'✓ تم القبول — بانتظار بدء المضيف…',acceptedStatus:'لقد قبلت 1v1. بانتظار أن يبدأ المضيف المباراة…',noHost:'تعذّر الوصول إلى المضيف. تحقق من اتصالك وحاول مجددًا.',
 rHard:'هاردكور',rBugs:'حشرات وعملات',rProj:'المسار',rPadCol:'ألوان الأوراق',rOpp:'ضفدع الخصم',lives1:'1 (موت مفاجئ)',livesN:'{n} أرواح',neutral:'أبيض محايد',visible:'ظاهر',hidden:'مخفي',
 resTitle:'انتهت المباراة',rematch:'إعادة',toMenu:'العودة إلى القائمة',win:'فوز! 🏆',lose:'خسارة',winOver:'تجاوزت فانوس الضفدع الساقط وفزت! +{n} عملة (عملات اللاعبين معًا) و+1 👑 تاج.',winDist:'وصلت أبعد من خصمك. +{n} من عملاتك و+1 👑 تاج.',loseOver:'تجاوز خصمك فانوسك وأخذ العملات. لا تاج هذه المرة.',loseDist:'وصل خصمك أبعد وحصل على التاج. تحتفظ بعملاتك ({n}).',
 rmReadyHost:'صديقك جاهز للإعادة. اضغط «إعادة» لتبدأ.',rmReadyGuest:'صديقك يريد الإعادة. اضغط «إعادة» حين تكون جاهزًا.',rmNoConn:'الاتصال لم يعد متاحًا. عد إلى القائمة وأنشئ غرفة جديدة.',rmWaitHost:'بانتظار أن يطلب صديقك الإعادة…',rmWaitGuest:'بانتظار أن يبدأ المضيف الإعادة…',
 hostGot:'تم استلام إعدادات المضيف. اقبلها ليتمكن المضيف من البدء.',friendAccepted:'قبل صديقك الإعدادات. يمكنك بدء مباراة 1v1.',banAccepted:'✅ صديقك قبل 1v1! اضغط «ابدأ المباراة» عندما تكون جاهزًا.',ntfAccepted:'✅ الصديق قبل 1v1!',banJoined:'🎮 انضم صديقك إلى الغرفة. بانتظار قبوله لإعداداتك…',ntfJoined:'🎮 انضم صديق إلى غرفتك',banLeft:'غادر صديقك الغرفة.',connClosed:'أُغلق الاتصال بصديقك.',connected:'تم الاتصال بصديقك.',dcError:'خطأ في قناة البيانات. راجع وحدة تحكم المتصفح (F12).',
 roomCreated:'تم إنشاء الغرفة! شارك الرمز {code} مع صديقك. بانتظار انضمامه…',friendFound:'تم العثور على الصديق! جارٍ الاتصال…',roomErr:'خطأ في الاتصال بالغرفة: {e}',createFail:'تعذّر إنشاء الغرفة: {e}',joining:'جارٍ الانضمام إلى الغرفة {code}… الاتصال بالمضيف.',joinFail:'تعذّر الانضمام إلى الغرفة: {e}',codeCopied:'تم نسخ رمز الغرفة.',copyManual:'حدّد رمز الغرفة وانسخه يدويًا.',
 errReserve:'تعذّر حجز رمز للغرفة. حاول مرة أخرى.',errNoRoom:'الغرفة غير موجودة أو لم تعد متاحة. تحقق من الرمز.',errOwn:'لا يمكنك الانضمام إلى غرفتك من الجلسة نفسها.',errRtc:'WebRTC غير متاح في هذا المتصفح.',connFail:'فشل الاتصال (ICE: {ice}؛ المرشحون host {h}، srflx {s}، relay {r}). افتح وحدة تحكم المتصفح (F12) للتشخيص.',iceDisc:'انقطع ICE مؤقتًا؛ جارٍ محاولة الاستعادة…',peerDisc:'انقطع الاتصال بين اللاعبين مؤقتًا؛ جارٍ محاولة الاستعادة…',netOk:'تم الاتصال بالشبكة؛ جارٍ فتح قناة اللعب…',
 started1:'بدأت المباراة! إذا سقط ضفدع فعلى الآخر تجاوز فانوسه ليفوز.',startedN:'بدأت المباراة! لكل لاعب {n} أرواح. يخرج الضفدع عند فقدانها كلها.',oppFell:'سقط خصمك!',youFell:'لقد سقطت! 👀 وضع المشاهدة. على خصمك تجاوز فانوسك ليفوز.',withering:'🍂 الورقة تذبل!',
 vsConn:'VS · جارٍ الاتصال…',pts:'نقطة',fallen:'سقط',spectating:'👀 مشاهدة (عليه تجاوز 🏮 الخاص بك)',passLantern:'🏮 تجاوز فانوسه لتفوز',youFellLbl:'سقطت هنا',vsFellLbl:'سقط الخصم'},
 ru:{menuBtn:'👑 Играть с другом (1v1)',crowns:'Короны',crownsTip:'Всего побед в 1v1',homeTitle:'Играть с другом',homeSub:'Онлайн 1v1 в приватной комнате',rulesLbl:'Правила:',rulesTxt:'Победитель забирает монеты обоих игроков и получает корону.',readMore:'Подробнее',create:'Создать комнату',join:'Войти в комнату',close:'Закрыть',back:'Назад',
 rulesTitle:'Как работает 1v1',rules:[
 ['Один пруд на двоих','Вы с другом прыгаете по одному и тому же пруду: листья, жуки, бонусы и бури одинаковы, а лягушка друга показывается на вашем экране в реальном времени.'],
 ['Жизни','Хозяин выбирает 1 жизнь (внезапная смерть) или 2–3 жизни. Лягушка выбывает, только когда потеряет все жизни.'],
 ['Как победить','Когда одна лягушка падает, другая продолжает прыгать. Выжившая побеждает, если проходит мимо фонаря 🏮 упавшей, и получает монеты обоих игроков и 👑 корону.'],
 ['Если выживший тоже упал','Корону получает тот, кто зашёл дальше. Каждый оставляет только свои монеты, а тот, кто упал раньше, остаётся без короны. Ничья решается по очкам, затем по тому, кто продержался дольше.'],
 ['Режим наблюдателя','Упавшая лягушка остаётся на месте падения с оглушённым лицом и фонарём. Её игрок смотрит за соперником, пока тот ещё позади фонаря.'],
 ['Без промедления','Если стоять на любом листе (обычном, золотом, пузырьковом…) 5 секунд, он плавно завянет. Через несколько секунд он утонет, так что прыгайте!'],
 ['Дразнилки','Если вы обгоняете живую позицию соперника, ваша лягушка дразнится, а обогнанная злится. Это просто для веселья.'],
 ['Погода','Циклоны и торнадо накрывают обоих игроков одновременно, а настройки погоды и ветра хозяина действуют для обоих.'],
 ['Комната и настройки','Хозяин выбирает правила, а друг должен нажать «Принять и готов». После принятия настройки блокируются. После матча оба нажимают «Реванш», чтобы сыграть снова.']],
 hostNote:'Выберите правила и создайте комнату. Менять их можно, пока друг не принял.',gMatch:'Правила матча',gPond:'Пруд',gVis:'Видимость',fLives:'Жизни',fCharge:'Скорость заряда',fHard:'Хардкор (листья вянут за 3,5 с)',fBugs:'Жуки и бонусные монеты',fWeather:'Погода',fPadSize:'Размер листьев',fGap:'Расстояние между листьями',fGusts:'Порывы ветра',fProj:'Показывать траекторию',fProjC:'Показывать цвет траектории',fOpp:'Показывать лягушку соперника',
 oLife1:'1 · внезапная смерть',oLife2:'2 жизни',oLife3:'3 жизни',oSlow:'Медленно',oNormal:'Обычно',oFast:'Быстро',wAuto:'Авто',wClear:'Ясно',wRain:'Дождь',wMist:'Туман',wPetals:'Лепестки',wStorm:'Буря',wGlow:'Сияние',oBig:'Большие',oSmall:'Маленькие',oClose:'Близко',oFar:'Далеко',oOff:'Выкл',oLight:'Слабые',oStrong:'Сильные',vOn:'Вкл',
 createOnline:'Создать онлайн-комнату',copyCode:'Копировать код',hostStatus:'Создайте комнату, чтобы получить код из 6 символов.',btnCreateFirst:'Сначала создайте комнату',btnStart:'Начать матч',btnWaitAccept:'Ждём, пока друг примет…',btnWaitJoin:'Ждём друга…',
 joinNote:'Введите код комнаты друга.',joinStatus:'Введите 6-символьный код комнаты друга.',joinErrLen:'Введите 6-символьный код комнаты.',previewTitle:'Настройки матча',previewIntro:'Ваш друг — хозяин. Проверьте правила и нажмите <b>Принять и готов</b>.',waitingSettings:'Ждём настройки хозяина…',scrollHint:'⬇ Прокрутите, чтобы увидеть остальные настройки',reviewTap:'Проверьте настройки и нажмите «Принять и готов».',accept:'Принять и готов',accepted:'✓ Принято — ждём, пока хозяин начнёт…',acceptedStatus:'Вы приняли 1v1. Ждём, пока хозяин начнёт матч…',noHost:'Не удалось связаться с хозяином. Проверьте соединение и попробуйте снова.',
 rHard:'Хардкор',rBugs:'Жуки и монеты',rProj:'Траектория',rPadCol:'Цвета листьев',rOpp:'Лягушка соперника',lives1:'1 (внезапная смерть)',livesN:'{n} жизни',neutral:'Нейтральный белый',visible:'Видна',hidden:'Скрыта',
 resTitle:'Матч окончен',rematch:'Реванш',toMenu:'В меню',win:'Победа! 🏆',lose:'Поражение',winOver:'Вы прошли мимо фонаря упавшей лягушки и победили! +{n} монет (монеты обоих игроков) и +1 👑 корона.',winDist:'Вы зашли дальше соперника. +{n} своих монет и +1 👑 корона.',loseOver:'Соперник прошёл мимо вашего фонаря и забрал монеты. В этот раз без короны.',loseDist:'Соперник зашёл дальше и получил корону. Свои {n} монет вы оставляете себе.',
 rmReadyHost:'Друг готов к реваншу. Нажмите «Реванш», чтобы начать.',rmReadyGuest:'Друг хочет реванш. Нажмите «Реванш», когда будете готовы.',rmNoConn:'Соединение больше недоступно. Вернитесь в меню и создайте новую комнату.',rmWaitHost:'Ждём, пока друг запросит реванш…',rmWaitGuest:'Ждём, пока хозяин начнёт реванш…',
 hostGot:'Настройки хозяина получены. Примите их, чтобы хозяин мог начать.',friendAccepted:'Друг принял настройки. Можно начинать матч 1v1.',banAccepted:'✅ Друг ПРИНЯЛ 1v1! Нажмите «Начать матч», когда будете готовы.',ntfAccepted:'✅ Друг принял 1v1!',banJoined:'🎮 Друг вошёл в комнату. Ждём, пока он примет ваши настройки…',ntfJoined:'🎮 Друг вошёл в вашу комнату',banLeft:'Друг покинул комнату.',connClosed:'Соединение с другом закрыто.',connected:'Соединено с другом.',dcError:'Ошибка канала данных. Проверьте консоль браузера (F12).',
 roomCreated:'Комната создана! Отправьте код {code} другу. Ждём его входа…',friendFound:'Друг найден! Подключаемся…',roomErr:'Ошибка подключения к комнате: {e}',createFail:'Не удалось создать комнату: {e}',joining:'Входим в комнату {code}… Подключаемся к хозяину.',joinFail:'Не удалось войти в комнату: {e}',codeCopied:'Код комнаты скопирован.',copyManual:'Выделите и скопируйте код комнаты вручную.',
 errReserve:'Не удалось зарезервировать код комнаты. Попробуйте ещё раз.',errNoRoom:'Комната не найдена или больше недоступна. Проверьте код.',errOwn:'Нельзя войти в собственную комнату из той же сессии.',errRtc:'WebRTC недоступен в этом браузере.',connFail:'Не удалось подключиться (ICE: {ice}; кандидаты host {h}, srflx {s}, relay {r}). Откройте консоль браузера (F12) для диагностики.',iceDisc:'ICE временно отключён; пробуем восстановить…',peerDisc:'Соединение между игроками временно прервано; пробуем восстановить…',netOk:'Сеть подключена; открываем игровой канал…',
 started1:'Матч начался! Если лягушка упадёт, другой нужно пройти мимо её фонаря, чтобы победить.',startedN:'Матч начался! У каждого {n} жизни. Лягушка выбывает, потеряв все.',oppFell:'Ваш соперник упал!',youFell:'Вы упали! 👀 Режим наблюдателя. Сопернику нужно пройти мимо вашего фонаря, чтобы победить.',withering:'🍂 Лист вянет!',
 vsConn:'VS · Подключение…',pts:'оч.',fallen:'упал',spectating:'👀 Наблюдение (ему нужно пройти мимо вашего 🏮)',passLantern:'🏮 пройдите мимо его фонаря, чтобы победить',youFellLbl:'ВЫ УПАЛИ ЗДЕСЬ',vsFellLbl:'СОПЕРНИК УПАЛ'}
};
const MP={
 active:false,started:false,finished:false,isHost:false,role:'',transport:'',roomCode:'',pc:null,dc:null,fbToken:'',fbUid:'',fbTokenExpiry:0,roomPoll:null,roomBusy:false,
 id:'',remoteId:'',peerReady:false,rematchRequested:false,peerRematchRequested:false,settings:{weather:'auto',showProjectile:true,showProjectileColor:true,hardcore:false},
 tauntT:0,angryT:0,myFall:null,fellOrder:[],mGustClock:0,mGustN:0,mNextGust:-1,seed:1,sendAcc:0,remoteTarget:null,remoteVisual:null,remotePath:[],result:null,resultApplied:false,localDead:false,matchApplied:false,previousZen:false,previousWm:0,previousWc:'clear',
 makeId(){const a=new Uint8Array(8);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<a.length;i++)a[i]=Math.random()*256|0}return Array.from(a,x=>x.toString(16).padStart(2,'0')).join('')},
 makeRoomCode(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const a=new Uint8Array(6);try{crypto.getRandomValues(a)}catch(e){for(let i=0;i<6;i++)a[i]=Math.random()*256|0}return Array.from(a,x=>chars[x%chars.length]).join('')},
 padRandom(index,salt=0){let x=(this.seed^Math.imul((index+1)>>>0,0x9e3779b1)^salt)>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296},
 withPadRandom(index,fn){let x=(this.seed^Math.imul((index+1)>>>0,0x85ebca6b)^0x27d4eb2d)>>>0;const orig=Math.random;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296};try{return fn()}finally{Math.random=orig}},
 T(k,v){const t=MP_L[S.lang]||MP_L.en;let x=t[k];if(x==null)x=MP_L.en[k];if(x==null)return k;return typeof x==='string'?x.replace(/\{(\w+)\}/g,(m,n)=>v&&v[n]!=null?v[n]:''):x},
 applyLang(){const rtl=S.lang==='ar';document.querySelectorAll('.mp-modal,#mp-hud').forEach(e=>{e.dir=rtl?'rtl':'ltr'});
  document.querySelectorAll('[data-mp]').forEach(e=>{e.textContent=this.T(e.dataset.mp)});
  document.querySelectorAll('[data-mp-html]').forEach(e=>{e.innerHTML=this.T(e.dataset.mpHtml)});
  document.querySelectorAll('[data-mp-ph]').forEach(e=>{e.placeholder=this.T(e.dataset.mpPh)});
  document.querySelectorAll('[data-mp-title]').forEach(e=>{e.title=this.T(e.dataset.mpTitle)});
  const rl=$('mp-rules-list');if(rl)rl.innerHTML=this.T('rules').map((r,i)=>'<li><b>'+(i+1)+'. '+r[0]+'</b><span>'+r[1]+'</span></li>').join('');
  if($('mp-host-start'))this.updateHostBtn();
  const ab=$('mp-accept-settings');if(ab)ab.textContent=this.accepted?this.T('accepted'):this.T('accept');
  if($('mp-settings-preview')&&this.settings&&this.role==='guest'&&this.peerJoined!==undefined&&!$('mp-guest-preview').classList.contains('hide'))this.renderPreview(this.settings);
  if(this.active&&!this.finished)this.updateHud()},
 status(id,msg){const el=$(id);if(el)el.textContent=msg},
 showScreen(which){['mp-home','mp-host','mp-join','mp-guest-preview','mp-rules'].forEach(id=>$(id)?.classList.toggle('hide',id!=='mp-'+which));},
 SET_IDS:['mp-lives','mp-charge','mp-hardcore','mp-bugs','mp-weather','mp-padsize','mp-gap','mp-gusts','mp-projectile','mp-projectile-color','mp-opponent'],
 DEFAULTS:{weather:'auto',showProjectile:true,showProjectileColor:true,hardcore:false,lives:1,chargeSpeed:'normal',padSize:'normal',gap:'normal',gusts:'normal',bugs:true,showOpponent:true},
 peerJoined:false,accepted:false,gustClock:0,gustN:0,nextGust:30,
 clean(s){const D=this.DEFAULTS,o=Object.assign({},D,s&&typeof s==='object'?s:{});const pick=(v,list,d)=>list.includes(v)?v:d;o.weather=pick(o.weather,['auto','clear','rain','mist','petals','storm','glow'],'auto');o.lives=Math.max(1,Math.min(3,parseInt(o.lives,10)||1));o.chargeSpeed=pick(o.chargeSpeed,['slow','normal','fast'],'normal');o.padSize=pick(o.padSize,['big','normal','small'],'normal');o.gap=pick(o.gap,['close','normal','far'],'normal');o.gusts=pick(o.gusts,['off','light','normal','strong'],'normal');['showProjectile','showProjectileColor','hardcore','bugs','showOpponent'].forEach(k=>o[k]=!!o[k]);return o},
 readSettings(){const v=id=>$(id)?$(id).value:undefined,c=(id,d)=>$(id)?$(id).checked:d;this.settings=this.clean({weather:v('mp-weather'),showProjectile:c('mp-projectile',true),showProjectileColor:c('mp-projectile-color',true),hardcore:c('mp-hardcore',false),lives:v('mp-lives'),chargeSpeed:v('mp-charge'),padSize:v('mp-padsize'),gap:v('mp-gap'),gusts:v('mp-gusts'),bugs:c('mp-bugs',true),showOpponent:c('mp-opponent',true)});return this.settings},
 chargeK(){const s=this.settings||this.DEFAULTS;return (s.hardcore?2:1)*({slow:.75,normal:1,fast:1.4}[s.chargeSpeed]||1)},
 gapK(){return {close:.86,normal:1,far:1.12}[(this.settings||this.DEFAULTS).gap]||1},
 padK(){return {big:1.22,normal:1,small:.82}[(this.settings||this.DEFAULTS).padSize]||1},
 gustPush(){return {light:22,normal:34,strong:52}[(this.settings||this.DEFAULTS).gusts]||34},
 gustGap(n){const r=mulberry((this.seed^Math.imul(n+1,0x9e3779b1))>>>0);return 16+r()*10},
 gustTick(dt){const s=this.settings||this.DEFAULTS;if(!this.started||this.finished||s.gusts==='off')return;const w=FT.wind;if(w.t>0)return;this.gustClock+=dt;if(this.gustClock>=this.nextGust){const r=mulberry((this.seed^Math.imul(this.gustN+7,0x85ebca6b))>>>0);w.T=w.t=4.5;w.d=r()<.5?-1:1;this.gustN++;this.gustClock=0;this.nextGust=this.gustGap(this.gustN);try{whoosh(2.4)}catch(e){}}},
 banner(msg,kind){const b=$('mp-host-banner');if(!b)return;if(!msg){b.classList.add('hide');b.textContent='';return}b.className='mp-banner '+(kind||'info');b.textContent=msg;void b.offsetWidth;b.classList.add('pop')},
 notify(msg){try{toast(msg)}catch(e){}try{[0,1,2].forEach(j=>tone(PENT[j+4],.35,'sine',.08,0,j*.1))}catch(e){}try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(e){}},
 updateHostBtn(){const b=$('mp-host-start');if(!b)return;let t=this.T('btnCreateFirst'),on=false;if(this.roomCode){if(this.peerReady){t=this.T('btnStart');on=true}else if(this.peerJoined)t=this.T('btnWaitAccept');else t=this.T('btnWaitJoin')}b.textContent=t;b.disabled=!on;b.classList.toggle('go',on)},
 setAccepted(a){const b=$('mp-accept-settings');if(!b)return;this.accepted=!!a;b.disabled=!!a;b.classList.toggle('accepted',!!a);b.textContent=a?this.T('accepted'):this.T('accept');if(a)this.status('mp-ready-status',this.T('acceptedStatus'))},
 checkHint(){const sc=$('mp-preview-scroll'),h=$('mp-scroll-hint');if(!sc||!h)return;h.classList.toggle('hide',sc.scrollHeight-sc.clientHeight<6||sc.scrollTop+sc.clientHeight>=sc.scrollHeight-6)},
 renderPreview(s){const el=$('mp-settings-preview');if(!el)return;requestAnimationFrame(()=>requestAnimationFrame(()=>this.checkHint()));s=this.clean(s);const T=(k,v)=>this.T(k,v),
  W={auto:T('wAuto'),clear:T('wClear'),rain:T('wRain'),mist:T('wMist'),petals:T('wPetals'),storm:T('wStorm'),glow:T('wGlow')},on=v=>v?T('vOn'):T('oOff'),
  lv={slow:T('oSlow'),normal:T('oNormal'),fast:T('oFast')},ps={big:T('oBig'),normal:T('oNormal'),small:T('oSmall')},gp={close:T('oClose'),normal:T('oNormal'),far:T('oFar')},gu={off:T('oOff'),light:T('oLight'),normal:T('oNormal'),strong:T('oStrong')};
  const rows=[[T('fLives'),s.lives>1?T('livesN',{n:s.lives}):T('lives1')],[T('fCharge'),lv[s.chargeSpeed]],[T('rHard'),on(s.hardcore)],[T('rBugs'),on(s.bugs)],[T('fWeather'),W[s.weather]],[T('fPadSize'),ps[s.padSize]],[T('fGap'),gp[s.gap]],[T('fGusts'),gu[s.gusts]],[T('rProj'),on(s.showProjectile)],[T('rPadCol'),s.showProjectileColor?T('vOn'):T('neutral')],[T('rOpp'),s.showOpponent?T('visible'):T('hidden')]];
  el.innerHTML=rows.map(r=>'<div class="mp-row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>').join('')},
 settingsText(s){s=this.clean(s);return 'Lives: '+s.lives+' · Weather: '+s.weather+' · Pads: '+s.padSize+'/'+s.gap+' · Wind: '+s.gusts+' · Charge: '+s.chargeSpeed+' · Hardcore: '+(s.hardcore?'On':'Off')},
 open(){this.disconnect();this.showScreen('home');$('friend-ov').classList.remove('hide')},
 closeUI(){this.disconnect();$('friend-ov').classList.add('hide')},
 configureHost(){this.isHost=true;this.role='host';this.settings=this.readSettings();this.showScreen('host');this.status('mp-host-status',this.T('hostStatus'));$('mp-room-code').textContent='------';this.peerReady=false;this.peerJoined=false;this.banner('');this.updateHostBtn()},
 configureJoin(){this.isHost=false;this.role='guest';this.showScreen('join');this.status('mp-join-status',this.T('joinStatus'));$('mp-join-room-code').value=''},
 send(msg){
  if(this.dc&&this.dc.readyState==='open'){try{this.dc.send(JSON.stringify(msg));return true}catch(e){return false}}
  return false
 },
 receive(msg){if(!msg||typeof msg!=='object')return;
  if(msg.type==='REMATCH_REQUEST'){this.peerRematchRequested=true;if(this.isHost){this.status('mp-result-body',this.T('rmReadyHost'));this.tryRematch()}else this.status('mp-result-body',this.T('rmReadyGuest'));return}
   if(msg.type==='REMATCH_START'&&!this.isHost){this.startLocal(msg.seed,msg.settings,'guest');return}
   if(msg.type==='CONFIG'&&!this.isHost){this.settings=this.clean(msg.settings||this.settings);this.renderPreview(this.settings);this.status('mp-ready-status',this.T('reviewTap'));this.setAccepted(false);this.showScreen('guest-preview');requestAnimationFrame(()=>requestAnimationFrame(()=>this.checkHint()));this.status('mp-join-status',this.T('hostGot'));return}
  if(msg.type==='READY'&&this.isHost){this.peerReady=true;this.peerJoined=true;this.status('mp-host-status',this.T('friendAccepted'));this.SET_IDS.forEach(id=>{if($(id))$(id).disabled=true});this.updateHostBtn();this.banner(this.T('banAccepted'),'ok');this.notify(this.T('ntfAccepted'));return}
  if(msg.type==='HELLO'&&this.isHost){this.peerReady=false;this.peerJoined=true;this.SET_IDS.forEach(id=>{if($(id))$(id).disabled=false});this.updateHostBtn();this.banner(this.T('banJoined'),'info');this.notify(this.T('ntfJoined'));this.sendConfig();return}
  if(msg.type==='STATE'){this.remoteTarget=msg;this.remotePath.push({x:Number(msg.x)||0,y:WY+(Number(msg.y)||0),l:1});if(this.remotePath.length>36)this.remotePath.shift();this.updateHud();if(this.isHost){if(msg.dead)this.noteFell('guest');this.judge()}return}
  if(msg.type==='FALL'){this.remoteTarget=Object.assign(this.remoteTarget||{},msg,{dead:true});if(this.isHost){this.noteFell('guest');this.judge()}else toast(this.T('oppFell'));return}
  if(msg.type==='TAUNT'&&this.started&&!this.finished&&!this.localDead){this.angryT=2.4;this.tauntT=0;say(fx,fy-74,'😡','#ff6b6b');try{tone(196,.25,'sawtooth',.08,147)}catch(e){}return}
  if(msg.type==='GUST'&&!this.isHost&&this.started&&!this.finished){mpStartGust(msg.k,msg.d,Number(msg.dur)||3.5);return}
  if(msg.type==='START'&&!this.isHost){this.startLocal(msg.seed,msg.settings,'guest');return}
  if(msg.type==='RESULT'&&!this.isHost){this.applyResult(msg);return}
 },
 sendConfig(){if(!this.isHost)return;this.readSettings();this.send({type:'CONFIG',settings:this.settings});},
 startHost(){if(!this.isHost||!this.peerReady)return;if(this.roomCode)llRoomRequest(this.roomCode,'PATCH',{status:'playing'}).catch(()=>{});let seed;try{const a=new Uint32Array(1);crypto.getRandomValues(a);seed=a[0]||1}catch(e){seed=(Math.random()*0xffffffff)>>>0}this.seed=seed;this.send({type:'START',seed,settings:this.settings});this.startLocal(seed,this.settings,'host')},
 requestRematch(){if(!this.active||!this.finished||!this.dc||this.dc.readyState!=='open'){this.status('mp-result-body',this.T('rmNoConn'));return}this.rematchRequested=true;this.send({type:'REMATCH_REQUEST'});this.status('mp-result-body',this.isHost?this.T('rmWaitHost'):this.T('rmWaitGuest'));if(this.isHost)this.tryRematch()},
 tryRematch(){if(!this.isHost||!this.rematchRequested||!this.peerRematchRequested||!this.finished)return;let seed;try{const a=new Uint32Array(1);crypto.getRandomValues(a);seed=a[0]||1}catch(e){seed=(Math.random()*0xffffffff)>>>0}this.seed=seed;this.send({type:'REMATCH_START',seed,settings:this.settings});this.startLocal(seed,this.settings,'host')},
 startLocal(seed,settings,role){
  this.rematchRequested=false;this.peerRematchRequested=false;this.active=true;this.started=true;this.finished=false;this.result=null;this.resultApplied=false;this.localDead=false;this.role=role;this.isHost=role==='host';this.seed=(seed>>>0)||1;this.settings=this.clean(settings);this.gustClock=0;this.gustN=0;this.nextGust=this.gustGap(0)+14;this.tauntT=0;this.angryT=0;this.myFall=null;this.fellOrder=[];this.mGustClock=0;this.mGustN=0;this.mNextGust=-1;gust.t=0;gust.a=0;gust.x=0;this.remoteTarget=null;this.remoteVisual=null;this.remotePath=[];this.sendAcc=0;if(!this.matchApplied){this.previousZen=!!S.zen;this.previousWm=wm;this.previousWc=wc}this.matchApplied=true;MP_SAVE_BLOCK=true;S.zen=false;boostNext=false;FT.weekly=0;applyLang();
  $('friend-ov').classList.add('hide');$('mp-result-ov').classList.add('hide');$('menu').classList.add('hide');$('over').classList.add('hide');$('mp-hud').classList.remove('hide');$('hint').classList.remove('hide');
  const wi=WM.indexOf(this.settings.weather);wm=wi<0?0:wi;wc=wm?WM[wm]:'clear';wt=0;setWBtn();
  newGame();paused=false;st='ready';hearts=maxH();FT.wind.t=0;hud();this.updateHud();toast(this.settings.lives>1?this.T('startedN',{n:this.settings.lives}):this.T('started1'));
 },
 statePacket(){const expr=(st==='splash'||this.localDead)?'dizzy':this.tauntT>0?'taunt':this.angryT>0?'angry':happyT>0?'happy':st==='jump'?'jump':st==='ready'&&pv>.58?'charge':'idle';return {type:'STATE',x:fx,y:fy-WY,pad:cur,score:sc,hearts,dead:!!this.localDead,fallPad:this.myFall?this.myFall.pad:undefined,fallX:this.myFall?this.myFall.x:undefined,st,pose:st==='jump'?2:0,expr,skin:S.skin,hat:S.hat,outfit:S.outfit,jewel:S.jewel,trail:S.trail,earned,stamp:Date.now()}} ,
 tick(dt){
  if(!this.active)return;
  if(this.remoteTarget&&this.remoteVisual){const k=Math.min(1,dt*10);this.remoteVisual.x+=(this.remoteTarget.x-this.remoteVisual.x)*k;this.remoteVisual.y+=(this.remoteTarget.y-this.remoteVisual.y)*k;this.remoteVisual.dead=!!this.remoteTarget.dead;this.remoteVisual.pad=this.remoteTarget.pad;this.remoteVisual.score=this.remoteTarget.score;this.remoteVisual.hearts=this.remoteTarget.hearts;this.remoteVisual.pose=this.remoteTarget.pose;this.remoteVisual.expr=this.remoteTarget.expr;this.remoteVisual.skin=this.remoteTarget.skin;this.remoteVisual.hat=this.remoteTarget.hat;this.remoteVisual.outfit=this.remoteTarget.outfit;this.remoteVisual.jewel=this.remoteTarget.jewel;this.remoteVisual.trail=this.remoteTarget.trail;this.remoteVisual.earned=this.remoteTarget.earned}
  else if(this.remoteTarget){this.remoteVisual=Object.assign({},this.remoteTarget)}
  if(this.tauntT>0)this.tauntT=Math.max(0,this.tauntT-dt);if(this.angryT>0)this.angryT=Math.max(0,this.angryT-dt);
  if(this.localDead&&!this.finished){fy=WY-2+Math.sin(T*2.2)*2;const rv=this.remoteVisual||this.remoteTarget;if(rv&&Number.isFinite(rv.x)){tcam=rv.x-W*.25;const rp=rv.pad|0;while(pads.length-rp<8&&pads.length<6000){const l=pads[pads.length-1],nx=l.x+nextPadSpacing(pads.length,false);pads.push(mkPad(nx,pads.length));MP.withPadRandom(pads.length,()=>spawnBug(l.x,nx))}}$('hint').classList.add('hide')}
  if(this.started&&!this.finished){this.gustSchedule(dt);if(this.isHost)this.judge()}
  if(this.started&&!this.finished){this.sendAcc+=dt;if(this.sendAcc>=.09){this.sendAcc=0;this.send(this.statePacket())}}
  this.updateHud();
 },
 updateHud(){const el=$('mp-hud');if(!el)return;if(!this.active){el.classList.add('hide');return}const r=this.remoteTarget||this.remoteVisual;if(!r){el.textContent=this.T('vsConn');return}el.innerHTML='VS <b>#'+Math.max(1,(r.pad|0)+1)+'</b> · '+(r.score|0)+' '+this.T('pts')+' · '+('❤️'.repeat(Math.max(0,Math.min(5,r.hearts|0))))+(r.dead?' · '+this.T('fallen'):'')+(this.localDead&&!r.dead&&!this.finished?' · '+this.T('spectating'):'')+(!this.localDead&&r.dead&&!this.finished?' · '+this.T('passLantern'):'')},
 drawOpponent(fs){const r=this.remoteVisual;if(this.settings&&this.settings.showOpponent===false)return;if(!r||!Number.isFinite(r.x)||!Number.isFinite(r.y))return;const dead=!!r.dead,x=dead&&Number.isFinite(r.fallX)?r.fallX:r.x,y=dead?WY-2+Math.sin(T*2.2+1)*2:WY+r.y;
  g.save();g.globalAlpha=dead?.7:1;
  if(x-cam>-100&&x-cam<W+100){g.fillStyle='rgba(0,30,30,.28)';g.beginPath();g.ellipse(x,y+7,23*fs,7*fs,0,0,7);g.fill();
   const skin=SK[Math.max(0,Math.min(SK.length-1,r.skin|0))]||SK[0],pose=r.pose===2?2:0;
   const tr=TR[Math.max(0,Math.min(TR.length-1,r.trail|0))]||TR[0];
   if(this.remotePath.length>2){const pts=this.remotePath.slice(-24).map((p,i)=>({x:p.x,y:p.y-12,l:(i+1)/this.remotePath.length}));trRibbon(g,pts,tr,.68)}
   frog(g,x,y,dead?fs*.6:fs,skin,dead?0:pose,0,0,r.hat|0,dead?'dizzy':(r.expr||'idle'),r.outfit|0,r.jewel|0);
   g.font='700 13px Fredoka,system-ui,sans-serif';g.textAlign='center';g.lineWidth=3.5;g.strokeStyle='rgba(10,45,55,.75)';g.fillStyle='#fff';const label='VS #'+Math.max(1,(r.pad|0)+1);g.strokeText(label,x,y-68*fs);g.fillText(label,x,y-68*fs);
  }
  g.restore();
 },
 lanternAt(i){if(!this.active)return '';if(this.localDead&&this.myFall&&this.myFall.pad===i)return 'me';const r=this.remoteTarget;if(r&&r.dead){const fp=Number.isFinite(r.fallPad)?r.fallPad:(r.pad|0);if(fp===i)return 'opp'}return ''},
 noteFell(side){if(!this.fellOrder.includes(side))this.fellOrder.push(side)},
 onLand(prev,now){if(!this.started||this.finished||this.localDead)return;const r=this.remoteTarget;if(!r||r.dead)return;const op=r.pad|0;if(prev<=op&&now>op){this.tauntT=2.4;this.angryT=0;say(fx,fy-74,'😏','#fff');this.send({type:'TAUNT',pad:now})}},
 idleWither(dt,p){if(!p||this.finished||this.localDead)return;
  if(p.wb!=null&&p.wb<1){p.wb=Math.min(1,p.wb+dt/1.2);if(p.wb>=1)this.stripLeaf(p);return}
  if(p.sink)return;
  p.mpIdle=(p.mpIdle||0)+dt;
  if(p.mpIdle>=5){p.sink=true;p.sinkMax=this.settings&&this.settings.hardcore?3.5:4;p.sinkT=0;p.sinkRise=0;p.wb=0;say(fx,fy-70,this.T('withering'),'#ffc83d');try{tone(330,.3,'triangle',.12,196)}catch(e){}}},
 stripLeaf(p){p.gold=0;p.shd=false;p.fl=0;p.bounce=false;p.log=0;p.magnet=false;p.clover=false;p.slow=false;p.glily=0;p.drift=0;if(p.shrink){p.shrink=0;if(p.r0)p.r=p.r0}},
 gustSchedule(dt){if(!this.isHost||!this.started||this.finished)return;
  const stormy=(wm==0?wc:WM[wm])==='storm';
  if(this.mNextGust<0){const r0=mulberry((this.seed^0x5bd1e995)>>>0);this.mNextGust=stormy?6:40+r0()*50;this.mGustClock=0}
  this.mGustClock+=dt;
  if(this.mGustClock>=this.mNextGust){const r=mulberry((this.seed^Math.imul(this.mGustN+31,0x9e3779b1))>>>0),k=r()<.5?0:1,d=r()<.5?-1:1,dur=3+r()*1.5;this.mGustN++;this.mGustClock=0;this.mNextGust=stormy?18+r()*18:70+r()*80;
   this.send({type:'GUST',k,d,dur});mpStartGust(k,d,dur)}},
 playerFell(){if(!this.active||!this.started||this.finished||this.localDead)return;
  this.localDead=true;this.myFall={pad:cur,x:fx,score:sc,earned:Math.round(Number(earned)||0)};st='spectate';fy=WY-2;
  this.send(Object.assign(this.statePacket(),{type:'FALL',dead:true,pad:cur,fallPad:cur,fallX:fx,score:sc,hearts:0,earned}));
  $('hint').classList.add('hide');
  if(this.isHost){this.noteFell('host');this.judge()}
  if(!this.finished)toast(this.T('youFell'))},
 /* Host-only referee. Decides when a match ends:
    - one frog fell, the other is alive and passes the fallen frog's lantern  -> survivor wins ALL run coins + Crown
    - both fell: the farther one gets the Crown; if the later faller never passed the first fall spot, each frog only keeps its OWN coins */
 judge(){if(!this.isHost||!this.started||this.finished||this.resultApplied)return;
  const r=this.remoteTarget;if(!r)return;
  const hDead=!!this.localDead,gDead=!!r.dead;if(!hDead&&!gDead)return;
  const hPad=hDead&&this.myFall?this.myFall.pad:cur,gPad=gDead?(Number.isFinite(r.fallPad)?r.fallPad:(r.pad|0)):(r.pad|0);
  if(hDead&&!gDead){if(gPad>hPad)this.finishWith('guest','overtake');return}
  if(gDead&&!hDead){if(hPad>gPad)this.finishWith('host','overtake');return}
  const first=this.fellOrder[0]||'host',second=first==='host'?'guest':'host',fp=first==='host'?hPad:gPad,sp=second==='host'?hPad:gPad;
  if(sp>fp){this.finishWith(second,'overtake');return}
  const hs=this.myFall?this.myFall.score:sc,gs=Number(r.score)||0;let w;
  if(hPad!==gPad)w=hPad>gPad?'host':'guest';else if(hs!==gs)w=hs>gs?'host':'guest';else w=second;
  this.finishWith(w,'distance')},
 finishWith(winnerRole,mode){if(!this.isHost||this.resultApplied)return;this.finished=true;
  const hE=Math.max(0,Math.round(Number(this.myFall?this.myFall.earned:earned)||0)),gE=Math.max(0,Math.round(Number(this.remoteTarget?.earned)||0));
  let hostCoins=hE,guestCoins=gE;
  if(mode==='overtake'){const all=hE+gE;hostCoins=winnerRole==='host'?all:0;guestCoins=winnerRole==='guest'?all:0}
  const result={type:'RESULT',winnerRole,crownRole:winnerRole,mode,hostCoins,guestCoins,hostEarned:hE,guestEarned:gE};
  this.result=result;this.send(result);this.applyResult(result)},
 finish(winnerRole){this.finishWith(winnerRole,'overtake')},
 applyResult(result){if(this.resultApplied)return;this.resultApplied=true;this.finished=true;this.result=result;
  const me=this.isHost?'host':'guest',didWin=result.winnerRole===me,mode=result.mode||'overtake';
  const mine=Math.max(0,Math.round(Number(this.isHost?result.hostCoins:result.guestCoins)||0));
  if(didWin||mine>0){MP_SAVE_BLOCK=false;S.coins=(Number(S.coins)||0)+mine;if(didWin)S.crowns=(Number(S.crowns)||0)+1;saveNow();hud()}
  const title=$('mp-result-title'),body=$('mp-result-body');title.textContent=this.T(didWin?'win':'lose');
  body.textContent=this.T(didWin?(mode==='overtake'?'winOver':'winDist'):(mode==='overtake'?'loseOver':'loseDist'),{n:mine});
  $('mp-result-ov').classList.remove('hide');$('mp-hud').classList.add('hide');
 },
 disconnect(){const restoreMatch=this.matchApplied;if(this.roomPoll){clearInterval(this.roomPoll);this.roomPoll=null}if(this.isHost&&this.roomCode&&this.transport==='firebase-webrtc')llRoomRequest(this.roomCode,'PATCH',{status:'closed'}).catch(()=>{});try{this.dc?.close()}catch(e){}this.dc=null;try{this.pc?.close()}catch(e){}this.pc=null;this.remoteId='';this.peerReady=false;this.transport='';this.active=false;this.started=false;this.finished=false;this.result=null;this.resultApplied=false;this.localDead=false;this.remoteTarget=null;this.remoteVisual=null;this.remotePath=[];this.roomCode='';this.roomBusy=false;$('mp-hud')?.classList.add('hide');this.SET_IDS.forEach(id=>{if($(id))$(id).disabled=false});this.peerJoined=false;this.banner('');if($('mp-host-start'))this.updateHostBtn();this.setAccepted(false);this.status('mp-ready-status',this.T('reviewTap'));if(restoreMatch){try{const latest=JSON.parse(localStorage.getItem(SAVE_KEY)||'{}');S.coins=Math.max(Number(S.coins)||0,Number(latest.coins)||0);S.crowns=Math.max(Number(S.crowns)||0,Number(latest.crowns)||0)}catch(e){}S.zen=this.previousZen;wm=this.previousWm;wc=this.previousWc;wt=0;this.matchApplied=false;MP_SAVE_BLOCK=false;applyLang();setWBtn();saveNow();hud()}},
 bindChannel(dc){this.dc=dc;const side=this.isHost?'mp-host-status':'mp-join-status';console.info('[Lotus Leap WebRTC] Data channel created:',dc.label,'initial state:',dc.readyState);dc.onopen=()=>{console.info('[Lotus Leap WebRTC] DATA CHANNEL OPEN',dc.label);this.status(side,this.T('connected'));if(this.isHost)this.sendConfig();else this.send({type:'HELLO'})};dc.onmessage=e=>{try{this.receive(JSON.parse(e.data))}catch(err){console.warn('Lotus Leap P2P packet',err)}};dc.onerror=e=>{console.error('[Lotus Leap WebRTC] DATA CHANNEL ERROR',e);this.status(side,this.T('dcError'))};dc.onclose=()=>{console.warn('[Lotus Leap WebRTC] DATA CHANNEL CLOSED');if(this.isHost&&!this.matchApplied&&this.roomCode){this.peerJoined=false;this.peerReady=false;this.SET_IDS.forEach(id=>{if($(id))$(id).disabled=false});this.updateHostBtn();this.banner(this.T('banLeft'),'warn')}this.status(side,this.T('connClosed'))}} ,
 async reportPeerDiagnostics(reason){
  const pc=this.pc;if(!pc)return;const side=this.isHost?'mp-host-status':'mp-join-status';
  const counts=this.iceCandidateCounts||{host:0,srflx:0,prflx:0,relay:0,other:0};
  const info={reason,connectionState:pc.connectionState,iceConnectionState:pc.iceConnectionState,iceGatheringState:pc.iceGatheringState,signalingState:pc.signalingState,dataChannelState:this.dc?.readyState||'not-created',candidateTypes:Object.assign({},counts)};
  try{const stats=await pc.getStats();stats.forEach(v=>{if(v.type==='candidate-pair'&&(v.selected||v.nominated||v.state==='succeeded')){info.selectedCandidatePair={state:v.state,nominated:v.nominated, currentRoundTripTime:v.currentRoundTripTime,availableOutgoingBitrate:v.availableOutgoingBitrate};const l=stats.get(v.localCandidateId),r=stats.get(v.remoteCandidateId);if(l)info.selectedCandidatePair.localCandidateType=l.candidateType;if(r)info.selectedCandidatePair.remoteCandidateType=r.candidateType}})}catch(e){info.statsError=e.message}
  console.error('[Lotus Leap WebRTC] CONNECTION DIAGNOSTICS',info);
  this.status(side,this.T('connFail',{ice:pc.iceConnectionState,h:counts.host,s:counts.srflx,r:counts.relay}));
 },
 waitIce(pc){return new Promise(resolve=>{if(pc.iceGatheringState==='complete')return resolve();let done=false;const t0=Date.now();const finish=why=>{if(done)return;done=true;clearInterval(iv);pc.removeEventListener('icegatheringstatechange',check);console.info('[Lotus Leap WebRTC] ICE wait finished ('+why+') after '+(Date.now()-t0)+' ms',Object.assign({},this.iceCandidateCounts));resolve()};const check=()=>{if(pc.iceGatheringState==='complete')finish('complete')};const iv=setInterval(()=>{const c=this.iceCandidateCounts||{},el=Date.now()-t0;if(pc.iceGatheringState==='complete')return finish('complete');if(c.relay>0&&c.srflx>0&&el>600)return finish('relay+srflx ready');if(c.relay>0&&el>2500)return finish('relay ready');if(el>5000&&(c.host>0||c.srflx>0||c.relay>0))return finish('soft timeout');if(el>8000)return finish('hard timeout')},100);pc.addEventListener('icegatheringstatechange',check)})},
 async createOnlinePeer(initiator){
  if(!window.RTCPeerConnection)throw new Error(this.T('errRtc'));
  if(this.pc){try{this.pc.close()}catch(e){}}
  this.iceCandidateCounts={host:0,srflx:0,prflx:0,relay:0,other:0};
  const iceServers=await llGetIceServers();
  this.pc=new RTCPeerConnection({iceServers,iceCandidatePoolSize:2});
  const pc=this.pc,side=this.isHost?'mp-host-status':'mp-join-status';
  console.info('[Lotus Leap WebRTC] Peer created',{role:this.isHost?'host':'guest',iceServers:iceServers.map(x=>x.urls)});
  pc.onicecandidate=e=>{if(!e.candidate){console.info('[Lotus Leap WebRTC] ICE candidate gathering complete',Object.assign({},this.iceCandidateCounts));return}const raw=e.candidate.candidate||'',m=raw.match(/ typ ([a-z]+)/i),type=(m&&m[1]||'other').toLowerCase();this.iceCandidateCounts[type]=(this.iceCandidateCounts[type]||0)+1;console.info('[Lotus Leap WebRTC] ICE candidate discovered',{type,protocol:e.candidate.protocol,component:e.candidate.component})};
  pc.onicecandidateerror=e=>console.error('[Lotus Leap WebRTC] ICE SERVER ERROR',{url:e.url,errorCode:e.errorCode,errorText:e.errorText});
  pc.onicegatheringstatechange=()=>console.info('[Lotus Leap WebRTC] ICE gathering:',pc.iceGatheringState);
  pc.onsignalingstatechange=()=>console.info('[Lotus Leap WebRTC] Signaling:',pc.signalingState);
  pc.oniceconnectionstatechange=()=>{console.info('[Lotus Leap WebRTC] ICE connection:',pc.iceConnectionState);if(pc.iceConnectionState==='failed')this.reportPeerDiagnostics('iceConnectionState=failed');else if(pc.iceConnectionState==='disconnected')this.status(side,this.T('iceDisc'))};
  pc.onconnectionstatechange=()=>{console.info('[Lotus Leap WebRTC] Peer connection:',pc.connectionState);if(pc.connectionState==='failed')this.reportPeerDiagnostics('connectionState=failed');else if(pc.connectionState==='disconnected')this.status(side,this.T('peerDisc'));else if(pc.connectionState==='connected')this.status(side,this.T('netOk'))};
  pc.ondatachannel=e=>{console.info('[Lotus Leap WebRTC] Remote data channel received');this.bindChannel(e.channel)};
  if(initiator)this.bindChannel(pc.createDataChannel('lotus-leap-1v1'));
 },
 async waitIce(pc){return new Promise(resolve=>{if(pc.iceGatheringState==='complete')return resolve();let done=false;const t0=Date.now();const finish=why=>{if(done)return;done=true;clearInterval(iv);pc.removeEventListener('icegatheringstatechange',check);console.info('[Lotus Leap WebRTC] ICE wait finished ('+why+') after '+(Date.now()-t0)+' ms',Object.assign({},this.iceCandidateCounts));resolve()};const check=()=>{if(pc.iceGatheringState==='complete')finish('complete')};const iv=setInterval(()=>{const c=this.iceCandidateCounts||{},el=Date.now()-t0;if(pc.iceGatheringState==='complete')return finish('complete');if(c.relay>0&&c.srflx>0&&el>600)return finish('relay+srflx ready');if(c.relay>0&&el>2500)return finish('relay ready');if(el>5000&&(c.host>0||c.srflx>0||c.relay>0))return finish('soft timeout');if(el>8000)return finish('hard timeout')},100);pc.addEventListener('icegatheringstatechange',check)})},
 async createOnlineRoom(){
  if(this.roomBusy)return;this.roomBusy=true;this.disconnect();this.roomBusy=true;this.isHost=true;this.role='host';this.transport='firebase-webrtc';this.id=this.makeId();this.settings=this.readSettings();
  try{
   await llFirebaseToken();let code='',created=false;
   for(let i=0;i<8&&!created;i++){code=this.makeRoomCode();const old=await llRoomRequest(code);if(!old){await llRoomRequest(code,'PUT',{hostUid:this.fbUid,status:'waiting',createdAt:Date.now(),settings:this.settings});created=true}}
   if(!created)throw new Error(this.T('errReserve'));this.roomCode=code;
   await this.createOnlinePeer(true);await this.pc.setLocalDescription(await this.pc.createOffer());console.info('[Lotus Leap WebRTC] Host offer created; local description set');await this.waitIce(this.pc);console.info('[Lotus Leap WebRTC] Host ICE gathering finished; publishing offer');
   await llRoomRequest(code,'PATCH',{offer:this.pc.localDescription.sdp});
   $('mp-room-code').textContent=code;this.updateHostBtn();
   this.status('mp-host-status',this.T('roomCreated',{code}));
   const room=code;this.roomPoll=setInterval(async()=>{if(this.roomCode!==room||!this.pc||this.pc.remoteDescription)return;try{const data=await llRoomRequest(room);if(data?.answer&&this.pc&&!this.pc.remoteDescription){await this.pc.setRemoteDescription({type:'answer',sdp:data.answer});console.info('[Lotus Leap WebRTC] Host received and applied guest answer');this.status('mp-host-status',this.T('friendFound'));clearInterval(this.roomPoll);this.roomPoll=null}}catch(e){this.status('mp-host-status',this.T('roomErr',{e:e.message}))}},1200);
  }catch(e){this.status('mp-host-status',this.T('createFail',{e:e.message}));this.roomBusy=false}
 },
 async joinOnlineRoom(){
  if(this.roomBusy)return;this.roomBusy=true;const code=$('mp-join-room-code').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(code.length!==6){this.status('mp-join-status',this.T('joinErrLen'));this.roomBusy=false;return}
  this.disconnect();this.roomBusy=true;this.isHost=false;this.role='guest';this.transport='firebase-webrtc';this.id=this.makeId();this.roomCode=code;
  try{
   await llFirebaseToken();const room=await llRoomRequest(code);if(!room||!room.offer||room.status!=='waiting')throw new Error(this.T('errNoRoom'));if(room.hostUid===this.fbUid)throw new Error(this.T('errOwn'));
   await this.createOnlinePeer(false);await this.pc.setRemoteDescription({type:'offer',sdp:room.offer});console.info('[Lotus Leap WebRTC] Guest received and applied host offer');await this.pc.setLocalDescription(await this.pc.createAnswer());console.info('[Lotus Leap WebRTC] Guest answer created; local description set');await this.waitIce(this.pc);console.info('[Lotus Leap WebRTC] Guest ICE gathering finished; publishing answer');
   await llRoomRequest(code,'PATCH',{guestUid:this.fbUid,answer:this.pc.localDescription.sdp});this.status('mp-join-status',this.T('joining',{code}));
  }catch(e){this.status('mp-join-status',this.T('joinFail',{e:e.message}));this.roomBusy=false;try{this.pc?.close()}catch(_){}this.pc=null}
 },
 returnToMenu(){this.disconnect();$('mp-result-ov').classList.add('hide');$('friend-ov').classList.add('hide');$('mp-hud').classList.add('hide');$('over').classList.add('hide');paused=false;st='menu';openMenu(true)}
};
// Friend mode screens
$('mco').parentNode.insertAdjacentHTML('afterend','<div class="mcoins mp-crowns" data-mp-title="crownsTip">👑 <b id="mcr">0</b> <span data-mp="crowns">Crowns</span></div>');
$('restart').insertAdjacentHTML('afterend','<button class="play sec mp-friend-btn" id="play-friend" data-mp="menuBtn">👑 Play with Friend (1v1)</button>');
document.body.insertAdjacentHTML('beforeend',`
<div class="ov hide mp-modal" id="friend-ov" style="z-index:35"><div class="card mp-card">
 <section id="mp-home"><h1 data-mp="homeTitle"></h1><p data-mp="homeSub"></p><p class="mp-rules"><b data-mp="rulesLbl"></b> <span data-mp="rulesTxt"></span> <a href="#" class="mp-readmore" id="mp-readmore" data-mp="readMore"></a></p><button class="play" id="mp-create-open" data-mp="create"></button><button class="play sec" id="mp-join-open" data-mp="join"></button><button class="ch mp-cancel" id="friend-close" data-mp="close"></button></section>
 <section id="mp-rules" class="hide"><h1 data-mp="rulesTitle"></h1><div class="mp-scroll" id="mp-rules-scroll"><ol class="mp-rules-list" id="mp-rules-list"></ol></div><div class="mp-host-foot"><div class="mp-btnrow"><button class="ch mp-cancel" id="mp-rules-back" data-mp="back"></button></div></div></section>
 <section id="mp-host" class="hide"><h1 data-mp="create"></h1><p class="mp-note" data-mp="hostNote"></p>
<div class="mp-scroll" id="mp-host-scroll">
 <div class="mp-group"><h3 data-mp="gMatch"></h3>
  <label class="mp-field"><span data-mp="fLives"></span><select id="mp-lives"><option value="1" data-mp="oLife1"></option><option value="2" data-mp="oLife2"></option><option value="3" data-mp="oLife3"></option></select></label>
  <label class="mp-field"><span data-mp="fCharge"></span><select id="mp-charge"><option value="slow" data-mp="oSlow"></option><option value="normal" selected data-mp="oNormal"></option><option value="fast" data-mp="oFast"></option></select></label>
  <label class="mp-check"><input type="checkbox" id="mp-hardcore"> <span data-mp="fHard"></span></label>
  <label class="mp-check"><input type="checkbox" id="mp-bugs" checked> <span data-mp="fBugs"></span></label>
 </div>
 <div class="mp-group"><h3 data-mp="gPond"></h3>
  <label class="mp-field"><span data-mp="fWeather"></span><select id="mp-weather"><option value="auto" data-mp="wAuto"></option><option value="clear" data-mp="wClear"></option><option value="rain" data-mp="wRain"></option><option value="mist" data-mp="wMist"></option><option value="petals" data-mp="wPetals"></option><option value="storm" data-mp="wStorm"></option><option value="glow" data-mp="wGlow"></option></select></label>
  <label class="mp-field"><span data-mp="fPadSize"></span><select id="mp-padsize"><option value="big" data-mp="oBig"></option><option value="normal" selected data-mp="oNormal"></option><option value="small" data-mp="oSmall"></option></select></label>
  <label class="mp-field"><span data-mp="fGap"></span><select id="mp-gap"><option value="close" data-mp="oClose"></option><option value="normal" selected data-mp="oNormal"></option><option value="far" data-mp="oFar"></option></select></label>
  <label class="mp-field"><span data-mp="fGusts"></span><select id="mp-gusts"><option value="off" data-mp="oOff"></option><option value="light" data-mp="oLight"></option><option value="normal" selected data-mp="oNormal"></option><option value="strong" data-mp="oStrong"></option></select></label>
 </div>
 <div class="mp-group"><h3 data-mp="gVis"></h3>
  <label class="mp-check"><input type="checkbox" id="mp-projectile" checked> <span data-mp="fProj"></span></label>
  <label class="mp-check"><input type="checkbox" id="mp-projectile-color" checked> <span data-mp="fProjC"></span></label>
  <label class="mp-check"><input type="checkbox" id="mp-opponent" checked> <span data-mp="fOpp"></span></label>
 </div>
</div>
<div class="mp-host-foot">
 <div class="mp-section mp-create-row"><button class="play" id="mp-create-room" data-mp="createOnline"></button><div class="mp-code" id="mp-room-code">------</div><button class="ch" id="mp-copy-room" data-mp="copyCode"></button></div>
 <p class="mp-status" id="mp-host-status"></p>
 <div class="mp-banner hide" id="mp-host-banner" role="status" aria-live="polite"></div>
 <div class="mp-btnrow"><button class="play" id="mp-host-start" disabled></button><button class="ch mp-cancel" id="mp-host-back" data-mp="back"></button></div>
</div></section>
 <section id="mp-join" class="hide"><h1 data-mp="join"></h1><div class="mp-section"><p class="mp-note" data-mp="joinNote"></p><input id="mp-join-room-code" maxlength="6" placeholder="ABC234" autocomplete="off"><button class="play" id="mp-join-room" data-mp="join"></button></div><p class="mp-status" id="mp-join-status"></p><button class="ch mp-cancel" id="mp-join-back" data-mp="back"></button></section>
 <section id="mp-guest-preview" class="hide"><h1 data-mp="previewTitle"></h1><p class="mp-gp-intro" data-mp-html="previewIntro"></p><div class="mp-scroll" id="mp-preview-scroll"><div class="mp-preview" id="mp-settings-preview"></div></div><div class="mp-scroll-hint hide" id="mp-scroll-hint" data-mp="scrollHint"></div><div class="mp-host-foot"><p class="mp-status" id="mp-ready-status"></p><div class="mp-btnrow"><button class="play" id="mp-accept-settings" data-mp="accept"></button><button class="ch mp-cancel" id="mp-preview-back" data-mp="back"></button></div></div></section>
</div></div>
<div class="ov hide mp-modal" id="mp-result-ov" style="z-index:36"><div class="card mp-card"><h1 id="mp-result-title" data-mp="resTitle"></h1><p id="mp-result-body"></p><button class="play" id="mp-rematch" data-mp="rematch"></button><button class="play sec" id="mp-return-menu" data-mp="toMenu"></button></div></div>
<div id="mp-hud" class="pill hide"></div>`);

MP.applyLang();MP.status('mp-host-status',MP.T('hostStatus'));MP.status('mp-join-status',MP.T('joinStatus'));MP.status('mp-ready-status',MP.T('reviewTap'));
$('play-friend').onclick=()=>{au();MP.open()};
$('friend-close').onclick=()=>MP.closeUI();
$('mp-create-open').onclick=()=>{au();MP.configureHost()};
$('mp-join-open').onclick=()=>{au();MP.configureJoin()};
$('mp-readmore').onclick=e=>{e.preventDefault();MP.showScreen('rules');const sc=$('mp-rules-scroll');if(sc)sc.scrollTop=0};
$('mp-rules-back').onclick=()=>MP.showScreen('home');
$('mp-host-back').onclick=()=>{MP.disconnect();MP.showScreen('home')};
$('mp-join-back').onclick=()=>{MP.disconnect();MP.showScreen('home')};
$('mp-preview-back').onclick=()=>{MP.disconnect();MP.showScreen('join')};
$('mp-create-room').onclick=()=>MP.createOnlineRoom();
$('mp-copy-room').onclick=()=>{const t=$('mp-room-code').textContent;if(t&&t!=='------')navigator.clipboard?.writeText(t).then(()=>MP.status('mp-host-status',MP.T('codeCopied'))).catch(()=>MP.status('mp-host-status',MP.T('copyManual')))};
$('mp-join-room').onclick=()=>MP.joinOnlineRoom();
$('mp-preview-scroll').addEventListener('scroll',()=>MP.checkHint());addEventListener('resize',()=>MP.checkHint());
$('mp-accept-settings').onclick=()=>{if(MP.accepted)return;if(!MP.send({type:'READY'})){MP.status('mp-ready-status',MP.T('noHost'));return}MP.setAccepted(true)};
$('mp-host-start').onclick=()=>MP.startHost();
$('mp-return-menu').onclick=()=>MP.returnToMenu();$('mp-rematch').onclick=()=>MP.requestRematch();
MP.SET_IDS.forEach(id=>$(id).addEventListener('change',()=>{MP.readSettings();if(MP.isHost&&(MP.remoteId||(MP.dc&&MP.dc.readyState==='open')))MP.sendConfig()}));
$('mp-join-room-code').addEventListener('input',e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6)});
addEventListener('pagehide',()=>{try{if(MP.matchApplied)MP.disconnect();else{MP.dc?.close();MP.pc?.close()}}catch(e){}});

if(!S.lang||!LANGS[S.lang])S.lang=detectLang();GLW.init();rs();GLW.resize();newGame();applyLang();checkRot();
if(!S.tut&&!S.best){S.tut=0;play(true);TUT.start()}else openMenu(true);
refreshAdUI();requestAnimationFrame(loop);CG.init();