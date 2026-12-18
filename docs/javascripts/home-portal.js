/* ==========================================================================
   DeTime × TimeInfra Interactive Portal Logic — Refined 3D & Editorial Edition
   1. Global Navigation, Pause/Play Motion & Syntax Highlight Helpers
   2. Real-Time Mathematical Decomposition + Dual-Layout 3D Canvas Engine
      - Fixed intuitive tabletop orbit controls (drag down = pull down)
      - Smooth morphing between Depth Prism (Z-stack), Vertical Cascade (Y-stack),
        and 2D Sum Check overlay
      - 3D glass rails, floor shadows, anomaly beacons, smooth curve morphing,
        layer visibility toggles, and live time-slice playback
   3. Grouped 31-Method DeTime Registry & Side-by-Side Comparison Hub
   4. Quickstart Beginner Recipe Switcher
   ========================================================================== */

(() => {
  "use strict";

  const DOCS_BASE = "";

  /* ------------------------------------------------------------------------
     1. GLOBAL NAV DROPDOWNS, MOTION PAUSE, CLIPBOARD & SYNTAX HIGHLIGHT
     ------------------------------------------------------------------------ */
  function setupNavigationAndMotion() {
    const menus = document.querySelectorAll(".topnav .dropdown");
    document.addEventListener("click", (ev) => {
      for (const menu of menus) {
        if (!menu.contains(ev.target) || ev.target.closest("a")) {
          menu.open = false;
        }
      }
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        for (const m of menus) {
          if (m.open) {
            m.open = false;
            m.querySelector("summary")?.focus();
          }
        }
      }
    });

    const pauseBtn = document.getElementById("pause");
    const motionStage = document.getElementById("motion-stage");
    const reducedPref = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = reducedPref.matches;

    function syncMotion() {
      if (!pauseBtn || !motionStage) return;
      motionStage.classList.toggle("motion-paused", paused);
      const label = paused ? "Play animations" : "Pause animations";
      pauseBtn.title = label;
      pauseBtn.setAttribute("aria-label", label);
      pauseBtn
        .querySelector("path")
        ?.setAttribute("d", paused ? "M5 3L12.5 8L5 13Z" : "M5 3v10m6-10v10");
      const textSpan = pauseBtn.querySelector("span");
      if (textSpan) textSpan.textContent = paused ? "Play" : "Pause";
    }

    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        paused = !paused;
        syncMotion();
      });
      reducedPref.addEventListener("change", () => {
        paused = reducedPref.matches;
        syncMotion();
      });
      syncMotion();
    }

    const copyHeroBtn = document.getElementById("copy-pip-hero");
    if (copyHeroBtn) {
      copyHeroBtn.addEventListener("click", () => {
        copyText(copyHeroBtn.dataset.copy, copyHeroBtn.querySelector(".copy-state"), "Copy");
      });
    }
  }

  function copyText(text, labelEl, fallbackLabel) {
    const done = () => {
      if (!labelEl) return;
      labelEl.textContent = "Copied ✓";
      setTimeout(() => {
        labelEl.textContent = fallbackLabel;
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    ta.remove();
    cb();
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Lightweight, safe syntax highlighter for Python & CLI snippets
  function highlightCode(raw, lang = "python") {
    return raw
      .split("\n")
      .map((line) => {
        const escaped = escapeHtml(line);
        if (escaped.trim().startsWith("#")) {
          return `<span class="tok-cmt">${escaped}</span>`;
        }
        // Split trailing inline comment outside strings safely
        const hashIdx = escaped.indexOf("  #");
        let codePart = hashIdx >= 0 ? escaped.slice(0, hashIdx) : escaped;
        const cmtPart = hashIdx >= 0 ? `<span class="tok-cmt">${escaped.slice(hashIdx)}</span>` : "";

        // Highlight quoted strings first via placeholder tokens
        const strings = [];
        codePart = codePart.replace(/"[^"]*"/g, (m) => {
          strings.push(m);
          return `@@STR${strings.length - 1}@@`;
        });

        if (lang === "python") {
          codePart = codePart.replace(
            /\b(from|import|as|def|return|print|True|False|None)\b/g,
            '<span class="tok-kw">$1</span>'
          );
          codePart = codePart.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
        } else {
          codePart = codePart.replace(
            /^(\s*)(python|detime)(\b)/,
            '$1<span class="tok-kw">$2</span>$3'
          );
          codePart = codePart.replace(/(--[a-z-]+)/g, '<span class="tok-kw">$1</span>');
        }

        codePart = codePart.replace(/@@STR(\d+)@@/g, (_, idx) => `<span class="tok-str">${strings[Number(idx)]}</span>`);
        return codePart + cmtPart;
      })
      .join("\n");
  }

  /* ------------------------------------------------------------------------
     2. INTERACTIVE 3D TIME-SERIES DECOMPOSITION LAB
     ------------------------------------------------------------------------ */
  const N = 96;

  function seededNoise(i, seed) {
    const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
    return (x - Math.floor(x)) * 2 - 1;
  }

  const CASES = {
    retail: {
      id: "retail",
      name: "Retail & Demand Pulse",
      defaultMethod: "SSA",
      defaultPeriod: 12,
      unit: "k",
      timeLabel: (t) => `Month ${t + 1}`,
      pin: { layerId: "residual", t: 58, label: "Promo Spike" },
      summary:
        "Monthly online store orders over 8 years. Raw demand looks noisy until DeTime peels apart steady customer growth, recurring holiday peaks, and a viral promo spike.",
      methodNote:
        "SSA recovers smooth nonlinear growth and clean seasonal harmonics without smearing the sharp promotional spike at Month 59.",
      generate(period, noiseScale) {
        const y = [];
        for (let t = 0; t < N; t++) {
          const trend = 48 + 0.56 * t + 8.5 * Math.sin((2 * Math.PI * t) / (N * 1.35));
          const season =
            16.5 * Math.sin((2 * Math.PI * t) / period - 0.5) +
            5.2 * Math.cos((4 * Math.PI * t) / period);
          const promoSpike = Math.exp(-Math.pow((t - 58) / 1.7, 2)) * 26 * Math.max(0.35, noiseScale);
          const dipShock = -Math.exp(-Math.pow((t - 28) / 1.4, 2)) * 11 * noiseScale;
          const jitter = seededNoise(t, 11) * 3.4 * noiseScale;
          y.push(trend + season + promoSpike + dipShock + jitter);
        }
        return { series: y };
      },
      layerDocs: {
        observed: {
          title: "Observed Retail Demand · y(t)",
          role: "Raw input series",
          meaning:
            "Total monthly order volume directly from your database. Growth, seasonal shopping waves, and one-off promotions are tangled together.",
          use: "Pass this raw 1D array straight into detime.decompose(series, config).",
        },
        trend: {
          title: "Growth Trend · T(t)",
          role: "Long-term direction",
          meaning:
            "The smooth baseline trajectory revealing true business expansion once recurring seasonal swings are removed.",
          use: "Measure sustainable growth rate and feed clean levels into long-horizon forecasting.",
        },
        seasonal: {
          title: "Holiday Cycle · S(t)",
          role: "Repeating rhythm",
          meaning:
            "Predictable annual peaks (holiday demand) and quiet troughs repeating cleanly every cycle period.",
          use: "Plan inventory stocking weeks ahead without mistaking seasonal surges for permanent growth.",
        },
        residual: {
          title: "Promo Shock & Noise · R(t)",
          role: "Unexpected remainder",
          meaning:
            "Everything Trend and Seasonal cannot explain — notice how the viral promotion spike at Month 59 stands out cleanly!",
          use: "Measure true campaign lift, trigger anomaly alerts, or inspect leftover noise variance.",
        },
      },
    },

    grid: {
      id: "grid",
      name: "Smart Grid Electricity",
      defaultMethod: "VMD",
      defaultPeriod: 12,
      unit: "MW",
      timeLabel: (t) => `Step ${t + 1} (${(t * 2) % 24}:00)`,
      pin: { layerId: "residual", t: 68, label: "Heatwave Surge" },
      summary:
        "Regional power demand combining slow weather drift, a strong 24-hour diurnal cycle, a slower weekly weekday/weekend wave, and a sudden heatwave surge.",
      methodNote:
        "Multi-band separation (VMD / MSTL) isolates fast daily and slower weekly cycles onto distinct 3D glass layers so grid operators see each driver cleanly.",
      multiSeasonal: true,
      generate(period, noiseScale) {
        const y = [];
        const slowPeriod = Math.round(period * 2.4);
        for (let t = 0; t < N; t++) {
          const trend = 210 + 0.28 * t + 24 * Math.sin((2 * Math.PI * t) / 88 - 0.8);
          const daily = 28 * Math.sin((2 * Math.PI * t) / period);
          const weekly = 14.5 * Math.cos((2 * Math.PI * t) / slowPeriod + 0.6);
          const heatwave = Math.exp(-Math.pow((t - 68) / 2.2, 2)) * 34 * Math.max(0.3, noiseScale);
          const jitter = seededNoise(t, 27) * 4.2 * noiseScale;
          y.push(trend + daily + weekly + heatwave + jitter);
        }
        return { series: y, slowPeriod };
      },
      layerDocs: {
        observed: {
          title: "Observed Grid Load · y(t)",
          role: "Raw megawatt telemetry",
          meaning:
            "Aggregate regional electricity consumption. Overlapping daily and weekly patterns obscure true reserve risk in the raw curve.",
          use: "Feed directly into DeTime with MSTL or VMD to untangle overlapping cycles.",
        },
        trend: {
          title: "Weather & Base Drift · T(t)",
          role: "Slow thermal baseline",
          meaning:
            "Gradual multi-week drift driven by seasonal cooling/heating needs and baseline industrial demand.",
          use: "Plan base-load generator scheduling weeks in advance.",
        },
        seasonal1: {
          title: "Fast 24h Daily Cycle · S₁(t)",
          role: "Primary diurnal wave",
          meaning:
            "Sharp day/night oscillations peaking during daytime/evening activity and falling overnight.",
          use: "Optimize grid battery charge/discharge windows every 24 hours.",
        },
        seasonal2: {
          title: "Weekly Rhythm · S₂(t)",
          role: "Secondary slower wave",
          meaning:
            "Lower-frequency modulation capturing higher commercial load on weekdays versus quieter weekends.",
          use: "Eliminate weekday/weekend calendar bias in short-term load forecasting.",
        },
        residual: {
          title: "Heatwave Surge & Noise · R(t)",
          role: "Unscheduled grid stress",
          meaning:
            "Sudden extreme excursions — look at the heatwave surge at Step 69 jumping far above expected rhythms.",
          use: "Drive real-time reserve stress alarms via residual z-scores.",
        },
      },
    },

    quant: {
      id: "quant",
      name: "Quant Market Regime",
      defaultMethod: "STD",
      defaultPeriod: 14,
      unit: "$",
      timeLabel: (t) => `Day ${t + 1}`,
      pin: { layerId: "residual", t: 62, label: "Flash Shock" },
      summary:
        "Daily asset trajectory modeled after DeTime's Quant Trading Column. Decomposition cleanly separates macro trend regimes, swing oscillations, and flash shocks.",
      methodNote:
        "Use Trend for momentum rules (Lab 01), Oscillation for swing mean-reversion (Lab 02), and Residual for shock filtering — always fit on history prefixes only.",
      generate(period, noiseScale) {
        const y = [];
        for (let t = 0; t < N; t++) {
          const macro =
            100 +
            0.42 * t +
            16 * Math.sin((2 * Math.PI * t) / 72 - 0.3) -
            (t > 44 ? 0.12 * (t - 44) : 0);
          const swing =
            (7.5 + 0.04 * t) * Math.sin((2 * Math.PI * t) / period + 0.5) +
            2.6 * Math.sin((4 * Math.PI * t) / period);
          const flashEvent = -Math.exp(-Math.pow((t - 62) / 1.3, 2)) * 14 * Math.max(0.35, noiseScale);
          const micro = seededNoise(t, 43) * 2.8 * noiseScale;
          y.push(macro + swing + flashEvent + micro);
        }
        return { series: y };
      },
      layerDocs: {
        observed: {
          title: "Observed Asset Price · y(t)",
          role: "Raw daily close",
          meaning:
            "Observed price series mixing macro regime slope, recurring liquidity cycles, and sudden event dislocations.",
          use: "Run on rolling/expanding history windows (fit_scope='prefix') to guarantee zero look-ahead bias.",
        },
        trend: {
          title: "Macro Regime Trend · T(t)",
          role: "Directional backbone",
          meaning:
            "Smooth regime trajectory distinguishing sustained expansion from structural drawdown.",
          use: "Power trend-following filters with fewer false whipsaws than raw moving averages.",
        },
        seasonal: {
          title: "Swing Oscillation · S(t)",
          role: "Mean-reverting wave",
          meaning:
            "Medium-horizon cyclic swings oscillating symmetrically around the macro regime.",
          use: "Drive oscillation-reversion timing signals (DeTime Quant Lab 02).",
        },
        residual: {
          title: "Microstructure & Shocks · R(t)",
          role: "Event dislocations",
          meaning:
            "Short-lived liquidity shocks and sudden selloffs like the flash dip at Day 63.",
          use: "Power residual RSI/Bollinger reversion or volatility risk-off guards.",
        },
      },
    },

    wearable: {
      id: "wearable",
      name: "Wearable Wrist IMU (MSSA)",
      defaultMethod: "MSSA",
      defaultPeriod: 12,
      unit: "g",
      timeLabel: (t) => `Frame ${t + 1}`,
      pin: { layerId: "residual", t: 52, label: "Wrist Jolt" },
      summary:
        "3 aligned wrist accelerometer channels during walking. Multivariate MSSA stacks all axes jointly to uncover the synchronized gait rhythm and posture drift.",
      methodNote:
        "Decomposing X, Y, Z jointly via MSSA borrows statistical strength across axes, recovering a crisp shared gait rhythm even under sensor jitter.",
      multivariate: true,
      generate(period, noiseScale) {
        const ch1 = [];
        const ch2 = [];
        const ch3 = [];
        for (let t = 0; t < N; t++) {
          const sharedTrend = 1.4 + 0.012 * t + 0.45 * Math.sin((2 * Math.PI * t) / 90);
          const sharedGait = 1.35 * Math.sin((2 * Math.PI * t) / period);
          const bump = Math.exp(-Math.pow((t - 52) / 1.5, 2)) * 1.9 * Math.max(0.3, noiseScale);

          ch1.push(sharedTrend + 1.15 * sharedGait + bump + seededNoise(t, 61) * 0.36 * noiseScale);
          ch2.push(0.65 * sharedTrend + 0.92 * Math.sin((2 * Math.PI * t) / period + 0.55) + 0.7 * bump + seededNoise(t, 73) * 0.42 * noiseScale);
          ch3.push(-0.4 * sharedTrend + 0.78 * Math.sin((2 * Math.PI * t) / period - 0.45) + 0.5 * bump + seededNoise(t, 89) * 0.38 * noiseScale);
        }
        return { channels: [ch1, ch2, ch3] };
      },
      layerDocs: {
        ch0: {
          title: "Wrist Accel-X · Channel 0",
          role: "Forward swing axis",
          meaning:
            "Primary arm-swing acceleration capturing walking cadence plus a sudden wrist jolt around Frame 53.",
          use: "Stacked as column 0 of the aligned 2D sensor panel passed into MSSA.",
        },
        ch1: {
          title: "Wrist Accel-Y · Channel 1",
          role: "Vertical bounce axis",
          meaning:
            "Phase-shifted vertical motion locked to the exact same step frequency across gait cycles.",
          use: "Reinforces shared periodic eigenvalues inside MSSA's joint trajectory matrix.",
        },
        sharedTrend: {
          title: "MSSA Shared Posture Drift · T̄(t)",
          role: "Cross-channel baseline",
          meaning:
            "Common slow arm-elevation / gravity orientation drift extracted simultaneously across all axes.",
          use: "Detrend sensor windows cleanly before feeding into HAR activity classifiers.",
        },
        sharedCycle: {
          title: "MSSA Shared Gait Rhythm · S̄(t)",
          role: "Synchronized periodic mode",
          meaning:
            "Pure walking cadence recovered from leading shared singular modes — dramatically cleaner than any single noisy axis.",
          use: "Quantify cadence, stride regularity, and bilateral gait symmetry.",
        },
        residual: {
          title: "Impact / Stumble Residual · R(t)",
          role: "Transient motion shock",
          meaning:
            "Non-periodic impacts (like the wrist jolt at Frame 53) isolated cleanly from normal rhythmic walking.",
          use: "Detect stumbles, impacts, or discrete wrist gestures without rhythmic false positives.",
        },
      },
    },
  };

  /* ------------------------------------------------------------------------
     Signal Processing Core (Exact Additive Closure)
     ------------------------------------------------------------------------ */
  function gaussianSmooth(arr, radius) {
    const n = arr.length;
    const sigma = Math.max(1.2, radius * 0.55);
    const r = Math.max(2, Math.round(radius));
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      let wsum = 0;
      for (let k = -r; k <= r; k++) {
        let idx = i + k;
        if (idx < 0) idx = -idx;
        if (idx >= n) idx = 2 * n - 2 - idx;
        idx = Math.max(0, Math.min(n - 1, idx));
        const w = Math.exp(-(k * k) / (2 * sigma * sigma));
        sum += arr[idx] * w;
        wsum += w;
      }
      out[i] = sum / wsum;
    }
    return out;
  }

  function centeredMovingAverage(arr, win) {
    const n = arr.length;
    const half = Math.max(1, Math.floor(win / 2));
    const out = new Array(n);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      let cnt = 0;
      for (let k = -half; k <= half; k++) {
        const idx = Math.max(0, Math.min(n - 1, i + k));
        sum += arr[idx];
        cnt++;
      }
      out[i] = sum / cnt;
    }
    return out;
  }

  function extractHarmonicSeason(detrended, period, harmonics = 2) {
    const n = detrended.length;
    const out = new Array(n).fill(0);
    for (let h = 1; h <= harmonics; h++) {
      const omega = (2 * Math.PI * h) / period;
      let a = 0;
      let b = 0;
      for (let t = 0; t < n; t++) {
        a += detrended[t] * Math.cos(omega * t);
        b += detrended[t] * Math.sin(omega * t);
      }
      a = (2 * a) / n;
      b = (2 * b) / n;
      for (let t = 0; t < n; t++) {
        out[t] += a * Math.cos(omega * t) + b * Math.sin(omega * t);
      }
    }
    return out;
  }

  function extractPhaseAverageSeason(detrended, period, robust = false) {
    const n = detrended.length;
    const p = Math.max(4, Math.round(period));
    const buckets = Array.from({ length: p }, () => []);
    for (let t = 0; t < n; t++) buckets[t % p].push(detrended[t]);

    const phaseVals = buckets.map((vals) => {
      if (robust) {
        const sorted = [...vals].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 ? sorted[mid] : 0.5 * (sorted[mid - 1] + sorted[mid]);
      }
      return vals.reduce((s, v) => s + v, 0) / vals.length;
    });

    const meanP = phaseVals.reduce((s, v) => s + v, 0) / p;
    const centered = phaseVals.map((v) => v - meanP);
    return Array.from({ length: n }, (_, t) => centered[t % p]);
  }

  function computeDecomposition(caseId, method, period, noiseScale) {
    const cfg = CASES[caseId];
    const raw = cfg.generate(period, noiseScale);

    if (cfg.multivariate) {
      const [ch0, ch1, ch2] = raw.channels;
      const meanCh = ch0.map((_, t) => (ch0[t] + ch1[t] + ch2[t]) / 3);
      const radius = method === "STD" ? period * 0.75 : period * 1.1;
      const sharedTrend = gaussianSmooth(meanCh, radius);
      const detrended0 = ch0.map((v, t) => v - sharedTrend[t]);
      const sharedCycle =
        method === "STL"
          ? extractPhaseAverageSeason(detrended0, period, true)
          : extractHarmonicSeason(detrended0, period, 1);
      const residual = ch0.map((v, t) => v - sharedTrend[t] - sharedCycle[t]);

      return {
        isMultivariate: true,
        equationType: "multivariate",
        layers: [
          { id: "ch0", label: "Accel-X (Ch 0)", short: "Ch-X", color: "#050816", fill: "rgba(5,8,22,0.08)", values: ch0, doc: cfg.layerDocs.ch0, isObserved: true },
          { id: "ch1", label: "Accel-Y (Ch 1)", short: "Ch-Y", color: "#475569", fill: "rgba(71,85,105,0.08)", values: ch1, doc: cfg.layerDocs.ch1, isContext: true },
          { id: "sharedTrend", label: "Shared Trend", short: "Trend", color: "#1F4FFF", fill: "rgba(31,79,255,0.13)", values: sharedTrend, doc: cfg.layerDocs.sharedTrend },
          { id: "sharedCycle", label: "Shared Gait Cycle", short: "Cycle", color: "#097969", fill: "rgba(9,121,105,0.13)", values: sharedCycle, doc: cfg.layerDocs.sharedCycle },
          { id: "residual", label: "Shock Residual", short: "Resid", color: "#C45A16", fill: "rgba(196,90,22,0.14)", values: residual, doc: cfg.layerDocs.residual },
        ],
      };
    }

    if (cfg.multiSeasonal) {
      const y = raw.series;
      const slowPeriod = raw.slowPeriod;
      const trend =
        method === "STD"
          ? centeredMovingAverage(y, Math.round(slowPeriod * 0.9))
          : gaussianSmooth(y, slowPeriod * 0.72);
      const detrended = y.map((v, t) => v - trend[t]);
      const s1 =
        method === "STL" || method === "STD"
          ? extractPhaseAverageSeason(detrended, period, method === "STL")
          : extractHarmonicSeason(detrended, period, 1);
      const afterS1 = detrended.map((v, t) => v - s1[t]);
      const s2 = extractHarmonicSeason(afterS1, slowPeriod, 1);
      const residual = afterS1.map((v, t) => v - s2[t]);

      return {
        isMultivariate: false,
        equationType: "multi",
        layers: [
          { id: "observed", label: "Observed y(t)", short: "Obs", color: "#050816", fill: "rgba(5,8,22,0.08)", values: y, doc: cfg.layerDocs.observed, isObserved: true },
          { id: "trend", label: "Weather Trend", short: "Trend", color: "#1F4FFF", fill: "rgba(31,79,255,0.13)", values: trend, doc: cfg.layerDocs.trend },
          { id: "seasonal1", label: "Daily Cycle S₁", short: "Daily", color: "#097969", fill: "rgba(9,121,105,0.13)", values: s1, doc: cfg.layerDocs.seasonal1 },
          { id: "seasonal2", label: "Weekly Cycle S₂", short: "Weekly", color: "#7644A8", fill: "rgba(118,68,168,0.13)", values: s2, doc: cfg.layerDocs.seasonal2 },
          { id: "residual", label: "Heatwave Resid", short: "Resid", color: "#C45A16", fill: "rgba(196,90,22,0.14)", values: residual, doc: cfg.layerDocs.residual },
        ],
      };
    }

    const y = raw.series;
    let trend;
    let seasonal;

    if (method === "SSA") {
      trend = gaussianSmooth(y, period * 0.92);
      const detrended = y.map((v, t) => v - trend[t]);
      seasonal = extractHarmonicSeason(detrended, period, 2);
    } else if (method === "STD") {
      trend = centeredMovingAverage(y, period);
      const detrended = y.map((v, t) => v - trend[t]);
      const baseShape = extractPhaseAverageSeason(detrended, period, false);
      seasonal = baseShape.map((v, t) => v * (0.94 + 0.14 * (t / N)));
    } else if (method === "STL") {
      const roughTrend = gaussianSmooth(y, period * 0.85);
      const roughDet = y.map((v, t) => v - roughTrend[t]);
      seasonal = extractPhaseAverageSeason(roughDet, period, true);
      const deseason = y.map((v, t) => v - seasonal[t]);
      trend = gaussianSmooth(deseason, period * 0.72);
    } else if (method === "VMD") {
      trend = gaussianSmooth(y, period * 1.15);
      const detrended = y.map((v, t) => v - trend[t]);
      seasonal = extractHarmonicSeason(detrended, period, 1);
    } else {
      trend = gaussianSmooth(y, period * 0.95);
      const detrended = y.map((v, t) => v - trend[t]);
      seasonal = extractHarmonicSeason(detrended, period, 2);
    }

    const residual = y.map((v, t) => v - trend[t] - seasonal[t]);

    return {
      isMultivariate: false,
      equationType: "standard",
      layers: [
        { id: "observed", label: "Observed y(t)", short: "Obs", color: "#050816", fill: "rgba(5,8,22,0.08)", values: y, doc: cfg.layerDocs.observed, isObserved: true },
        { id: "trend", label: "Trend T(t)", short: "Trend", color: "#1F4FFF", fill: "rgba(31,79,255,0.13)", values: trend, doc: cfg.layerDocs.trend },
        { id: "seasonal", label: "Seasonal S(t)", short: "Season", color: "#097969", fill: "rgba(9,121,105,0.13)", values: seasonal, doc: cfg.layerDocs.seasonal },
        { id: "residual", label: "Residual R(t)", short: "Resid", color: "#C45A16", fill: "rgba(196,90,22,0.14)", values: residual, doc: cfg.layerDocs.residual },
      ],
    };
  }

  function variance(arr) {
    const m = arr.reduce((s, v) => s + v, 0) / arr.length;
    return arr.reduce((s, v) => s + (v - m) * (v - m), 0) / arr.length;
  }

  /* ------------------------------------------------------------------------
     True Right-Handed Tabletop 3D Projection Math
     - Negative Z = Front (closer to viewer), Positive Z = Back (farther)
     - Positive Pitch = Looking DOWN from above onto diorama (back higher!)
     - Drag DOWN (dy > 0) -> Pitch increases -> Front & Top pull DOWN naturally!
     - Drag RIGHT (dx > 0) -> Yaw increases -> Front turns RIGHT naturally!
     ------------------------------------------------------------------------ */
  function project3DPoint(x, y, z, w, h, yaw, pitch, zoom) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    // Tabletop elevation: positive pitch lifts farther (+z1) upward & tilts front (-z1) downward
    const y2 = y * cp + z1 * sp;
    const z2 = -y * sp + z1 * cp;

    const fov = 5.6;
    const dist = 5.1 / zoom;
    const scale = (Math.min(w, h) * 0.56 * fov) / (fov + z2 + dist * 0.42);
    return {
      sx: w * 0.51 + x1 * scale,
      sy: h * 0.53 - y2 * scale,
      depth: z2,
      scale,
    };
  }

  const LAYOUT_PRESETS = {
    prism: { label: "Depth Prism", yaw: -0.52, pitch: 0.30, zoom: 1.04, explode: 1.0, blend: 0.0 },
    cascade: { label: "Vertical Stack", yaw: -0.26, pitch: 0.16, zoom: 0.94, explode: 1.0, blend: 1.0 },
    overlay: { label: "2D Sum Check", yaw: 0.0, pitch: 0.01, zoom: 1.14, explode: 0.0, blend: 0.0 },
  };

  const labState = {
    caseId: "retail",
    method: "SSA",
    period: 12,
    noiseScale: 1.0,
    layoutMode: "prism",
    layoutBlend: 0.0,       // 0 = Z-Depth Prism, 1 = Vertical 3D Cascade
    targetLayoutBlend: 0.0,
    explode: 1.0,
    targetExplode: 1.0,
    sliceT: 48,
    sliceFloat: 48,
    playingSlice: false,
    selectedLayer: "all",
    hiddenLayers: new Set(),
    codeTab: "python",
    yaw: LAYOUT_PRESETS.prism.yaw,
    pitch: LAYOUT_PRESETS.prism.pitch,
    zoom: LAYOUT_PRESETS.prism.zoom,
    targetYaw: LAYOUT_PRESETS.prism.yaw,
    targetPitch: LAYOUT_PRESETS.prism.pitch,
    targetZoom: LAYOUT_PRESETS.prism.zoom,
    autoOrbit: false,
    dragging: false,
    dragMoved: false,
    lastX: 0,
    lastY: 0,
    result: null,
    displayVals: {},        // Smoothly morphed signal values per layer.id
    hitRegions: [],
    pulsePhase: 0,
  };

  function setup3DLab() {
    const canvas = document.getElementById("canvas3d");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const ctrlExplode = document.getElementById("ctrl-explode");
    const ctrlSlice = document.getElementById("ctrl-slice");
    const ctrlPeriod = document.getElementById("ctrl-period");
    const ctrlNoise = document.getElementById("ctrl-noise");

    const outExplode = document.getElementById("out-explode");
    const outSlice = document.getElementById("out-slice");
    const outPeriod = document.getElementById("out-period");
    const outNoise = document.getElementById("out-noise");

    function updateHud() {
      const tag = document.getElementById("hud-method-tag");
      const closure = document.getElementById("hud-closure-tag");
      if (tag) {
        const modeName = LAYOUT_PRESETS[labState.layoutMode]?.label || "3D View";
        tag.textContent = `${labState.method} · ${modeName}`;
      }
      if (closure && labState.result) {
        closure.textContent = labState.result.isMultivariate
          ? "✓ Shared 3-channel subspace"
          : "✓ Exact sum: y(t) = Σ parts";
      }
    }

    function recompute() {
      labState.result = computeDecomposition(
        labState.caseId,
        labState.method,
        labState.period,
        labState.noiseScale
      );
      if (
        labState.selectedLayer !== "all" &&
        !labState.result.layers.some((l) => l.id === labState.selectedLayer)
      ) {
        labState.selectedLayer = "all";
      }
      // Initialize smooth morph arrays for any new layer IDs
      for (const layer of labState.result.layers) {
        if (!labState.displayVals[layer.id] || labState.displayVals[layer.id].length !== layer.values.length) {
          labState.displayVals[layer.id] = [...layer.values];
        }
      }
      updateHud();
      renderLayerList();
      renderInspector();
      renderEquationBar();
      renderLiveCode();
    }

    function setLayoutMode(mode) {
      const preset = LAYOUT_PRESETS[mode];
      if (!preset) return;
      labState.layoutMode = mode;
      labState.autoOrbit = false;
      document.getElementById("btn-auto-orbit")?.setAttribute("aria-pressed", "false");
      labState.targetYaw = preset.yaw;
      labState.targetPitch = preset.pitch;
      labState.targetZoom = preset.zoom;
      labState.targetExplode = preset.explode;
      labState.targetLayoutBlend = preset.blend;
      ctrlExplode.value = String(Math.round(preset.explode * 100));
      outExplode.textContent = `${Math.round(preset.explode * 100)}%`;
      document.querySelectorAll("#layout-modes button").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.layout === mode));
      });
      updateHud();
    }

    function selectCase(caseId, forcedMethod) {
      if (!CASES[caseId]) return;
      labState.caseId = caseId;
      const cfg = CASES[caseId];
      labState.method = forcedMethod || cfg.defaultMethod;
      labState.period = cfg.defaultPeriod;
      labState.selectedLayer = "all";
      labState.hiddenLayers.clear();
      labState.displayVals = {}; // Reset morph cleanly across distinct signal scales
      ctrlPeriod.value = String(labState.period);
      outPeriod.textContent = String(labState.period);

      document.querySelectorAll(".case-tab").forEach((btn) => {
        btn.setAttribute("aria-selected", String(btn.dataset.case === caseId));
      });
      document.querySelectorAll("#lab-methods button").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.method === labState.method));
      });
      recompute();
    }

    window.DeTimeLab = {
      loadCase(caseId, method) {
        selectCase(caseId, method);
        document.getElementById("explorer-3d")?.scrollIntoView({ behavior: "smooth" });
      },
      loadMethod(methodName) {
        const supported = ["SSA", "STD", "STL", "VMD", "MSSA"];
        let targetCase = labState.caseId;
        let mapped = methodName;
        if (methodName === "MSSA" || methodName === "MVMD" || methodName === "MEMD") {
          targetCase = "wearable";
          mapped = "MSSA";
        } else if (methodName === "MSTL") {
          targetCase = "grid";
          mapped = "STL";
        } else if (methodName === "STDR") {
          targetCase = "quant";
          mapped = "STD";
        } else if (methodName === "ROBUST_STL" || methodName === "MA_BASELINE") {
          mapped = "STL";
        } else if (!supported.includes(mapped)) {
          mapped = "SSA";
        }
        selectCase(targetCase, mapped);
        if (labState.targetExplode < 0.5) setLayoutMode("prism");
        document.getElementById("explorer-3d")?.scrollIntoView({ behavior: "smooth" });
      },
    };

    // Case tabs
    document.querySelectorAll(".case-tab").forEach((btn) => {
      btn.addEventListener("click", () => selectCase(btn.dataset.case));
    });

    // Method pills
    document.querySelectorAll("#lab-methods button").forEach((btn) => {
      btn.addEventListener("click", () => {
        labState.method = btn.dataset.method;
        document.querySelectorAll("#lab-methods button").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        recompute();
      });
    });

    // 3D Layout Mode Switcher (Depth Prism / Vertical Stack / 2D Sum Check)
    document.querySelectorAll("#layout-modes button").forEach((btn) => {
      btn.addEventListener("click", () => setLayoutMode(btn.dataset.layout));
    });

    // Animate Split / Merge toggle
    document.getElementById("btn-animate-split")?.addEventListener("click", () => {
      if (labState.targetExplode > 0.5) {
        setLayoutMode("overlay");
      } else {
        setLayoutMode(labState.layoutMode === "cascade" ? "cascade" : "prism");
      }
    });

    // Show All Layers reset
    document.getElementById("btn-show-all-layers")?.addEventListener("click", () => {
      labState.selectedLayer = "all";
      labState.hiddenLayers.clear();
      renderLayerList();
      renderInspector();
      renderEquationBar();
    });

    // Time Slice Playback button
    const btnPlaySlice = document.getElementById("btn-play-slice");
    btnPlaySlice?.addEventListener("click", () => {
      labState.playingSlice = !labState.playingSlice;
      btnPlaySlice.setAttribute("aria-pressed", String(labState.playingSlice));
      btnPlaySlice.textContent = labState.playingSlice ? "❚❚ Pause" : "▶ Scrub";
    });

    // Auto-orbit, Zoom, Reset Camera
    const btnAuto = document.getElementById("btn-auto-orbit");
    btnAuto?.addEventListener("click", () => {
      labState.autoOrbit = !labState.autoOrbit;
      btnAuto.setAttribute("aria-pressed", String(labState.autoOrbit));
    });
    document.getElementById("btn-zoom-in")?.addEventListener("click", () => {
      labState.targetZoom = Math.min(1.65, labState.targetZoom + 0.14);
    });
    document.getElementById("btn-zoom-out")?.addEventListener("click", () => {
      labState.targetZoom = Math.max(0.68, labState.targetZoom - 0.14);
    });
    document.getElementById("btn-reset-cam")?.addEventListener("click", () => {
      setLayoutMode(labState.layoutMode);
    });

    // Sliders
    ctrlExplode.addEventListener("input", () => {
      const v = Number(ctrlExplode.value);
      labState.targetExplode = v / 100;
      outExplode.textContent = `${v}%`;
    });

    ctrlSlice.addEventListener("input", () => {
      labState.playingSlice = false;
      if (btnPlaySlice) {
        btnPlaySlice.setAttribute("aria-pressed", "false");
        btnPlaySlice.textContent = "▶ Scrub";
      }
      labState.sliceT = Number(ctrlSlice.value);
      labState.sliceFloat = labState.sliceT;
      outSlice.textContent = `t = ${labState.sliceT}`;
      renderEquationBar();
      renderInspector();
    });

    ctrlPeriod.addEventListener("input", () => {
      labState.period = Number(ctrlPeriod.value);
      outPeriod.textContent = String(labState.period);
      recompute();
    });

    ctrlNoise.addEventListener("input", () => {
      labState.noiseScale = Number(ctrlNoise.value) / 10;
      outNoise.textContent = `${labState.noiseScale.toFixed(1)}×`;
      recompute();
    });

    // Code language tabs + copy
    document.querySelectorAll("[data-code-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        labState.codeTab = btn.dataset.codeTab;
        document.querySelectorAll("[data-code-tab]").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderLiveCode();
      });
    });

    const btnCopyLab = document.getElementById("btn-copy-lab-code");
    btnCopyLab?.addEventListener("click", () => {
      const code = document.getElementById("lab-code-snippet")?.textContent || "";
      copyText(code, btnCopyLab, "Copy code");
    });

    // Pointer Drag Orbit (INTUITIVE DIRECTION: drag down -> tilt front/top down; drag right -> turn front right!)
    canvas.addEventListener("pointerdown", (ev) => {
      canvas.setPointerCapture(ev.pointerId);
      labState.dragging = true;
      labState.dragMoved = false;
      labState.lastX = ev.clientX;
      labState.lastY = ev.clientY;
      labState.autoOrbit = false;
      btnAuto?.setAttribute("aria-pressed", "false");
    });

    canvas.addEventListener("pointermove", (ev) => {
      const rect = canvas.getBoundingClientRect();
      const px = ev.clientX - rect.left;
      const py = ev.clientY - rect.top;

      if (labState.dragging) {
        const dx = ev.clientX - labState.lastX;
        const dy = ev.clientY - labState.lastY;
        if (Math.hypot(dx, dy) > 2) labState.dragMoved = true;
        // Intuitive tabletop orbit physics:
        // +dx turns front right; +dy pulls front/top downward toward viewer
        labState.targetYaw += dx * 0.008;
        labState.targetPitch = Math.max(-0.08, Math.min(1.05, labState.targetPitch + dy * 0.0072));
        labState.lastX = ev.clientX;
        labState.lastY = ev.clientY;
      } else if (!labState.playingSlice) {
        const normX = Math.max(0, Math.min(1, (px - rect.width * 0.16) / (rect.width * 0.68)));
        const hoverT = Math.round(normX * (N - 1));
        if (hoverT !== labState.sliceT && py > 28 && py < rect.height - 34) {
          labState.sliceT = hoverT;
          labState.sliceFloat = hoverT;
          ctrlSlice.value = String(hoverT);
          outSlice.textContent = `t = ${hoverT}`;
          renderEquationBar();
        }
      }
    });

    canvas.addEventListener("pointerup", (ev) => {
      if (!labState.dragMoved) {
        const rect = canvas.getBoundingClientRect();
        const px = ev.clientX - rect.left;
        const py = ev.clientY - rect.top;
        for (let i = labState.hitRegions.length - 1; i >= 0; i--) {
          const hit = labState.hitRegions[i];
          if (pointInPoly(px, py, hit.poly)) {
            labState.selectedLayer = labState.selectedLayer === hit.id ? "all" : hit.id;
            renderLayerList();
            renderInspector();
            renderEquationBar();
            break;
          }
        }
      }
      labState.dragging = false;
    });

    canvas.addEventListener("pointercancel", () => {
      labState.dragging = false;
    });

    // Smooth pinch / Ctrl+wheel zoom without hijacking normal page vertical scroll
    canvas.addEventListener(
      "wheel",
      (ev) => {
        if (!ev.ctrlKey && !ev.metaKey) return;
        ev.preventDefault();
        const delta = ev.deltaY > 0 ? -0.09 : 0.09;
        labState.targetZoom = Math.max(0.68, Math.min(1.65, labState.targetZoom + delta));
      },
      { passive: false }
    );

    // Orderly Energy Breakdown & Visibility Layer List
    function renderLayerList() {
      const wrap = document.getElementById("layer-pills");
      if (!wrap || !labState.result) return;
      const layers = labState.result.layers;
      const obsVar = Math.max(1e-6, variance(layers[0].values));

      wrap.innerHTML = layers
        .map((l) => {
          const pct = l.isObserved
            ? 100
            : Math.min(100, Math.round((variance(l.values) / obsVar) * 100));
          const active = labState.selectedLayer === l.id ? " active" : "";
          const isHidden = labState.hiddenLayers.has(l.id);
          const eyeSvg = isHidden
            ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19M1 1l22 22"/></svg>'
            : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
          return `
            <div class="layer-row${active}${isHidden ? " hidden-layer" : ""}" style="--c:${l.color}">
              <button type="button" class="layer-select-btn" data-select-layer="${l.id}" aria-pressed="${labState.selectedLayer === l.id}">
                <i></i><span>${l.label}</span>
              </button>
              <div class="layer-bar-wrap" title="Variance energy share: ${pct}%">
                <div class="layer-bar-fill" style="width:${Math.max(4, pct)}%"></div>
              </div>
              <span class="layer-pct">${pct}%</span>
              <button type="button" class="layer-eye-btn" data-toggle-vis="${l.id}" title="${isHidden ? "Show layer" : "Hide layer"}" aria-label="${isHidden ? "Show" : "Hide"} ${l.label}">
                ${eyeSvg}
              </button>
            </div>`;
        })
        .join("");

      wrap.querySelectorAll("[data-select-layer]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.selectLayer;
          labState.hiddenLayers.delete(id);
          labState.selectedLayer = labState.selectedLayer === id ? "all" : id;
          renderLayerList();
          renderInspector();
          renderEquationBar();
        });
      });

      wrap.querySelectorAll("[data-toggle-vis]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.toggleVis;
          if (labState.hiddenLayers.has(id)) {
            labState.hiddenLayers.delete(id);
          } else if (labState.hiddenLayers.size < layers.length - 1) {
            labState.hiddenLayers.add(id);
            if (labState.selectedLayer === id) labState.selectedLayer = "all";
          }
          renderLayerList();
          renderInspector();
        });
      });
    }

    function renderInspector() {
      const card = document.getElementById("part-card");
      const takeaway = document.getElementById("case-takeaway");
      if (!card || !takeaway || !labState.result) return;

      const cfg = CASES[labState.caseId];
      const layers = labState.result.layers;
      const obsVar = Math.max(1e-6, variance(layers[0].values));

      if (labState.selectedLayer === "all") {
        const decompLayers = layers.filter((l) => !l.isObserved && !l.isContext);
        const totalExplained = decompLayers
          .filter((l) => l.id !== "residual")
          .reduce((s, l) => s + variance(l.values), 0);
        const structurePct = Math.min(99, Math.round((totalExplained / obsVar) * 100));

        card.style.setProperty("--part-color", "#1F4FFF");
        card.innerHTML = `
          <div class="part-badge">OVERVIEW · ${labState.method}</div>
          <h3>${cfg.name}</h3>
          <p>${cfg.summary}</p>
          <div class="part-use"><strong>Tip:</strong> Click any row above or any 3D glass plane to solo that component, or switch between <strong>Depth Prism</strong> and <strong>Vertical Stack</strong>.</div>
          <div class="part-metrics">
            <div class="part-metric"><small>Structured Signal</small><strong>${structurePct}%</strong></div>
            <div class="part-metric"><small>Visible Layers</small><strong>${layers.length - labState.hiddenLayers.size}/${layers.length}</strong></div>
            <div class="part-metric"><small>Period</small><strong>${labState.period} steps</strong></div>
          </div>
        `;
      } else {
        const layer = layers.find((l) => l.id === labState.selectedLayer) || layers[0];
        const minV = Math.min(...layer.values);
        const maxV = Math.max(...layer.values);
        const sharePct = layer.isObserved
          ? 100
          : Math.min(100, Math.round((variance(layer.values) / obsVar) * 100));

        card.style.setProperty("--part-color", layer.color);
        card.innerHTML = `
          <div class="part-badge">${layer.doc.role}</div>
          <h3>${layer.doc.title}</h3>
          <p>${layer.doc.meaning}</p>
          <div class="part-use"><strong>Practical use:</strong> ${layer.doc.use}</div>
          <div class="part-metrics">
            <div class="part-metric"><small>Energy Share</small><strong>${sharePct}%</strong></div>
            <div class="part-metric"><small>Range</small><strong>${minV.toFixed(1)}..${maxV.toFixed(1)}</strong></div>
            <div class="part-metric"><small>At t=${labState.sliceT}</small><strong>${layer.values[labState.sliceT].toFixed(1)}${cfg.unit}</strong></div>
          </div>
        `;
      }

      takeaway.innerHTML = `<strong>Why ${labState.method}?</strong> ${cfg.methodNote}`;
    }

    function renderEquationBar() {
      const bar = document.getElementById("equation-bar");
      if (!bar || !labState.result) return;
      const cfg = CASES[labState.caseId];
      const t = labState.sliceT;
      const layers = labState.result.layers;

      const fmt = (v, signed = false) => {
        const str = Math.abs(v).toFixed(1);
        if (!signed) return v.toFixed(1);
        return v >= 0 ? `+${str}` : `−${str}`;
      };

      let html = `<span class="eq-time">${cfg.timeLabel(t)}</span>`;

      if (labState.result.isMultivariate) {
        const [ch0, , tr, cy, res] = layers;
        html += eqChip(ch0, fmt(ch0.values[t]), cfg.unit);
        html += `<span class="eq-op">=</span>`;
        html += eqChip(tr, fmt(tr.values[t]), "");
        html += `<span class="eq-op">+</span>`;
        html += eqChip(cy, fmt(cy.values[t], true), "");
        html += `<span class="eq-op">+</span>`;
        html += eqChip(res, fmt(res.values[t], true), "");
      } else {
        const obs = layers[0];
        const parts = layers.slice(1);
        html += eqChip(obs, fmt(obs.values[t]), cfg.unit);
        html += `<span class="eq-op">=</span>`;
        parts.forEach((p, idx) => {
          if (idx > 0) html += `<span class="eq-op">+</span>`;
          html += eqChip(p, fmt(p.values[t], idx > 0), "");
        });
      }

      bar.innerHTML = html;
      bar.querySelectorAll(".eq-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const id = chip.dataset.layer;
          labState.selectedLayer = labState.selectedLayer === id ? "all" : id;
          renderLayerList();
          renderInspector();
          renderEquationBar();
        });
      });
    }

    function eqChip(layer, valStr, unit) {
      const active = labState.selectedLayer === layer.id ? " active" : "";
      const u = unit ? ` ${unit}` : "";
      return `<button type="button" class="eq-chip${active}" style="--c:${layer.color}" data-layer="${layer.id}"><i></i><span>${layer.short}</span><strong>${valStr}${u}</strong></button>`;
    }

    function renderLiveCode() {
      const codeEl = document.getElementById("lab-code-snippet");
      if (!codeEl) return;
      const p = labState.period;
      const m = labState.method;
      const isMulti = CASES[labState.caseId].multivariate;

      let paramDict = `{"window": ${p * 2}, "rank": 6, "primary_period": ${p}}`;
      let cliParam = `--param window=${p * 2} --param primary_period=${p}`;

      if (m === "STD" || m === "STL") {
        paramDict = `{"period": ${p}}`;
        cliParam = `--param period=${p}`;
      } else if (m === "VMD") {
        paramDict = `{"K": ${CASES[labState.caseId].multiSeasonal ? 4 : 3}, "alpha": 300.0, "primary_period": ${p}}`;
        cliParam = `--param K=3 --param alpha=300.0`;
      } else if (m === "MSSA" || isMulti) {
        paramDict = `{"window": ${p * 2}, "rank": 8, "primary_period": ${p}}`;
        cliParam = `--param window=${p * 2} --param rank=8`;
      }

      let raw = "";
      if (labState.codeTab === "python") {
        raw = isMulti
          ? `from detime import DecompositionConfig, decompose

# panel shape: (96, 3) aligned wrist IMU channels
result = decompose(
    panel,
    DecompositionConfig(
        method="${m}",
        params=${paramDict},
        channel_names=["accel_x", "accel_y", "accel_z"],
    ),
)
trend, season, resid = result.trend, result.season, result.residual`
          : `from detime import DecompositionConfig, decompose

result = decompose(
    series,  # 1D NumPy array (${CASES[labState.caseId].name})
    DecompositionConfig(
        method="${m}",
        params=${paramDict},
    ),
)
# Exact additive contract: observed == trend + season + residual
trend, season, resid = result.trend, result.season, result.residual`;
      } else {
        raw = `detime run \\
  --method ${m} \\
  --series data/${labState.caseId}_series.csv \\
  --col value \\
  ${cliParam} \\
  --out-dir out/${labState.caseId}_${m.toLowerCase()} \\
  --plot`;
      }
      codeEl.innerHTML = highlightCode(raw, labState.codeTab);
    }

    function project3D(x, y, z, w, h) {
      return project3DPoint(x, y, z, w, h, labState.yaw, labState.pitch, labState.zoom);
    }

    function pointInPoly(px, py, poly) {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i].sx, yi = poly[i].sy;
        const xj = poly[j].sx, yj = poly[j].sy;
        const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    }

    function roundRect(c, x, y, width, height, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.lineTo(x + width - r, y);
      c.quadraticCurveTo(x + width, y, x + width, y + r);
      c.lineTo(x + width, y + height - r);
      c.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
      c.lineTo(x + r, y + height);
      c.quadraticCurveTo(x, y + height, x, y + height - r);
      c.lineTo(x, y + r);
      c.quadraticCurveTo(x, y, x + r, y);
      c.closePath();
    }

    function draw3DFrame() {
      // Smooth spring transitions for camera, explode, layout blend & live scrub
      if (labState.autoOrbit && !labState.dragging) {
        labState.targetYaw += 0.0042;
      }
      if (labState.playingSlice) {
        labState.sliceFloat = (labState.sliceFloat + 0.24) % N;
        const nextT = Math.floor(labState.sliceFloat);
        if (nextT !== labState.sliceT) {
          labState.sliceT = nextT;
          ctrlSlice.value = String(nextT);
          outSlice.textContent = `t = ${nextT}`;
          renderEquationBar();
        }
      }

      labState.yaw += (labState.targetYaw - labState.yaw) * 0.14;
      labState.pitch += (labState.targetPitch - labState.pitch) * 0.14;
      labState.zoom += (labState.targetZoom - labState.zoom) * 0.14;
      labState.explode += (labState.targetExplode - labState.explode) * 0.12;
      labState.layoutBlend += (labState.targetLayoutBlend - labState.layoutBlend) * 0.11;
      labState.pulsePhase += 0.06;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(300, rect.width);
      const h = Math.max(280, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      if (!labState.result) {
        ctx.restore();
        requestAnimationFrame(draw3DFrame);
        return;
      }

      const cfg = CASES[labState.caseId];
      const allLayers = labState.result.layers;
      // Smoothly interpolate curves whenever method or sliders change
      for (const layer of allLayers) {
        const cur = labState.displayVals[layer.id];
        if (cur && cur.length === layer.values.length) {
          for (let i = 0; i < cur.length; i++) {
            cur[i] += (layer.values[i] - cur[i]) * 0.24;
          }
        }
      }

      const visibleLayers = allLayers.filter((l) => !labState.hiddenLayers.has(l.id));
      const L = visibleLayers.length;
      const xHalf = 1.66;
      const blend = labState.layoutBlend; // 0 = Depth Prism, 1 = Vertical Cascade

      // Slab dimensions adapt gracefully between Depth Prism and Vertical Stack
      const slabH = (1 - blend) * 1.18 + blend * (L > 4 ? 0.37 : 0.44);
      const zSpanPrism = (L > 4 ? 2.2 : 1.98) * labState.explode;
      const zSpanCascade = 0.56 * labState.explode;
      const zSpan = (1 - blend) * zSpanPrism + blend * zSpanCascade;

      const ySpanCascade = (L > 4 ? 1.88 : 1.72) * labState.explode;
      const yStepPrism = 0.11 * labState.explode; // Subtle stadium elevation so rear curves stay crisp!
      const floorY = (1 - blend) * -0.74 + blend * (-ySpanCascade * 0.5 - slabH * 0.55 - 0.14);

      const obsVals = labState.displayVals[allLayers[0].id] || allLayers[0].values;
      const obsMin = Math.min(...obsVals);
      const obsMax = Math.max(...obsVals);
      const obsMean = obsVals.reduce((s, v) => s + v, 0) / obsVals.length;
      const obsRange = Math.max(1e-3, obsMax - obsMin);

      function mapLocalY(layer, v) {
        const halfH = slabH * 0.41;
        if (layer.isObserved || layer.isContext || layer.id === "trend" || layer.id === "sharedTrend") {
          const norm = (v - obsMean) / (obsRange * 0.62);
          return Math.max(-halfH, Math.min(halfH, norm * halfH * 0.92));
        }
        const norm = v / (obsRange * 0.5);
        return Math.max(-halfH, Math.min(halfH, norm * halfH * 0.9));
      }

      // Compute 3D center (yCenter, zPos) for each visible layer
      const prepared = visibleLayers.map((layer, idx) => {
        const frac = L === 1 ? 0.5 : idx / (L - 1); // 0 = Observed (Front / Top), 1 = Residual (Back / Bottom)
        // Depth Prism: front (-zSpan/2) to back (+zSpan/2), with gentle rear stadium lift
        const zPrism = (frac - 0.5) * zSpanPrism;
        const yPrism = (frac - 0.5) * yStepPrism * (L - 1) - 0.04;

        // Vertical Cascade: top (+ySpan/2) to bottom (-ySpan/2), with gentle step depth
        const yCascade = (0.5 - frac) * ySpanCascade;
        const zCascade = (frac - 0.5) * zSpanCascade;

        const zPos = (1 - blend) * zPrism + blend * zCascade;
        const yCenter = (1 - blend) * yPrism + blend * yCascade;
        const centerProj = project3D(0, yCenter, zPos, w, h);

        return {
          layer,
          idx,
          zPos,
          yCenter,
          yLow: yCenter - slabH * 0.5,
          yHigh: yCenter + slabH * 0.5,
          depth: centerProj.depth,
          vals: labState.displayVals[layer.id] || layer.values,
        };
      });

      // 1. Draw architectural floor grid at floorY
      const gridZHalf = Math.max(0.5, zSpan * 0.58 + 0.24);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(31, 79, 255, 0.075)";
      for (let i = 0; i <= 8; i++) {
        const gx = -xHalf + (2 * xHalf * i) / 8;
        const p1 = project3D(gx, floorY, -gridZHalf, w, h);
        const p2 = project3D(gx, floorY, gridZHalf, w, h);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }
      for (let j = 0; j <= 4; j++) {
        const gz = -gridZHalf + (2 * gridZHalf * j) / 4;
        const p1 = project3D(-xHalf, floorY, gz, w, h);
        const p2 = project3D(xHalf, floorY, gz, w, h);
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }

      // Soft projected floor shadows beneath each floating glass slab
      if (labState.explode > 0.14) {
        for (const item of prepared) {
          const s1 = project3D(-xHalf, floorY, item.zPos - 0.04, w, h);
          const s2 = project3D(xHalf, floorY, item.zPos - 0.04, w, h);
          const s3 = project3D(xHalf, floorY, item.zPos + 0.04, w, h);
          const s4 = project3D(-xHalf, floorY, item.zPos + 0.04, w, h);
          ctx.beginPath();
          ctx.moveTo(s1.sx, s1.sy);
          ctx.lineTo(s2.sx, s2.sy);
          ctx.lineTo(s3.sx, s3.sy);
          ctx.lineTo(s4.sx, s4.sy);
          ctx.closePath();
          ctx.fillStyle = "rgba(23, 35, 76, 0.05)";
          ctx.fill();
        }
      }

      // Time axis ticks along front floor edge
      ctx.font = '600 10.2px "JetBrains Mono", monospace';
      ctx.fillStyle = "#64748b";
      ctx.textAlign = "center";
      [0, 24, 48, 72, N - 1].forEach((tick) => {
        const gx = -xHalf + (2 * xHalf * tick) / (N - 1);
        const pt = project3D(gx, floorY - 0.04, -gridZHalf - 0.12, w, h);
        ctx.fillText(`t=${tick}`, pt.sx, pt.sy);
      });

      // Painter's algorithm sort: back-most (largest depth) to front-most (smallest depth)
      const sorted = [...prepared].sort((a, b) => b.depth - a.depth);

      // 2. Prism Summation Ray linking active time slice t across ALL layers!
      const sliceX = -xHalf + (2 * xHalf * labState.sliceT) / (N - 1);
      if (labState.explode > 0.06 && prepared.length > 1) {
        ctx.save();
        ctx.strokeStyle = "rgba(31, 79, 255, 0.34)";
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        prepared.forEach((item, idx) => {
          const sy = item.yCenter + mapLocalY(item.layer, item.vals[labState.sliceT]);
          const pt = project3D(sliceX, sy, item.zPos, w, h);
          if (idx === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        });
        ctx.stroke();
        ctx.restore();
      }

      // 3. Render each 3D Glass Slab, Local Grid, Area Curtain, Ribbon, Pin, and Badge
      labState.hitRegions = [];

      for (const item of sorted) {
        const { layer, zPos, yCenter, yLow, yHigh, vals } = item;
        const isFocused = labState.selectedLayer === "all" || labState.selectedLayer === layer.id;
        const isSelected = labState.selectedLayer === layer.id;
        const alphaMul = isFocused ? 1.0 : 0.22;

        const cBL = project3D(-xHalf, yLow, zPos, w, h);
        const cBR = project3D(xHalf, yLow, zPos, w, h);
        const cTR = project3D(xHalf, yHigh, zPos, w, h);
        const cTL = project3D(-xHalf, yHigh, zPos, w, h);
        const poly = [cBL, cBR, cTR, cTL];
        labState.hitRegions.push({ id: layer.id, poly });

        // Frosted Glass Slab + Precision Top Accent Rail
        if (labState.explode > 0.08) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cBL.sx, cBL.sy);
          ctx.lineTo(cBR.sx, cBR.sy);
          ctx.lineTo(cTR.sx, cTR.sy);
          ctx.lineTo(cTL.sx, cTL.sy);
          ctx.closePath();

          ctx.fillStyle = isSelected
            ? "rgba(255, 255, 255, 0.88)"
            : `rgba(255, 255, 255, ${(0.68 * alphaMul).toFixed(2)})`;
          ctx.fill();

          ctx.strokeStyle = isSelected
            ? layer.color
            : `rgba(182, 196, 232, ${(0.76 * alphaMul).toFixed(2)})`;
          ctx.lineWidth = isSelected ? 2 : 1;
          ctx.stroke();

          // Signature 2.6px colored top rail along slab roof for instant visual anchoring
          ctx.beginPath();
          ctx.moveTo(cTL.sx, cTL.sy);
          ctx.lineTo(cTR.sx, cTR.sy);
          ctx.strokeStyle = layer.color;
          ctx.globalAlpha = isSelected ? 0.95 : 0.55 * alphaMul;
          ctx.lineWidth = isSelected ? 3.2 : 2.2;
          ctx.stroke();

          // Local zero/mean horizontal hairline inside slab
          ctx.globalAlpha = 1;
          const zL = project3D(-xHalf, yCenter, zPos, w, h);
          const zR = project3D(xHalf, yCenter, zPos, w, h);
          ctx.strokeStyle = `rgba(148, 163, 184, ${(0.28 * alphaMul).toFixed(2)})`;
          ctx.setLineDash([3, 4]);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(zL.sx, zL.sy);
          ctx.lineTo(zR.sx, zR.sy);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Compute 3D projected curve points
        const curvePts = [];
        for (let t = 0; t < N; t++) {
          const gx = -xHalf + (2 * xHalf * t) / (N - 1);
          const gy = yCenter + mapLocalY(layer, vals[t]);
          curvePts.push(project3D(gx, gy, zPos, w, h));
        }

        // Soft filled area curtain
        if (labState.explode > 0.16 || isSelected) {
          const baseY = layer.isObserved || layer.isContext || layer.id.includes("Trend") ? yLow : yCenter;
          const bStart = project3D(-xHalf, baseY, zPos, w, h);
          const bEnd = project3D(xHalf, baseY, zPos, w, h);
          ctx.save();
          ctx.globalAlpha = alphaMul;
          ctx.beginPath();
          ctx.moveTo(bStart.sx, bStart.sy);
          for (let t = 0; t < N; t++) ctx.lineTo(curvePts[t].sx, curvePts[t].sy);
          ctx.lineTo(bEnd.sx, bEnd.sy);
          ctx.closePath();
          ctx.fillStyle = layer.fill;
          ctx.fill();
          ctx.restore();
        }

        // Crisp 3D signal ribbon stroke
        ctx.save();
        ctx.globalAlpha = alphaMul;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        if (isSelected) {
          ctx.strokeStyle = layer.fill;
          ctx.lineWidth = 7.5;
          ctx.beginPath();
          curvePts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
          ctx.stroke();
        }
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = isSelected ? 3.2 : layer.isObserved ? 2.75 : 2.4;
        ctx.beginPath();
        curvePts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
        ctx.stroke();
        ctx.restore();

        // Key Story Anomaly / Discovery Beacon Pin directly in 3D space!
        if (cfg.pin && cfg.pin.layerId === layer.id && labState.explode > 0.35 && isFocused) {
          const pinPt = curvePts[cfg.pin.t];
          const pulseR = 6.5 + Math.sin(labState.pulsePhase) * 2.5;
          ctx.save();
          ctx.beginPath();
          ctx.arc(pinPt.sx, pinPt.sy, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = layer.color;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.globalAlpha = 1;
          ctx.fillStyle = layer.color;
          ctx.beginPath();
          ctx.arc(pinPt.sx, pinPt.sy, 3.6, 0, Math.PI * 2);
          ctx.fill();

          // Floating pin callout label
          ctx.font = '650 10.5px "Inter", sans-serif';
          const pinText = cfg.pin.label;
          const ptw = ctx.measureText(pinText).width + 12;
          const pbx = pinPt.sx - ptw / 2;
          const pby = pinPt.sy - 26;
          roundRect(ctx, pbx, pby, ptw, 18, 6);
          ctx.fillStyle = "#fff7ed";
          ctx.fill();
          ctx.strokeStyle = layer.color;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = "#9a3412";
          ctx.textAlign = "center";
          ctx.fillText(pinText, pinPt.sx, pby + 12.5);
          ctx.restore();
        }

        // Active Time Slice drop hairline + glowing sample dot + numeric tag
        const sPt = curvePts[labState.sliceT];
        const sBottom = project3D(sliceX, yLow, zPos, w, h);
        ctx.save();
        ctx.strokeStyle = layer.color;
        ctx.globalAlpha = alphaMul * 0.38;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(sBottom.sx, sBottom.sy);
        ctx.lineTo(sPt.sx, sPt.sy);
        ctx.stroke();

        ctx.globalAlpha = alphaMul;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(sPt.sx, sPt.sy, isSelected ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = 2.3;
        ctx.stroke();

        if (isSelected || (labState.selectedLayer === "all" && labState.explode > 0.32)) {
          const valLabel = `${vals[labState.sliceT].toFixed(1)}${layer.isObserved ? cfg.unit : ""}`;
          ctx.font = '650 10.2px "JetBrains Mono", monospace';
          const tw = ctx.measureText(valLabel).width + 10;
          const bx = sPt.sx + 8;
          const by = sPt.sy - 15;
          roundRect(ctx, bx, by, tw, 17, 5);
          ctx.fillStyle = "rgba(255,255,255,0.94)";
          ctx.fill();
          ctx.strokeStyle = layer.color;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = layer.color;
          ctx.textAlign = "left";
          ctx.fillText(valLabel, bx + 5, by + 11.8);
        }
        ctx.restore();

        // Crisp Layer Identity Pill anchored to left edge of 3D slab
        if (labState.explode > 0.14 || isSelected) {
          ctx.save();
          ctx.globalAlpha = isFocused ? 1 : 0.42;
          const badgePos = project3D(-xHalf + 0.05, yHigh - Math.min(0.09, slabH * 0.22), zPos, w, h);
          ctx.font = '700 11.2px "Inter", sans-serif';
          const textW = ctx.measureText(layer.label).width;
          const bw = textW + 26;
          const bh = 21;
          const bx = badgePos.sx - 2;
          const by = badgePos.sy - bh / 2;

          roundRect(ctx, bx, by, bw, bh, 7);
          ctx.fillStyle = isSelected ? layer.color : "rgba(255, 255, 255, 0.95)";
          ctx.fill();
          ctx.strokeStyle = layer.color;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.fillStyle = isSelected ? "#ffffff" : layer.color;
          ctx.beginPath();
          ctx.arc(bx + 9.5, by + bh / 2, 3.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isSelected ? "#ffffff" : "#050816";
          ctx.textAlign = "left";
          ctx.fillText(layer.label, bx + 17, by + 14.3);
          ctx.restore();
        }
      }

      ctx.restore();
      requestAnimationFrame(draw3DFrame);
    }

    selectCase("retail", "SSA");
    requestAnimationFrame(draw3DFrame);
  }

  /* ------------------------------------------------------------------------
     3. COMPLETE 31-METHOD DETIME REGISTRY & GROUPED TIMEINFRA HUB
     ------------------------------------------------------------------------ */
  const FAMILY_TITLES = {
    core: "Core Maintained Paths · Native C++",
    classical: "Classical Seasonal-Trend Baselines",
    adaptive: "Adaptive & Time-Frequency Modes",
    neural: "Neural Decomposition Blocks",
  };

  const METHODS = [
    // CORE MAINTAINED (4)
    {
      id: "SSA",
      family: "core",
      input: "univariate",
      backend: "native-backed",
      maturity: "maintained",
      native: true,
      deps: "none",
      params: "window, rank (10), primary_period",
      outputs: "trend, season, residual, components.elementary",
      mechanism: "Embed overlapping windows → Factor trajectory matrix → Anti-diagonal average → Group trend & season",
      summary: "Accuracy-first univariate subspace decomposition. Separates nonlinear trends and unknown oscillations cleanly without rigid parametric assumptions.",
      bestFor: "Default first choice for one series when accuracy and interpretable components matter.",
      slug: "ssa",
    },
    {
      id: "STD",
      family: "core",
      input: "channelwise",
      backend: "native-backed",
      maturity: "maintained",
      native: true,
      deps: "none",
      params: "period",
      outputs: "trend, season, residual, components.dispersion, components.seasonal_shape",
      mechanism: "Partition & center cycles → Separate dispersion and shape → Restore each cycle's shape → Form additive output",
      summary: "Fast native seasonal-trend-dispersion decomposition for signals with a known period, supporting both 1D series and channelwise 2D panels.",
      bestFor: "High-speed baselines when the main seasonal period is known.",
      slug: "std",
    },
    {
      id: "STDR",
      family: "core",
      input: "channelwise",
      backend: "native-backed",
      maturity: "maintained",
      native: true,
      deps: "none",
      params: "period",
      outputs: "trend, season, residual, components.dispersion, components.seasonal_shape",
      mechanism: "Partition & center cycles → Separate dispersion and shape → Average normalized shape across cycles → Output remainder",
      summary: "Regularized STD that shares a normalized seasonal shape across cycles while letting dispersion vary naturally per cycle.",
      bestFor: "Cycles that share a consistent shape even as amplitude or volatility expands.",
      slug: "stdr",
    },
    {
      id: "MSSA",
      family: "core",
      input: "multivariate",
      backend: "native-backed",
      maturity: "maintained",
      native: true,
      deps: "none",
      params: "window, rank, primary_period",
      outputs: "trend, season, residual, components.elementary",
      mechanism: "Stack aligned windows → Compute shared singular modes → Reconstruct each channel → Group shared trend & season",
      summary: "Native C++ Multivariate Singular Spectrum Analysis. Jointly decomposes aligned multichannel panels (sensors, portfolios, regions) to recover shared structure.",
      bestFor: "Aligned multivariate panels where channels share common trends or rhythms.",
      slug: "mssa",
    },

    // CLASSICAL SEASONAL-TREND (4)
    {
      id: "STL",
      family: "classical",
      input: "univariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "statsmodels",
      params: "period (required)",
      outputs: "trend, season, residual",
      mechanism: "Form seasonal-phase subseries → Local polynomial LOESS smoothing → Alternate seasonal & trend → Additive result",
      summary: "Classical Seasonal-Trend decomposition using LOESS via statsmodels, unified under DeTime's standard config and result contract.",
      bestFor: "Standard single-period seasonal baselines and statsmodels-compatible comparisons.",
      slug: "stl",
    },
    {
      id: "MSTL",
      family: "classical",
      input: "univariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "statsmodels",
      params: "periods (required)",
      outputs: "trend, season, residual",
      mechanism: "Specify multiple periods → Estimate seasonal terms iteratively → Refine each component → Aggregate output",
      summary: "Multi-Seasonal Trend decomposition using LOESS for series containing overlapping periods (e.g., hourly daily + weekly + yearly cycles).",
      bestFor: "Energy, traffic, and telemetry series with 2 or more known seasonal cycles.",
      slug: "mstl",
    },
    {
      id: "ROBUST_STL",
      family: "classical",
      input: "univariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "statsmodels",
      params: "period (required)",
      outputs: "trend, season, residual",
      mechanism: "Fit initial smooths → Compute robustness weights → Downweight outlier spikes → Refit & retain residual",
      summary: "Outlier-resistant STL configuration that iteratively downweights extreme spikes so shocks stay isolated inside the residual layer.",
      bestFor: "Seasonal series contaminated by sensor glitches, outages, or extreme spikes.",
      slug: "robust-stl",
    },
    {
      id: "MA_BASELINE",
      family: "classical",
      input: "univariate",
      backend: "native-backed",
      maturity: "stable",
      native: true,
      deps: "none",
      params: "trend_window, season_period",
      outputs: "trend, season, residual",
      mechanism: "Slide uniform window → Subtract smooth trend → Average seasonal phases → Center & form residual",
      summary: "Lightweight native moving-average baseline decomposition with zero optional dependencies — ideal for sanity checks and quick benchmarks.",
      bestFor: "Ultra-fast reference baseline and educational comparisons.",
      slug: "ma-baseline",
    },

    // ADAPTIVE & FREQUENCY (7)
    {
      id: "VMD",
      family: "adaptive",
      input: "univariate",
      backend: "native-backed",
      maturity: "stable",
      native: true,
      deps: "vmdpy (optional)",
      params: "K, alpha (300.0), primary_period",
      outputs: "trend, season, residual, components.modes",
      mechanism: "Initialize center frequencies → Optimize compact spectral bandwidths → Extract K modes → Group trend & season",
      summary: "Variational Mode Decomposition backed by a native C++ path. Separates a signal into K narrow-band intrinsic frequency modes simultaneously.",
      bestFor: "Frequency-structured signals where mode mixing must be minimized.",
      slug: "vmd",
    },
    {
      id: "EMD",
      family: "adaptive",
      input: "univariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "PyEMD",
      params: "n_imfs, primary_period",
      outputs: "trend, season, residual, components.imfs",
      mechanism: "Find local extrema → Interpolate upper/lower envelopes → Sift mean envelope → Extract ordered IMFs",
      summary: "Empirical Mode Decomposition sifting nonlinear, non-stationary time series directly into data-driven Intrinsic Mode Functions (IMFs).",
      bestFor: "Exploratory analysis of nonlinear physical or biomedical oscillations.",
      slug: "emd",
    },
    {
      id: "CEEMDAN",
      family: "adaptive",
      input: "univariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "PyEMD",
      params: "trials (100), epsilon (0.005), primary_period",
      outputs: "trend, season, residual, components.imfs",
      mechanism: "Generate noise perturbations → Average first IMFs → Update residue adaptively → Stabilize mode separation",
      summary: "Complete Ensemble EMD with Adaptive Noise. Stabilizes IMF extraction against mode mixing while preserving exact reconstruction.",
      bestFor: "Nonlinear adaptive decomposition when IMF stability across runs is essential.",
      slug: "ceemdan",
    },
    {
      id: "WAVELET",
      family: "adaptive",
      input: "univariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "PyWavelets",
      params: 'wavelet ("db4"), level',
      outputs: "trend, season, residual, components.coefficients",
      mechanism: "Apply filter bank → Split approximation & detail scales → Reconstruct target bands → Group components",
      summary: "Discrete multiresolution wavelet decomposition separating localized time-frequency structures across dyadic scales.",
      bestFor: "Multiscale exploratory inspection and transient localized events.",
      slug: "wavelet",
    },
    {
      id: "MVMD",
      family: "adaptive",
      input: "multivariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "PySDKit",
      params: "K (3), alpha (2000.0), primary_period",
      outputs: "trend, season, residual, components.modes",
      mechanism: "Align multichannel spectra → Optimize shared center frequencies → Reconstruct joint K modes → Map components",
      summary: "Multivariate Variational Mode Decomposition via PySDKit extracting frequency-aligned oscillatory modes across multiple channels.",
      bestFor: "Multichannel telemetry with shared narrow-band spectral oscillations.",
      slug: "mvmd",
    },
    {
      id: "MEMD",
      family: "adaptive",
      input: "multivariate",
      backend: "wrapper",
      maturity: "stable",
      native: false,
      deps: "PySDKit",
      params: "primary_period",
      outputs: "trend, season, residual, components.imfs",
      mechanism: "Project multichannel signal on hypersphere → Average directional envelopes → Sift shared IMFs",
      summary: "Multivariate Empirical Mode Decomposition via PySDKit for extracting synchronized nonlinear IMFs across aligned channels.",
      bestFor: "Nonlinear multivariate signals where frequency drifts over time.",
      slug: "memd",
    },
    {
      id: "GABOR_CLUSTER",
      family: "adaptive",
      input: "univariate",
      backend: "native-backed",
      maturity: "experimental",
      native: true,
      deps: "faiss",
      params: "model, model_path",
      outputs: "trend, season, residual, components.Cluster_*",
      mechanism: "Compute Gabor time-frequency atoms → Cluster spectral patches → Reconstruct clustered components",
      summary: "Native-backed research prototype combining Gabor time-frequency representations with clustering-based component grouping.",
      bestFor: "Exploratory time-frequency clustering prototypes.",
      slug: "gabor-cluster",
    },

    // NEURAL BLOCKS (16)
    {
      id: "DLINEAR_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: "moving_avg, primary_period",
      outputs: "trend, season, residual, components.moving_mean",
      mechanism: "Pad boundaries → Apply centered moving average → Subtract trend → Isolate DLinear seasonal head",
      summary: "Standalone operator replicating DLinear's moving-average trend/season split for fast neural architecture ablations.",
      bestFor: "DLinear-style trend/season split baselines.",
      slug: "dlinear-block",
    },
    {
      id: "AUTOFORMER_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: "moving_avg, primary_period",
      outputs: "trend, season, residual, components.moving_mean",
      mechanism: "Pad sequence edges → Smooth moving mean → Extract seasonal residual → Return Autoformer split",
      summary: "Standalone Autoformer series-decomposition block enabling controlled comparison against classical and subspace methods.",
      bestFor: "Autoformer-style decomposition ablations.",
      slug: "autoformer-block",
    },
    {
      id: "NBEATS_INTERPRETABLE",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "torch",
      params: "degree_of_polynomial (2), num_harmonics (8), fit_scope, n_epochs (200)",
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Fit polynomial trend basis → Fit Fourier harmonic basis → Optimize stack → Separate learned components",
      summary: "Interpretable N-BEATS polynomial + Fourier basis decomposition stack for learned-basis experiments.",
      bestFor: "Learned polynomial-and-harmonic basis decomposition studies.",
      slug: "nbeats-interpretable",
    },
    {
      id: "TIMES2D_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: "primary_period, fit_scope, top_k_periods (2), num_harmonics (1), trend_window",
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Detect top-k periods via FFT → Fold 1D into 2D periodic grids → Reconstruct multi-period seasonal structure",
      summary: "TimesNet-inspired 2D multi-period decomposition operator selecting dominant seasonalities via FFT.",
      bestFor: "Multi-period neural decomposition baselines.",
      slug: "times2d-block",
    },
    {
      id: "AMD_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'primary_period, fit_scope ("prefix"), multiscale_windows',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Apply multiscale smoothing windows → Aggregate trend scales → Extract multiscale seasonal residual",
      summary: "Adaptive Multi-scale Decomposition neural block operator with prefix-safe fitting support.",
      bestFor: "Multiscale neural decomposition comparisons.",
      slug: "amd-block",
    },
    {
      id: "LEDDAM_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: "kernel_size (25), sigma (1.0)",
      outputs: "trend, season, residual, components.ld_trend, components.kernel",
      mechanism: "Construct Gaussian-style learnable kernel → Convolve trend → Subtract to obtain seasonal detail",
      summary: "LEDDAM-style kernel smoothing decomposition head exposing both trend and smoothing kernel artifacts.",
      bestFor: "Kernel-smoothing neural head ablations.",
      slug: "leddam-block",
    },
    {
      id: "FREQMOE_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'primary_period, fit_scope ("full"), trend_window, num_bands (4)',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Split spectrum into K frequency bands → Weight bands as mixture experts → Reconstruct seasonal component",
      summary: "Frequency Mixture-of-Experts decomposition operator for multi-band seasonal experiments.",
      bestFor: "Multi-band spectral neural head ablations.",
      slug: "freqmoe-block",
    },
    {
      id: "TIMEKAN_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'primary_period, fit_scope ("prefix"), trend_window, num_bands (2)',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Smooth prefix-safe trend → Project multi-band frequency templates → Reconstruct hybrid season",
      summary: "KAN-inspired frequency-template hybrid decomposition block with prefix scope control.",
      bestFor: "TimeKAN decomposition-head comparisons.",
      slug: "timekan-block",
    },
    {
      id: "XPATCH_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'ma_type ("ema"), trend_window, season_smooth',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Apply exponential moving average (EMA) → Extract fast local seasonal curve → Retain residual",
      summary: "xPatch-style exponential moving average decomposition block for causal/fast local trend extraction.",
      bestFor: "EMA-based neural head comparisons.",
      slug: "xpatch-block",
    },
    {
      id: "WAVELETMIXER_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "PyWavelets",
      params: 'wavelet ("sym4"), level (4), season_levels ([1, 2, 3])',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Multi-level Symlet wavelet transform → Mix detail levels 1–3 into season → Reconstruct approximation trend",
      summary: "Wavelet-mixer neural decomposition operator separating multi-level detail coefficients into seasonal structure.",
      bestFor: "Wavelet-mixer forecasting head ablations.",
      slug: "waveletmixer-block",
    },
    {
      id: "WAVEFORM_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "PyWavelets",
      params: 'wavelet ("db4"), level (3), season_levels ([1, 2])',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Apply Daubechies-4 transform → Select seasonal detail scales → Separate coarse trend & residual",
      summary: "Wavelet neural-head operator providing reproducible multiresolution trend and detail splits.",
      bestFor: "Multiresolution wavelet head comparisons.",
      slug: "waveform-block",
    },
    {
      id: "DELELSTM_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'primary_period, fit_scope ("prefix"), alpha (0.4), beta (0.2)',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Holt-style double exponential level/slope update → Separate smooth trend → Extract seasonal difference",
      summary: "LSTM decomposition-head operator modeling smooth level and slope dynamics with prefix safety.",
      bestFor: "Signals with evolving slope dynamics and LSTM head ablations.",
      slug: "delelstm-block",
    },
    {
      id: "INPARFORMER_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'primary_period, fit_scope ("prefix"), trend_window',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Extract local trend → Fit periodic template on prefix → Separate template season & residual",
      summary: "Periodic-template neural decomposition baseline supporting both prefix and full-scope ablations.",
      bestFor: "Periodic-template neural decomposition comparisons.",
      slug: "inparformer-block",
    },
    {
      id: "PARSIMONY_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'primary_period, fit_scope ("full"), trend_window, num_harmonics (2)',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Smooth baseline trend → Project onto compact low-order harmonics → Retain residual",
      summary: "Low-parameter harmonic decomposition operator for parsimonious neural head comparisons.",
      bestFor: "Compact low-parameter harmonic baselines.",
      slug: "parsimony-block",
    },
    {
      id: "ST_MTM_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: 'primary_period, fit_scope ("prefix"), trend_window, season_smooth_window',
      outputs: "trend, season, residual, components.trend, components.season",
      mechanism: "Smooth prefix trend → Smooth periodic seasonal template → Output pretraining-style split",
      summary: "Seasonal-trend masked pretraining block operator providing smooth periodic baselines.",
      bestFor: "Pretraining-block decomposition ablations.",
      slug: "st-mtm-block",
    },
    {
      id: "MOVING_AVERAGE_DECOMPOSITION_BLOCK",
      family: "neural",
      input: "univariate",
      backend: "python",
      maturity: "experimental",
      native: false,
      deps: "none",
      params: "moving_avg, primary_period",
      outputs: "trend, season, residual, components.moving_mean",
      mechanism: "Apply generic moving average kernel → Subtract trend → Return seasonal residual",
      summary: "Canonical generic moving-average neural decomposition block used for fast baseline smoke tests.",
      bestFor: "Generic neural moving-average decomposition checks.",
      slug: "moving-average-decomposition-block",
    },
  ];

  function setupMethodHub() {
    const hubState = {
      family: "all",
      query: "",
      input: "all",
      backend: "all",
      maturity: "all",
      sort: "tier",
      selected: new Set(),
      comparing: false,
    };

    const listEl = document.getElementById("method-list");
    const statusEl = document.getElementById("hub-status");
    const queryEl = document.getElementById("hub-query");
    const inputEl = document.getElementById("filter-input");
    const backendEl = document.getElementById("filter-backend");
    const maturityEl = document.getElementById("filter-maturity");
    const resetBtn = document.getElementById("hub-reset");
    const trayEl = document.getElementById("compare-tray");
    const trayCountEl = document.getElementById("trayCount");
    const comparisonEl = document.getElementById("comparison");

    if (!listEl) return;

    function getFiltered() {
      const q = hubState.query.trim().toLowerCase();
      let items = METHODS.filter((m) => {
        if (hubState.family !== "all" && m.family !== hubState.family) return false;
        if (hubState.input === "multi-any") {
          if (m.input !== "multivariate" && m.input !== "channelwise") return false;
        } else if (hubState.input !== "all" && m.input !== hubState.input) {
          return false;
        }
        if (hubState.backend !== "all" && m.backend !== hubState.backend) return false;
        if (hubState.maturity !== "all" && m.maturity !== hubState.maturity) return false;
        if (q) {
          const hay = `${m.id} ${m.family} ${m.input} ${m.backend} ${m.summary} ${m.bestFor} ${m.params} ${m.deps}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (hubState.sort === "alpha") {
        items = [...items].sort((a, b) => a.id.localeCompare(b.id));
      } else {
        const famOrder = { core: 0, classical: 1, adaptive: 2, neural: 3 };
        items = [...items].sort((a, b) => famOrder[a.family] - famOrder[b.family]);
      }
      return items;
    }

    function updateResetVisibility() {
      const active =
        hubState.family !== "all" ||
        hubState.query.trim() !== "" ||
        hubState.input !== "all" ||
        hubState.backend !== "all" ||
        hubState.maturity !== "all";
      resetBtn.hidden = !active;
    }

    function renderMethodCard(m) {
      const isCore = m.maturity === "maintained";
      const tierClass =
        m.maturity === "maintained"
          ? "tier-core"
          : m.maturity === "stable"
          ? "tier-stable"
          : "tier-experimental";
      const tierText =
        m.maturity === "maintained"
          ? "Core · C++"
          : m.maturity === "stable"
          ? m.native
            ? "Stable · C++"
            : "Stable"
          : "Experimental";
      const pillClass = m.native
        ? "pill pill-blue"
        : m.input === "multivariate"
        ? "pill"
        : m.family === "neural"
        ? "pill pill-amber"
        : "pill pill-violet";
      const pillText = m.native
        ? "Native C++"
        : m.deps === "none"
        ? "Pure Python"
        : `Wrapper · ${m.deps}`;
      const checked = hubState.selected.has(m.id) ? "checked" : "";
      const snippet = highlightCode(
        `from detime import DecompositionConfig, decompose\nres = decompose(series, DecompositionConfig(method="${m.id}"))`,
        "python"
      );

      return `
        <article class="resource" data-core="${isCore}" data-method-id="${m.id}">
          <div class="when">
            <span class="tier-badge ${tierClass}">${tierText}</span>
            ${isCore ? '<span class="core-star">★ Maintained</span>' : ""}
          </div>
          <div>
            <div class="identity-line">${capitalize(m.input)} · ${m.backend} · Optional deps: ${m.deps}</div>
            <div class="headline">
              <h4>${m.id}</h4>
              <span class="${pillClass}">${pillText}</span>
            </div>
            <p>${m.summary}</p>
            <div class="mech-steps">${m.mechanism}</div>
            <div class="contract">
              <span><b>Input</b> ${m.input}</span>
              <span><b>Key params</b> <code>${m.params}</code></span>
              <span><b>Outputs</b> ${m.outputs}</span>
              <span><b>Best for</b> ${m.bestFor}</span>
            </div>
            <div class="resource-actions">
              <label class="pick">
                <input type="checkbox" data-compare-id="${m.id}" ${checked}> Compare
              </label>
              <button type="button" class="action-link-btn" data-try-3d="${m.id}">Inspect in 3D ↑</button>
              <a href="${DOCS_BASE}gallery/${m.slug}/" >4-Step Animation →</a>
              <details class="sources">
                <summary>Details &amp; Python snippet</summary>
                <dl>
                  <dt>Family</dt><dd>${FAMILY_TITLES[m.family]}</dd>
                  <dt>Native C++</dt><dd>${m.native ? "Yes (fast native backend)" : "No (Python / wrapper)"}</dd>
                  <dt>Optional deps</dt><dd>${m.deps}</dd>
                  <dt>Docs reference</dt><dd><a href="${DOCS_BASE}gallery/${m.slug}/" >gallery/${m.slug}/ ↗</a></dd>
                </dl>
                <pre><code>${snippet}</code></pre>
              </details>
            </div>
          </div>
        </article>`;
    }

    function renderHub() {
      const items = getFiltered();
      statusEl.textContent = `Showing ${items.length} of ${METHODS.length} registered methods`;
      updateResetVisibility();

      if (items.length === 0) {
        listEl.innerHTML = `<div class="empty-hub"><h3>No methods match those filters</h3><p>Try clearing the search query or switching to All Methods.</p></div>`;
        return;
      }

      const showGroups = hubState.family === "all" && hubState.sort === "tier";
      let html = "";
      if (showGroups) {
        let lastFam = null;
        for (const m of items) {
          if (m.family !== lastFam) {
            lastFam = m.family;
            const famCount = items.filter((x) => x.family === lastFam).length;
            html += `<div class="hub-group-head"><h3>${FAMILY_TITLES[lastFam]}</h3><span>${famCount} ${famCount === 1 ? "method" : "methods"}</span></div>`;
          }
          html += renderMethodCard(m);
        }
      } else {
        html = items.map(renderMethodCard).join("");
      }

      listEl.innerHTML = html;

      listEl.querySelectorAll("[data-compare-id]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const id = cb.dataset.compareId;
          if (cb.checked) {
            if (hubState.selected.size >= 4) {
              cb.checked = false;
              return;
            }
            hubState.selected.add(id);
          } else {
            hubState.selected.delete(id);
          }
          syncTray();
          if (hubState.comparing) renderComparison();
        });
      });

      listEl.querySelectorAll("[data-try-3d]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.DeTimeLab?.loadMethod(btn.dataset.try3d);
        });
      });
    }

    function syncTray() {
      const count = hubState.selected.size;
      trayEl.hidden = count === 0;
      const names = Array.from(hubState.selected).join(", ");
      trayCountEl.textContent = `${count} selected (max 4): ${names}`;
      const openBtn = document.getElementById("btn-open-compare");
      if (openBtn) openBtn.disabled = count < 2;
    }

    function renderComparison() {
      const picked = METHODS.filter((m) => hubState.selected.has(m.id));
      if (picked.length < 2) {
        comparisonEl.hidden = true;
        hubState.comparing = false;
        return;
      }
      hubState.comparing = true;
      comparisonEl.hidden = false;

      const rows = [
        ["Input mode", (m) => `<code>${m.input}</code>`],
        ["Backend", (m) => m.backend],
        ["Native C++", (m) => (m.native ? "Yes" : "No")],
        ["Maturity", (m) => capitalize(m.maturity)],
        ["Key params", (m) => `<code>${m.params}</code>`],
        ["Optional deps", (m) => m.deps],
        ["Outputs", (m) => m.outputs],
        ["Mechanism", (m) => m.mechanism],
        ["Recommended use", (m) => m.bestFor],
      ];

      comparisonEl.innerHTML = `
        <div class="compare-head">
          <h3>Side-by-Side Method Comparison</h3>
          <button type="button" class="text-btn" id="btn-close-compare">Close comparison ✕</button>
        </div>
        <div class="scroll-table">
          <table>
            <thead>
              <tr>
                <th>Field</th>
                ${picked.map((m) => `<th>${m.id}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  ([label, fn]) =>
                    `<tr><th>${label}</th>${picked.map((m) => `<td>${fn(m)}</td>`).join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;

      document.getElementById("btn-close-compare")?.addEventListener("click", () => {
        comparisonEl.hidden = true;
        hubState.comparing = false;
      });
    }

    document.querySelectorAll("#hub-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => {
        hubState.family = btn.dataset.family;
        document.querySelectorAll("#hub-tabs button").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderHub();
      });
    });

    const syncSelect = (el, key) => {
      el.addEventListener("change", () => {
        hubState[key] = el.value;
        renderHub();
      });
    };
    syncSelect(inputEl, "input");
    syncSelect(backendEl, "backend");
    syncSelect(maturityEl, "maturity");

    document.querySelectorAll("#method-hub .order button").forEach((btn) => {
      btn.addEventListener("click", () => {
        hubState.sort = btn.dataset.sort;
        document.querySelectorAll("#method-hub .order button").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderHub();
      });
    });

    queryEl.addEventListener("input", () => {
      hubState.query = queryEl.value;
      renderHub();
    });

    document.getElementById("hub-search-form")?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      hubState.query = queryEl.value;
      renderHub();
    });

    document.querySelectorAll(".quick-filter-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetHubFilters(false);
        if (btn.dataset.quickQ) {
          hubState.query = btn.dataset.quickQ;
          queryEl.value = btn.dataset.quickQ;
        } else if (btn.dataset.quickFilter === "native") {
          hubState.backend = "native-backed";
          backendEl.value = "native-backed";
        } else if (btn.dataset.quickFilter === "multivariate") {
          hubState.input = "multi-any";
          inputEl.value = "multi-any";
        }
        renderHub();
      });
    });

    function resetHubFilters(shouldRender = true) {
      hubState.family = "all";
      hubState.query = "";
      hubState.input = "all";
      hubState.backend = "all";
      hubState.maturity = "all";
      queryEl.value = "";
      inputEl.value = "all";
      backendEl.value = "all";
      maturityEl.value = "all";
      document.querySelectorAll("#hub-tabs button").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.family === "all"));
      });
      if (shouldRender) renderHub();
    }

    resetBtn.addEventListener("click", () => resetHubFilters(true));

    document.getElementById("btn-compare-core")?.addEventListener("click", () => {
      hubState.selected = new Set(["SSA", "STD", "STDR", "MSSA"]);
      syncTray();
      renderHub();
      renderComparison();
      comparisonEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    document.getElementById("btn-open-compare")?.addEventListener("click", () => {
      renderComparison();
      comparisonEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    document.getElementById("btn-clear-compare")?.addEventListener("click", () => {
      hubState.selected.clear();
      hubState.comparing = false;
      comparisonEl.hidden = true;
      syncTray();
      renderHub();
    });

    document.querySelectorAll("[data-jump-family]").forEach((el) => {
      el.addEventListener("click", () => {
        resetHubFilters(false);
        const fam = el.dataset.jumpFamily;
        hubState.family = fam;
        document.querySelectorAll("#hub-tabs button").forEach((b) => {
          b.setAttribute("aria-pressed", String(b.dataset.family === fam));
        });
        renderHub();
      });
    });

    document.querySelectorAll("[data-jump-case]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.preventDefault();
        window.DeTimeLab?.loadCase(el.dataset.jumpCase);
      });
    });

    document.getElementById("hero-search-form")?.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const term = (document.getElementById("hero-query")?.value || "").trim();
      const low = term.toLowerCase();
      if (!term) {
        document.getElementById("method-hub")?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (/finance|quant|trading|stock|market/.test(low)) {
        window.DeTimeLab?.loadCase("quant");
        return;
      }
      if (/wearable|imu|emg|sensor|gait/.test(low)) {
        window.DeTimeLab?.loadCase("wearable");
        return;
      }
      if (/energy|grid|power|electricity/.test(low)) {
        window.DeTimeLab?.loadCase("grid");
        return;
      }
      if (/retail|sales|demand|3d/.test(low)) {
        window.DeTimeLab?.loadCase("retail");
        return;
      }
      resetHubFilters(false);
      hubState.query = term;
      queryEl.value = term;
      renderHub();
      document.getElementById("method-hub")?.scrollIntoView({ behavior: "smooth" });
    });

    renderHub();
  }

  /* ------------------------------------------------------------------------
     4. QUICKSTART BEGINNER RECIPES
     ------------------------------------------------------------------------ */
  const RECIPES = {
    install: {
      lang: "cli",
      code:
`# Install core DeTime with native C++ paths (SSA, MSSA, STD, STDR, VMD)
python -m pip install detime-toolkit

# Optional extras for classical wrappers (STL, EMD, Wavelets)
python -m pip install "detime-toolkit[wrappers]"`,
      explain: `
        <h4>Zero-friction install</h4>
        <p>Distributed on PyPI as <code>detime-toolkit</code> and imported in Python as <code>detime</code>.</p>
        <ul>
          <li>Core maintained methods (<strong>SSA, STD, STDR, MSSA</strong>) run immediately with zero optional dependencies.</li>
          <li>Install <code>[wrappers]</code> only if you also want statsmodels STL, PyEMD, or PyWavelets under one API.</li>
        </ul>`,
    },
    univariate: {
      lang: "python",
      code:
`import numpy as np
from detime import DecompositionConfig, decompose

t = np.arange(120, dtype=float)
series = 0.03 * t + np.sin(2.0 * np.pi * t / 12.0)

result = decompose(
    series,
    DecompositionConfig(
        method="SSA",
        params={"window": 24, "rank": 6, "primary_period": 12},
    ),
)

print(result.trend.shape, result.season.shape, result.residual.shape)
print("Backend:", result.meta["backend_used"])  # -> native`,
      explain: `
        <h4>One predictable output shape</h4>
        <p>Every method returns the identical <code>DecompResult</code> dataclass so you can swap <code>"SSA"</code> for <code>"STD"</code>, <code>"STL"</code>, or <code>"VMD"</code> in one line.</p>
        <ul>
          <li><code>result.trend</code> — smooth direction array of shape <code>(120,)</code></li>
          <li><code>result.season</code> — repeating oscillation array of shape <code>(120,)</code></li>
          <li><code>result.residual</code> — leftover shocks/noise of shape <code>(120,)</code></li>
        </ul>`,
    },
    multivariate: {
      lang: "python",
      code:
`import numpy as np
from detime import DecompositionConfig, decompose

t = np.arange(96, dtype=float)
panel = np.column_stack([
    0.03 * t + np.sin(2.0 * np.pi * t / 12.0),
    -0.01 * t + 0.6 * np.sin(2.0 * np.pi * t / 12.0 + 0.4),
])

result = decompose(
    panel,
    DecompositionConfig(
        method="MSSA",
        params={"window": 24, "rank": 8, "primary_period": 12},
        channel_names=["sensor_x", "sensor_y"],
    ),
)
print(result.components["modes"].shape)  # -> (8, 96, 2)`,
      explain: `
        <h4>Joint multichannel analysis</h4>
        <p>Pass any aligned 2D array <code>(time, channels)</code> into <strong>MSSA</strong> to extract shared trend and rhythm across correlated streams.</p>
        <ul>
          <li>Ideal for 3-axis wearable IMUs, multi-asset quant panels, or regional electricity loads.</li>
          <li>Channel names are preserved in <code>result.meta</code> for reproducible logging.</li>
        </ul>`,
    },
    cli: {
      lang: "cli",
      code:
`# 1. Run directly on a CSV column and export JSON + plots
detime run \\
  --method STD \\
  --series examples/data/example_series.csv \\
  --col value \\
  --param period=12 \\
  --out-dir out/std_run \\
  --plot

# 2. Ask DeTime for a method shortlist based on your data shape
detime recommend --length 240 --channels 3`,
      explain: `
        <h4>No notebook required</h4>
        <p>Use the identical configuration contract from your terminal or automated CI pipelines.</p>
        <ul>
          <li><code>--plot</code> saves clean decomposition &amp; residual figures alongside JSON summaries.</li>
          <li><code>detime recommend</code> and <code>detime schema --name config</code> expose machine-readable contracts.</li>
        </ul>`,
    },
  };

  function setupQuickstart() {
    const codeEl = document.getElementById("qs-code");
    const explainEl = document.getElementById("qs-explain");
    const copyBtn = document.getElementById("btn-copy-qs");
    if (!codeEl || !explainEl) return;

    function show(key) {
      const r = RECIPES[key] || RECIPES.install;
      codeEl.innerHTML = highlightCode(r.code, r.lang);
      explainEl.innerHTML = r.explain;
      document.querySelectorAll("#qs-tabs button").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.qs === key));
      });
    }

    document.querySelectorAll("#qs-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => show(btn.dataset.qs));
    });

    copyBtn?.addEventListener("click", () => {
      copyText(codeEl.textContent || "", copyBtn, "Copy");
    });

    show("install");
  }

  function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupNavigationAndMotion();
    setup3DLab();
    setupMethodHub();
    setupQuickstart();
  });
})();
