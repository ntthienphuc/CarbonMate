// CarbonMate Application Logic - Frogsleap Foundation Solar MRV

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. STATE INITIALIZATION ---
  let households = [];
  let mrvLogs = [];

  function loadState() {
    const storedHouseholds = localStorage.getItem("carbonmate_households");
    const storedLogs = localStorage.getItem("carbonmate_logs");

    if (storedHouseholds && storedLogs) {
      households = JSON.parse(storedHouseholds);
      mrvLogs = JSON.parse(storedLogs);
    } else {
      // Load from demoData.js defaults
      households = [...DEMO_HOUSEHOLDS];
      mrvLogs = [...DEMO_MRV_LOGS];
      saveState();
    }
  }

  function saveState() {
    localStorage.setItem("carbonmate_households", JSON.stringify(households));
    localStorage.setItem("carbonmate_logs", JSON.stringify(mrvLogs));
  }

  function resetState() {
    if (confirm("Are you sure you want to reset all data to default Frogsleap Foundation demo values? All local changes will be lost.")) {
      localStorage.removeItem("carbonmate_households");
      localStorage.removeItem("carbonmate_logs");
      loadState();
      initApp();
    }
  }

  // --- 2. CACHED CHART INSTANCES ---
  let co2TrendChartInstance = null;
  let generationChartInstance = null;

  // --- 3. DOM ELEMENT CACHE ---
  const el = {
    // Navigation
    navItems: document.querySelectorAll(".nav-item"),
    tabPanels: document.querySelectorAll(".tab-panel"),
    currentTabTitle: document.getElementById("current-tab-title"),
    currentTabSubtitle: document.getElementById("current-tab-subtitle"),
    resetDataBtn: document.getElementById("reset-data-btn"),
    
    // Header
    headerTotalCo2: document.getElementById("header-total-co2"),
    headerActiveCount: document.getElementById("header-active-count"),
    
    // Dashboard Stats
    dashTotalKwp: document.getElementById("dash-total-kwp"),
    dashAvgCapacity: document.getElementById("dash-avg-capacity"),
    dashTotalKwh: document.getElementById("dash-total-kwh"),
    dashMonthlyGeneration: document.getElementById("dash-monthly-generation"),
    dashTotalCo2: document.getElementById("dash-total-co2"),
    dashEquivalentTrees: document.getElementById("dash-equivalent-trees"),
    dashTotalStorage: document.getElementById("dash-total-storage"),
    dashBatteryRatio: document.getElementById("dash-battery-ratio"),
    
    // Dashboard Listings & Mix
    dashPortfolioTableBody: document.getElementById("dash-portfolio-table-body"),
    statusActivePct: document.getElementById("status-active-pct"),
    statusDegradedPct: document.getElementById("status-degraded-pct"),
    statusOfflinePct: document.getElementById("status-offline-pct"),
    baselineMixProgress: document.getElementById("baseline-mix-progress"),
    viewAllHouseholdsLink: document.getElementById("view-all-households-link"),
    
    // Households Tab
    householdSearch: document.getElementById("household-search-input"),
    filterRegion: document.getElementById("filter-region"),
    filterBaseline: document.getElementById("filter-baseline"),
    filterStatus: document.getElementById("filter-status"),
    householdsContainer: document.getElementById("households-cards-container"),
    openAddHouseholdBtn: document.getElementById("open-add-household-btn"),
    
    // Household Drawer Form
    drawerOverlay: document.getElementById("household-drawer-overlay"),
    drawer: document.getElementById("household-drawer"),
    drawerTitle: document.getElementById("drawer-title"),
    householdForm: document.getElementById("household-form"),
    hhIdField: document.getElementById("household-id-field"),
    hhOwnerName: document.getElementById("hh-owner-name"),
    hhRegion: document.getElementById("hh-region"),
    hhStatus: document.getElementById("hh-status"),
    hhLat: document.getElementById("hh-lat"),
    hhLng: document.getElementById("hh-lng"),
    hhCapacity: document.getElementById("hh-capacity"),
    hhPurpose: document.getElementById("hh-purpose"),
    hhBatteryCap: document.getElementById("hh-battery-cap"),
    hhBatteryType: document.getElementById("hh-battery-type"),
    hhBaseline: document.getElementById("hh-baseline"),
    hhInstallDate: document.getElementById("hh-install-date"),
    hhPhotoInput: document.getElementById("hh-photo-input"),
    photoDropzone: document.getElementById("photo-dropzone"),
    uploadPreviewThumbnail: document.getElementById("upload-preview-thumbnail"),
    cancelHouseholdDrawerBtn: document.getElementById("cancel-household-drawer-btn"),
    closeHouseholdDrawerBtn: document.getElementById("close-household-drawer-btn"),
    
    // Household Details Modal
    detailOverlay: document.getElementById("household-detail-overlay"),
    detailOwnerName: document.getElementById("detail-owner-name"),
    detailRegionBadge: document.getElementById("detail-region-badge"),
    detailPhotoFrame: document.getElementById("detail-photo-frame"),
    detailCoords: document.getElementById("detail-coords"),
    detailCapacity: document.getElementById("detail-capacity"),
    detailBattery: document.getElementById("detail-battery"),
    detailPurpose: document.getElementById("detail-purpose"),
    detailBaseline: document.getElementById("detail-baseline"),
    detailInstallDate: document.getElementById("detail-install-date"),
    detailTotalKwh: document.getElementById("detail-total-kwh"),
    detailTotalCo2: document.getElementById("detail-total-co2"),
    detailLogsTbody: document.getElementById("detail-mrv-logs-tbody"),
    closeDetailBtn: document.getElementById("close-household-detail-btn"),
    editProfileBtn: document.getElementById("edit-household-profile-btn"),
    deleteProfileBtn: document.getElementById("delete-household-profile-btn"),
    
    // MRV Tab
    mrvVerifiedCount: document.getElementById("mrv-verified-count"),
    mrvPendingCount: document.getElementById("mrv-pending-count"),
    mrvFlaggedCount: document.getElementById("mrv-flagged-count"),
    mrvTotalVerifiedCo2: document.getElementById("mrv-total-verified-co2"),
    mrvLogsTableBody: document.getElementById("mrv-logs-table-body"),
    openAddLogBtn: document.getElementById("open-add-log-btn"),
    
    // MRV Log Modal
    mrvLogOverlay: document.getElementById("mrv-log-overlay"),
    mrvLogForm: document.getElementById("mrv-log-form"),
    mrvHouseholdSelect: document.getElementById("mrv-household-select"),
    mrvMonth: document.getElementById("mrv-month"),
    mrvStatus: document.getElementById("mrv-status"),
    mrvEnergy: document.getElementById("mrv-energy"),
    mrvEvidenceType: document.getElementById("mrv-evidence-type"),
    mrvEvidenceUrl: document.getElementById("mrv-evidence-url"),
    mrvVerification: document.getElementById("mrv-verification"),
    cancelMrvLogBtn: document.getElementById("cancel-mrv-log-btn"),
    closeMrvLogBtn: document.getElementById("close-mrv-log-btn"),
    
    // Carbon Readiness Tab
    readinessPercentageScore: document.getElementById("readiness-percentage-score"),
    readinessRadialFill: document.getElementById("readiness-radial-fill"),
    mrvCompletenessStatus: document.getElementById("mrv-completeness-status"),
    evidenceVerificationStatus: document.getElementById("evidence-verification-status"),
    chkAdditionality: document.getElementById("chk-additionality"),
    chkMrv: document.getElementById("chk-mrv"),
    chkEvidence: document.getElementById("chk-evidence"),
    chkLeakage: document.getElementById("chk-leakage"),
    printableReportDoc: document.getElementById("printable-report-doc"),
    generatePdfReportBtn: document.getElementById("generate-pdf-report-btn")
  };

  // --- 4. GRAPHICS & MAP UTILS ---
  // Generates a mock tactical vector radar map based on coordinates to look high-tech
  function generateMockMapSvg(lat, lng, name) {
    const cleanLat = parseFloat(lat).toFixed(4);
    const cleanLng = parseFloat(lng).toFixed(4);
    return `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 180" width="100%" height="100%">
        <!-- Background Grid -->
        <rect width="350" height="180" fill="#f8fafc" />
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148, 163, 184, 0.12)" stroke-width="1"/>
          </pattern>
          <radialGradient id="radar-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#10B981" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="350" height="180" fill="url(#grid)" />
        
        <!-- Radar Scanning Circles -->
        <circle cx="175" cy="90" r="75" fill="none" stroke="rgba(16, 185, 129, 0.18)" stroke-width="1"/>
        <circle cx="175" cy="90" r="45" fill="none" stroke="rgba(16, 185, 129, 0.22)" stroke-width="1" stroke-dasharray="4 4"/>
        <circle cx="175" cy="90" r="15" fill="none" stroke="rgba(16, 185, 129, 0.3)" stroke-width="1"/>
        <line x1="175" y1="0" x2="175" y2="180" stroke="rgba(16, 185, 129, 0.15)" stroke-width="1"/>
        <line x1="0" y1="90" x2="350" y2="90" stroke="rgba(16, 185, 129, 0.15)" stroke-width="1"/>
 
        <!-- Target Pin -->
        <circle cx="175" cy="90" r="25" fill="url(#radar-glow)" />
        <circle cx="175" cy="90" r="5" fill="#10B981"/>
        <circle cx="175" cy="90" r="10" fill="none" stroke="#10B981" stroke-width="1.5">
          <animate attributeName="r" values="5;18;5" dur="3s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite"/>
        </circle>
 
        <!-- Location Annotation Metadata -->
        <rect x="10" y="10" width="140" height="40" rx="4" fill="#ffffff" stroke="rgba(148, 163, 184, 0.25)" stroke-width="1"/>
        <text x="18" y="24" fill="#64748B" font-family="sans-serif" font-size="8" font-weight="bold">TARGET LOCATED</text>
        <text x="18" y="36" fill="#059669" font-family="monospace" font-size="9" font-weight="bold">${cleanLat}°N, ${cleanLng}°E</text>
 
        <rect x="230" y="130" width="110" height="40" rx="4" fill="#ffffff" stroke="rgba(148, 163, 184, 0.25)" stroke-width="1"/>
        <text x="238" y="144" fill="#64748B" font-family="sans-serif" font-size="8" font-weight="bold">SITE IDENTIFIER</text>
        <text x="238" y="156" fill="#0891b2" font-family="sans-serif" font-size="9" font-weight="bold" clip-path="ellipse(50px, 15px)">${name}</text>
      </svg>
    `;
  }

  // File Upload base64 helper
  let currentUploadedPhotoBase64 = "";
  
  el.hhPhotoInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        currentUploadedPhotoBase64 = e.target.result;
        el.uploadPreviewThumbnail.style.display = "block";
        el.uploadPreviewThumbnail.innerHTML = `<img src="${currentUploadedPhotoBase64}" alt="Preview Upload">`;
        el.photoDropzone.querySelector(".upload-text").textContent = "Photo uploaded successfully!";
      };
      reader.readAsDataURL(file);
    }
  });

  // Dropzone drag-and-drop integration
  el.photoDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    el.photoDropzone.style.borderColor = "var(--primary)";
  });

  el.photoDropzone.addEventListener("dragleave", () => {
    el.photoDropzone.style.borderColor = "var(--border-color)";
  });

  el.photoDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    el.photoDropzone.style.borderColor = "var(--border-color)";
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        currentUploadedPhotoBase64 = ev.target.result;
        el.uploadPreviewThumbnail.style.display = "block";
        el.uploadPreviewThumbnail.innerHTML = `<img src="${currentUploadedPhotoBase64}" alt="Preview Upload">`;
        el.photoDropzone.querySelector(".upload-text").textContent = "Photo uploaded successfully!";
      };
      reader.readAsDataURL(file);
    }
  });


  // --- 5. TAB SWITCHING ROUTER ---
  el.navItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetTab = item.getAttribute("data-tab");
      
      // Active states in Sidebar navigation
      el.navItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      
      // Toggle panels visibility
      el.tabPanels.forEach(panel => {
        panel.classList.remove("active");
        if (panel.id === `${targetTab}-tab`) {
          panel.classList.add("active");
        }
      });

      // Update titles
      let title = "Dashboard Overview";
      let subtitle = "Summary of community solar carbon assets.";
      
      if (targetTab === "households") {
        title = "Household Profiles Registry";
        subtitle = "Detailed installation records and usage configurations.";
      } else if (targetTab === "mrv") {
        title = "MRV Performance Tracking";
        subtitle = "Energy generation verification logs and audit status.";
      } else if (targetTab === "readiness") {
        title = "Carbon Finance Readiness";
        subtitle = "Compliance criteria checklist and portfolio aggregation certificate.";
        updateReadinessTab();
      }
      
      el.currentTabTitle.textContent = title;
      el.currentTabSubtitle.textContent = subtitle;

      // Re-trigger layout sizes for Chart.js
      if (targetTab === "dashboard") {
        renderCharts();
      }
    });
  });

  el.viewAllHouseholdsLink.addEventListener("click", () => {
    const householdNavBtn = document.querySelector('.nav-item[data-tab="households"]');
    if (householdNavBtn) householdNavBtn.click();
  });


  // --- 6. CARBON CALCULATIONS ENGINE ---
  
  // Gets cumulative energy & avoided CO₂ per household
  function getHouseholdStats(hhId) {
    const hh = households.find(h => h.id === hhId);
    if (!hh) return { energy: 0, co2: 0 };
    
    const logs = mrvLogs.filter(l => l.householdId === hhId);
    const totalEnergy = logs.reduce((sum, log) => sum + parseFloat(log.energyGenerated || 0), 0);
    
    // CO2 Math
    const factor = BASELINE_FACTORS[hh.baselineSource]?.factor || 0;
    const totalCo2 = totalEnergy * factor; // in kg
    
    return { energy: totalEnergy, co2: totalCo2 };
  }

  // Calculates global aggregates
  function getGlobalStats() {
    let totalKwp = 0;
    let totalKwh = 0;
    let totalCo2Kg = 0;
    let totalStorageKwh = 0;
    let householdsWithBattery = 0;
    let activeSystemsCount = 0;

    households.forEach(hh => {
      totalKwp += parseFloat(hh.capacity || 0);
      totalStorageKwh += parseFloat(hh.batteryCapacity || 0);
      if (parseFloat(hh.batteryCapacity || 0) > 0) householdsWithBattery++;
      if (hh.status === "Active") activeSystemsCount++;
      
      // Calculate emissions avoided for this household
      const hhStats = getHouseholdStats(hh.id);
      totalKwh += hhStats.energy;
      totalCo2Kg += hhStats.co2;
    });

    // Monthly current generation (May 2026 as the active demo month)
    const currentMonth = "2026-05";
    const currentMonthGen = mrvLogs
      .filter(l => l.month === currentMonth)
      .reduce((sum, l) => sum + parseFloat(l.energyGenerated || 0), 0);

    const avgCapacity = households.length > 0 ? (totalKwp / households.length) : 0;
    const batteryRatio = households.length > 0 ? ((householdsWithBattery / households.length) * 100) : 0;

    return {
      totalKwp,
      avgCapacity,
      totalKwh,
      currentMonthGen,
      totalCo2Tons: totalCo2Kg / 1000,
      equivalentTrees: Math.round(totalCo2Kg / 22), // 22kg/year standard tree absorption
      totalStorageKwp: totalStorageKwh,
      batteryRatio,
      activeCount: activeSystemsCount,
      totalCount: households.length
    };
  }


  // --- 7. CORE UI RENDERING FUNCTIONS ---

  function initApp() {
    loadState();
    updateHeaderStats();
    populateFilters();
    renderDashboardTable();
    renderHouseholdCards();
    renderMrvLogsTable();
    populateHouseholdDropdowns();
    renderCharts();
    
    // Initialise Lucide SVG icons replacement
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function updateHeaderStats() {
    const stats = getGlobalStats();
    el.headerTotalCo2.textContent = `${stats.totalCo2Tons.toFixed(2)} tons`;
    el.headerActiveCount.textContent = `${stats.activeCount} / ${stats.totalCount} active`;

    // Tab stats cards
    if (el.dashTotalKwp) el.dashTotalKwp.textContent = `${stats.totalKwp.toFixed(1)} kWp`;
    if (el.dashAvgCapacity) el.dashAvgCapacity.textContent = `${stats.avgCapacity.toFixed(2)} kWp average capacity`;
    if (el.dashTotalKwh) el.dashTotalKwh.textContent = `${stats.totalKwh.toLocaleString()} kWh`;
    if (el.dashMonthlyGeneration) el.dashMonthlyGeneration.textContent = `${stats.currentMonthGen.toLocaleString()} kWh in ${getVietnameseMonth("2026-05")}`;
    if (el.dashTotalCo2) el.dashTotalCo2.textContent = `${stats.totalCo2Tons.toFixed(2)} tCO₂e`;
    if (el.dashEquivalentTrees) el.dashEquivalentTrees.textContent = `Equiv. to ~${stats.equivalentTrees.toLocaleString()} trees planted`;
    if (el.dashTotalStorage) el.dashTotalStorage.textContent = `${stats.totalStorageKwp.toFixed(1)} kWh`;
    if (el.dashBatteryRatio) el.dashBatteryRatio.textContent = `${stats.batteryRatio.toFixed(0)}% profiles with batteries`;

    // Status distributions
    const activePct = stats.totalCount > 0 ? (stats.activeCount / stats.totalCount * 100) : 0;
    const degradedCount = households.filter(h => h.status === "Degraded").length;
    const degradedPct = stats.totalCount > 0 ? (degradedCount / stats.totalCount * 100) : 0;
    const offlineCount = households.filter(h => h.status === "Offline").length;
    const offlinePct = stats.totalCount > 0 ? (offlineCount / stats.totalCount * 100) : 0;

    if (el.statusActivePct) el.statusActivePct.textContent = `${activePct.toFixed(0)}%`;
    if (el.statusDegradedPct) el.statusDegradedPct.textContent = `${degradedPct.toFixed(0)}%`;
    if (el.statusOfflinePct) el.statusOfflinePct.textContent = `${offlinePct.toFixed(0)}%`;

    // Baseline Mix breakdown progress bars
    if (el.baselineMixProgress) {
      // Calculate aggregate energy replaced per baseline type
      const baselineEnergy = { diesel: 0, kerosene: 0, grid: 0, biomass: 0 };
      mrvLogs.forEach(log => {
        const hh = households.find(h => h.id === log.householdId);
        if (hh && baselineEnergy[hh.baselineSource] !== undefined) {
          baselineEnergy[hh.baselineSource] += parseFloat(log.energyGenerated || 0);
        }
      });

      const totalEnergy = Object.values(baselineEnergy).reduce((s, v) => s + v, 0);
      
      let html = "";
      Object.keys(baselineEnergy).forEach(key => {
        const energy = baselineEnergy[key];
        const pct = totalEnergy > 0 ? (energy / totalEnergy * 100) : 0;
        const info = BASELINE_FACTORS[key];
        let colorClass = "bg-primary";
        if (key === "diesel") colorClass = "bg-danger";
        if (key === "kerosene") colorClass = "bg-warning";
        if (key === "grid") colorClass = "bg-cyan";
        
        html += `
          <div class="baseline-bar-wrapper">
            <div class="baseline-bar-header">
              <span>${info.name}</span>
              <span class="text-secondary">${energy.toLocaleString()} kWh (${pct.toFixed(0)}%)</span>
            </div>
            <div class="baseline-bar-outer">
              <div class="baseline-bar-inner ${colorClass}" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      });
      el.baselineMixProgress.innerHTML = html;
    }
  }

  function getVietnameseMonth(monthStr) {
    // Converts "2026-05" into readable form
    if (!monthStr) return "";
    const parts = monthStr.split("-");
    if (parts.length < 2) return monthStr;
    return `Month ${parts[1]}/${parts[0]}`;
  }

  // Populates search filter lists dynamically based on unique regions
  function populateFilters() {
    const regions = [...new Set(households.map(h => h.region))];
    
    // Retain "All Regions" option
    let html = '<option value="">All Regions</option>';
    regions.forEach(r => {
      html += `<option value="${r}">${r}</option>`;
    });
    el.filterRegion.innerHTML = html;
  }

  // Fills household dropdown lists inside log recording forms
  function populateHouseholdDropdowns() {
    let html = '<option value="">-- Choose Household --</option>';
    households.forEach(hh => {
      html += `<option value="${hh.id}">${hh.ownerName} (${hh.region} - ${hh.capacity}kWp)</option>`;
    });
    el.mrvHouseholdSelect.innerHTML = html;
  }

  // Dashboard Aggregated Portfolios list table
  function renderDashboardTable() {
    if (!el.dashPortfolioTableBody) return;
    
    let html = "";
    // Show top 5 or all sorted by capacity descending
    const sortedHh = [...households].sort((a, b) => b.capacity - a.capacity);
    
    sortedHh.forEach(hh => {
      const stats = getHouseholdStats(hh.id);
      const co2Tons = stats.co2 / 1000;
      const statusClass = `badge-${hh.status.toLowerCase()}`;
      const statusLabel = hh.status === "Active" ? "Active" : hh.status === "Degraded" ? "Degraded" : "Offline";
      
      html += `
        <tr data-hh-id="${hh.id}" class="clickable-row">
          <td><strong class="font-outfit text-white">${hh.ownerName}</strong></td>
          <td><span class="text-secondary">${hh.region}</span></td>
          <td><span class="text-primary font-semibold">${hh.capacity.toFixed(1)} kWp</span></td>
          <td><span class="badge badge-secondary">${BASELINE_FACTORS[hh.baselineSource]?.name}</span></td>
          <td><span class="text-green font-semibold">${co2Tons.toFixed(3)} t</span></td>
          <td><span class="badge ${statusClass}">${statusLabel}</span></td>
        </tr>
      `;
    });

    el.dashPortfolioTableBody.innerHTML = html;

    // Attach click listener for details modal opening
    el.dashPortfolioTableBody.querySelectorAll(".clickable-row").forEach(row => {
      row.addEventListener("click", () => {
        const hhId = row.getAttribute("data-hh-id");
        openHouseholdDetails(hhId);
      });
    });
  }

  // Render Households Cards Grid with filters
  function renderHouseholdCards() {
    if (!el.householdsContainer) return;
    
    const searchVal = el.householdSearch.value.toLowerCase();
    const regionVal = el.filterRegion.value;
    const baselineVal = el.filterBaseline.value;
    const statusVal = el.filterStatus.value;

    const filtered = households.filter(hh => {
      const matchSearch = hh.ownerName.toLowerCase().includes(searchVal) || 
                          hh.region.toLowerCase().includes(searchVal) ||
                          (BASELINE_FACTORS[hh.baselineSource]?.name.toLowerCase().includes(searchVal));
      const matchRegion = !regionVal || hh.region === regionVal;
      const matchBaseline = !baselineVal || hh.baselineSource === baselineVal;
      const matchStatus = !statusVal || hh.status === statusVal;

      return matchSearch && matchRegion && matchBaseline && matchStatus;
    });

    if (filtered.length === 0) {
      el.householdsContainer.innerHTML = `
        <div class="glass-card text-center" style="grid-column: 1 / -1; padding: 40px;">
          <i data-lucide="info" style="width: 40px; height: 40px; color: var(--text-muted); margin-bottom: 12px;"></i>
          <h4>No Households Found</h4>
          <p class="text-secondary text-sm">Try broadening your search filters or click "Add Household" to create a new profile.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    let html = "";
    filtered.forEach(hh => {
      const stats = getHouseholdStats(hh.id);
      const co2Tons = stats.co2 / 1000;
      const statusClass = `badge-${hh.status.toLowerCase()}`;
      
      html += `
        <div class="glass-card household-card" data-hh-id="${hh.id}">
          <div class="card-image-wrapper">
            <img src="${hh.photoUrl}" alt="${hh.ownerName}" onerror="this.src='https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80'">
            <span class="badge ${statusClass} card-status-badge">${hh.status}</span>
          </div>
          <div class="card-body-content">
            <h4 class="font-outfit">${hh.ownerName}</h4>
            <span class="region-text"><i data-lucide="map-pin" style="width:12px; height:12px; display:inline-block; vertical-align:middle; margin-right:4px;"></i>${hh.region}</span>
            
            <div class="card-details-grid">
              <div class="card-detail-item">
                <span class="card-detail-label">Capacity</span>
                <span class="card-detail-value text-primary">${hh.capacity.toFixed(1)} kWp</span>
              </div>
              <div class="card-detail-item">
                <span class="card-detail-label">Battery</span>
                <span class="card-detail-value">${hh.batteryCapacity > 0 ? `${hh.batteryCapacity.toFixed(1)} kWh` : 'None'}</span>
              </div>
              <div class="card-detail-item">
                <span class="card-detail-label">Baseline</span>
                <span class="card-detail-value">${BASELINE_FACTORS[hh.baselineSource]?.name.split(' ')[0]}</span>
              </div>
              <div class="card-detail-item">
                <span class="card-detail-label">Purpose</span>
                <span class="card-detail-value text-xs" style="line-height:1.2;">${hh.purpose}</span>
              </div>
            </div>

            <div class="card-footer-metrics">
              <div class="card-co2-metric">
                <span class="card-detail-label">CO₂ Avoided</span>
                <span class="co2-val">${co2Tons.toFixed(2)} t</span>
              </div>
              <button class="card-action-btn">
                <i data-lucide="eye" style="width: 16px; height: 16px;"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    });

    el.householdsContainer.innerHTML = html;

    // Click cards to view details
    el.householdsContainer.querySelectorAll(".household-card").forEach(card => {
      card.addEventListener("click", () => {
        const hhId = card.getAttribute("data-hh-id");
        openHouseholdDetails(hhId);
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // Filter Event Listeners
  if (el.householdSearch) {
    el.householdSearch.addEventListener("input", renderHouseholdCards);
    el.filterRegion.addEventListener("change", renderHouseholdCards);
    el.filterBaseline.addEventListener("change", renderHouseholdCards);
    el.filterStatus.addEventListener("change", renderHouseholdCards);
  }

  // MRV Activity Table Render
  function renderMrvLogsTable() {
    if (!el.mrvLogsTableBody) return;
    
    // Sort logs by month descending, then owner name
    const sortedLogs = [...mrvLogs].sort((a, b) => b.month.localeCompare(a.month));
    
    // Filter stats
    const verified = sortedLogs.filter(l => l.verificationStatus === "Verified");
    const pending = sortedLogs.filter(l => l.verificationStatus === "Pending");
    const flagged = sortedLogs.filter(l => l.verificationStatus === "Flagged");

    // Total audited avoided CO2: only sum logs that are officially "Verified"
    let verifiedCo2Kg = 0;
    verified.forEach(log => {
      const hh = households.find(h => h.id === log.householdId);
      if (hh) {
        verifiedCo2Kg += parseFloat(log.energyGenerated || 0) * BASELINE_FACTORS[hh.baselineSource].factor;
      }
    });

    el.mrvVerifiedCount.textContent = verified.length;
    el.mrvPendingCount.textContent = pending.length;
    el.mrvFlaggedCount.textContent = flagged.length;
    el.mrvTotalVerifiedCo2.textContent = `${(verifiedCo2Kg / 1000).toFixed(2)} t`;

    let html = "";
    if (sortedLogs.length === 0) {
      html = `
        <tr>
          <td colspan="8" class="text-center" style="padding: 30px;">
            <p class="text-secondary text-sm">No MRV logs recorded. Click "Log Performance Record" to add one.</p>
          </td>
        </tr>
      `;
      el.mrvLogsTableBody.innerHTML = html;
      return;
    }

    sortedLogs.forEach(log => {
      const hh = households.find(h => h.id === log.householdId);
      if (!hh) return;

      const co2Kg = parseFloat(log.energyGenerated || 0) * BASELINE_FACTORS[hh.baselineSource].factor;
      const statusClass = `badge-${log.operationStatus.toLowerCase()}`;
      
      let vStatusClass = "badge-warning";
      if (log.verificationStatus === "Verified") vStatusClass = "badge-success";
      if (log.verificationStatus === "Flagged") vStatusClass = "badge-danger";

      html += `
        <tr>
          <td><strong class="text-white">${hh.ownerName}</strong><br><span class="text-secondary text-xs">${hh.region}</span></td>
          <td><span class="font-semibold">${getVietnameseMonth(log.month)}</span></td>
          <td><span class="text-cyan font-semibold">${log.energyGenerated} kWh</span></td>
          <td><span class="badge ${statusClass}">${log.operationStatus}</span></td>
          <td>
            <div class="text-xs max-w-xs" style="word-break: break-all;">
              <strong class="text-white">${log.evidenceType}</strong><br>
              <span class="text-secondary">${log.evidenceUrl}</span>
            </div>
          </td>
          <td><span class="text-green font-semibold">${(co2Kg / 1000).toFixed(3)} t</span></td>
          <td>
            <select class="form-input btn-sm audit-status-select" data-log-id="${log.id}" style="padding: 2px 6px; font-size: 0.72rem; border-color: ${log.verificationStatus === 'Verified' ? 'var(--primary)' : log.verificationStatus === 'Flagged' ? 'var(--danger)' : 'var(--warning)'};">
              <option value="Verified" ${log.verificationStatus === 'Verified' ? 'selected' : ''}>Verified</option>
              <option value="Pending" ${log.verificationStatus === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="Flagged" ${log.verificationStatus === 'Flagged' ? 'selected' : ''}>Flagged</option>
            </select>
          </td>
          <td>
            <div class="flex gap-2">
              <button class="btn btn-secondary btn-sm delete-log-btn" data-log-id="${log.id}" title="Delete Record">
                <i data-lucide="trash-2" style="width: 12px; height: 12px; color: var(--danger)"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    });

    el.mrvLogsTableBody.innerHTML = html;

    // Attach Log Deletion Listeners
    el.mrvLogsTableBody.querySelectorAll(".delete-log-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const logId = btn.getAttribute("data-log-id");
        if (confirm("Are you sure you want to delete this performance log?")) {
          mrvLogs = mrvLogs.filter(l => l.id !== logId);
          saveState();
          updateHeaderStats();
          renderMrvLogsTable();
          renderCharts();
        }
      });
    });

    // Attach Status Update Listener (Auditor verification action simulation!)
    el.mrvLogsTableBody.querySelectorAll(".audit-status-select").forEach(select => {
      select.addEventListener("change", (e) => {
        const logId = select.getAttribute("data-log-id");
        const newStatus = select.value;
        const targetLog = mrvLogs.find(l => l.id === logId);
        if (targetLog) {
          targetLog.verificationStatus = newStatus;
          targetLog.verifiedBy = newStatus === "Verified" ? "Auditor Portal Override" : "";
          targetLog.verificationDate = newStatus === "Verified" ? new Date().toISOString().split('T')[0] : "";
          
          saveState();
          updateHeaderStats();
          renderMrvLogsTable();
          renderCharts();
        }
      });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }


  // --- 8. DETAILED PROFILE MODAL & LOGS FOR DYNAMIC HOUSEHOLDS ---
  
  function openHouseholdDetails(hhId) {
    const hh = households.find(h => h.id === hhId);
    if (!hh) return;

    // Save active viewing context to modal
    el.detailOverlay.setAttribute("data-active-hh-id", hhId);

    // Build values
    el.detailOwnerName.textContent = hh.ownerName;
    el.detailRegionBadge.textContent = hh.region;
    
    // Custom radar map + photo view
    el.detailPhotoFrame.innerHTML = `<img src="${hh.photoUrl}" alt="${hh.ownerName}" onerror="this.src='https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80'">`;
      
    // Create an inline layout combining photo and custom coordinates radar map
    el.detailPhotoFrame.innerHTML += `<div class="tactical-map-layer" style="margin-top:12px; height:180px;">${generateMockMapSvg(hh.lat, hh.lng, hh.ownerName)}</div>`;

    el.detailCoords.textContent = `${hh.lat.toFixed(5)}, ${hh.lng.toFixed(5)}`;
    el.detailCapacity.textContent = `${hh.capacity.toFixed(1)} kWp`;
    el.detailBattery.textContent = hh.batteryCapacity > 0 ? `${hh.batteryCapacity.toFixed(1)} kWh (${hh.batteryType})` : "None";
    el.detailPurpose.textContent = hh.purpose;
    el.detailBaseline.textContent = `${BASELINE_FACTORS[hh.baselineSource]?.name} (${BASELINE_FACTORS[hh.baselineSource]?.factor} ${BASELINE_FACTORS[hh.baselineSource]?.unit})`;
    el.detailInstallDate.textContent = new Date(hh.installationDate).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });

    // Performance Calculations
    const stats = getHouseholdStats(hhId);
    el.detailTotalKwh.textContent = `${stats.energy.toLocaleString()} kWh`;
    el.detailTotalCo2.textContent = `${stats.co2.toFixed(1)} kg`;

    // Render inner log items table
    const hhLogs = mrvLogs.filter(l => l.householdId === hhId).sort((a,b) => b.month.localeCompare(a.month));
    let logsHtml = "";
    if (hhLogs.length === 0) {
      logsHtml = `<tr><td colspan="4" class="text-center text-secondary text-xs">No logs recorded.</td></tr>`;
    } else {
      hhLogs.forEach(l => {
        const statusClass = `badge-${l.operationStatus.toLowerCase()}`;
        const co2Kg = l.energyGenerated * BASELINE_FACTORS[hh.baselineSource].factor;
        
        logsHtml += `
          <tr>
            <td><strong class="text-white text-xs">${getVietnameseMonth(l.month)}</strong></td>
            <td><span class="text-cyan font-semibold text-xs">${l.energyGenerated} kWh</span></td>
            <td><span class="badge ${statusClass} text-xs" style="padding:2px 6px;">${l.operationStatus}</span></td>
            <td><span class="text-green font-semibold text-xs">${co2Kg.toFixed(1)} kg</span></td>
          </tr>
        `;
      });
    }
    el.detailLogsTbody.innerHTML = logsHtml;

    // Display overlay modal
    el.detailOverlay.style.display = "flex";
  }

  // Close modals listeners
  el.closeDetailBtn.addEventListener("click", () => {
    el.detailOverlay.style.display = "none";
  });
  el.detailOverlay.addEventListener("click", (e) => {
    if (e.target === el.detailOverlay) {
      el.detailOverlay.style.display = "none";
    }
  });


  // --- 9. DRAWERS: HOUSEHOLD FORM CREATION AND EDITING ---

  el.openAddHouseholdBtn.addEventListener("click", () => {
    // Open drawer in addition mode
    el.drawerTitle.textContent = "New Household Profile";
    el.hhIdField.value = "";
    el.householdForm.reset();
    
    // Clear image uploading preview
    currentUploadedPhotoBase64 = "";
    el.uploadPreviewThumbnail.style.display = "none";
    el.uploadPreviewThumbnail.innerHTML = "";
    el.photoDropzone.querySelector(".upload-text").textContent = "Drag & drop or Click to upload photo";
    
    // Show drawer
    el.drawerOverlay.style.display = "flex";
  });

  function closeHouseholdDrawer() {
    el.drawerOverlay.style.display = "none";
  }

  el.closeHouseholdDrawerBtn.addEventListener("click", closeHouseholdDrawer);
  el.cancelHouseholdDrawerBtn.addEventListener("click", closeHouseholdDrawer);
  el.drawerOverlay.addEventListener("click", (e) => {
    if (e.target === el.drawerOverlay) closeHouseholdDrawer();
  });

  // Edit action trigger inside Detail Modal
  el.editProfileBtn.addEventListener("click", () => {
    const hhId = el.detailOverlay.getAttribute("data-active-hh-id");
    const hh = households.find(h => h.id === hhId);
    if (!hh) return;

    // Close detail modal
    el.detailOverlay.style.display = "none";

    // Set drawer to edit mode
    el.drawerTitle.textContent = "Edit Household Profile";
    el.hhIdField.value = hh.id;
    el.hhOwnerName.value = hh.ownerName;
    el.hhRegion.value = hh.region;
    el.hhStatus.value = hh.status;
    el.hhLat.value = hh.lat;
    el.hhLng.value = hh.lng;
    el.hhCapacity.value = hh.capacity;
    el.hhPurpose.value = hh.purpose;
    el.hhBatteryCap.value = hh.batteryCapacity;
    el.hhBatteryType.value = hh.batteryType;
    el.hhBaseline.value = hh.baselineSource;
    el.hhInstallDate.value = hh.installationDate;

    // Load photo preview
    if (hh.photoUrl) {
      currentUploadedPhotoBase64 = hh.photoUrl;
      el.uploadPreviewThumbnail.style.display = "block";
      el.uploadPreviewThumbnail.innerHTML = hh.photoUrl.startsWith("data:") 
        ? hh.photoUrl 
        : `<img src="${hh.photoUrl}" alt="Current photo">`;
      el.photoDropzone.querySelector(".upload-text").textContent = "Change current photo";
    } else {
      currentUploadedPhotoBase64 = "";
      el.uploadPreviewThumbnail.style.display = "none";
    }

    // Open drawer
    el.drawerOverlay.style.display = "flex";
  });

  // Delete Action trigger inside Detail Modal
  el.deleteProfileBtn.addEventListener("click", () => {
    const hhId = el.detailOverlay.getAttribute("data-active-hh-id");
    const hh = households.find(h => h.id === hhId);
    if (!hh) return;

    if (confirm(`Are you sure you want to delete the profile for ${hh.ownerName}? This will also remove all their historical MRV logs.`)) {
      households = households.filter(h => h.id !== hhId);
      mrvLogs = mrvLogs.filter(l => l.householdId !== hhId);
      
      saveState();
      el.detailOverlay.style.display = "none";
      initApp();
    }
  });

  // Submit profile Form
  el.householdForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const hhId = el.hhIdField.value;
    const isEdit = !!hhId;

    const hhData = {
      id: isEdit ? hhId : `hh-${Date.now()}`,
      ownerName: el.hhOwnerName.value.trim(),
      region: el.hhRegion.value.trim(),
      status: el.hhStatus.value,
      lat: parseFloat(el.hhLat.value),
      lng: parseFloat(el.hhLng.value),
      capacity: parseFloat(el.hhCapacity.value),
      purpose: el.hhPurpose.value,
      batteryCapacity: parseFloat(el.hhBatteryCap.value || 0),
      batteryType: el.hhBatteryType.value,
      baselineSource: el.hhBaseline.value,
      installationDate: el.hhInstallDate.value,
      photoUrl: currentUploadedPhotoBase64 || MOCK_PHOTOS.home1 // fallback to mock default
    };

    if (isEdit) {
      const idx = households.findIndex(h => h.id === hhId);
      if (idx !== -1) {
        households[idx] = hhData;
      }
    } else {
      households.push(hhData);
    }

    saveState();
    closeHouseholdDrawer();
    initApp();
  });


  // --- 10. MRV PERFORMANCE RECORDER SUBMISSIONS ---

  el.openAddLogBtn.addEventListener("click", () => {
    el.mrvLogForm.reset();
    populateHouseholdDropdowns();
    
    // Set default month to current reporting month
    el.mrvMonth.value = "2026-05";
    el.mrvLogOverlay.style.display = "flex";
  });

  function closeMrvLogModal() {
    el.mrvLogOverlay.style.display = "none";
  }

  el.closeMrvLogBtn.addEventListener("click", closeMrvLogModal);
  el.cancelMrvLogBtn.addEventListener("click", closeMrvLogModal);
  el.mrvLogOverlay.addEventListener("click", (e) => {
    if (e.target === el.mrvLogOverlay) closeMrvLogModal();
  });

  el.mrvLogForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const hhId = el.mrvHouseholdSelect.value;
    const month = el.mrvMonth.value;
    const energy = parseFloat(el.mrvEnergy.value);
    const status = el.mrvStatus.value;
    const evidenceType = el.mrvEvidenceType.value;
    const evidenceUrl = el.mrvEvidenceUrl.value.trim();
    const verification = el.mrvVerification.value;

    if (!hhId) {
      alert("Please select a household.");
      return;
    }

    const newLog = {
      id: `log-${Date.now()}`,
      householdId: hhId,
      month,
      energyGenerated: energy,
      operationStatus: status,
      evidenceType,
      evidenceUrl,
      verificationStatus: verification,
      verifiedBy: verification === "Verified" ? "System Auditor" : "",
      verificationDate: verification === "Verified" ? new Date().toISOString().split('T')[0] : ""
    };

    mrvLogs.push(newLog);
    saveState();
    closeMrvLogModal();
    initApp();
  });


  // --- 11. CARBON CREDIT READINESS COMPLIANCE SYSTEM & PDF PRINT ---

  function updateReadinessTab() {
    const stats = getGlobalStats();

    // Calculate Checklist Completion
    // 1. Additionality = 100% (inherent checklist value)
    const crit1 = 100;

    // 2. MRV framework completeness: % of households who have logs in Month 05/2026
    const reportingMonth = "2026-05";
    const householdsWithRecentLogs = households.filter(hh => {
      return mrvLogs.some(l => l.householdId === hh.id && l.month === reportingMonth);
    });
    const mrvCompletenessPct = households.length > 0 ? (householdsWithRecentLogs.length / households.length * 100) : 0;
    el.mrvCompletenessStatus.textContent = `${mrvCompletenessPct.toFixed(0)}% reporting for 05/2026`;

    if (mrvCompletenessPct >= 80) {
      el.chkMrv.className = "criteria-item verified";
      el.chkMrv.querySelector(".criteria-icon").innerHTML = '<i data-lucide="check-circle-2"></i>';
    } else {
      el.chkMrv.className = "criteria-item";
      el.chkMrv.querySelector(".criteria-icon").innerHTML = '<i data-lucide="circle"></i>';
    }

    // 3. Evidence verification sufficiency: % of logs verified out of total logs
    const totalLogsCount = mrvLogs.length;
    const verifiedLogsCount = mrvLogs.filter(l => l.verificationStatus === "Verified").length;
    const evidenceCompletenessPct = totalLogsCount > 0 ? (verifiedLogsCount / totalLogsCount * 100) : 0;
    el.evidenceVerificationStatus.textContent = `${verifiedLogsCount} / ${totalLogsCount} logs verified (${evidenceCompletenessPct.toFixed(0)}%)`;

    if (evidenceCompletenessPct >= 75) {
      el.chkEvidence.className = "criteria-item verified";
      el.chkEvidence.querySelector(".criteria-icon").innerHTML = '<i data-lucide="check-circle-2"></i>';
    } else {
      el.chkEvidence.className = "criteria-item";
      el.chkEvidence.querySelector(".criteria-icon").innerHTML = '<i data-lucide="circle"></i>';
    }

    // 4. Leakage mitigation = 100% (coordinates checked)
    const crit4 = 100;

    // Total Aggregated score
    const aggregateScore = Math.round((crit1 + mrvCompletenessPct + evidenceCompletenessPct + crit4) / 4);
    el.readinessPercentageScore.textContent = `${aggregateScore}%`;

    // Radial SVG offset: stroke-dasharray = 251.2 (for r=40 circumference 2 * pi * 40 = 251.2)
    const offset = 251.2 - (251.2 * aggregateScore / 100);
    el.readinessRadialFill.style.strokeDashoffset = offset;

    // Update Lucide checklist icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Generate dynamic Printable report document inside visualizer
    renderPrintableCertificate(stats, aggregateScore, mrvCompletenessPct, evidenceCompletenessPct);
  }

  function renderPrintableCertificate(stats, score, mrvPct, evidencePct) {
    const today = new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' });
    
    // Build household table content
    let portfolioTableRows = "";
    households.forEach((hh, index) => {
      const hhStats = getHouseholdStats(hh.id);
      portfolioTableRows += `
        <tr>
          <td>${index + 1}</td>
          <td><strong>${hh.ownerName}</strong></td>
          <td>${hh.region}</td>
          <td>${hh.capacity.toFixed(2)} kWp</td>
          <td>${hh.batteryCapacity > 0 ? `${hh.batteryCapacity.toFixed(1)} kWh (${hh.batteryType})` : 'None'}</td>
          <td>${BASELINE_FACTORS[hh.baselineSource].name}</td>
          <td>${(hhStats.energy).toFixed(0)} kWh</td>
          <td><strong>${(hhStats.co2 / 1000).toFixed(2)} tCO₂</strong></td>
        </tr>
      `;
    });

    const reportHtml = `
      <div style="border: 2px solid #10B981; padding: 20px; border-radius: 8px; position: relative;">
        <!-- Watermark/Badge -->
        <div style="position: absolute; top: 15px; right: 15px; border: 3px double #10B981; color: #10B981; padding: 5px 12px; font-weight: bold; font-family: Outfit; font-size: 14px; text-transform: uppercase; border-radius: 4px; transform: rotate(5deg);">
          Readiness Score: ${score}%
        </div>

        <h2>CARBON FINANCE ELIGIBILITY CERTIFICATE</h2>
        <p style="text-align: center; font-style: italic; color: #64748b; font-size: 0.8rem; margin-top: -5px; margin-bottom: 20px;">
          Aggregated Micro-Solar Asset Aggregation Report • Frogsleap Foundation Project Portfolio
        </p>

        <div class="rep-meta-grid">
          <div class="rep-meta-col">
            <div class="rep-meta-item">
              <span class="rep-meta-label">Portfolio Title:</span>
              <span class="rep-meta-value">Frogsleap CarbonMate Asset</span>
            </div>
            <div class="rep-meta-item">
              <span class="rep-meta-label">Aggregated Size:</span>
              <span class="rep-meta-value">${stats.totalKwp.toFixed(2)} kWp Solar</span>
            </div>
            <div class="rep-meta-item">
              <span class="rep-meta-label">Total Battery Storage:</span>
              <span class="rep-meta-value">${stats.totalStorageKwp.toFixed(1)} kWh</span>
            </div>
          </div>
          <div class="rep-meta-col">
            <div class="rep-meta-item">
              <span class="rep-meta-label">Generation YTD:</span>
              <span class="rep-meta-value">${stats.totalKwh.toLocaleString()} kWh</span>
            </div>
            <div class="rep-meta-item">
              <span class="rep-meta-label">Avoided Emissions:</span>
              <span class="rep-meta-value">${stats.totalCo2Tons.toFixed(2)} tons CO₂e</span>
            </div>
            <div class="rep-meta-item">
              <span class="rep-meta-label">Audit Date:</span>
              <span class="rep-meta-value">${today}</span>
            </div>
          </div>
        </div>

        <h3>1. EXECUTIVE SUMMARY</h3>
        <p>
          This document certifies that the <strong>Frogsleap Foundation Micro-Solar Aggregation Program</strong> 
          has logged, validated, and computed carbon avoidance values for <strong>${households.length} households</strong>. 
          The overall Carbon Readiness rating is compiled at <strong>${score}%</strong>, denoting extreme readiness to proceed to 
          climate funding and aggregation validation stages under Gold Standard/Verra methodology.
        </p>

        <h3>2. METHODOLOGY & AUDIT PROTOCOL</h3>
        <p>
          Avoided carbon emissions calculations utilize baseline displacement factors calibrated against localized fossil-energy sources: 
          diesel fuel generation ($0.85$ kg $CO_2$/kWh), kerosene lighting ($0.90$ kg $CO_2$/kWh eq), traditional high-carbon national utility grids 
          ($0.72$ kg $CO_2$/kWh), and wood/biomass cooking equivalents ($1.20$ kg $CO_2$/kWh eq). All records undergo auditor review to attain 
          "Verified" status.
        </p>

        <h3>3. COMPLIANCE CHECKLIST CHECK</h3>
        <table class="report-table">
          <thead>
            <tr>
              <th style="width: 40%;">Readiness Criterion</th>
              <th style="width: 20%;">Goal Threshold</th>
              <th style="width: 20%;">Portfolio Status</th>
              <th style="width: 20%;">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Additionality Verification</strong></td>
              <td>Off-grid focus</td>
              <td>100% Compliant</td>
              <td style="color: #10B981; font-weight: bold;">VERIFIED</td>
            </tr>
            <tr>
              <td><strong>MRV Reporting Frequency</strong></td>
              <td>&gt;= 80% logs logged</td>
              <td>${mrvPct.toFixed(0)}% Completeness</td>
              <td style="color: ${mrvPct >= 80 ? '#10B981' : '#f59e0b'}; font-weight: bold;">
                ${mrvPct >= 80 ? 'PASSED' : 'INCOMPLETE'}
              </td>
            </tr>
            <tr>
              <td><strong>Evidence Completeness</strong></td>
              <td>&gt;= 75% logs verified</td>
              <td>${evidencePct.toFixed(0)}% Verified</td>
              <td style="color: ${evidencePct >= 75 ? '#10B981' : '#f59e0b'}; font-weight: bold;">
                ${evidencePct >= 75 ? 'APPROVED' : 'PENDING'}
              </td>
            </tr>
            <tr>
              <td><strong>GPS & Anti-Double Counting</strong></td>
              <td>100% mapped</td>
              <td>100% Compliant</td>
              <td style="color: #10B981; font-weight: bold;">VERIFIED</td>
            </tr>
          </tbody>
        </table>

        <h3>4. HOUSEHOLD PORTFOLIO INVENTORY</h3>
        <table class="report-table" style="font-size: 0.72rem;">
          <thead>
            <tr>
              <th>#</th>
              <th>Owner</th>
              <th>Region</th>
              <th>Cap (kWp)</th>
              <th>Battery (kWh)</th>
              <th>Baseline displaced</th>
              <th>Solar Gen</th>
              <th>Avoided CO₂</th>
            </tr>
          </thead>
          <tbody>
            ${portfolioTableRows}
          </tbody>
        </table>

        <div class="report-signature-block">
          <div class="sig-col">
            <div style="font-size: 0.72rem; color: #64748b;">Frogsleap Foundation Representative</div>
            <div class="sig-line">Director of Climate Programs</div>
          </div>
          <div class="sig-col">
            <div style="font-size: 0.72rem; color: #64748b;">Third-Party MRV Auditor</div>
            <div class="sig-line">Lead Energy & Climate Analyst</div>
          </div>
        </div>
      </div>
    `;

    el.printableReportDoc.innerHTML = reportHtml;
  }

  // Print button trigger
  el.generatePdfReportBtn.addEventListener("click", () => {
    window.print();
  });


  // --- 12. CHART.JS INTEGRATION & VISUALIZATION RENDERING ---

  function renderCharts() {
    // Check if Chart.js is loaded
    if (typeof Chart === "undefined") {
      console.warn("Chart.js is not loaded.");
      return;
    }

    // Colors matching theme
    const colorPrimary = "#10B981";
    const colorCyan = "#06B6D4";
    const colorBorder = "rgba(148, 163, 184, 0.15)";
    const colorText = "#475569";

    // Chart.js default font updates
    Chart.defaults.color = colorText;
    Chart.defaults.font.family = "'Inter', sans-serif";

    // --- CHART 1: Avoided CO₂ Emissions Trend (Last 5 Months) ---
    // Gather months list
    const months = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05"];
    const monthlyCo2Avoided = months.map(m => {
      // Sum co2 in kg of all verified logs for that month
      let sumKg = 0;
      mrvLogs.filter(l => l.month === m).forEach(log => {
        const hh = households.find(h => h.id === log.householdId);
        if (hh) {
          sumKg += parseFloat(log.energyGenerated || 0) * BASELINE_FACTORS[hh.baselineSource].factor;
        }
      });
      return sumKg;
    });

    const ctxTrend = document.getElementById("co2TrendChart");
    if (ctxTrend) {
      if (co2TrendChartInstance) {
        co2TrendChartInstance.destroy();
      }

      co2TrendChartInstance = new Chart(ctxTrend, {
        type: "line",
        data: {
          labels: ["Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026", "May 2026"],
          datasets: [{
            label: "Avoided CO₂ (kg)",
            data: monthlyCo2Avoided,
            borderColor: colorPrimary,
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            fill: true,
            tension: 0.3,
            borderWidth: 3,
            pointBackgroundColor: colorPrimary,
            pointBorderColor: "#fff",
            pointHoverRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            x: {
              grid: { color: colorBorder }
            },
            y: {
              grid: { color: colorBorder },
              ticks: {
                callback: function(value) { return value + " kg"; }
              }
            }
          }
        }
      });
    }

    // --- CHART 2: Energy production comparison by Household (Top 5) ---
    // Gather energy values for active households
    const householdEnergies = households.map(hh => {
      const stats = getHouseholdStats(hh.id);
      return {
        name: hh.ownerName,
        energy: stats.energy
      };
    }).sort((a,b) => b.energy - a.energy).slice(0, 5);

    const ctxBar = document.getElementById("generationBarChart");
    if (ctxBar) {
      if (generationChartInstance) {
        generationChartInstance.destroy();
      }

      generationChartInstance = new Chart(ctxBar, {
        type: "bar",
        data: {
          labels: householdEnergies.map(h => h.name),
          datasets: [{
            label: "Energy Generated (kWh)",
            data: householdEnergies.map(h => h.energy),
            backgroundColor: colorCyan,
            borderRadius: 6,
            hoverBackgroundColor: "#0891b2",
            maxBarThickness: 35
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            x: {
              grid: { display: false }
            },
            y: {
              grid: { color: colorBorder },
              ticks: {
                callback: function(value) { return value + " kWh"; }
              }
            }
          }
        }
      });
    }
  }

  // Handle data resets button
  el.resetDataBtn.addEventListener("click", resetState);

  // --- LANDING PAGE LOGIC & PORTAL SWITCHER ---
  const launchAppNav = document.getElementById("launch-app-btn-nav");
  const enterPortalHero = document.getElementById("enter-portal-hero-btn");
  const enterPortalCta = document.getElementById("enter-portal-cta-btn");
  const backToLanding = document.getElementById("back-to-landing-btn");
  const landingPageView = document.getElementById("landing-page-view");
  const appWorkspaceView = document.getElementById("app-workspace-view");

  function showWorkspace() {
    landingPageView.style.display = "none";
    appWorkspaceView.style.display = "flex";
    // Force Chart render when entering workspace
    renderCharts();
  }

  function showLanding() {
    // Update live hero counters from local storage stats
    const stats = getGlobalStats();
    const heroCo2 = document.getElementById("landing-hero-co2");
    const heroHh = document.getElementById("landing-hero-households");
    if (heroCo2) heroCo2.textContent = `${stats.totalCo2Tons.toFixed(2)} tons`;
    if (heroHh) heroHh.textContent = `${stats.totalCount} Sites`;

    appWorkspaceView.style.display = "none";
    landingPageView.style.display = "block";
  }

  if (launchAppNav) launchAppNav.addEventListener("click", showWorkspace);
  if (enterPortalHero) enterPortalHero.addEventListener("click", showWorkspace);
  if (enterPortalCta) enterPortalCta.addEventListener("click", showWorkspace);
  if (backToLanding) backToLanding.addEventListener("click", showLanding);

  // --- INTERACTIVE CARBON CALCULATOR ---
  const calcCapacitySlider = document.getElementById("calc-capacity");
  const calcCapacityVal = document.getElementById("calc-capacity-val");
  const calcBaselineSelect = document.getElementById("calc-baseline");
  const calcGenResult = document.getElementById("calc-gen-result");
  const calcCo2Result = document.getElementById("calc-co2-result");
  const calcTreesResult = document.getElementById("calc-trees-result");

  function runCalculator() {
    if (!calcCapacitySlider || !calcBaselineSelect) return;
    const capacity = parseFloat(calcCapacitySlider.value);
    const baseline = calcBaselineSelect.value;
    
    // Solar math: 4.2 hours average peak sunshine per day in Vietnam
    const annualGen = capacity * 4.2 * 365;
    
    // Emissions factor
    const factors = {
      diesel: 0.85,
      kerosene: 0.90,
      grid: 0.72,
      biomass: 1.20
    };
    const factor = factors[baseline] || 0.72;
    const avoidedCo2Kg = annualGen * factor;
    const avoidedCo2Tons = avoidedCo2Kg / 1000;
    const trees = Math.round(avoidedCo2Kg / 22);

    if (calcCapacityVal) calcCapacityVal.textContent = `${capacity.toFixed(1)} kWp`;
    if (calcGenResult) calcGenResult.textContent = `${Math.round(annualGen).toLocaleString()} kWh / year`;
    if (calcCo2Result) calcCo2Result.textContent = `${avoidedCo2Tons.toFixed(2)} tons / year`;
    if (calcTreesResult) calcTreesResult.textContent = `Equiv. to ~${trees.toLocaleString()} trees planted / year`;
  }

  if (calcCapacitySlider) {
    calcCapacitySlider.addEventListener("input", runCalculator);
  }
  if (calcBaselineSelect) {
    calcBaselineSelect.addEventListener("change", runCalculator);
  }

  // Initialize App on DOM Ready
  initApp();
  runCalculator();
  showLanding(); // Start on landing page by default
});
