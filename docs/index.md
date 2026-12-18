---
seo_title: DeTime | Time-Series Decomposition in Python
template: home.html
---

# DeTime: Time-Series Decomposition in Python

DeTime is an open-source Python time-series decomposition toolkit and command-line
tool. Extract trend, seasonal or oscillatory components, and residuals from a single
series or aligned multichannel data using one interface for SSA, MSSA, STL, VMD,
EMD, wavelets, and other decomposition methods.

Also written as **De-Time**, the package is distributed as
[`detime-toolkit` on PyPI](https://pypi.org/project/detime-toolkit/) and imported as
`detime`. See the [source code](https://github.com/systems-mechanobiology/DeTime)
and [Zipeng Wu's research homepage](https://zipengwu.me/) for the project and its
research context.

<div class="hero-panel hero-split linear-theme">
  <div class="hero-copy">
    <img class="hero-logo-floating" alt="DeTime logo" src="assets/brand/logo_pure_white_transparent.png">
    <p class="hero-label">Scientific toolkit / software contract</p>
    <h2>Decompose time series with reusable outputs.</h2>
    <p class="hero-kicker">One interface for trend, oscillation, residual, and metadata.</p>
    <p>Give DeTime one series or aligned multichannel data. It returns trend, seasonal or oscillatory structure, residuals, method-specific components, and metadata through the same Python and CLI interface.</p>
    <div class="hero-actions">
      <a href="quickstart/">Run First Example</a>
      <a class="secondary" href="install/">Install DeTime</a>
      <a class="secondary" href="gallery/">Explore 31 method animations</a>
    </div>
  </div>
  <div class="hero-visual">
    <div class="product-window" aria-label="DeTime decomposition interface preview">
      <div class="window-topbar">
        <div class="traffic-lights"><span></span><span></span><span></span></div>
        <div class="window-title"><img alt="" src="assets/brand/detime-logo-color.png"></div>
        <div class="window-actions">validated</div>
      </div>
      <div class="app-shell">
        <div class="app-sidebar">
          <span class="sidebar-brand"><img alt="" src="assets/brand/detime-mark.svg"> DeTime</span>
          <span class="active">Overview</span>
          <span>Decompose</span>
          <span>Components</span>
          <span>Diagnose</span>
          <span>Export</span>
        </div>
        <div class="app-main">
          <div class="app-head">
            <div>
              <small>STL Decomposition</small>
              <strong>Python and CLI time-series decomposition</strong>
            </div>
            <button type="button">Run</button>
          </div>
          <div class="signal-grid">
            <div class="signal-row observed"><span>Observed</span><i></i></div>
            <div class="signal-row trend"><span>Trend</span><i></i></div>
            <div class="signal-row seasonal"><span>Seasonal</span><i></i></div>
            <div class="signal-row residual"><span>Residual</span><i></i></div>
          </div>
          <div class="status-line"><span></span> Decomposition complete</div>
        </div>
      </div>
    </div>
    <div class="decomp-motion" aria-label="Animated time-series decomposition preview">
      <div class="motion-orbit">
        <span></span>
        <span></span>
      </div>
      <div class="motion-waves">
        <div class="motion-wave observed"><strong>Observed</strong><i></i></div>
        <div class="motion-wave trend"><strong>Trend</strong><i></i></div>
        <div class="motion-wave residual"><strong>Residual</strong><i></i></div>
      </div>
    </div>
    <div class="hero-points">
      <ul>
        <li>
          <span class="point-icon icon-entry"></span>
          <span><strong>Python and CLI entrypoints</strong><small>Stable commands for decomposition runs.</small></span>
        </li>
        <li>
          <span class="point-icon icon-method"></span>
          <span><strong>Core method support</strong><small><b>SSA</b><b>STD</b><b>STDR</b><b>MSSA</b></small></span>
        </li>
        <li>
          <span class="point-icon icon-evidence"></span>
          <span><strong>Published examples</strong><small>Real stdout, plots, and saved artifacts.</small></span>
        </li>
        <li>
          <span class="point-icon icon-machine"></span>
          <span><strong>Schemas and metadata</strong><small>JSON schemas and method shortlists for automation.</small></span>
        </li>
      </ul>
    </div>
  </div>
</div>

<div class="trust-strip">
  <span class="trust-pill">Canonical import: <code>detime</code></span>
  <span class="trust-pill">Distribution: <code>detime-toolkit</code></span>
  <span class="trust-pill">Core methods: SSA / STD / STDR / MSSA</span>
  <span class="trust-pill">Schemas, metadata, and exportable artifacts</span>
</div>

## Why DeTime exists

<div class="why-module">
  <div class="why-copy">
    <span class="section-kicker">Reason for the tool</span>
    <h3>A stable software contract for time-series decomposition.</h3>
    <p>DeTime exists because decomposition work often moves between notebooks, method-specific wrappers, CLI scripts, and machine-facing automation. The package keeps the method choice flexible while preserving one Python/CLI surface and one result contract.</p>
  </div>
  <div class="why-table">
    <div class="why-row">
      <span>Different decomposition methods expose different interfaces</span>
      <strong>One <code>decompose()</code> entrypoint</strong>
    </div>
    <div class="why-row">
      <span>Results are hard to compare</span>
      <strong>One <code>DecompResult</code> for trend, season, residual, components, and meta</strong>
    </div>
    <div class="why-row">
      <span>CLI and Python workflows often split</span>
      <strong>One <code>DecompositionConfig</code> model across Python and CLI usage</strong>
    </div>
    <div class="why-row">
      <span>Automation needs compact outputs</span>
      <strong>Schemas, metadata shortlists, and compact result views</strong>
    </div>
  </div>
</div>

## Data in, components out

<div class="feature-section">
  <div class="feature-copy">
    <span class="section-kicker">Workflow</span>
    <h3>Data in, components out</h3>
    <p>DeTime keeps the user-facing contract stable while the method underneath can change. The same shape of result comes back whether you start with a single series or an aligned multichannel panel.</p>
    <div class="feature-bullets">
      <span>1D series or aligned 2D panel</span>
      <span><code>DecompositionConfig(method, params)</code></span>
      <span><code>decompose(...)</code> or <code>detime run</code></span>
      <span>trend, season, residual, components, metadata</span>
    </div>
  </div>
  <div class="pipeline-panel">
    <div class="pipeline-flow">
      <div class="pipeline-step">
        <span class="step-icon icon-input"></span>
        <strong>Input</strong>
        <span>1D series or aligned 2D panel</span>
      </div>
      <div class="pipeline-step">
        <span class="step-icon icon-config"></span>
        <strong>Config</strong>
        <span><code>DecompositionConfig(method, params)</code></span>
      </div>
      <div class="pipeline-step">
        <span class="step-icon icon-run"></span>
        <strong>Run</strong>
        <span><code>decompose(...)</code> or <code>detime run</code></span>
      </div>
      <div class="pipeline-step">
        <span class="step-icon icon-output"></span>
        <strong>Output</strong>
        <span>trend, season, residual, components, metadata</span>
      </div>
    </div>
  </div>
</div>

## Getting Started

<div class="info-grid">
  <a class="info-card" href="install/">
    <span class="card-icon icon-install"></span>
    <h3>Install</h3>
    <p>Install detime-toolkit from PyPI, choose extras, or build from source.</p>
  </a>
  <a class="info-card" href="quickstart/">
    <span class="card-icon icon-quickstart"></span>
    <h3>Quickstart</h3>
    <p>First successful Python and CLI runs with the retained DeTime surface.</p>
  </a>
  <a class="info-card" href="methods/">
    <span class="card-icon icon-methods"></span>
    <h3>Choose a Method</h3>
    <p>Pick a core path quickly before dropping into wrappers or optional backends.</p>
  </a>
  <a class="info-card" href="notebook-gallery/">
    <span class="card-icon icon-notebook"></span>
    <h3>Notebook Gallery</h3>
    <p>GitHub-visible plots and summaries for the retained decomposition methods.</p>
  </a>
</div>

## Research and Method Selection

<div class="info-grid">
  <a class="info-card" href="research/python-decomposition-tools/">
    <span class="card-icon icon-compare"></span>
    <h3>Which Python Decomposition Tool?</h3>
    <p>Compare STL, SSA, wavelets, EMD and VMD by assumptions, outputs, and reproducibility controls.</p>
  </a>
  <a class="info-card" href="research/decomposition-landscape-2026/">
    <span class="card-icon icon-refs"></span>
    <h3>Decomposition Research in 2026</h3>
    <p>Explore algorithms, tokenizers, training losses, and component evaluation with 20 verified references.</p>
  </a>
  <a class="info-card" href="ml-workflows/">
    <span class="card-icon icon-quickstart"></span>
    <h3>Build Forecasting Features</h3>
    <p>Run a history-only example with raw-lag and decomposition-feature models on held-out forecast origins.</p>
  </a>
</div>

## Applications

These examples show how the same decomposition interface can be used in larger
workflows. They are application documentation, not the core maintained package
claim.

<div class="info-grid">
  <a class="info-card" href="tutorials/quant-trading/">
    <h3>Quant Trading Column</h3>
    <p>11 applied notebooks plus a roadmap for data loading, timing, pairs, factor selection, rotation, adapters, and audit.</p>
  </a>
  <a class="info-card" href="tutorials/hot-trend-lab/">
    <h3>Hot Trend Lab</h3>
    <p>7 case notebooks plus an overview for public-data trend and cycle examples.</p>
  </a>
</div>

## Core Reference

<div class="info-grid">
  <a class="info-card" href="methods/">
    <span class="card-icon icon-overview"></span>
    <h3>Methods Overview</h3>
    <p>Choose a method, then follow its four-step animation, parameter guide, and numerical explanation.</p>
  </a>
  <a class="info-card" href="method-matrix/">
    <span class="card-icon icon-matrix"></span>
    <h3>Method Matrix</h3>
    <p>Inputs, maturity, parameters, dependencies, outputs, and recommended use in one table.</p>
  </a>
  <a class="info-card" href="config-reference/">
    <span class="card-icon icon-config-card"></span>
    <h3>Config Reference</h3>
    <p>Top-level <code>DecompositionConfig</code> fields plus per-method parameter semantics.</p>
  </a>
  <a class="info-card" href="api/">
    <span class="card-icon icon-api"></span>
    <h3>API Overview</h3>
    <p>Canonical Python surface, config and result contracts, and CLI summary.</p>
  </a>
</div>

## Workflow Examples

<div class="showcase-grid">
  <a class="showcase-card" href="tutorials/univariate/">
    <img alt="Univariate workflow decomposition" src="assets/generated/home/ssa_components.png">
    <div class="showcase-card-body">
      <span class="card-label">Single-series path</span>
      <h3>Univariate Workflows</h3>
      <p>Follow the retained single-series path from example data to plotted components and saved outputs.</p>
    </div>
  </a>
  <a class="showcase-card" href="tutorials/multivariate/">
    <img alt="Multivariate workflow decomposition" src="assets/generated/home/mssa_multivariate.png">
    <div class="showcase-card-body">
      <span class="card-label">Aligned-channel path</span>
      <h3>Multivariate Workflows</h3>
      <p>Move from aligned channels to shared-structure decomposition and machine-readable result artifacts.</p>
    </div>
  </a>
</div>

## Advanced / Review

<div class="info-grid">
  <a class="info-card" href="comparisons/">
    <span class="card-icon icon-compare"></span>
    <h3>Compare Alternatives</h3>
    <p>When to use DeTime and when to use specialist packages directly.</p>
  </a>
  <a class="info-card" href="reproducibility/">
    <span class="card-icon icon-repro"></span>
    <h3>Reproducibility</h3>
      <p>Coverage boundaries, release checks, curated evidence, and validation commands.</p>
  </a>
  <a class="info-card" href="method-references/">
    <span class="card-icon icon-refs"></span>
    <h3>Method References</h3>
    <p>Primary literature and official upstream package links for retained methods.</p>
  </a>
  <a class="info-card" href="citation/">
    <span class="card-icon icon-cite"></span>
    <h3>Citation / Release Notes</h3>
    <p>Package citation metadata, release notes, and links needed for software review.</p>
  </a>
</div>
