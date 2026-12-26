/* Lotus Leap: all Y8 code in one file (SDK adapter + layout fixes).
   Load in <head> after y8.min.js. The UI part waits for game.js and deep.js. */
/* Lotus Leap — Y8 Minimal SDK v2.0 Integration (Cloud Save + Ads)
 * Persistence policy:
 * - If the player is signed into a Y8 profile (authed === true), saves load from
 *   and persist to Y8 Cloud Save (saveData / loadData, key: 'save', throttled).
 * - If the player has NOT signed into / created a Y8 profile (guest), progress
 *   is saved in this browser (localStorage).
 * - Achievements and leaderboards are intentionally removed.
 * - Interstitial & Rewarded Ads (y.showAd) and lifecycle signals remain active.
 */
(() => {
  const APP_ID = '6b2d81cde9289acd44b1f79e';
  const GAME_ID = '309525';
  const CLOUD_KEY = 'save';
  const LOCAL_KEY = 'lotusleap_release_v2_cg';
  const MAX_CLOUD_BYTES = 29000;
  const CLOUD_MIN_INTERVAL_MS = 5500;

  let y = null;
  let inited = false;
  let authReady = false;
  let authed = false;
  let currentUser = null;
  let isPlaying = false;
  let lastCloudWriteAt = 0;
  let cloudTimer = null;
  let pendingCloudValue = null;
  let cloudLoadedOnce = false;
  let cloudSynced = false; // no cloud writes until initial cloud load finishes
  let memTs = 0;

  // In-memory store only — never touches localStorage
  const memStore = Object.create(null);

  const listeners = new Set();
  const settings = { muteAudio: false };

  const emitLifecycle = (name, detail) => {
    try {
      window.dispatchEvent(new CustomEvent('y8:lifecycle', { detail: { name, ...(detail || {}) } }));
    } catch {}
    try {
      if (y && typeof y[name] === 'function') y[name]();
    } catch {}
  };

  const notifySettings = () => {
    listeners.forEach((fn) => {
      try {
        fn({ ...settings });
      } catch {}
    });
  };

  const safeJson = (str) => {
    try {
      return typeof str === 'string' && str ? JSON.parse(str) : null;
    } catch {
      return null;
    }
  };

  const saveScoreOf = (obj) => {
    if (!obj || typeof obj !== 'object') return 0;
    const kills =
      obj.bossKills && typeof obj.bossKills === 'object'
        ? Object.values(obj.bossKills).reduce((a, b) => a + (Number(b) || 0), 0)
        : 0;
    const best = Math.max(
      Number(obj.best) || 0,
      Number(obj.zBest) || 0,
      Number(obj.hBest) || 0,
      Number(obj.tBest) || 0
    );
    return (
      best * 100 +
      kills * 500 +
      (Number(obj.coins) || 0) +
      (Number(obj.crowns) || 0) * 50 +
      (Number(obj.lotusCnt) || 0) * 10
    );
  };

  const hasMeaningfulProgress = (obj) => {
    if (!obj || typeof obj !== 'object') return false;
    if (saveScoreOf(obj) > 0) return true;
    if (Array.isArray(obj.owned) && obj.owned.length > 2) return true;
    if (Array.isArray(obj.hats) && obj.hats.length > 1) return true;
    if (Array.isArray(obj.outfits) && obj.outfits.length > 1) return true;
    if (Array.isArray(obj.jewels) && obj.jewels.length > 1) return true;
    if (Array.isArray(obj.trails) && obj.trails.length > 1) return true;
    if (Array.isArray(obj.ach) && obj.ach.length > 0) return true;
    if (Array.isArray(obj.codexSeen) && obj.codexSeen.length > 0) return true;
    return false;
  };

  const stamp = (raw) => {
    const o = safeJson(raw);
    if (!o) return raw;
    o._ts = memTs || Date.now();
    return JSON.stringify(o);
  };

  const flushCloudSave = (forceImmediate = false) => {
    if (!authed || !cloudSynced || !y || typeof y.saveData !== 'function' || !pendingCloudValue) return;
    if (pendingCloudValue.length > MAX_CLOUD_BYTES) return;
    const now = Date.now();
    const wait = forceImmediate ? 0 : CLOUD_MIN_INTERVAL_MS - (now - lastCloudWriteAt);
    if (wait > 0) {
      if (!cloudTimer) {
        cloudTimer = setTimeout(() => {
          cloudTimer = null;
          flushCloudSave();
        }, wait + 60);
      }
      return;
    }
    if (cloudTimer) {
      clearTimeout(cloudTimer);
      cloudTimer = null;
    }
    const payload = stamp(pendingCloudValue);
    pendingCloudValue = null;
    lastCloudWriteAt = now;
    try {
      const p = y.saveData({ key: CLOUD_KEY, value: payload, retries: true });
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {}
  };

  const queueCloudSave = (value) => {
    if (typeof value !== 'string' || !value || value.length > MAX_CLOUD_BYTES) return;
    if (!authed) return; // Guests without a Y8 profile do not persist data
    const obj = safeJson(value);
    if (!cloudSynced && !hasMeaningfulProgress(obj)) return;
    pendingCloudValue = value;
    if (cloudSynced && y && typeof y.saveData === 'function') flushCloudSave();
  };

  const finishSync = () => {
    cloudSynced = true;
    if (authed && pendingCloudValue) flushCloudSave();
  };

  const loadFromCloud = () => {
    if (cloudLoadedOnce || !authed || !y || typeof y.loadData !== 'function') return;
    cloudLoadedOnce = true;
    const retry = () => {
      cloudLoadedOnce = false;
    };
    try {
      const p = y.loadData({ key: CLOUD_KEY });
      if (!p || typeof p.then !== 'function') return retry();
      p.then((raw) => {
        const cloudObj = safeJson(raw);
        const sessionRaw = memStore[LOCAL_KEY] || null;
        const sessionObj = safeJson(sessionRaw);

        if (!cloudObj) {
          if (sessionObj && hasMeaningfulProgress(sessionObj)) {
            pendingCloudValue = sessionRaw;
            if (!memTs) memTs = Date.now();
          } else {
            pendingCloudValue = null;
          }
          return finishSync();
        }

        const cloudTs = Number(cloudObj._ts) || 0;
        const useCloud =
          !sessionObj ||
          !hasMeaningfulProgress(sessionObj) ||
          (cloudTs && memTs ? cloudTs >= memTs : saveScoreOf(cloudObj) >= saveScoreOf(sessionObj));

        if (useCloud) {
          pendingCloudValue = null;
          memStore[LOCAL_KEY] = raw;
          memTs = cloudTs || Date.now();
          try {
            window.CG && window.CG.restore && window.CG.restore();
          } catch {}
        } else {
          pendingCloudValue = sessionRaw;
          if (!memTs) memTs = Date.now();
        }
        finishSync();
      }).catch(retry);
    } catch {
      retry();
    }
  };

  const bindAuth = () => {
    if (!y || typeof y.onAuth !== 'function') return;
    try {
      y.onAuth((user, err) => {
        authReady = true;
        if (err || !user) {
          authed = false;
          currentUser = null;
          cloudLoadedOnce = false;
          cloudSynced = false;
          pendingCloudValue = null;
          return;
        }
        authed = true;
        currentUser = user;
        loadFromCloud();
      });
    } catch {}
  };

  const tryInit = () => {
    if (inited) return;
    if (!window.y8 || typeof window.y8.sdk !== 'function') return;
    try {
      y = window.y8.sdk();
      inited = true;
      y.init(
        { appId: APP_ID, autoLogin: true },
        {
          gameId: GAME_ID,
          preloadAdBreaks: 'on',
          sound: 'on',
          onReady: () => {},
        }
      );
      bindAuth();
    } catch (e) {
      inited = false;
      console.warn('Y8 SDK init retry pending:', e);
    }
  };

  // Public helper for Y8 Cloud Save & auth state (no achievements/leaderboards)
  window.Y8Bridge = {
    appId: APP_ID,
    gameId: GAME_ID,
    isReady: () => inited,
    isAuthReady: () => authReady,
    isAuthenticated: () => authed,
    isCloudSynced: () => cloudSynced,
    getUser: () => currentUser,
    cloudSave: (val) => {
      if (!authed) return;
      const payload = typeof val === 'string' ? val : memStore[LOCAL_KEY];
      if (payload) queueCloudSave(payload);
    },
    cloudLoad: () => {
      if (!authed) return;
      cloudLoadedOnce = false;
      loadFromCloud();
    },
  };

  // Best-effort cloud flush when leaving the page (only if signed into Y8)
  window.addEventListener('pagehide', () => {
    if (authed && cloudSynced && pendingCloudValue) flushCloudSave(true);
  });

  // Mute audio gracefully when tab is hidden on Y8 iframe
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (authed && cloudSynced && pendingCloudValue) flushCloudSave(true);
      if (isPlaying) emitLifecycle('gameplayStop');
    } else if (isPlaying) {
      emitLifecycle('gameplayStart');
    }
  });

  // Local save for guests, plus the Online / Local choice screen
  const DISK = 'lotusleap_local_v1', CHOICE = 'lotusleap_save_choice';
  const disk = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };
  const stored = safeJson(disk.get(DISK));
  if (stored) {
    memStore[LOCAL_KEY] = JSON.stringify(stored);
    memTs = Number(stored._ts) || 0;
  }
  const writeDisk = (v) => {
    const next = safeJson(v);
    if (!next) return;
    if (!hasMeaningfulProgress(next) && hasMeaningfulProgress(safeJson(disk.get(DISK)))) return;
    next._ts = Date.now();
    disk.set(DISK, JSON.stringify(next));
  };
  const askSaveMode = () => {
    if (authed || disk.get(CHOICE) === 'local') return;
    const box = document.createElement('div');
    box.id = 'save-choice';
    box.innerHTML = `<style>
#save-choice{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(4,18,22,.8);font-family:Fredoka,system-ui,sans-serif}
#save-choice .p{position:relative;display:flex;gap:12px;width:min(440px,94vw)}
#save-choice .c{flex:1;display:flex;flex-direction:column;gap:10px;padding:18px 10px;border-radius:20px;border:2px solid #ffd76a;background:#10383a;color:#fff;text-align:center}
#save-choice b{font-size:20px;color:#ffe89e}
#save-choice span{flex:1;font-size:13px}
#save-choice button{border:0;border-radius:999px;padding:11px;font:700 15px Fredoka,system-ui,sans-serif;color:#fff;background:#e8468c;cursor:pointer}
#save-choice .x{position:absolute;right:-4px;top:-44px;width:36px;height:36px;padding:0}
</style><div class="p" role="dialog" aria-modal="true" aria-label="Choose how to save">
<div class="c"><b>Online save</b><span>Log in to Y8 to keep your progress on any device.</span><button type="button" data-a="online">Log in</button></div>
<div class="c"><b>Local save</b><span>Progress is saved in this browser only.</span><button type="button" data-a="local">Select</button></div>
<button type="button" class="x" data-a="close" aria-label="Close">✕</button></div>`;
    document.body.appendChild(box);
    const timer = setInterval(() => { if (authed) done(); }, 500);
    const done = () => { clearInterval(timer); box.remove(); };
    box.addEventListener('pointerdown', (e) => e.stopPropagation());
    box.addEventListener('click', (e) => {
      const a = e.target.dataset && e.target.dataset.a;
      if (a === 'online') { tryInit(); try { y && y.login(); } catch {} }
      if (a === 'local') { disk.set(CHOICE, 'local'); done(); }
      if (a === 'close') done();
    });
  };
  window.addEventListener('load', () => setTimeout(askSaveMode, 2500));

  // "Y8 account" row in Settings, so Local save players can still log in
  const addLoginRow = () => {
    const links = document.querySelector('#set-ov .set-links');
    if (!links || document.getElementById('s-y8')) return;
    const grp = document.createElement('div');
    grp.className = 'set-grp set-grp-full';
    grp.style.cssText = 'grid-column:1/-1;width:100%';
    grp.innerHTML = '<button type="button" class="ch set-row" id="s-y8"><span class="sr-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="#ffe89e"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0z"/></svg></span><span class="sr-tx"><span class="sr-lbl">Y8 account</span><span class="sr-sub"></span></span></button>';
    links.before(grp);
    const btn = grp.firstChild, sub = btn.querySelector('.sr-sub');
    const show = () => { const t = authed ? 'Signed in · Online save on' : 'Log in to save online'; if (sub.textContent !== t) sub.textContent = t; };
    show();
    setInterval(show, 1000);
    btn.addEventListener('click', () => {
      if (authed) return;
      tryInit();
      try { y && y.login(); } catch {}
    });
  };
  window.addEventListener('load', () => setTimeout(addLoginRow, 1000));

  // Compatibility adapter consumed by game.js (CG)
  window.CrazyGames = {
    SDK: {
      environment: 'y8',
      init: () =>
        new Promise((ok) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            ok();
          };
          const onReady = () => {
            tryInit();
            if (inited) finish();
          };
          window.addEventListener('y8sdk.ready', onReady, { once: true });
          tryInit();
          if (!y && window.y8 && window.y8.emitReadyEvent) {
            try {
              window.y8.emitReadyEvent();
            } catch {}
          }
          const poll = setInterval(() => {
            tryInit();
            if (inited) {
              clearInterval(poll);
              finish();
            }
          }, 200);
          setTimeout(() => {
            clearInterval(poll);
            finish();
          }, 1500);
        }),
      data: {
        getItem: (k) => (Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null),
        setItem: (k, v) => {
          const prev = Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null;
          memStore[k] = v;
          if (k === LOCAL_KEY) writeDisk(v);
          if (k === LOCAL_KEY && prev !== v) {
            if (cloudSynced || hasMeaningfulProgress(safeJson(v))) {
              memTs = Date.now();
            }
            if (authed) {
              queueCloudSave(v);
              loadFromCloud(); // retries if an earlier cloud read failed
            }
          }
        },
      },
      game: {
        loadingStart: () => emitLifecycle('loadingStart'),
        loadingStop: () => emitLifecycle('loadingStop'),
        gameplayStart: () => {
          isPlaying = true;
          emitLifecycle('gameplayStart');
        },
        gameplayStop: () => {
          isPlaying = false;
          emitLifecycle('gameplayStop');
        },
        happytime: () => emitLifecycle('happytime'),
        settings,
        addSettingsChangeListener: (fn) => {
          if (typeof fn === 'function') listeners.add(fn);
        },
      },
      ad: {
        hasAdblock: async () => false,
        requestAd: (type, cb) => {
          tryInit();
          if (!y || typeof y.showAd !== 'function') {
            cb && cb.adError && cb.adError({ code: 'unavailable' });
            return;
          }
          let seen = false;
          let done = false;
          const reward = type === 'rewarded';
          let wait;
          const end = () => {
            if (done) return;
            done = true;
            clearTimeout(wait);
            settings.muteAudio = false;
            notifySettings();
            if (!reward || seen) cb && cb.adFinished && cb.adFinished();
            else cb && cb.adError && cb.adError({});
          };
          const o = {
            type: reward ? 'reward' : 'next',
            name: reward ? 'reward' : 'next-run',
            beforeAd: () => {
              clearTimeout(wait);
              settings.muteAudio = true;
              notifySettings();
              cb && cb.adStarted && cb.adStarted();
            },
            afterAd: () => setTimeout(end, 1200),
            adBreakDone: end,
          };
          if (reward) {
            o.beforeReward = (show) => show();
            o.adViewed = () => {
              seen = true;
            };
            o.adDismissed = () => {};
          }
          const fail = (e) => {
            if (done) return;
            done = true;
            clearTimeout(wait);
            settings.muteAudio = false;
            notifySettings();
            cb && cb.adError && cb.adError(e || {});
          };
          wait = setTimeout(() => fail({ code: 'timeout' }), 10000);
          try {
            const p = y.showAd(o);
            if (p && p.catch) p.catch(fail);
          } catch (e) {
            fail(e);
          }
        },
      },
    },
  };
})();

document.addEventListener("DOMContentLoaded", () => {
/* Y8 layout fix: desktop UI inside small Y8 frames, and no-scroll Codex / Pause */
(() => {
const root = document.documentElement;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;

// Desktop: keep desktop rules no matter how small the frame is; the UI is scaled instead.
if (fine) {
  const walk = rules => {
    for (const r of rules) {
      if (r.media && /(width|height)/.test(r.media.mediaText)) {
        const parts = r.media.mediaText.split(",").map(s => s.trim());
        const out = parts.map(p => /max-(width|height)/.test(p) ? p + " and (pointer:coarse)" : p);
        if (parts.some(p => /min-(width|height)/.test(p) && !/max-/.test(p))) out.push("(pointer:fine)");
        try { r.media.mediaText = out.join(", "); } catch {}
      }
      if (r.cssRules) walk(r.cssRules);
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules); } catch {} }
}
// Viewport units grow/shrink with CSS zoom, so compensate inside the stylesheets.
const fixUnits = rules => {
  for (const r of rules) {
    if (r.style) for (const p of [...r.style]) {
      const v = r.style.getPropertyValue(p);
      if (/\d(d|s|l)?v(h|w|min|max)\b/.test(v))
        r.style.setProperty(p, v.replace(/(-?\d*\.?\d+(?:d|s|l)?v(?:h|w|min|max))\b/g, "calc($1 / var(--uiz,1))"), r.style.getPropertyPriority(p));
    }
    if (r.cssRules) fixUnits(r.cssRules);
  }
};
for (const s of document.styleSheets) { try { fixUnits(s.cssRules); } catch {} }

const css = document.createElement("style");
css.textContent = `
html:not(#_):not(#_):not(#_) body :is(#pause-ov,#codex-ov,#set-ov,#over){overflow:hidden!important}
html:not(#_):not(#_):not(#_) body :is(#pause-ov,#codex-ov,#set-ov,#over)>.card{position:absolute!important;left:50%!important;top:50%!important;margin:0!important;zoom:1!important;max-width:none!important;max-height:none!important;height:auto!important;min-height:0!important;overflow:visible!important;animation:none!important;transition:none!important;transform:translate(-50%,-50%) scale(var(--fit,1))!important}
html:not(#_):not(#_):not(#_) body :is(#pause-ov,#codex-ov,#set-ov,#over) .ll-crest{display:block!important}
html:not(#_):not(#_):not(#_) body #pause-ov>.card{width:360px!important}
html:not(#_):not(#_):not(#_) body #set-ov>.card{width:560px!important}
html:not(#_):not(#_):not(#_) body #over>.card{width:440px!important}
html:not(#_):not(#_):not(#_) body #pause-ov .card>div:has(>#p-resume){display:flex!important;flex-direction:column!important;gap:10px!important}
html:not(#_):not(#_):not(#_) body #pause-ov :is(#p-resume,#p-restart,#p-set,#p-menu){width:100%!important;min-height:46px!important;grid-column:auto!important}
html:not(#_):not(#_):not(#_) body #codex-ov>.card{width:var(--cxw,900px)!important;display:flex!important;flex-direction:column!important}
html:not(#_):not(#_):not(#_) body #codex-ov>.card *{max-height:none}
html:not(#_):not(#_):not(#_) body #codex-ov :is(.cx-worlds,#cx-body,.cx-list,.cx-detail){overflow:visible!important;height:auto!important;flex:0 0 auto!important;min-height:0!important}
html:not(#_):not(#_):not(#_) body #codex-ov #cx-body:not(.hide){display:grid!important;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)!important;gap:14px!important;align-items:start!important}
html:not(#_):not(#_):not(#_) body #codex-ov .cx-worlds:not(.hide){display:grid!important;grid-template-columns:1fr 1fr!important}
html:not(#_):not(#_):not(#_) body #codex-ov .cx-wcard canvas{aspect-ratio:280/138!important}
html:not(#_):not(#_):not(#_) body #codex-ov #cx-back{position:static!important;align-self:center;flex:0 0 auto;margin:10px auto 0!important}
html:not(#_):not(#_):not(#_) body #codex-ov .ll-crest-cx{flex:0 0 auto}
@media (pointer:coarse) and (max-height:520px){
html:not(#_):not(#_):not(#_) body #menu.menu-live #perkrow{flex-wrap:nowrap!important;max-width:calc(96vw / var(--uiz,1))!important;width:auto!important;gap:5px!important;margin:0 auto!important}
html:not(#_):not(#_):not(#_) body #menu.menu-live #perkrow>button:not(.hide){padding:6px 9px!important;font-size:11.5px!important;min-height:34px!important}
}
`;
document.head.appendChild(css);

// Scale a modal (including its lotus heading) so that all of it is on screen.
function fit(ov) {
  const card = ov.querySelector(":scope>.card");
  if (!card || ov.classList.contains("hide")) return;
  if (ov.id === "codex-ov") {
    const w = Math.round(Math.min(1150, Math.max(900, 620 * innerWidth / innerHeight))) + "px";
    card.style.setProperty("--cxw", w);
  }
  const k0 = parseFloat(card.style.getPropertyValue("--fit")) || 1;
  const box = card.getBoundingClientRect();
  let top = box.top, bottom = box.bottom;
  const crest = card.querySelector(".ll-crest");
  if (crest) { const c = crest.getBoundingClientRect(); if (c.height) top = Math.min(top, c.top); }
  const mid = (box.top + box.bottom) / 2;
  // the card is centred, so reserve the larger side twice
  const need = 2 * Math.max(mid - top, bottom - mid) / k0;
  const wide = box.width / k0;
  if (!need || !wide) return;
  const max = fine ? Math.max(1, Math.min(innerHeight / 820, innerWidth / 1400)) : 1;
  const k = Math.min(max, (innerHeight - 12) / need, (innerWidth - 12) / wide);
  if (Math.abs(k - k0) > .003) card.style.setProperty("--fit", k.toFixed(3));
}
let queued = false;
const fitAll = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    for (const id of ["pause-ov", "codex-ov", "set-ov", "over"]) { const o = document.getElementById(id); if (o) fit(o); }
  });
};
for (const id of ["pause-ov", "codex-ov", "set-ov", "over"]) {
  const o = document.getElementById(id);
  if (o) new MutationObserver(fitAll).observe(o, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "style"] });
}
addEventListener("resize", () => setTimeout(fitAll, 200));
dispatchEvent(new Event("resize"));
})();

/* Phone held upright but the frame is landscape (e.g. Brave full screen on Y8): ask to rotate.
   Sits top-left, the part that stays visible when the frame is cut off. */
(() => {
  const ua = navigator.userAgent || "";
  if (!(navigator.userAgentData?.mobile || /iPhone|iPod|Android.*Mobile|Mobile.*Android/i.test(ua))) return;
  const tip = document.createElement("button");
  tip.type = "button";
  tip.id = "turn-tip";
  tip.textContent = "📱↻ Turn your phone sideways";
  tip.style.cssText = "position:fixed;left:8px;top:8px;z-index:9999;display:none;max-width:calc(100vw - 16px);padding:12px 16px;border:2px solid #fff;border-radius:14px;background:#d9266d;color:#fff;font:700 16px Fredoka,system-ui,sans-serif;text-align:left";
  document.body.appendChild(tip);
  let closed = false;
  const upright = () => screen.orientation?.type ? screen.orientation.type.startsWith("portrait") : screen.height > screen.width;
  const update = () => {
    // a portrait frame already gets the game's own rotate screen
    tip.style.display = !closed && upright() && innerWidth > innerHeight ? "block" : "none";
  };
  const reset = () => { closed = false; setTimeout(update, 300); };
  tip.addEventListener("pointerdown", e => { e.stopPropagation(); closed = true; update(); });
  screen.orientation?.addEventListener?.("change", reset);
  addEventListener("orientationchange", reset);
  document.addEventListener("fullscreenchange", reset);
  addEventListener("resize", () => setTimeout(update, 300));
  update();
})();

/* 1v1 flow, popup scrolling, Pond in main menu, Dressing Room tab */
(() => {
  const $ = id => document.getElementById(id);

  const P = "html:not(#_):not(#_):not(#_):not(#_) body ";
  const css = document.createElement("style");
  css.textContent = `
${P}:is(#friend-ov,#mp-result-ov)>.card.mp-card{overflow-x:hidden!important;overflow-y:auto!important;max-height:calc(100dvh / var(--uiz,1) - 24px)!important;touch-action:pan-y!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
${P}#friend-ov :is(#mp-intro,#mp-home,#mp-host,#mp-join,#mp-guest-preview):not(.hide){flex:0 0 auto!important;max-height:none!important;min-height:auto!important;overflow:visible!important}
${P}#friend-ov :is(.mp-section,.mp-scroll,#mp-host-track,#mp-host-track>*){flex:0 0 auto!important;height:auto!important;max-height:none!important;min-height:0!important;overflow-y:visible!important}
${P}#friend-ov #mp-host .mp-slider{flex:0 0 auto!important;overflow-x:clip!important;overflow-y:visible!important}
${P}#friend-ov #mp-scroll-hint{display:none!important}

${P}#shop-drawer:not(.solo) #mtabs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
${P}#shop-drawer:not(.solo) #mtabs>.tab:is(#tb0,#tb-dress,#tb2){width:100%!important;height:46px!important;min-width:0!important;margin:0!important;padding:2px 6px!important;display:flex!important;align-items:center;justify-content:center;font-size:clamp(11px,2.6vmin,15px)!important;line-height:1.15;text-align:center}
${P}#shop-drawer :is(#tb1,#open-ward){display:none!important}

${P}#menu #mdock{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px!important;width:min(600px,calc(96vw / var(--uiz,1)))!important;max-width:100%!important;margin-left:auto!important;margin-right:auto!important}
${P}#menu #mdock>.dock-btn:not(.hide){width:100%!important;height:58px!important;min-width:0!important;margin:0!important;padding:4px 2px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px}
${P}#menu #mdock>.dock-btn>span:not(.di){max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:clamp(9px,2.4vmin,13px)!important}
`;
  // keep every label visible: the Codex counter sits in the corner instead of pushing the name out
  css.textContent += `
${P}#menu #mdock>.dock-btn{position:relative!important}
${P}#menu #mdock>.dock-btn>span{flex:0 0 auto!important}
${P}#menu #mdock>.dock-btn>.codex-cnt{position:absolute!important;top:2px!important;right:2px!important;left:auto!important;bottom:auto!important;margin:0!important;font-size:9px!important;padding:1px 4px!important}
`;
  css.textContent += `
${P}#menu .foot .flogo{width:auto!important;height:20px!important;aspect-ratio:auto!important;object-fit:contain!important;flex:0 0 auto!important;border-radius:4px}
${P}#menu #mdock>.dock-btn{height:64px!important}
${P}#menu #mdock>.dock-btn>.di{font-size:24px!important;line-height:1!important;width:auto!important;height:26px!important}
${P}#menu #mdock>.dock-btn>.di svg{width:26px!important;height:26px!important}
${P}#menu #perkrow{display:flex!important;flex-wrap:wrap!important;justify-content:center;gap:8px!important;width:min(600px,calc(96vw / var(--uiz,1)))!important;max-width:100%!important;margin-left:auto!important;margin-right:auto!important}
${P}#menu #perkrow>button:not(.hide){flex:0 0 calc((100% - 16px) / 3)!important;min-width:0!important;min-height:40px!important;margin:0!important;box-sizing:border-box}
@media (pointer:coarse) and (max-height:520px){
${P}#menu #perkrow{flex-wrap:nowrap!important;gap:5px!important}
${P}#menu #perkrow>button:not(.hide){flex:1 1 0!important;min-height:34px!important;padding:4px!important;font-size:11px!important;line-height:1.15}
${P}#menu #mdock>.dock-btn{height:48px!important}
${P}#menu #mdock>.dock-btn>.di,${P}#menu #mdock>.dock-btn>.di svg{height:20px!important;font-size:18px!important}
}
html:not(#_):not(#_):not(#_) body:has(#menu:not(.hide)) #tut{display:none!important}
${P}#menu #mdock>#dock-ward{display:none!important}
@media (pointer:fine) and (max-height:760px){
${P}#menu #mdock>.dock-btn{height:52px!important}
${P}#menu #mdock>.dock-btn>.di,${P}#menu #mdock>.dock-btn>.di svg{height:20px!important;font-size:18px!important}
${P}#menu #perkrow{gap:5px!important}
${P}#menu #perkrow>button:not(.hide){min-height:30px!important;padding-top:3px!important;padding-bottom:3px!important}
${P}#menu #mtag,${P}#menu #t-sub{display:none!important}
}
@media (pointer:coarse) and (max-height:520px){
${P}#menu>.card.mcard{height:calc(100dvh / var(--uiz,1))!important;max-height:calc(100dvh / var(--uiz,1))!important;padding-top:4px!important;padding-bottom:4px!important}
${P}#menu #perkrow>button:not(.hide){white-space:normal!important;overflow:hidden}
}
`;
  // the ad heart lasts one run, so don't call it a "max" next to the shop's 5-heart limit
  const heart = $("perk-heart");
  if (heart) {
    const clear = () => { const t = heart.textContent.replace(/\(\d+ max\)/, "(next run)"); if (t !== heart.textContent) heart.textContent = t; };
    new MutationObserver(clear).observe(heart, { childList: true, characterData: true, subtree: true });
    clear();
  }
  document.head.appendChild(css);

  const tb1 = $("tb1"), ward = $("open-ward"), drawer = $("shop-drawer");
  if (!tb1 || !ward || !drawer) return;

  // Dressing Room takes the old Ponds place in the shop
  const dress = document.createElement("button");
  dress.type = "button"; dress.className = "tab"; dress.id = "tb-dress";
  dress.onclick = () => ward.click();
  tb1.after(dress);

  // Ponds gets its own main-menu button
  const pond = document.createElement("button");
  pond.type = "button"; pond.className = "dock-btn"; pond.id = "dock-pond";
  pond.innerHTML = '<span class="di"></span><span></span>';
  pond.onclick = () => {
    $("dock-shop").click();
    tb1.click();
    drawer.classList.add("solo");
    drawer.querySelector(".shop-title").innerHTML = tb1.innerHTML;
  };
  $("dock-shop").after(pond);

  // keep both labels in the chosen language
  const label = () => {
    dress.textContent = ward.textContent.trim();
    const icon = tb1.querySelector("svg");
    pond.firstChild.innerHTML = icon ? icon.outerHTML : "🪷";
    pond.lastChild.textContent = tb1.textContent.trim();
  };
  for (const el of [tb1, ward]) new MutationObserver(label).observe(el, { childList: true, characterData: true, subtree: true });
  label();
})();
}, { once: true });
