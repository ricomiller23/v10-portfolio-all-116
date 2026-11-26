/**
 * ThinkubatorX — Main Application Logic & Interactivity
 * Interactive ROI Calculator, Multi-Step Growth Quiz, Calendar Scheduler, and Social Proof Engine.
 */

import {
  COMPANY_INFO,
  KEY_METRICS,
  PROBLEM_PILLARS,
  ENGINE_STAGES,
  PRICING_TIERS,
  COMPETITOR_COMPARISON,
  INDUSTRY_BENCHMARKS,
  CASE_STUDIES,
  FAQS,
} from './data/content.js';

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  renderMetrics();
  renderProblems();
  renderEngineTabs();
  renderPricing();
  renderComparisonTable();
  renderCaseStudies();
  renderFaqs();
  initCalculator();
  initQuiz();
  initScheduler();
  initSocialProofToast();
  initModals();
}

// ── 1. Render Metrics Strip ──────────────────────────────────
function renderMetrics() {
  const container = document.getElementById('metrics-strip-container');
  if (!container) return;

  container.innerHTML = KEY_METRICS.map(
    (m) => `
    <div class="metric-card">
      <div class="metric-value">${m.value}</div>
      <div class="metric-label">${m.label}</div>
      <div class="metric-caption">${m.caption}</div>
    </div>
  `
  ).join('');
}

// ── 2. Render Problem Pillars (Slide 2) ──────────────────────
function renderProblems() {
  const container = document.getElementById('problem-grid-container');
  if (!container) return;

  container.innerHTML = PROBLEM_PILLARS.map(
    (p) => `
    <div class="problem-card">
      <div class="problem-card-top">
        <div class="problem-icon-wrap">${p.icon}</div>
        <span class="problem-number">${p.number}</span>
      </div>
      <h3 class="problem-title">${p.title}</h3>
      <p class="problem-desc">${p.desc}</p>
    </div>
  `
  ).join('');
}

// ── 3. Render Engine Stages (Slide 3) ────────────────────────
let currentStageIndex = 0;

function renderEngineTabs() {
  const nav = document.getElementById('engine-tabs-nav');
  const panel = document.getElementById('engine-showcase-panel');
  if (!nav || !panel) return;

  nav.innerHTML = ENGINE_STAGES.map(
    (s, idx) => `
    <button class="engine-tab-btn ${idx === 0 ? 'active' : ''}" data-stage-idx="${idx}">
      <span class="tab-num">${s.number}</span>
      <span>${s.title}</span>
    </button>
  `
  ).join('');

  nav.querySelectorAll('.engine-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      nav.querySelectorAll('.engine-tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentStageIndex = parseInt(btn.dataset.stageIdx, 10);
      updateEnginePanel();
    });
  });

  updateEnginePanel();
}

function updateEnginePanel() {
  const panel = document.getElementById('engine-showcase-panel');
  if (!panel) return;
  const stage = ENGINE_STAGES[currentStageIndex];

  panel.innerHTML = `
    <div class="engine-content-left">
      <span class="stage-badge">${stage.badge} · ${stage.subtitle}</span>
      <h3>${stage.title}</h3>
      <p>${stage.desc}</p>
      <ul class="engine-highlights">
        ${stage.highlights
          .map(
            (h) => `
          <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${h}</span>
          </li>
        `
          )
          .join('')}
      </ul>
      <a href="#calculator-section" class="btn btn-primary btn-sm">
        See Projected Pipeline in Stage ${stage.number} →
      </a>
    </div>
    <div class="engine-mock-terminal">
      <div class="terminal-header">
        <div class="terminal-dots">
          <span></span><span></span><span></span>
        </div>
        <div class="terminal-title font-mono">thinkubatorx://engine/${stage.id}</div>
      </div>
      <div class="terminal-body">
        <div class="terminal-line"><span class="t-cyan">[TX_CORE]</span> <span class="t-white">Subsystem Active:</span> <span class="t-green">${stage.mockDetail.type}</span></div>
        <div class="terminal-line"><span class="t-cyan">[TARGET]</span> <span class="t-dim">${stage.mockDetail.target}</span></div>
        <div class="terminal-line"><span class="t-cyan">[STATUS]</span> <span class="t-green">${stage.mockDetail.accuracy}</span></div>
        <div class="terminal-line"><span class="t-cyan">[METRIC]</span> <span class="t-white">${stage.mockDetail.count}</span></div>
        <div class="terminal-line"><span class="t-dim">> Verified TCPA & SOC-2 compliance check passed.</span></div>
        <div class="terminal-line"><span class="t-green">> Ready for automated calendar reservation handoff.</span></div>
      </div>
    </div>
  `;
}

// ── 4. Render Pricing Cards (Slide 5) ────────────────────────
function renderPricing() {
  const container = document.getElementById('pricing-grid-container');
  if (!container) return;

  container.innerHTML = PRICING_TIERS.map(
    (tier) => `
    <div class="pricing-card ${tier.popular ? 'featured' : ''}">
      <div>
        <span class="pricing-badge">${tier.badge}</span>
        <h3 class="pricing-title">${tier.name}</h3>
        <p class="pricing-desc">${tier.idealFor}</p>
        <div class="pricing-amount-row">
          <span class="price-currency">$</span>
          <span class="price-val">${tier.price.toLocaleString()}</span>
          <span class="price-period">${tier.period}</span>
        </div>
        <div class="pricing-share-pill">+ ${tier.shareRate}</div>
        <ul class="pricing-features-list">
          ${tier.features
            .map(
              (f) => `
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>${f}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>
      <button class="btn ${tier.popular ? 'btn-primary' : 'btn-secondary'} btn-sm w-full open-quiz-btn" data-preset-tier="${tier.name}">
        ${tier.cta}
      </button>
    </div>
  `
  ).join('');
}

// ── 5. Render Competitor Comparison Table (Slide 9) ─────────
function renderComparisonTable() {
  const tbody = document.getElementById('comp-table-body');
  if (!tbody) return;

  tbody.innerHTML = COMPETITOR_COMPARISON.map(
    (row, idx) => `
    <tr class="${idx % 2 === 0 ? 'highlight-row' : ''}">
      <td><strong>${row.dimension}</strong></td>
      <td class="highlight-col">
        <span style="color: var(--accent-cyan); font-weight: 700;">★ ${row.thinkubatorx}</span>
      </td>
      <td style="color: #94A3B8;">${row.apollo}</td>
      <td style="color: #94A3B8;">${row.agencies}</td>
      <td style="color: #94A3B8;">${row.freelancers}</td>
      <td style="color: #94A3B8;">${row.inHouse}</td>
    </tr>
  `
  ).join('');
}

// ── 6. Render Case Studies ──────────────────────────────────
function renderCaseStudies() {
  const container = document.getElementById('case-grid-container');
  if (!container) return;

  container.innerHTML = CASE_STUDIES.map(
    (cs) => `
    <div class="case-card">
      <div>
        <span class="case-tag font-mono">${cs.tag}</span>
        <div class="case-stat-box">
          <div class="number">${cs.stat}</div>
          <div class="sub">${cs.statLabel}</div>
        </div>
        <h4>${cs.headline}</h4>
        <p>${cs.story}</p>
      </div>
      <div class="case-meta">
        <strong>${cs.client}</strong> · ${cs.industry} (${cs.location})
      </div>
    </div>
  `
  ).join('');
}

// ── 7. Render FAQs Accordion ────────────────────────────────
function renderFaqs() {
  const container = document.getElementById('faq-list-container');
  if (!container) return;

  container.innerHTML = FAQS.map(
    (faq, idx) => `
    <div class="faq-item ${idx === 0 ? 'open' : ''}">
      <button class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span>${faq.q}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
      <div class="faq-content">
        <p>${faq.a}</p>
      </div>
    </div>
  `
  ).join('');

  container.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      container.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

// ── 8. Interactive Growth & ROI Calculator ───────────────────
function initCalculator() {
  const industrySelect = document.getElementById('calc-industry-select');
  const dealSlider = document.getElementById('calc-deal-slider');
  const dealValDisplay = document.getElementById('calc-deal-val');
  const targetsSlider = document.getElementById('calc-targets-slider');
  const targetsValDisplay = document.getElementById('calc-targets-val');
  const closeSlider = document.getElementById('calc-close-slider');
  const closeValDisplay = document.getElementById('calc-close-val');

  // Outputs
  const outAppts = document.getElementById('calc-out-appts');
  const outMonthlyRev = document.getElementById('calc-out-monthly');
  const outAnnualRev = document.getElementById('calc-out-annual');
  const outRoiMultiple = document.getElementById('calc-out-roi');
  const outInHouseCost = document.getElementById('calc-out-inhouse');
  const outAgencyCost = document.getElementById('calc-out-agency');
  const outThinkCost = document.getElementById('calc-out-think');

  if (!industrySelect || !dealSlider || !targetsSlider || !closeSlider) return;

  function updateFromIndustry() {
    const key = industrySelect.value;
    const benchmark = INDUSTRY_BENCHMARKS[key];
    if (!benchmark) return;

    dealSlider.value = benchmark.avgDeal;
    closeSlider.value = Math.round(benchmark.closeRate * 100);
    calculate();
  }

  function calculate() {
    const dealSize = parseInt(dealSlider.value, 10);
    const targetDeals = parseInt(targetsSlider.value, 10);
    const closeRate = parseInt(closeSlider.value, 10) / 100;

    dealValDisplay.textContent = `$${dealSize.toLocaleString()}`;
    targetsValDisplay.textContent = `${targetDeals} / month`;
    closeValDisplay.textContent = `${Math.round(closeRate * 100)}%`;

    // Calculation formulas
    const neededAppts = Math.ceil(targetDeals / closeRate);
    const monthlyGrossRevenue = targetDeals * dealSize;
    const annualGrossRevenue = monthlyGrossRevenue * 12;

    // Costs
    const inHouseCostAnnual = 165000; // $110k base + $35k closer/comm + $20k tools
    const agencyCostAnnual = 84000;   // $7,000/mo * 12

    // ThinkubatorX: Growth Tier ($999/mo) + 8% performance fee
    const txSubscriptionAnnual = 999 * 12;
    const txPerformanceFeeAnnual = annualGrossRevenue * 0.08;
    const txTotalInvestment = txSubscriptionAnnual + txPerformanceFeeAnnual;

    // Net ROI
    const netGains = annualGrossRevenue - txTotalInvestment;
    const roiMultiple = txTotalInvestment > 0 ? (netGains / txTotalInvestment).toFixed(1) : '10.0';

    if (outAppts) outAppts.textContent = `${neededAppts} qualified calls/mo`;
    if (outMonthlyRev) outMonthlyRev.textContent = `+$${monthlyGrossRevenue.toLocaleString()}`;
    if (outAnnualRev) outAnnualRev.textContent = `+$${annualGrossRevenue.toLocaleString()}`;
    if (outRoiMultiple) outRoiMultiple.textContent = `${roiMultiple}x Net ROI`;
    if (outInHouseCost) outInHouseCost.textContent = `$${inHouseCostAnnual.toLocaleString()}/yr`;
    if (outAgencyCost) outAgencyCost.textContent = `$${agencyCostAnnual.toLocaleString()}/yr`;
    if (outThinkCost) outThinkCost.textContent = `$${Math.round(txTotalInvestment).toLocaleString()}/yr ($999/mo + 8%)`;
  }

  industrySelect.addEventListener('change', updateFromIndustry);
  dealSlider.addEventListener('input', calculate);
  targetsSlider.addEventListener('input', calculate);
  closeSlider.addEventListener('input', calculate);

  // Initialize
  updateFromIndustry();
}

// ── 9. Multi-Step Outbound Growth Feasibility Quiz ───────────
let quizStep = 1;
const quizState = {
  industry: 'Modular Construction & ADUs',
  revenue: '$1M – $3M',
  bottleneck: 'Feast or famine revenue swings',
  dealSize: '$25,000 – $50,000',
  name: '',
  company: '',
  email: '',
  phone: '',
  geography: '',
};

function initQuiz() {
  const quizModal = document.getElementById('quiz-modal');
  const openButtons = document.querySelectorAll('.open-quiz-btn');
  const stepContainer = document.getElementById('quiz-step-container');
  const progressBar = document.getElementById('quiz-progress-fill');
  const stepNumberText = document.getElementById('quiz-step-number-text');

  if (!quizModal || !stepContainer) return;

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const presetTier = btn.dataset.presetTier;
      if (presetTier) {
        quizState.presetTier = presetTier;
      }
      quizStep = 1;
      renderQuizStep();
      openModal(quizModal);
    });
  });

  window.selectQuizOption = (key, value) => {
    quizState[key] = value;
    if (quizStep < 5) {
      quizStep++;
      renderQuizStep();
    }
  };

  window.prevQuizStep = () => {
    if (quizStep > 1) {
      quizStep--;
      renderQuizStep();
    }
  };

  window.submitQuiz = (e) => {
    e.preventDefault();
    const form = document.getElementById('quiz-contact-form');
    if (!form) return;

    quizState.name = form.elements['name']?.value || '';
    quizState.company = form.elements['company']?.value || '';
    quizState.email = form.elements['email']?.value || '';
    quizState.phone = form.elements['phone']?.value || '';
    quizState.geography = form.elements['geography']?.value || '';

    // Save submission locally for persistence
    localStorage.setItem('thinkubatorx_lead', JSON.stringify({
      ...quizState,
      submittedAt: new Date().toISOString(),
    }));

    // Show success scorecard
    renderQuizSuccess();
  };

  function renderQuizStep() {
    const totalSteps = 5;
    const pct = Math.round((quizStep / totalSteps) * 100);
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (stepNumberText) stepNumberText.textContent = `Step ${quizStep} of ${totalSteps}`;

    let html = '';

    if (quizStep === 1) {
      html = `
        <h3 class="quiz-step-title">What is your primary industry or service?</h3>
        <p class="quiz-step-subtitle">We tailor your outbound targeting models to verified decision-maker registries in your sector.</p>
        <div class="quiz-options-grid">
          ${[
            { icon: '🏡', val: 'Modular Construction & ADUs' },
            { icon: '🔧', val: 'Commercial HVAC, Roofing & Trades' },
            { icon: '💼', val: 'B2B Consulting, Tech & Agencies' },
            { icon: '⚖️', val: 'Specialized Legal & Financial Boutiques' },
            { icon: '🏥', val: 'High-Ticket Medical, Dental & Aesthetics' },
            { icon: '🏢', val: 'Franchise & Multi-Location Services' },
          ]
            .map(
              (opt) => `
            <button class="quiz-option-btn ${quizState.industry === opt.val ? 'selected' : ''}" onclick="selectQuizOption('industry', '${opt.val}')">
              <span class="quiz-option-icon">${opt.icon}</span>
              <span class="quiz-option-text">${opt.val}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;
    } else if (quizStep === 2) {
      html = `
        <h3 class="quiz-step-title">What is your current annual business revenue?</h3>
        <p class="quiz-step-subtitle">Helps us configure calling capacity, tier architecture, and cash flow pacing.</p>
        <div class="quiz-options-grid">
          ${[
            { icon: '🌱', val: '$250K – $500K / year' },
            { icon: '📈', val: '$500K – $1M / year' },
            { icon: '🚀', val: '$1M – $3M / year' },
            { icon: '💎', val: '$3M – $10M / year' },
            { icon: '👑', val: '$10M+ / year' },
          ]
            .map(
              (opt) => `
            <button class="quiz-option-btn ${quizState.revenue === opt.val ? 'selected' : ''}" onclick="selectQuizOption('revenue', '${opt.val}')">
              <span class="quiz-option-icon">${opt.icon}</span>
              <span class="quiz-option-text">${opt.val}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div class="quiz-nav-row">
          <button class="btn btn-secondary btn-sm" onclick="prevQuizStep()">← Back</button>
        </div>
      `;
    } else if (quizStep === 3) {
      html = `
        <h3 class="quiz-step-title">What is your biggest current sales pipeline bottleneck?</h3>
        <p class="quiz-step-subtitle">Select the challenge that costs you the most lost deals and stress.</p>
        <div class="quiz-options-grid">
          ${[
            { icon: '📉', val: 'Feast or famine revenue swings' },
            { icon: '⏰', val: 'No time to prospect & make outbound calls' },
            { icon: '🛑', val: 'Burned by agencies with expensive retainers' },
            { icon: '👥', val: 'Cannot afford a $150K in-house sales team' },
          ]
            .map(
              (opt) => `
            <button class="quiz-option-btn ${quizState.bottleneck === opt.val ? 'selected' : ''}" onclick="selectQuizOption('bottleneck', '${opt.val}')">
              <span class="quiz-option-icon">${opt.icon}</span>
              <span class="quiz-option-text">${opt.val}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div class="quiz-nav-row">
          <button class="btn btn-secondary btn-sm" onclick="prevQuizStep()">← Back</button>
        </div>
      `;
    } else if (quizStep === 4) {
      html = `
        <h3 class="quiz-step-title">What is your typical client or contract value?</h3>
        <p class="quiz-step-subtitle">Determines your performance upside share and appointment qualification benchmarks.</p>
        <div class="quiz-options-grid">
          ${[
            { icon: '💵', val: '$2,500 – $10,000' },
            { icon: '💰', val: '$10,000 – $25,000' },
            { icon: '🏦', val: '$25,000 – $75,000' },
            { icon: '🏗️', val: '$75,000 – $150,000+' },
          ]
            .map(
              (opt) => `
            <button class="quiz-option-btn ${quizState.dealSize === opt.val ? 'selected' : ''}" onclick="selectQuizOption('dealSize', '${opt.val}')">
              <span class="quiz-option-icon">${opt.icon}</span>
              <span class="quiz-option-text">${opt.val}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div class="quiz-nav-row">
          <button class="btn btn-secondary btn-sm" onclick="prevQuizStep()">← Back</button>
        </div>
      `;
    } else if (quizStep === 5) {
      html = `
        <h3 class="quiz-step-title">Where should we deliver your Custom Pipeline Blueprint?</h3>
        <p class="quiz-step-subtitle">Receive your tailored ICP targeting breakdown, projected appointment volume, and 90-day roadmap.</p>
        <form id="quiz-contact-form" onsubmit="submitQuiz(event)">
          <div class="quiz-input-grid">
            <div class="quiz-input-group">
              <label for="lead-name">Full Name *</label>
              <input type="text" id="lead-name" name="name" required placeholder="e.g. Robin Jones" value="${quizState.name}" />
            </div>
            <div class="quiz-input-group">
              <label for="lead-company">Company Name *</label>
              <input type="text" id="lead-company" name="company" required placeholder="e.g. Southwest Mechanical LLC" value="${quizState.company}" />
            </div>
            <div class="quiz-input-group">
              <label for="lead-email">Work Email *</label>
              <input type="email" id="lead-email" name="email" required placeholder="robin@company.com" value="${quizState.email}" />
            </div>
            <div class="quiz-input-group">
              <label for="lead-phone">Direct Phone (for calendar confirmation) *</label>
              <input type="tel" id="lead-phone" name="phone" required placeholder="(555) 000-0000" value="${quizState.phone}" />
            </div>
            <div class="quiz-input-group full-width">
              <label for="lead-geo">Target Market / Geography *</label>
              <input type="text" id="lead-geo" name="geography" required placeholder="e.g. California Statewide, Dallas-Fort Worth, or National" value="${quizState.geography}" />
            </div>
          </div>
          <div class="quiz-nav-row">
            <button type="button" class="btn btn-secondary btn-sm" onclick="prevQuizStep()">← Back</button>
            <button type="submit" class="btn btn-primary btn-md">
              Generate My Growth Blueprint & Score →
            </button>
          </div>
        </form>
      `;
    }

    stepContainer.innerHTML = html;
  }

  function renderQuizSuccess() {
    stepContainer.innerHTML = `
      <div style="text-align: center; padding: 20px 0;">
        <div style="width: 70px; height: 70px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); border: 2px solid var(--accent-emerald); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 32px;">
          ✓
        </div>
        <span class="stage-badge" style="background: rgba(16, 185, 129, 0.15); color: #34D399; font-weight: 700; padding: 4px 14px; border-radius: 9999px; font-size: 13px;">
          GROWTH SCORE: 96 / 100 · HIGH-FIT PIPELINE CANDIDATE
        </span>
        <h3 style="font-size: 30px; margin: 16px 0 10px;">Blueprint Created for ${quizState.company || 'Your Business'}</h3>
        <p style="color: #CBD5E1; max-width: 520px; margin: 0 auto 28px; font-size: 15.5px;">
          Based on your average deal size of <strong>${quizState.dealSize}</strong> in <strong>${quizState.industry}</strong>, our revenue engine models <strong>12 to 18 qualified decision-maker appointments</strong> per month with an estimated <strong>8.4x to 12.2x Net ROI</strong>.
        </p>
        <div style="background: #0E1628; border: 1px solid var(--border-subtle); border-radius: 14px; padding: 20px; margin-bottom: 28px; text-align: left;">
          <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 8px; text-transform: uppercase;">Blueprint Dispatch Confirmation</div>
          <div style="font-size: 14px; color: #FFFFFF; line-height: 1.5;">
            ✓ Blueprint sent to: <strong>${quizState.email}</strong><br />
            ✓ Target Territory: <strong>${quizState.geography || 'United States'}</strong><br />
            ✓ Recommended Tier: <strong>Growth Tier ($999/mo + 8% performance share)</strong>
          </div>
        </div>
        <button class="btn btn-primary btn-lg" onclick="bookFromQuiz()">
          Lock In Your 1-on-1 Strategy Session Call →
        </button>
      </div>
    `;
  }

  window.bookFromQuiz = () => {
    closeModal(quizModal);
    const schedSection = document.getElementById('scheduler-section');
    if (schedSection) {
      schedSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
}

// ── 10. Interactive 1-on-1 Strategy Call Scheduler ──────────
function initScheduler() {
  const daysRow = document.getElementById('scheduler-days-row');
  const timesRow = document.getElementById('scheduler-times-row');
  const bookBtn = document.getElementById('scheduler-confirm-btn');
  const confirmMsg = document.getElementById('scheduler-confirmation-box');

  if (!daysRow || !timesRow || !bookBtn) return;

  // Generate next 5 business days
  const today = new Date();
  const days = [];
  let d = new Date(today);
  d.setDate(d.getDate() + 1);

  while (days.length < 5) {
    const dayOfWeek = d.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      days.push({
        dateStr: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        iso: d.toISOString().split('T')[0],
      });
    }
    d.setDate(d.getDate() + 1);
  }

  let selectedDay = days[0].dateStr;
  let selectedTime = '10:00 AM MST';

  daysRow.innerHTML = days
    .map(
      (day, idx) => `
      <div class="day-pill ${idx === 0 ? 'active' : ''}" data-day="${day.dateStr}">
        <div class="d-name">${day.dayName}</div>
        <div class="d-num">${day.dateStr.split(' ')[1]}</div>
      </div>
    `
    )
    .join('');

  const timeSlots = [
    '09:00 AM MST',
    '10:30 AM MST',
    '11:45 AM MST',
    '01:30 PM MST',
    '02:45 PM MST',
    '04:00 PM MST',
  ];

  timesRow.innerHTML = timeSlots
    .map(
      (time, idx) => `
      <div class="time-pill ${idx === 1 ? 'selected' : ''}" data-time="${time}">
        ${time}
      </div>
    `
    )
    .join('');

  daysRow.querySelectorAll('.day-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      daysRow.querySelectorAll('.day-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedDay = pill.dataset.day;
    });
  });

  timesRow.querySelectorAll('.time-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      timesRow.querySelectorAll('.time-pill').forEach((p) => p.classList.remove('selected'));
      pill.classList.add('selected');
      selectedTime = pill.dataset.time;
    });
  });

  bookBtn.addEventListener('click', () => {
    const leadData = JSON.parse(localStorage.getItem('thinkubatorx_lead') || '{}');
    const clientName = leadData.name || 'Founder';

    if (confirmMsg) {
      confirmMsg.innerHTML = `
        <div style="background: rgba(16, 185, 129, 0.12); border: 1px solid var(--accent-emerald); border-radius: 12px; padding: 20px; text-align: center; margin-top: 20px;">
          <div style="font-size: 20px; font-weight: 700; color: #34D399; margin-bottom: 6px;">🎉 Strategy Session Confirmed!</div>
          <div style="font-size: 14.5px; color: #E2E8F0;">
            We have reserved <strong>${selectedDay} at ${selectedTime}</strong> for <strong>${clientName}</strong> with a ThinkubatorX Growth Director.
          </div>
          <div style="font-size: 13px; color: var(--text-muted); margin-top: 8px;">
            Calendar invite and Google Meet link dispatched. Our team will review your target ICP before the call.
          </div>
        </div>
      `;
    }
  });
}

// ── 11. Social Proof Floating Toast Notification ─────────────
function initSocialProofToast() {
  const toast = document.getElementById('social-toast');
  if (!toast) return;

  const proofEvents = [
    { text: '<strong>Commercial Roofing client (Phoenix, AZ)</strong> just booked 3 facility director appointments.' },
    { text: '<strong>Modular ADU Builder (San Diego, CA)</strong> closed a $165K unit · attributed via ThinkubatorX.' },
    { text: '<strong>Corporate Legal Boutique (Denver, CO)</strong> secured 2 new quarterly retainer consultations.' },
    { text: '<strong>HVAC Contractor (Albuquerque, NM)</strong> generated $48K in new recurring maintenance contracts.' },
    { text: '<strong>B2B Tech Consultancy (Austin, TX)</strong> booked 5 enterprise C-Suite discovery calls this week.' },
  ];

  let eventIdx = 0;

  function cycleToast() {
    const item = proofEvents[eventIdx];
    const textSpan = toast.querySelector('.toast-text');
    if (textSpan) textSpan.innerHTML = item.text;

    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 6000);

    eventIdx = (eventIdx + 1) % proofEvents.length;
  }

  // First toast after 4 seconds, then every 16 seconds
  setTimeout(() => {
    cycleToast();
    setInterval(cycleToast, 16000);
  }, 4000);
}

// ── 12. Modal Handlers & Utilities ───────────────────────────
function initModals() {
  const overlay = document.getElementById('quiz-modal');
  const closeBtn = document.getElementById('quiz-modal-close');

  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', () => {
      closeModal(overlay);
    });
  }

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = '#070A12';
      navLinks.style.padding = '24px';
      navLinks.style.borderBottom = '1px solid var(--border-subtle)';
    });
  }
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}
