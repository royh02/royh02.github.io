---
layout: null
title: Roy is really awesome
description: Roy Huang is a software engineer and machine learning researcher building reliable systems for reasoning agents.
permalink: /
---
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#000000">
    <meta name="description" content="Roy Huang — software engineer and machine learning researcher building reliable systems for reasoning agents.">
    <title>Roy is really awesome</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="icon" type="image/png" href="{{ '/assets/images/icon_big.png' | relative_url }}">
    <link rel="stylesheet" href="{{ '/assets/stylesheets/main.css' | relative_url }}">
  </head>
  <body data-theme="dark">
    <div class="grain" aria-hidden="true"></div>
    <div class="pointer-glow" aria-hidden="true"></div>

    <header class="topbar">
      <a class="brand" href="#top" aria-label="Roy Huang home">
        <span class="brand-mark" id="egg-trigger" role="button" tabindex="0" aria-label="A hidden surprise"><img class="brand-icon" src="{{ '/assets/images/icon_big.png' | relative_url }}" alt=""></span>
        <span>Roy Huang</span>
      </a>
      <nav class="topnav" aria-label="Primary navigation">
        <a class="nav-link is-active" href="#top">Hi</a>
        <a class="nav-link" href="#work">Stuff</a>
        <a class="nav-link" href="#github">Code</a>
        <a class="nav-link" href="#research">Papers</a>
        <a class="nav-link" href="{{ '/blog/' | relative_url }}">Blog</a>
        <a class="nav-link" href="https://fourfold-booth-royh02.netlify.app">Photo booth</a>
        <a class="nav-link" href="#path">Me</a>
        <a class="nav-link" href="https://www.linkedin.com/in/royh021/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </nav>
      <div class="header-actions">
        <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light mode" aria-pressed="false"><span class="theme-icon" id="theme-icon">☼</span><span id="theme-label">light</span></button>
        <a class="availability" href="https://github.com/royh02" target="_blank" rel="noreferrer">
          <span class="status-dot"></span>
          <span>Open GitHub</span>
          <span class="arrow">↗</span>
        </a>
      </div>
    </header>

    <main>
      <section class="hero section-pad" id="top">
        <div class="hero-backdrop" aria-hidden="true">
          <svg class="hero-network" viewBox="0 0 1000 700" preserveAspectRatio="none" role="presentation">
            <path d="M-40 500C120 350 210 470 345 300S610 185 760 335 925 245 1040 120"></path>
            <path d="M-30 600C130 520 210 560 360 460S620 390 775 465 920 430 1030 350"></path>
            <path d="M80 40C210 145 300 80 405 180S650 305 770 190 900 110 1015 205"></path>
            <circle cx="345" cy="300" r="4"></circle>
            <circle cx="760" cy="335" r="4"></circle>
            <circle cx="775" cy="465" r="3"></circle>
          </svg>
          <span class="hero-orbit hero-orbit-one"></span>
          <span class="hero-orbit hero-orbit-two"></span>
          <span class="hero-particle hero-particle-one"></span>
          <span class="hero-particle hero-particle-two"></span>
          <span class="hero-particle hero-particle-three"></span>
          <span class="hero-focus"></span>
        </div>
        <div class="hero-copy reveal">
          <p class="eyebrow"><span>01</span> hi, I’m Roy <span class="wave">👋</span></p>
          <h1>I make things<br><em>think.</em></h1>
          <p class="hero-lede">Software engineer + ML researcher.<br>Currently monetizing products @ Databricks.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#work">Explore the work <span>↓</span></a>
            <a class="text-link" href="https://github.com/royh02" target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
          </div>
          <button class="egg-launch hero-egg" id="egg-launch" type="button">play a tiny game <span>↗</span></button>
        </div>
      </section>

      <section class="work-section section-pad" id="work">
        <div class="section-intro reveal">
            <p class="eyebrow"><span>02</span> things I’ve made</p>
          <div class="section-heading-row">
            <h2>Things I’ve<br><em>made move.</em></h2>
            <p class="section-description">A few systems, experiments, and side quests — from multi-node RL training to the tiny details of a good product interaction.</p>
          </div>
        </div>

        <div class="filter-bar reveal reveal-delay-1" role="group" aria-label="Filter projects">
          <span class="filter-label">View by</span>
          <button class="filter-button is-selected" data-filter="all" type="button">All <span>05</span></button>
          <button class="filter-button" data-filter="research" type="button">Research <span>03</span></button>
          <button class="filter-button" data-filter="product" type="button">Apps <span>02</span></button>
        </div>

        <div class="project-grid">
          <article class="project-card project-featured tilt-card reveal" data-category="research" data-tilt>
            <div class="project-card-top"><span class="project-number">01 / 05</span><span class="project-type">research · open source</span></div>
            <div class="project-content">
              <div>
                <p class="project-kicker">RL post-training for code reasoning</p>
                <h3>DeepCoder<span>—14B</span></h3>
                <p class="project-summary">A fully open-source coding model trained with distributed reinforcement learning. I worked on the RLLM pipeline, asynchronous infrastructure, execution-grounded evaluation, and the reward loop that makes “good code” testable.</p>
                <a class="card-link" href="https://www.together.ai/blog/deepcoder" target="_blank" rel="noreferrer">Read the research <span>↗</span></a>
              </div>
              <div class="project-metrics">
                <div class="metric"><strong data-count="60.6" data-suffix="%">0</strong><span>LiveCodeBench<br>Pass@1</span></div>
                <div class="metric"><strong>32<span class="metric-unit">×</span></strong><span>H100s<br>training run</span></div>
                <div class="metric"><strong>2.5<span class="metric-unit">×</span></strong><span>faster RL<br>pipeline</span></div>
              </div>
            </div>
            <div class="project-visual deepcoder-visual" aria-hidden="true">
              <span class="visual-overline">training signal / LiveCodeBench</span>
              <svg viewBox="0 0 420 190" role="presentation">
                <path class="chart-axis" d="M18 16V164H408"></path>
                <path class="chart-grid" d="M18 62H408M18 112H408"></path>
                <path class="chart-curve" pathLength="1" d="M18 145 C42 135 46 132 68 136 S92 113 110 124 S133 96 151 112 S174 92 192 106 S217 78 235 91 S254 70 274 84 S294 65 311 75 S334 54 350 67 S378 44 408 31"></path>
                <circle class="chart-runner" r="4">
                  <animateMotion dur="4.2s" repeatCount="indefinite" path="M18 145 C42 135 46 132 68 136 S92 113 110 124 S133 96 151 112 S174 92 192 106 S217 78 235 91 S254 70 274 84 S294 65 311 75 S334 54 350 67 S378 44 408 31"></animateMotion>
                </circle>
              </svg>
              <span class="visual-endpoint">60.6%</span>
              <span class="visual-caption">RL / code reasoning</span>
            </div>
          </article>

          <article class="project-card project-dark tilt-card reveal reveal-delay-1" data-category="research" data-tilt>
            <div class="project-card-top"><span class="project-number">02 / 05</span><span class="project-type">runtime · APIs · databases</span></div>
            <div class="project-content">
              <p class="project-kicker">Autonomous applications</p>
              <h3>GoEX</h3>
              <p class="project-summary">An execution engine for LLM actions, designed around post-facto validation, undo, and damage confinement — so agents can do more while humans stay in control.</p>
              <a class="card-link" href="https://arxiv.org/abs/2404.06921" target="_blank" rel="noreferrer">See the paper <span>↗</span></a>
            </div>
            <div class="project-visual goex-visual" aria-hidden="true">
              <span class="visual-overline">runtime / reversible actions</span>
              <svg viewBox="0 0 520 190" role="presentation">
                <path class="goex-route" d="M110 94H158M286 94H410"></path>
                <path class="goex-route goex-route-return" d="M410 120H286M158 120H110"></path>
                <circle class="flow-dot" r="4"><animateMotion dur="2.8s" repeatCount="indefinite" path="M110 94H158"></animateMotion></circle>
                <circle class="flow-dot flow-dot-delay" r="4"><animateMotion dur="3.6s" repeatCount="indefinite" path="M286 94H410"></animateMotion></circle>
                <circle class="flow-dot flow-dot-return" r="4"><animateMotion dur="3.2s" repeatCount="indefinite" path="M410 120H286"></animateMotion></circle>
                <rect class="goex-node" x="28" y="72" height="48" rx="9" width="82"></rect>
                <rect class="goex-node goex-node-main" x="158" y="56" height="72" rx="12" width="128"></rect>
                <rect class="goex-node" x="410" y="72" height="48" rx="9" width="82"></rect>
                <text x="69" y="100">PROMPT</text>
                <text x="222" y="88">GoEX</text>
                <text class="goex-subtext" x="222" y="106">undo / validate</text>
                <text x="451" y="100">ACTION</text>
              </svg>
              <span class="visual-caption">contain → execute → revert</span>
            </div>
          </article>

          <article class="project-card project-sand tilt-card reveal reveal-delay-2" data-category="research" data-tilt>
            <div class="project-card-top"><span class="project-number">03 / 05</span><span class="project-type">vision · climate · field robotics</span></div>
            <div class="project-content">
              <p class="project-kicker">AI sensor fusion</p>
              <h3>Methane leak detection</h3>
              <p class="project-summary">A vision-transformer pipeline for methane-leak detection from infrared camera feeds, developed with Squishy Robotics and the Berkeley Expert System Technologies Lab.</p>
              <a class="card-link dark-link" href="https://asmedigitalcollection.asme.org/IMECE/proceedings-abstract/IMECE2024/88698/V011T14A027/1212221" target="_blank" rel="noreferrer">Read the IMECE paper <span>↗</span></a>
            </div>
            <div class="project-visual methane-visual" aria-hidden="true">
              <span class="visual-overline">infrared / scan field</span>
              <div class="thermal-field"><span class="thermal-hotspot"></span><span class="thermal-hotspot thermal-hotspot-two"></span><span class="thermal-scan"></span></div>
              <span class="visual-caption">signal → decision</span>
            </div>
          </article>

          <article class="project-card project-dark tilt-card reveal" data-category="product" data-tilt>
            <div class="project-card-top"><span class="project-number">04 / 05</span><span class="project-type">product · camera · creative tools</span></div>
            <div class="project-content">
              <p class="project-kicker">A little photo booth</p>
              <h3>Fourfold</h3>
              <p class="project-summary">A Korean four-cut photo booth for making a set of eight camera shots into a decorated strip of four favorites.</p>
              <a class="card-link" href="https://fourfold-booth-royh02.netlify.app">Try the photo booth <span>↗</span></a>
            </div>
            <div class="project-visual" aria-hidden="true"><span class="visual-overline">eight moments / four favorites</span><div class="thermal-field"><span class="thermal-hotspot"></span><span class="thermal-hotspot thermal-hotspot-two"></span><span class="thermal-scan"></span></div><span class="visual-caption">Fourfold · camera keepsake</span></div>
          </article>

          <article class="project-card project-lime tilt-card reveal reveal-delay-1" data-category="product" data-tilt>
            <div class="project-card-top"><span class="project-number">05 / 05</span><span class="project-type">product · AI research · video</span></div>
            <div class="project-content">
              <p class="project-kicker">A video newsletter for AI papers</p>
              <h3>Nabu</h3>
              <p class="project-summary">I built Nabu to keep up with AI research. It turns papers into narrated videos that walk through the math with animated diagrams, worked examples and links to the original research.</p>
              <a class="card-link" href="https://nabu-royh02.netlify.app/">Watch Nabu <span>↗</span></a>
            </div>
          </article>

        </div>
      </section>

      <section class="github-section section-pad" id="github">
        <div class="section-intro reveal">
          <p class="eyebrow"><span>03</span> the public side of my brain</p>
          <div class="section-heading-row">
            <h2>Things I’ve put<br><em>on GitHub.</em></h2>
            <p class="section-description">A small tour through the public repos: serious research infrastructure, useful little tools, and a few projects that started with “how hard could it be?”</p>
          </div>
        </div>
        <div class="repo-grid">
          <a class="repo-card repo-featured reveal" href="https://github.com/rllm-org/rllm" target="_blank" rel="noreferrer">
            <div class="repo-top"><span>open source / research</span><span>★ 5.7k</span></div>
            <h3>rLLM</h3>
            <p>Agentic RL on any harness, with any backend, on any benchmark. The open-source framework behind a lot of the “make agents learn” work.</p>
            <div class="repo-bottom"><span>Python · RL · agents</span><span class="repo-arrow">↗</span></div>
          </a>
          <a class="repo-card reveal reveal-delay-1" href="https://github.com/royh02/autobnb" target="_blank" rel="noreferrer">
            <div class="repo-top"><span>side project</span><span>★ 1</span></div>
            <h3>AutoBnb</h3>
            <p>Making the search for a place on Airbnb a little less painful. A small, scrappy automation project with a very relatable motivation.</p>
            <div class="repo-bottom"><span>Python · automation</span><span class="repo-arrow">↗</span></div>
          </a>
          <a class="repo-card reveal reveal-delay-2" href="https://github.com/royh02/gorilla-lora-tuner" target="_blank" rel="noreferrer">
            <div class="repo-top"><span>LLM tooling</span><span>★ 1</span></div>
            <h3>Gorilla LoRA Tuner</h3>
            <p>A fine-tuning tool for Gorilla, connecting practical model adaptation with the API ecosystem that made the project fun in the first place.</p>
            <div class="repo-bottom"><span>notebooks · LoRA · LLMs</span><span class="repo-arrow">↗</span></div>
          </a>
          <a class="repo-card reveal reveal-delay-3" href="https://github.com/royh02/covid-databot" target="_blank" rel="noreferrer">
            <div class="repo-top"><span>useful little bot</span><span>Python</span></div>
            <h3>COVID Databot</h3>
            <p>A Discord bot for live COVID statistics and quick data visualizations. One of the earlier projects where data became something people could actually use.</p>
            <div class="repo-bottom"><span>Discord · APIs · charts</span><span class="repo-arrow">↗</span></div>
          </a>
        </div>
        <a class="github-more" href="https://github.com/royh02?tab=repositories" target="_blank" rel="noreferrer">See all public repositories <span>↗</span></a>
      </section>

      <section class="research-section section-pad" id="research">
        <div class="research-panel reveal">
          <div class="publication-heading">
            <p class="eyebrow"><span>04</span> selected papers</p>
            <h2>Research &amp;<br><em>publications.</em></h2>
          </div>
          <div class="publication-list">
            <article class="publication">
              <div class="publication-index">01</div>
              <div class="publication-body">
                <div class="publication-meta">2025 · Agentica × Together AI · research write-up</div>
                <h3>DeepCoder: A Fully Open-Source 14B Coder at O3-mini Level</h3>
                <p>Distributed reinforcement learning for an open 14B code-reasoning model.</p>
                <div class="publication-authors">Michael Luo, Sijun Tan, Roy Huang, et al.</div>
              </div>
              <a class="publication-link" href="https://pretty-radio-b75.notion.site/DeepCoder-A-Fully-Open-Source-14B-Coder-at-O3-mini-Level-1cf81902c14680b3bee5eb349a512a51" target="_blank" rel="noreferrer">paper <span>↗</span></a>
            </article>
            <article class="publication">
              <div class="publication-index">02</div>
              <div class="publication-body">
                <div class="publication-meta">2024 · arXiv:2404.06921 · preprint</div>
                <h3>GoEX: Perspectives and Designs Towards a Runtime for Autonomous LLM Applications</h3>
                <p>An execution runtime for LLM actions built around undo, validation, and damage confinement.</p>
                <div class="publication-authors">Shishir G. Patil, Tianjun Zhang, Vivian Fang, Roy Huang, et al.</div>
              </div>
              <a class="publication-link" href="https://arxiv.org/abs/2404.06921" target="_blank" rel="noreferrer">arXiv <span>↗</span></a>
            </article>
            <article class="publication">
              <div class="publication-index">03</div>
              <div class="publication-body">
                <div class="publication-meta">2024 · IMECE2024 · ASME proceedings</div>
                <h3>Methane Detection and Characterization with AI Sensor Fusion and Decision-Analytic Placement of Rapidly Deployable Sensors</h3>
                <p>AI sensor fusion for detecting and characterizing methane leaks in difficult field environments.</p>
                <div class="publication-authors">Alice M. Agogino, Adam Goldstein, Ian Yijun Chen, Roy Huang, et al.</div>
              </div>
              <a class="publication-link" href="https://asmedigitalcollection.asme.org/IMECE/proceedings-abstract/IMECE2024/88698/V011T14A027/1212221" target="_blank" rel="noreferrer">paper <span>↗</span></a>
            </article>
          </div>
        </div>
      </section>

      <section class="path-section section-pad" id="path">
        <div class="section-intro reveal">
          <p class="eyebrow"><span>05</span> a very short autobiography</p>
          <div class="section-heading-row">
            <h2>Different rooms,<br><em>same curiosity.</em></h2>
            <p class="section-description">I like moving between research and production, and I’m happiest when the feedback loop is short and the problem is a little weird.</p>
          </div>
        </div>
        <div class="timeline reveal reveal-delay-1">
          <div class="timeline-item timeline-current"><div class="timeline-date">2025—now</div><div class="timeline-marker"></div><div class="timeline-copy"><h3>Databricks</h3><p>Software Engineer</p></div><span class="timeline-tag">billing</span></div>
          <div class="timeline-item"><div class="timeline-date">2025</div><div class="timeline-marker"></div><div class="timeline-copy"><h3>Agentica × Together AI</h3><p>Machine Learning Researcher · DeepCoder-14B, distributed RL, evaluation</p></div><span class="timeline-tags"><span class="timeline-tag">RL</span><span class="timeline-tag">post-training</span><span class="timeline-tag">Ray</span></span></div>
          <div class="timeline-item"><div class="timeline-date">2023—25</div><div class="timeline-marker"></div><div class="timeline-copy"><h3>Sky Lab</h3><p>LLM runtimes, distributed systems, and cloud computing research</p></div><span class="timeline-tags"><span class="timeline-tag">LLM</span><span class="timeline-tag">systems</span><span class="timeline-tag">security</span></span></div>
          <div class="timeline-item"><div class="timeline-date">2023—25</div><div class="timeline-marker"></div><div class="timeline-copy"><h3>BEST Lab</h3><p>Methane detection, AI sensor fusion, and field robotics</p></div><span class="timeline-tag">multimodal ai</span></div>
          <div class="timeline-item"><div class="timeline-date">2020—2025</div><div class="timeline-marker"></div><div class="timeline-copy"><h3>UC Berkeley</h3><p>B.A. Computer Science &amp; Data Science · M.S. EECS</p></div><span class="timeline-tag">go bears 🐻</span></div>
        </div>
      </section>

      <section class="contact-section section-pad" id="contact">
        <div class="contact-card reveal">
          <div><p class="eyebrow"><span>06</span> come say hi</p><h2>Have a good<br><em>weird problem?</em></h2></div>
          <div class="contact-cta"><p>I like sharp questions, research with an exit ramp, and projects that are a little too ambitious.</p><a class="button button-light" href="https://www.linkedin.com/in/royh021/" target="_blank" rel="noreferrer">Connect on LinkedIn <span>↗</span></a></div>
        </div>
      </section>
    </main>

    <footer class="site-footer section-pad"><span>© <span id="year">2026</span> Roy Huang</span><span>built with curiosity + too many terminal tabs</span><span><a href="https://www.linkedin.com/in/royh021/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/royh02" target="_blank" rel="noreferrer">GitHub ↗</a></span></footer>
    <div class="game-overlay" id="game-overlay" hidden>
      <div class="game-shell" role="dialog" aria-modal="true" aria-labelledby="game-title">
        <div class="game-shell-top"><span>easter egg / terminal arcade</span><button class="game-close" id="game-close" type="button">close <span>×</span></button></div>
        <div class="deploy-heading"><p>keyboard game</p><h2 id="game-title">Deploy<br><em>or die.</em></h2></div>
        <div class="deploy-hud"><span>score <b id="deploy-score">0</b></span><span>combo <b id="deploy-combo">x1</b></span><span>best <b id="deploy-best">0</b></span></div>
        <div class="deploy-arena" id="deploy-arena"><span class="deploy-hint" id="deploy-hint">press start, then match the commands</span></div>
        <div class="deploy-keybar" aria-label="Command keys">
          <button type="button" data-deploy-key="b"><b>B</b><span>build</span></button>
          <button type="button" data-deploy-key="t"><b>T</b><span>test</span></button>
          <button type="button" data-deploy-key="s"><b>S</b><span>ship</span></button>
          <button type="button" data-deploy-key="r"><b>R</b><span>rollback</span></button>
        </div>
        <div class="deploy-controls"><button class="game-button" id="deploy-start" type="button">start deployment <span>↗</span></button><p id="deploy-status" aria-live="polite">Catch commands before they reach production.</p></div>
      </div>
    </div>
    <script src="{{ '/assets/javascripts/main.js' | relative_url }}"></script>
  </body>
</html>
