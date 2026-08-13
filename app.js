/**
 * SafeQuery — Food Safety Query Manager
 * Interactive Prototype Logic with Supplier Drawer & Queries Page
 */

// --- Application State ---
const state = {
  // In-memory Database of Queries
  queries: [
    {
      id: "SQ-1011",
      supplierName: "NutriSource Pvt Ltd",
      category: "Certificate",
      priority: "High",
      question: "Please provide the updated Kosher and Halal certificate for the food additives supplied in Batch NS-4422.",
      expectedDate: "2026-08-06",
      createdDate: "2026-07-30",
      status: "Overdue", // Past expected date (Aug 13 is today)
      assignedTo: "QA Team",
      attachment: "cert_request_v2.pdf",
      timeline: [
        { name: "Query Created", time: "30 Jul 2026, 09:00 AM", done: true },
        { name: "Sent to Supplier", time: "30 Jul 2026, 09:05 AM", done: true },
        { name: "Supplier Response", time: "Overdue - Awaiting response", done: false },
        { name: "QA Review", time: "Not started", done: false },
        { name: "Resolved", time: "Not completed", done: false }
      ]
    },
    {
      id: "SQ-1012",
      supplierName: "GreenFields Foods",
      category: "Allergen Information",
      priority: "Medium",
      question: "Confirm if the sesame cleaning protocol was completed for processing line A prior to the batch runs on 10 Aug.",
      expectedDate: "2026-08-16",
      createdDate: "2026-08-11",
      status: "Resolved",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "11 Aug 2026, 11:30 AM", done: true },
        { name: "Sent to Supplier", time: "11 Aug 2026, 11:32 AM", done: true },
        { name: "Supplier Response", time: "12 Aug 2026, 02:15 PM", done: true },
        { name: "QA Review", time: "12 Aug 2026, 04:00 PM", done: true },
        { name: "Resolved", time: "12 Aug 2026, 04:30 PM", done: true }
      ]
    },
    {
      id: "SQ-1013",
      supplierName: "FreshHarvest Ltd",
      category: "Packaging",
      priority: "Low",
      question: "Requesting compliance certificates for the bio-degradable liner bags supplied in batch FH-PL-992.",
      expectedDate: "2026-08-15",
      createdDate: "2026-08-08",
      status: "Resolved",
      assignedTo: "QA Team",
      attachment: "compliance_checklist.docx",
      timeline: [
        { name: "Query Created", time: "08 Aug 2026, 02:00 PM", done: true },
        { name: "Sent to Supplier", time: "08 Aug 2026, 02:10 PM", done: true },
        { name: "Supplier Response", time: "09 Aug 2026, 10:00 AM", done: true },
        { name: "QA Review", time: "09 Aug 2026, 11:45 AM", done: true },
        { name: "Resolved", time: "09 Aug 2026, 11:50 AM", done: true }
      ]
    },
    {
      id: "SQ-1014",
      supplierName: "NutriSource Pvt Ltd",
      category: "Additives",
      priority: "High",
      question: "Provide raw material tracing audit documentation for the vanilla extracts supplied in Batch NS-VE-221.",
      expectedDate: "2026-08-07",
      createdDate: "2026-07-31",
      status: "Resolved",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "31 Jul 2026, 10:00 AM", done: true },
        { name: "Sent to Supplier", time: "31 Jul 2026, 10:15 AM", done: true },
        { name: "Supplier Response", time: "01 Aug 2026, 09:30 AM", done: true },
        { name: "QA Review", time: "01 Aug 2026, 11:00 AM", done: true },
        { name: "Resolved", time: "01 Aug 2026, 11:15 AM", done: true }
      ]
    },
    {
      id: "SQ-1015",
      supplierName: "PureGrain Suppliers",
      category: "Grains",
      priority: "Medium",
      question: "Pesticide residue testing analysis reports are required for oat shipments received between 01 Aug and 05 Aug.",
      expectedDate: "2026-08-12",
      createdDate: "2026-08-05",
      status: "Resolved",
      assignedTo: "QA Team",
      attachment: "oat_pesticide_specs.xlsx",
      timeline: [
        { name: "Query Created", time: "05 Aug 2026, 08:30 AM", done: true },
        { name: "Sent to Supplier", time: "05 Aug 2026, 08:45 AM", done: true },
        { name: "Supplier Response", time: "07 Aug 2026, 04:00 PM", done: true },
        { name: "QA Review", time: "08 Aug 2026, 09:15 AM", done: true },
        { name: "Resolved", time: "08 Aug 2026, 09:30 AM", done: true }
      ]
    },
    {
      id: "SQ-1017",
      supplierName: "NutriSource Pvt Ltd",
      category: "Food Safety",
      priority: "High",
      question: "Submit the updated pathogen audit certification (Salmonella/Listeria) for the blending room facilities.",
      expectedDate: "2026-08-05",
      createdDate: "2026-07-28",
      status: "Overdue",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "28 Jul 2026, 01:10 PM", done: true },
        { name: "Sent to Supplier", time: "28 Jul 2026, 01:25 PM", done: true },
        { name: "Supplier Response", time: "Overdue - Awaiting response", done: false },
        { name: "QA Review", time: "Not started", done: false },
        { name: "Resolved", time: "Not completed", done: false }
      ]
    },
    {
      id: "SQ-1018",
      supplierName: "FreshHarvest Ltd",
      category: "Packaging",
      priority: "Medium",
      question: "Please verify if BPA-free declarations are available for the new batch of HDPE milk bottles.",
      expectedDate: "2026-08-15",
      createdDate: "2026-08-08",
      status: "Resolved",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "08 Aug 2026, 04:00 PM", done: true },
        { name: "Sent to Supplier", time: "08 Aug 2026, 04:10 PM", done: true },
        { name: "Supplier Response", time: "10 Aug 2026, 11:30 AM", done: true },
        { name: "QA Review", time: "11 Aug 2026, 03:45 PM", done: true },
        { name: "Resolved", time: "11 Aug 2026, 04:00 PM", done: true }
      ]
    },
    {
      id: "SQ-1019",
      supplierName: "GreenFields Foods",
      category: "Ingredient Safety",
      priority: "Medium",
      question: "Submit the micro testing analysis (APC, Coliforms) for milk concentrate batch GF-MC-102.",
      expectedDate: "2026-08-15",
      createdDate: "2026-08-05",
      status: "Pending",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "05 Aug 2026, 10:00 AM", done: true },
        { name: "Sent to Supplier", time: "05 Aug 2026, 10:15 AM", done: true },
        { name: "Supplier Response", time: "Awaiting response", done: false },
        { name: "QA Review", time: "Not started", done: false },
        { name: "Resolved", time: "Not completed", done: false }
      ]
    },
    {
      id: "SQ-1020",
      supplierName: "PureGrain Suppliers",
      category: "Grains",
      priority: "Low",
      question: "Requesting the moisture levels analysis certificate for barley malt grain lot BG-8822.",
      expectedDate: "2026-08-12",
      createdDate: "2026-08-05",
      status: "Resolved",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "05 Aug 2026, 11:00 AM", done: true },
        { name: "Sent to Supplier", time: "05 Aug 2026, 11:05 AM", done: true },
        { name: "Supplier Response", time: "06 Aug 2026, 02:00 PM", done: true },
        { name: "QA Review", time: "07 Aug 2026, 10:15 AM", done: true },
        { name: "Resolved", time: "07 Aug 2026, 10:30 AM", done: true }
      ]
    },
    {
      id: "SQ-1021",
      supplierName: "NutriSource Pvt Ltd",
      category: "Additives",
      priority: "Medium",
      question: "Please supply the safety datasheet (SDS) and purity index breakdown for potassium sorbate compound.",
      expectedDate: "2026-08-15",
      createdDate: "2026-08-08",
      status: "Pending",
      assignedTo: "QA Team",
      attachment: "safety_guidelines.pdf",
      timeline: [
        { name: "Query Created", time: "08 Aug 2026, 03:00 PM", done: true },
        { name: "Sent to Supplier", time: "08 Aug 2026, 03:10 PM", done: true },
        { name: "Supplier Response", time: "Awaiting response", done: false },
        { name: "QA Review", time: "Not started", done: false },
        { name: "Resolved", time: "Not completed", done: false }
      ]
    },
    {
      id: "SQ-1022",
      supplierName: "GreenFields Foods",
      category: "Allergen Information",
      priority: "High",
      question: "Provide validation report for cross-contact control procedures on gluten allergens inside manufacturing mill C.",
      expectedDate: "2026-08-17",
      createdDate: "2026-08-12",
      status: "Pending",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "12 Aug 2026, 02:40 PM", done: true },
        { name: "Sent to Supplier", time: "12 Aug 2026, 02:45 PM", done: true },
        { name: "Supplier Response", time: "Awaiting response", done: false },
        { name: "QA Review", time: "Not started", done: false },
        { name: "Resolved", time: "Not completed", done: false }
      ]
    },
    {
      id: "SQ-1023",
      supplierName: "FreshHarvest Ltd",
      category: "Other",
      priority: "Low",
      question: "Requesting temperature compliance logs for logistics truck FH-TR-881 carrying chilled lettuce boxes.",
      expectedDate: "2026-08-18",
      createdDate: "2026-08-11",
      status: "Pending",
      assignedTo: "QA Team",
      attachment: null,
      timeline: [
        { name: "Query Created", time: "11 Aug 2026, 09:30 AM", done: true },
        { name: "Sent to Supplier", time: "11 Aug 2026, 09:40 AM", done: true },
        { name: "Supplier Response", time: "Awaiting response", done: false },
        { name: "QA Review", time: "Not started", done: false },
        { name: "Resolved", time: "Not completed", done: false }
      ]
    }
  ],

  // Base list of suppliers with details
  suppliers: [
    { 
      name: "GreenFields Foods", 
      category: "Ingredients",
      contactName: "Jane Miller",
      contactEmail: "j.miller@greenfields.com",
      complianceRating: "A-Grade (94%)"
    },
    { 
      name: "FreshHarvest Ltd", 
      category: "Packaging",
      contactName: "Frank Sterling",
      contactEmail: "contact@freshharvest.co.uk",
      complianceRating: "B-Grade (88%)"
    },
    { 
      name: "NutriSource Pvt Ltd", 
      category: "Additives",
      contactName: "Dr. Aaron Vance",
      contactEmail: "quality@nutrisource.co.in",
      complianceRating: "A-Grade (97%)"
    },
    { 
      name: "PureGrain Suppliers", 
      category: "Grains",
      contactName: "Sarah Jenkins",
      contactEmail: "s.jenkins@puregrain.com",
      complianceRating: "A-Grade (93%)"
    }
  ],

  // Navigation State
  activeScreen: "dashboard", // dashboard, queries-list, raise-query, query-status
  currentViewQueryId: null, // ID of query being viewed in Screen 3
  currentDrawerSupplierName: null, // Supplier currently open in side drawer
  
  // Search & Filter States for Dashboard
  searchQuery: "",
  statusFilter: "All",

  // Search & Filter States for Dedicated Queries Page
  queriesSearchQuery: "",
  queriesCategoryFilter: "All",
  queriesPriorityFilter: "All",
  queriesStatusFilter: "All",

  // Form Temp Storage
  selectedFile: null
};

// --- DOM Elements ---
const DOM = {
  // Screens
  screens: {
    dashboard: document.getElementById("screen-dashboard"),
    queriesList: document.getElementById("screen-queries-list"),
    raiseQuery: document.getElementById("screen-raise-query"),
    queryStatus: document.getElementById("screen-query-status")
  },
  
  // Navigation
  navLinks: document.querySelectorAll(".nav-link"),
  notificationBtn: document.getElementById("notificationBtn"),
  notificationDropdown: document.getElementById("notificationDropdown"),
  markAllRead: document.getElementById("markAllRead"),
  
  // Dashboard / Supplier List
  kpiTotal: document.getElementById("kpiTotal"),
  kpiPending: document.getElementById("kpiPending"),
  kpiOverdue: document.getElementById("kpiOverdue"),
  searchInput: document.getElementById("searchInput"),
  statusFilter: document.getElementById("statusFilter"),
  supplierTableBody: document.getElementById("supplierTableBody"),
  tableEmptyState: document.getElementById("tableEmptyState"),
  btnRaiseQueryTop: document.getElementById("btnRaiseQueryTop"),

  // Dedicated Queries Screen
  btnRaiseQueryFromQueriesList: document.getElementById("btnRaiseQueryFromQueriesList"),
  queriesSearchInput: document.getElementById("queriesSearchInput"),
  queriesCategoryFilter: document.getElementById("queriesCategoryFilter"),
  queriesPriorityFilter: document.getElementById("queriesPriorityFilter"),
  queriesStatusFilter: document.getElementById("queriesStatusFilter"),
  queriesTableBody: document.getElementById("queriesTableBody"),
  queriesEmptyState: document.getElementById("queriesEmptyState"),
  
  // Form Screen
  queryForm: document.getElementById("queryForm"),
  btnBackToDashboard: document.getElementById("btnBackToDashboard"),
  btnCancelQuery: document.getElementById("btnCancelQuery"),
  querySupplier: document.getElementById("querySupplier"),
  queryCategory: document.getElementById("queryCategory"),
  expectedDate: document.getElementById("expectedDate"),
  queryText: document.getElementById("queryText"),
  fileInput: document.getElementById("fileInput"),
  dropzone: document.getElementById("dropzone"),
  filePreview: document.getElementById("filePreview"),
  previewFileName: document.getElementById("previewFileName"),
  btnRemoveFile: document.getElementById("btnRemoveFile"),
  
  // Confirmation Modal
  successModalOverlay: document.getElementById("successModalOverlay"),
  successQueryIdText: document.getElementById("successQueryIdText"),
  btnViewQueryStatusFromModal: document.getElementById("btnViewQueryStatusFromModal"),
  
  // Query Status Screen
  btnBackToDashboardFromStatus: document.getElementById("btnBackToDashboardFromStatus"),
  statusQueryId: document.getElementById("statusQueryId"),
  statusSupplierName: document.getElementById("statusSupplierName"),
  statusCategory: document.getElementById("statusCategory"),
  statusBanner: document.getElementById("statusBanner"),
  statusBannerIcon: document.getElementById("statusBannerIcon"),
  statusBannerTitle: document.getElementById("statusBannerTitle"),
  statusDateSent: document.getElementById("statusDateSent"),
  statusDateExpected: document.getElementById("statusDateExpected"),
  timelineContainer: document.getElementById("timelineContainer"),
  statusQuestionText: document.getElementById("statusQuestionText"),
  statusDetailCategory: document.getElementById("statusDetailCategory"),
  statusDetailPriority: document.getElementById("statusDetailPriority"),
  statusDetailExpectedDate: document.getElementById("statusDetailExpectedDate"),
  statusAttachmentName: document.getElementById("statusAttachmentName"),
  attachmentDetailWrapper: document.getElementById("attachmentDetailWrapper"),
  
  // Simulator Controls
  btnSimulateResponse: document.getElementById("btnSimulateResponse"),
  btnSimulateReview: document.getElementById("btnSimulateReview"),
  btnSimulateResolve: document.getElementById("btnSimulateResolve"),
  simulatorLogEntries: document.getElementById("simulatorLogEntries"),

  // Supplier Slide-over Panel (Drawer)
  supplierSlideover: document.getElementById("supplierSlideover"),
  btnCloseDrawer: document.getElementById("btnCloseDrawer"),
  btnDrawerRaiseQuery: document.getElementById("btnDrawerRaiseQuery"),
  drawerSupplierName: document.getElementById("drawerSupplierName"),
  drawerSupplierCategory: document.getElementById("drawerSupplierCategory"),
  drawerContactName: document.getElementById("drawerContactName"),
  drawerContactEmail: document.getElementById("drawerContactEmail"),
  drawerComplianceRating: document.getElementById("drawerComplianceRating"),
  drawerOpenQueriesCount: document.getElementById("drawerOpenQueriesCount"),
  drawerQueriesList: document.getElementById("drawerQueriesList")
};

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  syncAllData();
  
  // Set default date in form picker to exactly 7 days from today (local time is 13 Aug 2026, so 20 Aug 2026)
  const today = new Date("2026-08-13");
  const defaultDate = new Date(today);
  defaultDate.setDate(today.getDate() + 7);
  
  // Format for standard HTML date input yyyy-mm-dd
  const yyyy = defaultDate.getFullYear();
  const mm = String(defaultDate.getMonth() + 1).padStart(2, '0');
  const dd = String(defaultDate.getDate()).padStart(2, '0');
  DOM.expectedDate.value = `${yyyy}-${mm}-${dd}`;
  DOM.expectedDate.min = `2026-08-13`; // Prevents backward dates
});

// --- Central Reactivity: Sync & Re-Render Everything ---
function syncAllData() {
  calculateKPIs();
  renderSupplierTable();
  renderQueriesTable();
  
  // Re-render side drawer details if currently open
  if (state.currentDrawerSupplierName) {
    populateSupplierDrawer(state.currentDrawerSupplierName);
  }
}

// --- KPI & Analytics Calculations ---
function calculateKPIs() {
  const total = state.queries.length;
  const pending = state.queries.filter(q => q.status === "Pending" || q.status === "Awaiting QA Review" || q.status === "Awaiting Resolution").length;
  const overdue = state.queries.filter(q => q.status === "Overdue").length;
  
  DOM.kpiTotal.textContent = total;
  DOM.kpiPending.textContent = pending;
  DOM.kpiOverdue.textContent = overdue;
}

// Get combined details for the suppliers display
function getSuppliersData() {
  return state.suppliers.map(supplier => {
    // Filter queries for this specific supplier
    const supplierQueries = state.queries.filter(q => q.supplierName === supplier.name);
    
    // Open queries = Pending, Awaiting QA Review, Awaiting Resolution, or Overdue
    const openQueriesCount = supplierQueries.filter(q => q.status !== "Resolved").length;
    
    // Sort queries to find the latest date
    let lastQueryDate = "N/A";
    if (supplierQueries.length > 0) {
      const sorted = [...supplierQueries].sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
      lastQueryDate = formatDate(new Date(sorted[0].createdDate));
    }
    
    // Supplier overall status: Overdue if any is overdue, else Pending if any is pending/review, else Resolved
    let status = "Resolved";
    if (supplierQueries.some(q => q.status === "Overdue")) {
      status = "Overdue";
    } else if (supplierQueries.some(q => q.status !== "Resolved")) {
      status = "Pending";
    }
    
    return {
      name: supplier.name,
      category: supplier.category,
      openQueries: openQueriesCount,
      lastQuery: lastQueryDate,
      status: status
    };
  });
}

// --- Render Dashboard Supplier Table ---
function renderSupplierTable() {
  const suppliersData = getSuppliersData();
  DOM.supplierTableBody.innerHTML = "";
  
  // Filter search and status logic
  const queryTextLower = state.searchQuery.toLowerCase().trim();
  
  const filtered = suppliersData.filter(sup => {
    const matchesSearch = sup.name.toLowerCase().includes(queryTextLower) || 
                          sup.category.toLowerCase().includes(queryTextLower);
    
    const matchesFilter = state.statusFilter === "All" || sup.status === state.statusFilter;
    
    return matchesSearch && matchesFilter;
  });
  
  if (filtered.length === 0) {
    DOM.supplierTableBody.parentElement.classList.add("hidden");
    DOM.tableEmptyState.classList.remove("hidden");
    return;
  }
  
  DOM.supplierTableBody.parentElement.classList.remove("hidden");
  DOM.tableEmptyState.classList.add("hidden");
  
  filtered.forEach(sup => {
    const row = document.createElement("tr");
    
    // Status Badge Markup
    let badgeClass = "pending";
    if (sup.status === "Resolved") {
      badgeClass = "resolved";
    } else if (sup.status === "Overdue") {
      badgeClass = "overdue";
    }
    
    row.innerHTML = `
      <td class="supplier-cell-name">${sup.name}</td>
      <td>${sup.category}</td>
      <td>${sup.openQueries}</td>
      <td>${sup.lastQuery}</td>
      <td>
        <span class="status-badge ${badgeClass}">
          <span class="badge-dot"></span>
          ${sup.status}
        </span>
      </td>
      <td class="text-right">
        <button class="btn-table-action" onclick="event.stopPropagation(); openSupplierDrawer('${sup.name}')">View Profile</button>
      </td>
    `;
    
    // Clicking on row opens the profile drawer too
    row.addEventListener("click", () => {
      openSupplierDrawer(sup.name);
    });
    
    DOM.supplierTableBody.appendChild(row);
  });
}

// --- Render Dedicated Queries Page Table ---
function renderQueriesTable() {
  DOM.queriesTableBody.innerHTML = "";
  
  const searchLower = state.queriesSearchQuery.toLowerCase().trim();
  
  const filtered = state.queries.filter(q => {
    const matchesSearch = q.id.toLowerCase().includes(searchLower) ||
                          q.supplierName.toLowerCase().includes(searchLower) ||
                          q.question.toLowerCase().includes(searchLower);
                          
    const matchesCategory = state.queriesCategoryFilter === "All" || q.category === state.queriesCategoryFilter;
    const matchesPriority = state.queriesPriorityFilter === "All" || q.priority === state.queriesPriorityFilter;
    
    let matchesStatus = false;
    if (state.queriesStatusFilter === "All") {
      matchesStatus = true;
    } else if (state.queriesStatusFilter === "Pending") {
      matchesStatus = (q.status === "Pending" || q.status === "Awaiting QA Review" || q.status === "Awaiting Resolution");
    } else {
      matchesStatus = q.status === state.queriesStatusFilter;
    }
    
    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });
  
  if (filtered.length === 0) {
    DOM.queriesTableBody.parentElement.classList.add("hidden");
    DOM.queriesEmptyState.classList.remove("hidden");
    return;
  }
  
  DOM.queriesTableBody.parentElement.classList.remove("hidden");
  DOM.queriesEmptyState.classList.add("hidden");
  
  // Sort queries in reverse order by ID (newest on top)
  const sortedQueries = [...filtered].sort((a, b) => b.id.localeCompare(a.id));
  
  sortedQueries.forEach(q => {
    const row = document.createElement("tr");
    
    // Status Badge classes
    let statusClass = "pending";
    let statusText = q.status;
    
    if (q.status === "Resolved") {
      statusClass = "resolved";
    } else if (q.status === "Overdue") {
      statusClass = "overdue";
    } else if (q.status === "Awaiting QA Review" || q.status === "Awaiting Resolution") {
      statusClass = "pending";
      statusText = "QA Review";
    } else {
      statusText = "Pending";
    }
    
    // Priority badge class
    let priorityClass = "priority-medium";
    if (q.priority === "High") priorityClass = "priority-high";
    else if (q.priority === "Low") priorityClass = "priority-low";
    
    row.innerHTML = `
      <td><strong>${q.id}</strong></td>
      <td class="supplier-cell-name">${q.supplierName}</td>
      <td>${q.category}</td>
      <td><span class="badge ${priorityClass}">${q.priority}</span></td>
      <td>${formatDate(new Date(q.expectedDate))}</td>
      <td>
        <span class="status-badge ${statusClass}">
          <span class="badge-dot"></span>
          ${statusText}
        </span>
      </td>
      <td class="text-right">
        <button class="btn-table-action" onclick="event.stopPropagation(); viewQueryStatus('${q.id}')">View Timeline</button>
      </td>
    `;
    
    // Click row directly to view status
    row.addEventListener("click", () => {
      viewQueryStatus(q.id);
    });
    
    DOM.queriesTableBody.appendChild(row);
  });
}

// --- Supplier Slide-over Panel (Drawer) Functions ---
function openSupplierDrawer(supplierName) {
  state.currentDrawerSupplierName = supplierName;
  populateSupplierDrawer(supplierName);
  
  // Open side drawer with class toggle
  DOM.supplierSlideover.classList.add("active");
}

function closeSupplierDrawer() {
  state.currentDrawerSupplierName = null;
  DOM.supplierSlideover.classList.remove("active");
}

function populateSupplierDrawer(supplierName) {
  const supplier = state.suppliers.find(s => s.name === supplierName);
  if (!supplier) return;
  
  DOM.drawerSupplierName.textContent = supplier.name;
  DOM.drawerSupplierCategory.textContent = `${supplier.category} Supplier`;
  DOM.drawerContactName.textContent = supplier.contactName;
  DOM.drawerContactEmail.textContent = supplier.contactEmail;
  DOM.drawerComplianceRating.textContent = supplier.complianceRating;
  
  // Calculate specific statistics
  const supplierQueries = state.queries.filter(q => q.supplierName === supplierName);
  const openCount = supplierQueries.filter(q => q.status !== "Resolved").length;
  DOM.drawerOpenQueriesCount.textContent = `${openCount} Active Query${openCount !== 1 ? 's' : ''}`;
  
  // Populate queries history list inside drawer
  DOM.drawerQueriesList.innerHTML = "";
  
  if (supplierQueries.length === 0) {
    DOM.drawerQueriesList.innerHTML = `<p class="text-muted" style="font-size:13px; text-align:center; padding:16px 0;">No queries raised for this supplier yet.</p>`;
    return;
  }
  
  // Sort queries with newest on top
  const sortedQueries = [...supplierQueries].sort((a, b) => b.id.localeCompare(a.id));
  
  sortedQueries.forEach(q => {
    const card = document.createElement("div");
    card.className = "drawer-query-item";
    
    // Set left border indicator accent based on priority
    let accentBorderColor = "var(--color-border)";
    if (q.priority === "High") accentBorderColor = "var(--color-overdue-dot)";
    else if (q.priority === "Medium") accentBorderColor = "var(--color-pending-dot)";
    else if (q.priority === "Low") accentBorderColor = "#0284c7";
    card.style.borderLeft = `4px solid ${accentBorderColor}`;
    
    // Badge styles
    let statusClass = "pending";
    let statusText = q.status;
    if (q.status === "Resolved") {
      statusClass = "resolved";
    } else if (q.status === "Overdue") {
      statusClass = "overdue";
    } else if (q.status === "Awaiting QA Review" || q.status === "Awaiting Resolution") {
      statusClass = "pending";
      statusText = "QA Review";
    } else {
      statusText = "Pending";
    }
    
    card.innerHTML = `
      <div class="drawer-query-item-header">
        <span class="drawer-query-id">${q.id}</span>
        <span class="status-badge ${statusClass}">
          <span class="badge-dot"></span>
          ${statusText}
        </span>
      </div>
      <p class="drawer-query-question">${q.question}</p>
      <div class="drawer-query-footer">
        <span>Cat: <strong>${q.category}</strong></span>
        <span>Expected: <strong>${formatDate(new Date(q.expectedDate))}</strong></span>
      </div>
    `;
    
    // Click card navigates to timeline detail view
    card.addEventListener("click", () => {
      closeSupplierDrawer();
      viewQueryStatus(q.id);
    });
    
    DOM.drawerQueriesList.appendChild(card);
  });
}

// --- View Screen Switcher ---
function switchScreen(screenId) {
  state.activeScreen = screenId;
  
  // Hide all screens
  Object.values(DOM.screens).forEach(screen => {
    screen.classList.remove("active");
  });
  
  // Reset navigation tabs activation
  DOM.navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("data-target") === screenId) {
      link.classList.add("active");
    }
  });
  
  // Handle tab and view mapping
  if (screenId === "dashboard") {
    DOM.screens.dashboard.classList.add("active");
    document.querySelector('.nav-link[data-target="dashboard"]').classList.add("active");
    syncAllData();
  } else if (screenId === "queries-list") {
    DOM.screens.queriesList.classList.add("active");
    document.querySelector('.nav-link[data-target="queries-list"]').classList.add("active");
    syncAllData();
  } else {
    DOM.screens[screenId].classList.add("active");
  }
  
  // Close supplier drawer on screen changes
  closeSupplierDrawer();
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Query Detail & Timeline Visuals Renderer ---
function viewQueryStatus(queryId) {
  const query = state.queries.find(q => q.id === queryId);
  if (!query) return;
  
  state.currentViewQueryId = queryId;
  switchScreen("queryStatus");
  
  // Set details text contents
  DOM.statusQueryId.textContent = `Query #${query.id}`;
  DOM.statusSupplierName.textContent = query.supplierName;
  DOM.statusCategory.textContent = query.category;
  
  DOM.statusQuestionText.textContent = query.question;
  DOM.statusDetailCategory.textContent = query.category;
  
  // Priority badge coloring
  DOM.statusDetailPriority.textContent = query.priority;
  DOM.statusDetailPriority.className = "badge"; // Clear classes
  if (query.priority === "High") DOM.statusDetailPriority.classList.add("priority-high");
  else if (query.priority === "Medium") DOM.statusDetailPriority.classList.add("priority-medium");
  else DOM.statusDetailPriority.classList.add("priority-low");
  
  DOM.statusDetailExpectedDate.textContent = formatDate(new Date(query.expectedDate));
  DOM.statusDetailAssigned.textContent = query.assignedTo;
  
  // Attachment display
  if (query.attachment) {
    DOM.attachmentDetailWrapper.classList.remove("hidden");
    DOM.statusAttachmentName.textContent = query.attachment;
  } else {
    DOM.attachmentDetailWrapper.classList.add("hidden");
  }
  
  // Render prominent Banner & Timeline progress
  updateStatusDisplay(query);
  
  // Setup Simulator Panel log and buttons
  resetSimulatorPanel(query);
}

// Updates the header status banner and visual timeline blocks
function updateStatusDisplay(query) {
  // 1. Update Banner Card style
  const banner = DOM.statusBanner;
  const iconCont = DOM.statusBannerIcon;
  const title = DOM.statusBannerTitle;
  
  banner.className = "status-banner"; // reset
  
  // Formats Dates
  const formattedSent = `Sent on ${formatDate(new Date(query.createdDate))}`;
  const formattedExpected = `Expected response: ${formatDate(new Date(query.expectedDate))}`;
  DOM.statusDateSent.textContent = formattedSent;
  DOM.statusDateExpected.textContent = formattedExpected;
  DOM.statusDateExpected.style.display = "inline";
  
  if (query.status === "Pending") {
    iconCont.innerHTML = '<span class="status-dot-pulse orange"></span>';
    title.textContent = "🟠 Pending Supplier Response";
  } else if (query.status === "Awaiting QA Review") {
    iconCont.innerHTML = '<span class="status-dot-pulse orange"></span>';
    title.textContent = "🔵 Awaiting QA Review";
  } else if (query.status === "Awaiting Resolution") {
    iconCont.innerHTML = '<span class="status-dot-pulse orange"></span>';
    title.textContent = "🔵 Quality Verification Pending";
  } else if (query.status === "Overdue") {
    iconCont.innerHTML = '<span class="status-dot-pulse red"></span>';
    title.textContent = "🔴 Overdue - Immediate Action Required";
  } else if (query.status === "Resolved") {
    iconCont.innerHTML = '<span class="status-dot-pulse green"></span>';
    title.textContent = "🟢 Resolved & Closed";
    DOM.statusDateExpected.style.display = "none"; // Expected date is irrelevant once resolved
  }
  
  // 2. Render Timeline steps
  renderTimelineSteps(query);
}

// Generate the visual steps dynamically
function renderTimelineSteps(query) {
  const steps = query.timeline;
  DOM.timelineContainer.innerHTML = "";
  
  // Add connector fill bar inside container
  const progressFill = document.createElement("div");
  progressFill.className = "timeline-progress-bar-fill";
  
  // Calculate percentage of line completion
  let completedCount = steps.filter(s => s.done).length;
  let totalStepsCount = steps.length;
  let percent = 0;
  
  if (completedCount > 0) {
    percent = ((completedCount - 1) / (totalStepsCount - 1)) * 100;
  }
  progressFill.style.width = `calc(${percent}% - 20px)`;
  DOM.timelineContainer.appendChild(progressFill);
  
  // Draw each step circle
  steps.forEach((step, index) => {
    const stepEl = document.createElement("div");
    stepEl.className = "timeline-step";
    
    // Determine status class
    const isCompleted = step.done;
    
    // Active step is the first uncompleted step, or all completed if status is resolved
    let isActive = false;
    if (query.status === "Resolved" && index === steps.length - 1) {
      isActive = true;
    } else {
      const activeIdx = steps.findIndex(s => !s.done);
      isActive = (index === activeIdx);
    }
    
    if (isCompleted) stepEl.classList.add("completed");
    if (isActive) stepEl.classList.add("active");
    
    // Render circle icon content
    // Completed gets a checkmark, active/pending gets number
    const stepCircleVal = isCompleted 
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="display:block"><polyline points="20 6 9 17 4 12"></polyline></svg>` 
      : `<span>${index + 1}</span>`;
      
    stepEl.innerHTML = `
      <div class="timeline-step-icon">
        ${stepCircleVal}
      </div>
      <div class="timeline-step-title">${step.name}</div>
      <div class="timeline-step-time">${step.time}</div>
    `;
    
    DOM.timelineContainer.appendChild(stepEl);
  });
}

// --- Simulator Control Handlers ---
function resetSimulatorPanel(query) {
  // Clear logs first
  DOM.simulatorLogEntries.innerHTML = `
    <div class="log-entry">
      <span class="log-time">10:15 AM</span>
      <span class="log-text">Query raised by Alex Carter.</span>
    </div>
    <div class="log-entry">
      <span class="log-time">10:16 AM</span>
      <span class="log-text">System dispatched query email notification to supplier.</span>
    </div>
  `;
  
  // Set simulator button active states based on current query status
  updateSimulatorButtonStates(query.status);
  
  // Re-fill historical logs if query is already resolved
  if (query.status === "Resolved" || query.timeline[2].done) {
    addLogEntry("02:15 PM", "Supplier uploaded allergen statement and clicked submit.");
  }
  if (query.status === "Resolved" || query.timeline[3].done) {
    addLogEntry("04:00 PM", "Alex Carter audited the uploaded document. Match confirmed.");
  }
  if (query.status === "Resolved") {
    addLogEntry("04:30 PM", "Query marked RESOLVED and closed.");
  }
}

function updateSimulatorButtonStates(status) {
  // Reset all
  DOM.btnSimulateResponse.disabled = true;
  DOM.btnSimulateReview.disabled = true;
  DOM.btnSimulateResolve.disabled = true;
  
  if (status === "Pending" || status === "Overdue") {
    DOM.btnSimulateResponse.disabled = false;
  } else if (status === "Awaiting QA Review") {
    DOM.btnSimulateReview.disabled = false;
  } else if (status === "Awaiting Resolution") {
    DOM.btnSimulateResolve.disabled = false;
  }
}

function addLogEntry(time, text) {
  const entry = document.createElement("div");
  entry.className = "log-entry";
  entry.innerHTML = `
    <span class="log-time">${time}</span>
    <span class="log-text">${text}</span>
  `;
  DOM.simulatorLogEntries.appendChild(entry);
  DOM.simulatorLogEntries.scrollTop = DOM.simulatorLogEntries.scrollHeight;
}

// Run through steps
function handleSimulateResponse() {
  const query = state.queries.find(q => q.id === state.currentViewQueryId);
  if (!query) return;
  
  // Move status to Awaiting QA Review
  query.status = "Awaiting QA Review";
  
  // Complete Supplier Response step
  query.timeline[2].done = true;
  query.timeline[2].time = "13 Aug, 11:20 AM";
  query.timeline[3].time = "Awaiting review";
  
  // UI Updates
  updateStatusDisplay(query);
  updateSimulatorButtonStates(query.status);
  addLogEntry("11:20 AM", "Supplier uploaded allergen declaration and clicked submit.");
  syncAllData();
}

function handleSimulateReview() {
  const query = state.queries.find(q => q.id === state.currentViewQueryId);
  if (!query) return;
  
  // Move status to Awaiting Resolution
  query.status = "Awaiting Resolution";
  
  // Complete QA Review step
  query.timeline[3].done = true;
  query.timeline[3].time = "13 Aug, 11:45 AM";
  query.timeline[4].time = "Awaiting closure";
  
  // UI Updates
  updateStatusDisplay(query);
  updateSimulatorButtonStates(query.status);
  addLogEntry("11:45 AM", "Alex Carter audited the uploaded document. Quality match verified.");
  syncAllData();
}

function handleSimulateResolve() {
  const query = state.queries.find(q => q.id === state.currentViewQueryId);
  if (!query) return;
  
  // Move status to Resolved
  query.status = "Resolved";
  
  // Complete Resolve step
  query.timeline[4].done = true;
  query.timeline[4].time = "13 Aug, 12:00 PM";
  
  // UI Updates
  updateStatusDisplay(query);
  updateSimulatorButtonStates(query.status);
  addLogEntry("12:00 PM", "Query marked RESOLVED and closed.");
  
  // Re-calculate dashboard data
  syncAllData();
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  // Navigation Tabs Toggling
  DOM.navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-target");
      switchScreen(target);
    });
  });

  // Logo Click -> Dashboard
  document.querySelector(".logo-area").addEventListener("click", () => {
    switchScreen("dashboard");
  });

  // Raise Query Buttons Actions
  DOM.btnRaiseQueryTop.addEventListener("click", () => {
    switchScreen("raiseQuery");
  });

  DOM.btnRaiseQueryFromQueriesList.addEventListener("click", () => {
    switchScreen("raiseQuery");
  });
  
  DOM.btnBackToDashboard.addEventListener("click", () => {
    switchScreen("dashboard");
  });
  
  DOM.btnCancelQuery.addEventListener("click", (e) => {
    e.preventDefault();
    resetForm();
    switchScreen("dashboard");
  });
  
  DOM.btnBackToDashboardFromStatus.addEventListener("click", () => {
    switchScreen("dashboard");
  });

  // Form Field Validation triggers on input
  DOM.querySupplier.addEventListener("change", () => clearValidationError(DOM.querySupplier, "errSupplier"));
  DOM.queryCategory.addEventListener("change", () => clearValidationError(DOM.queryCategory, "errCategory"));
  DOM.expectedDate.addEventListener("change", () => clearValidationError(DOM.expectedDate, "errExpectedDate"));
  DOM.queryText.addEventListener("input", () => clearValidationError(DOM.queryText, "errQuestion"));

  // Form Submission
  DOM.queryForm.addEventListener("submit", handleFormSubmit);

  // File Upload Zone Interactivity
  const dropzone = DOM.dropzone;
  const fileInput = DOM.fileInput;
  
  dropzone.addEventListener("click", () => {
    fileInput.click();
  });
  
  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.style.borderColor = "var(--color-primary)";
    dropzone.style.backgroundColor = "var(--color-primary-light)";
  });
  
  dropzone.addEventListener("dragleave", () => {
    dropzone.style.borderColor = "var(--color-border)";
    dropzone.style.backgroundColor = "#fafaf9";
  });
  
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.style.borderColor = "var(--color-border)";
    dropzone.style.backgroundColor = "#fafaf9";
    
    if (e.dataTransfer.files.length > 0) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  });
  
  fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      handleFileSelected(fileInput.files[0]);
    }
  });

  DOM.btnRemoveFile.addEventListener("click", (e) => {
    e.stopPropagation(); // Avoid triggering dropzone click
    removeFileAttachment();
  });

  // Search & Filter Interactions: Dashboard
  DOM.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderSupplierTable();
  });
  
  DOM.statusFilter.addEventListener("change", (e) => {
    state.statusFilter = e.target.value;
    renderSupplierTable();
  });

  // Search & Filter Interactions: Queries List Page
  DOM.queriesSearchInput.addEventListener("input", (e) => {
    state.queriesSearchQuery = e.target.value;
    renderQueriesTable();
  });

  DOM.queriesCategoryFilter.addEventListener("change", (e) => {
    state.queriesCategoryFilter = e.target.value;
    renderQueriesTable();
  });

  DOM.queriesPriorityFilter.addEventListener("change", (e) => {
    state.queriesPriorityFilter = e.target.value;
    renderQueriesTable();
  });

  DOM.queriesStatusFilter.addEventListener("change", (e) => {
    state.queriesStatusFilter = e.target.value;
    renderQueriesTable();
  });

  // Drawer Panel Interactions
  DOM.btnCloseDrawer.addEventListener("click", closeSupplierDrawer);
  
  // Close drawer if backdrop clicked directly
  DOM.supplierSlideover.addEventListener("click", (e) => {
    if (e.target === DOM.supplierSlideover) {
      closeSupplierDrawer();
    }
  });

  DOM.btnDrawerRaiseQuery.addEventListener("click", () => {
    const selectedSupplier = state.currentDrawerSupplierName;
    closeSupplierDrawer();
    switchScreen("raiseQuery");
    if (selectedSupplier) {
      DOM.querySupplier.value = selectedSupplier;
    }
  });

  // Modal Dialog Actions
  DOM.btnViewQueryStatusFromModal.addEventListener("click", () => {
    // Hide modal overlay
    DOM.successModalOverlay.classList.remove("active");
    // Navigate to Timeline Screen
    viewQueryStatus(state.currentViewQueryId);
  });

  // Simulator actions click
  DOM.btnSimulateResponse.addEventListener("click", handleSimulateResponse);
  DOM.btnSimulateReview.addEventListener("click", handleSimulateReview);
  DOM.btnSimulateResolve.addEventListener("click", handleSimulateResolve);
  
  // Notification Toggles
  DOM.notificationBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    DOM.notificationDropdown.classList.toggle("active");
  });
  
  document.addEventListener("click", () => {
    DOM.notificationDropdown.classList.remove("active");
  });
  
  DOM.notificationDropdown.addEventListener("click", (e) => {
    e.stopPropagation(); // Click inside doesn't close dropdown
  });
  
  DOM.markAllRead.addEventListener("click", () => {
    document.querySelectorAll(".notification-item").forEach(item => {
      item.classList.remove("unread");
    });
    document.querySelectorAll(".notification-dot").forEach(dot => {
      dot.remove();
    });
    const badge = document.querySelector(".notification-badge");
    if (badge) badge.remove();
  });
}

// --- Upload Attachment Logic ---
function handleFileSelected(file) {
  state.selectedFile = file;
  DOM.previewFileName.textContent = file.name;
  
  // Hide prompt, show file preview card
  DOM.dropzone.querySelector(".upload-zone-content").classList.add("hidden");
  DOM.filePreview.classList.remove("hidden");
}

// Reset attachment zone
function removeFileAttachment() {
  state.selectedFile = null;
  DOM.fileInput.value = "";
  
  // Show prompt, hide file preview card
  DOM.dropzone.querySelector(".upload-zone-content").classList.remove("hidden");
  DOM.filePreview.classList.add("hidden");
}

// --- Form Validation & Submission ---
function showValidationError(element, errorId) {
  element.closest(".form-group").classList.add("has-error");
}

function clearValidationError(element, errorId) {
  element.closest(".form-group").classList.remove("has-error");
}

function handleFormSubmit(e) {
  e.preventDefault();
  
  let isValid = true;
  
  // Validate Supplier
  if (!DOM.querySupplier.value) {
    showValidationError(DOM.querySupplier, "errSupplier");
    isValid = false;
  } else {
    clearValidationError(DOM.querySupplier, "errSupplier");
  }
  
  // Validate Category
  if (!DOM.queryCategory.value) {
    showValidationError(DOM.queryCategory, "errCategory");
    isValid = false;
  } else {
    clearValidationError(DOM.queryCategory, "errCategory");
  }
  
  // Validate Expected Date (Must be future, i.e. >= Aug 13, 2026)
  const dateVal = DOM.expectedDate.value;
  if (!dateVal) {
    showValidationError(DOM.expectedDate, "errExpectedDate");
    isValid = false;
  } else {
    const selectedDate = new Date(dateVal);
    const minDate = new Date("2026-08-13");
    if (selectedDate < minDate) {
      showValidationError(DOM.expectedDate, "errExpectedDate");
      isValid = false;
    } else {
      clearValidationError(DOM.expectedDate, "errExpectedDate");
    }
  }
  
  // Validate Question text
  if (!DOM.queryText.value.trim()) {
    showValidationError(DOM.queryText, "errQuestion");
    isValid = false;
  } else {
    clearValidationError(DOM.queryText, "errQuestion");
  }
  
  if (!isValid) return;
  
  // Process submission if all validations pass
  // Determine next Query ID in sequence
  // If we have SQ-1023, next is SQ-1024. If we have others, auto-increment
  const currentIds = state.queries.map(q => parseInt(q.id.split('-')[1]));
  const nextIdNum = Math.max(...currentIds, 1023) + 1;
  const newQueryId = `SQ-${nextIdNum}`;
  
  const priorityInput = document.querySelector('input[name="queryPriority"]:checked');
  const priorityVal = priorityInput ? priorityInput.value : "Medium";
  
  // Create new query record
  const newQuery = {
    id: newQueryId,
    supplierName: DOM.querySupplier.value,
    category: DOM.queryCategory.value,
    priority: priorityVal,
    question: DOM.queryText.value,
    expectedDate: DOM.expectedDate.value,
    createdDate: "2026-08-13", // Today's simulated date
    status: "Pending",
    assignedTo: "QA Team",
    attachment: state.selectedFile ? state.selectedFile.name : null,
    timeline: [
      { name: "Query Created", time: "13 Aug 2026, 10:15 AM", done: true },
      { name: "Sent to Supplier", time: "13 Aug 2026, 10:16 AM", done: true },
      { name: "Supplier Response", time: "Awaiting response", done: false },
      { name: "QA Review", time: "Not started", done: false },
      { name: "Resolved", time: "Not completed", done: false }
    ]
  };
  
  // Insert query into state
  state.queries.push(newQuery);
  state.currentViewQueryId = newQueryId;
  
  // Refresh and Synchronize all components
  syncAllData();
  
  // Trigger modal overlay confirmation popup
  DOM.successQueryIdText.textContent = newQueryId;
  DOM.successModalOverlay.classList.add("active");
  
  // Reset Form
  resetForm();
}

function resetForm() {
  DOM.queryForm.reset();
  removeFileAttachment();
  
  // Remove error border highlights
  clearValidationError(DOM.querySupplier, "errSupplier");
  clearValidationError(DOM.queryCategory, "errCategory");
  clearValidationError(DOM.expectedDate, "errExpectedDate");
  clearValidationError(DOM.queryText, "errQuestion");
  
  // Select default priority radio (Medium)
  const defaultRadio = document.querySelector('input[name="queryPriority"][value="Medium"]');
  if (defaultRadio) defaultRadio.checked = true;
  
  // Restore default expected date (7 days from 13 Aug 2026)
  DOM.expectedDate.value = "2026-08-20";
}

// --- Date Formatter helper ---
// Formats standard Date Object to string like "20 Aug 2026"
function formatDate(dateObj) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = months[dateObj.getMonth()];
  const year = dateObj.getFullYear();
  return `${day} ${month} ${year}`;
}
