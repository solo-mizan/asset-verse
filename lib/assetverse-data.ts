export type AssetStatus =
  | "Available"
  | "Assigned"
  | "Requested"
  | "Returned"
  | "Consumed"
  | "Maintenance";

export type RequestStatus =
  | "Pending review"
  | "Approved"
  | "Procurement"
  | "Ready to assign"
  | "Return scheduled";

export type Priority = "Low" | "Medium" | "High" | "Critical";
export type RiskLevel = "Low" | "Moderate" | "High";

export type AssetRecord = {
  id: string;
  tag: string;
  name: string;
  category: string;
  company: string;
  department: string;
  assignee: string;
  status: AssetStatus;
  location: string;
  purchaseDate: string;
  warrantyEnd: string;
  value: number;
  healthScore: number;
  utilization: number;
  returnType: "Returnable" | "Consumable";
  riskLevel: RiskLevel;
};

export type RequestRecord = {
  id: string;
  employee: string;
  department: string;
  assetType: string;
  reason: string;
  priority: Priority;
  requestedAt: string;
  status: RequestStatus;
  suggestedAsset: string;
  decisionEta: string;
};

export type EmployeeRecord = {
  id: string;
  name: string;
  role: string;
  department: string;
  company: string;
  location: string;
  status: "Active" | "Remote" | "On leave";
  assetsAssigned: number;
  utilization: number;
  accountabilityScore: number;
  email: string;
};

export type AuditRecord = {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  severity: "Info" | "Attention" | "High";
};

export const companies = [
  "AssetVerse Holdings",
  "Northwind BPO",
  "BluePeak Logistics",
  "Lattice HR Services",
  "Apex Retail Labs",
];

export const dashboardMetrics = [
  {
    label: "Tracked assets",
    value: "1,284",
    delta: "+8.4%",
    detail: "Across 5 companies and 14 departments",
  },
  {
    label: "Open requests",
    value: "37",
    delta: "-12%",
    detail: "Most are standard onboarding requests",
  },
  {
    label: "Return compliance",
    value: "96.2%",
    delta: "+4.1%",
    detail: "Improved after automatic reminders",
  },
  {
    label: "Forecast confidence",
    value: "91%",
    delta: "+6 pts",
    detail: "Demand model is stable for laptops and chairs",
  },
];

export const assetPortfolio: AssetRecord[] = [
  {
    id: "A-101",
    tag: "ASV-LTP-101",
    name: "MacBook Pro 14",
    category: "Laptop",
    company: "AssetVerse Holdings",
    department: "Engineering",
    assignee: "Rafiul Islam",
    status: "Assigned",
    location: "Dhaka HQ",
    purchaseDate: "2025-01-12",
    warrantyEnd: "2028-01-12",
    value: 2450,
    healthScore: 92,
    utilization: 86,
    returnType: "Returnable",
    riskLevel: "Low",
  },
  {
    id: "A-102",
    tag: "ASV-LTP-102",
    name: "Dell Latitude 7440",
    category: "Laptop",
    company: "Northwind BPO",
    department: "Operations",
    assignee: "Asset Pool",
    status: "Available",
    location: "Rajshahi Branch",
    purchaseDate: "2025-02-18",
    warrantyEnd: "2028-02-18",
    value: 1280,
    healthScore: 88,
    utilization: 58,
    returnType: "Returnable",
    riskLevel: "Low",
  },
  {
    id: "A-103",
    tag: "ASV-KBD-103",
    name: "Logitech MX Keys",
    category: "Keyboard",
    company: "Lattice HR Services",
    department: "Design",
    assignee: "Nafisa Rahman",
    status: "Requested",
    location: "Remote",
    purchaseDate: "2025-05-04",
    warrantyEnd: "2027-05-04",
    value: 110,
    healthScore: 97,
    utilization: 74,
    returnType: "Consumable",
    riskLevel: "Moderate",
  },
  {
    id: "A-104",
    tag: "ASV-CHR-104",
    name: "Herman Miller Aeron",
    category: "Chair",
    company: "AssetVerse Holdings",
    department: "Management",
    assignee: "Mahin Reza",
    status: "Assigned",
    location: "Dhaka HQ",
    purchaseDate: "2024-09-20",
    warrantyEnd: "2030-09-20",
    value: 980,
    healthScore: 80,
    utilization: 43,
    returnType: "Returnable",
    riskLevel: "Low",
  },
  {
    id: "A-105",
    tag: "ASV-TAB-105",
    name: "iPad Air Demo Unit",
    category: "Tablet",
    company: "BluePeak Logistics",
    department: "HR",
    assignee: "Training Team",
    status: "Returned",
    location: "Asset Hub",
    purchaseDate: "2024-12-11",
    warrantyEnd: "2026-12-11",
    value: 720,
    healthScore: 90,
    utilization: 61,
    returnType: "Returnable",
    riskLevel: "Low",
  },
  {
    id: "A-106",
    tag: "ASV-HST-106",
    name: "Sony WH-1000XM5",
    category: "Headset",
    company: "Apex Retail Labs",
    department: "Marketing",
    assignee: "Marketing Studio",
    status: "Consumed",
    location: "Dhaka HQ",
    purchaseDate: "2024-07-09",
    warrantyEnd: "2026-07-09",
    value: 340,
    healthScore: 34,
    utilization: 82,
    returnType: "Consumable",
    riskLevel: "High",
  },
  {
    id: "A-107",
    tag: "ASV-MON-107",
    name: "LG UltraFine 27",
    category: "Monitor",
    company: "AssetVerse Holdings",
    department: "Engineering",
    assignee: "Tasnim Noor",
    status: "Assigned",
    location: "Dhaka HQ",
    purchaseDate: "2025-03-14",
    warrantyEnd: "2028-03-14",
    value: 410,
    healthScore: 89,
    utilization: 79,
    returnType: "Returnable",
    riskLevel: "Low",
  },
  {
    id: "A-108",
    tag: "ASV-PHN-108",
    name: "Google Pixel 8",
    category: "Mobile",
    company: "Northwind BPO",
    department: "Field Ops",
    assignee: "Jahid Hasan",
    status: "Maintenance",
    location: "Khulna Satellite Office",
    purchaseDate: "2024-11-22",
    warrantyEnd: "2026-11-22",
    value: 690,
    healthScore: 57,
    utilization: 69,
    returnType: "Returnable",
    riskLevel: "High",
  },
  {
    id: "A-109",
    tag: "ASV-DSK-109",
    name: "Dell OptiPlex 7420",
    category: "Desktop",
    company: "BluePeak Logistics",
    department: "Finance",
    assignee: "Sabrina Akter",
    status: "Assigned",
    location: "Rajshahi Branch",
    purchaseDate: "2024-06-18",
    warrantyEnd: "2027-06-18",
    value: 1180,
    healthScore: 77,
    utilization: 72,
    returnType: "Returnable",
    riskLevel: "Moderate",
  },
  {
    id: "A-110",
    tag: "ASV-CHR-110",
    name: "ErgoFit Work Chair",
    category: "Chair",
    company: "Lattice HR Services",
    department: "People Ops",
    assignee: "Asset Pool",
    status: "Available",
    location: "Dhaka HQ",
    purchaseDate: "2025-04-28",
    warrantyEnd: "2028-04-28",
    value: 240,
    healthScore: 94,
    utilization: 48,
    returnType: "Returnable",
    riskLevel: "Low",
  },
  {
    id: "A-111",
    tag: "ASV-DOC-111",
    name: "Canon Document Scanner",
    category: "Scanner",
    company: "Apex Retail Labs",
    department: "Operations",
    assignee: "Asset Pool",
    status: "Available",
    location: "Dhaka HQ",
    purchaseDate: "2025-02-02",
    warrantyEnd: "2027-02-02",
    value: 520,
    healthScore: 91,
    utilization: 39,
    returnType: "Returnable",
    riskLevel: "Low",
  },
  {
    id: "A-112",
    tag: "ASV-LTP-112",
    name: "HP EliteBook 840",
    category: "Laptop",
    company: "BluePeak Logistics",
    department: "Operations",
    assignee: "Onboarding Batch",
    status: "Requested",
    location: "Dhaka HQ",
    purchaseDate: "2025-01-30",
    warrantyEnd: "2028-01-30",
    value: 1360,
    healthScore: 87,
    utilization: 76,
    returnType: "Returnable",
    riskLevel: "Moderate",
  },
];

export const requestsQueue: RequestRecord[] = [
  {
    id: "REQ-2301",
    employee: "Nafisa Rahman",
    department: "Design",
    assetType: "Keyboard",
    reason: "Permanent workstation setup for product design",
    priority: "Medium",
    requestedAt: "2026-04-18",
    status: "Pending review",
    suggestedAsset: "Logitech MX Keys",
    decisionEta: "2h 15m",
  },
  {
    id: "REQ-2302",
    employee: "Ratul Karim",
    department: "Engineering",
    assetType: "Laptop",
    reason: "New backend engineer joining next sprint",
    priority: "High",
    requestedAt: "2026-04-18",
    status: "Approved",
    suggestedAsset: "Dell Latitude 7440",
    decisionEta: "Completed",
  },
  {
    id: "REQ-2303",
    employee: "Sadia Islam",
    department: "HR",
    assetType: "Tablet",
    reason: "Training session asset pool needs replenishment",
    priority: "Medium",
    requestedAt: "2026-04-17",
    status: "Ready to assign",
    suggestedAsset: "iPad Air Demo Unit",
    decisionEta: "Ready today",
  },
  {
    id: "REQ-2304",
    employee: "Mahmud Hossain",
    department: "Operations",
    assetType: "Headset",
    reason: "Remote support calls require noise cancellation",
    priority: "High",
    requestedAt: "2026-04-17",
    status: "Procurement",
    suggestedAsset: "New headset batch",
    decisionEta: "3 days",
  },
  {
    id: "REQ-2305",
    employee: "Tasnim Noor",
    department: "Engineering",
    assetType: "Monitor",
    reason: "Dual-screen request for QA dashboard testing",
    priority: "Low",
    requestedAt: "2026-04-16",
    status: "Approved",
    suggestedAsset: "LG UltraFine 27",
    decisionEta: "Completed",
  },
  {
    id: "REQ-2306",
    employee: "Jahid Hasan",
    department: "Field Ops",
    assetType: "Mobile",
    reason: "Current device sent to maintenance",
    priority: "Critical",
    requestedAt: "2026-04-19",
    status: "Pending review",
    suggestedAsset: "Temporary device loan",
    decisionEta: "55m",
  },
  {
    id: "REQ-2307",
    employee: "Faria Mim",
    department: "People Ops",
    assetType: "Chair",
    reason: "Return schedule for hybrid seat rotation",
    priority: "Low",
    requestedAt: "2026-04-15",
    status: "Return scheduled",
    suggestedAsset: "ErgoFit Work Chair",
    decisionEta: "Tomorrow morning",
  },
];

export const employees: EmployeeRecord[] = [
  {
    id: "EMP-101",
    name: "Rafiul Islam",
    role: "Senior Software Engineer",
    department: "Engineering",
    company: "AssetVerse Holdings",
    location: "Dhaka HQ",
    status: "Active",
    assetsAssigned: 3,
    utilization: 87,
    accountabilityScore: 98,
    email: "rafiul@assetverse.io",
  },
  {
    id: "EMP-102",
    name: "Nafisa Rahman",
    role: "Product Designer",
    department: "Design",
    company: "Lattice HR Services",
    location: "Remote",
    status: "Remote",
    assetsAssigned: 2,
    utilization: 81,
    accountabilityScore: 94,
    email: "nafisa@assetverse.io",
  },
  {
    id: "EMP-103",
    name: "Mahin Reza",
    role: "Operations Manager",
    department: "Management",
    company: "AssetVerse Holdings",
    location: "Dhaka HQ",
    status: "Active",
    assetsAssigned: 4,
    utilization: 66,
    accountabilityScore: 91,
    email: "mahin@assetverse.io",
  },
  {
    id: "EMP-104",
    name: "Tasnim Noor",
    role: "QA Engineer",
    department: "Engineering",
    company: "AssetVerse Holdings",
    location: "Dhaka HQ",
    status: "Active",
    assetsAssigned: 2,
    utilization: 76,
    accountabilityScore: 96,
    email: "tasnim@assetverse.io",
  },
  {
    id: "EMP-105",
    name: "Jahid Hasan",
    role: "Field Operations Associate",
    department: "Field Ops",
    company: "Northwind BPO",
    location: "Khulna Satellite Office",
    status: "Active",
    assetsAssigned: 2,
    utilization: 72,
    accountabilityScore: 82,
    email: "jahid@assetverse.io",
  },
  {
    id: "EMP-106",
    name: "Sabrina Akter",
    role: "Finance Executive",
    department: "Finance",
    company: "BluePeak Logistics",
    location: "Rajshahi Branch",
    status: "Active",
    assetsAssigned: 2,
    utilization: 69,
    accountabilityScore: 89,
    email: "sabrina@assetverse.io",
  },
  {
    id: "EMP-107",
    name: "Sadia Islam",
    role: "Training Coordinator",
    department: "HR",
    company: "BluePeak Logistics",
    location: "Dhaka HQ",
    status: "Remote",
    assetsAssigned: 3,
    utilization: 74,
    accountabilityScore: 92,
    email: "sadia@assetverse.io",
  },
  {
    id: "EMP-108",
    name: "Faria Mim",
    role: "People Operations Executive",
    department: "People Ops",
    company: "Lattice HR Services",
    location: "Dhaka HQ",
    status: "On leave",
    assetsAssigned: 1,
    utilization: 31,
    accountabilityScore: 95,
    email: "faria@assetverse.io",
  },
];

export const auditTrail: AuditRecord[] = [
  {
    id: "AUD-1101",
    actor: "HR Automation",
    action: "Flagged delayed return cluster",
    target: "Training Team pool",
    time: "12 minutes ago",
    severity: "Attention",
  },
  {
    id: "AUD-1102",
    actor: "Nour Noby",
    action: "Approved laptop allocation",
    target: "REQ-2302",
    time: "24 minutes ago",
    severity: "Info",
  },
  {
    id: "AUD-1103",
    actor: "System",
    action: "Detected abnormal headset wear rate",
    target: "ASV-HST-106",
    time: "48 minutes ago",
    severity: "High",
  },
  {
    id: "AUD-1104",
    actor: "Asset Desk",
    action: "Returned tablet verified and sanitized",
    target: "ASV-TAB-105",
    time: "1 hour ago",
    severity: "Info",
  },
];

export const forecastSeries = [
  { month: "Jan", demand: 54, baseline: 42 },
  { month: "Feb", demand: 61, baseline: 45 },
  { month: "Mar", demand: 58, baseline: 44 },
  { month: "Apr", demand: 72, baseline: 48 },
  { month: "May", demand: 79, baseline: 53 },
  { month: "Jun", demand: 89, baseline: 56 },
];

export const departmentUtilization = [
  { department: "Engineering", utilization: 88, assigned: 142 },
  { department: "Operations", utilization: 74, assigned: 118 },
  { department: "HR", utilization: 67, assigned: 49 },
  { department: "Marketing", utilization: 81, assigned: 56 },
  { department: "Finance", utilization: 63, assigned: 44 },
];

export const anomalyAlerts = [
  {
    title: "Late return cluster",
    score: 84,
    note: "Training tablets are being returned late for the third week in a row.",
  },
  {
    title: "Duplicate laptop requests",
    score: 61,
    note: "Onboarding manager and department lead submitted the same request flow.",
  },
  {
    title: "Location mismatch",
    score: 43,
    note: "One field-ops mobile device has not synced location metadata in 5 days.",
  },
];

export const allocationRecommendations = [
  {
    title: "Move 4 laptops from Operations to Engineering",
    impact: "Covers the next hiring wave without emergency procurement.",
  },
  {
    title: "Reissue 2 returned tablets after maintenance",
    impact: "Cuts idle inventory and supports the HR training calendar.",
  },
  {
    title: "Replace aging headset stock in Marketing",
    impact: "Reduces support tickets and call-quality complaints.",
  },
];

export const settingsSections = [
  {
    title: "Role and access control",
    items: [
      "HR manager approval permission matrix",
      "Department-based inventory visibility",
      "Employee self-service request limits",
    ],
  },
  {
    title: "AI and alerting rules",
    items: [
      "Forecast retraining cadence",
      "Anomaly score threshold for escalation",
      "Return reminder schedule and SLA policy",
    ],
  },
  {
    title: "Data and deployment",
    items: [
      "MongoDB connection and audit retention policy",
      "JWT session duration and refresh behavior",
      "Vercel deployment with environment segregation",
    ],
  },
];

export const systemHealth = [
  { label: "API availability", value: "99.97%", note: "Last 30 days" },
  { label: "Average approval time", value: "4.2h", note: "Standard asset class" },
  { label: "Prediction freshness", value: "6h", note: "Last model update" },
];

export const architectureLayers = [
  {
    title: "Presentation layer",
    stack: "Next.js, React, Tailwind CSS",
    detail:
      "Role-based dashboards, inventory views, request workflows, analytics, and settings are rendered in the frontend with route-based separation.",
  },
  {
    title: "Application layer",
    stack: "Node.js runtime, REST-style APIs, business services",
    detail:
      "Handles authentication, role checks, asset lifecycle logic, approvals, return scheduling, alerts, and audit trail generation.",
  },
  {
    title: "Data layer",
    stack: "MongoDB collections",
    detail:
      "Stores users, assets, requests, assignments, returns, model outputs, and activity history in flexible document structures.",
  },
  {
    title: "AI service layer",
    stack: "Python, Pandas, scikit-learn",
    detail:
      "Processes historical request data, prepares features, predicts demand, and flags unusual behavior for review dashboards.",
  },
];

export const securityControls = [
  {
    title: "JWT authentication",
    detail:
      "Users sign in and receive a token that carries role information for secure route and API access.",
  },
  {
    title: "Role-based access control",
    detail:
      "HR managers can approve and reassign assets, while employees are limited to request and return actions.",
  },
  {
    title: "Audit logging",
    detail:
      "Every request decision, assignment, return, and AI alert is recorded with actor, timestamp, and severity.",
  },
  {
    title: "Input validation",
    detail:
      "Asset tags, request payloads, and role transitions are validated before updates are written to the database.",
  },
];

export const aiModelDetails = [
  {
    title: "Input features",
    items: [
      "Historical request volume by asset category",
      "Department and branch-level demand trends",
      "Employee onboarding and return frequency",
      "Asset health and utilization patterns",
    ],
  },
  {
    title: "Candidate models",
    items: [
      "Linear regression for short-term demand forecasting",
      "Random forest classification for anomaly scoring",
      "Rule-assisted recommendation layer for allocation actions",
    ],
  },
  {
    title: "Outputs",
    items: [
      "Forecast demand per category and period",
      "Risk scores for suspicious or delayed asset behavior",
      "Allocation suggestions to reduce idle stock and urgent purchasing",
    ],
  },
  {
    title: "Current limitations",
    items: [
      "Training data may initially be simulated or limited",
      "Forecast accuracy depends on consistent historical records",
      "AI suggestions support human decisions rather than replacing them",
    ],
  },
];

export const deploymentFlow = [
  "Frontend deployed on Vercel for fast delivery and simple preview environments",
  "Backend API can run on Render or AWS with environment-based configuration",
  "MongoDB Atlas stores tenant, asset, request, and audit collections",
  "Python analytics service can run as a scheduled worker or internal microservice",
];

export const defenseQa = [
  {
    question: "Why did you choose an AI-based approach instead of a normal inventory system?",
    answer:
      "A traditional inventory system records asset data, but our objective is to support decisions. AI helps forecast future demand, detect unusual usage patterns, and recommend better allocation before shortages or losses happen.",
  },
  {
    question: "What is the novelty of your project?",
    answer:
      "The novelty is the integration of operational asset management with decision-support analytics in one platform. Most basic tools only track assets, while our system combines lifecycle management, role-based workflows, and AI insights.",
  },
  {
    question: "What data does the model need?",
    answer:
      "The model needs request history, assignment and return records, department demand trends, asset category counts, and utilization patterns. These can start with simulated data and improve with real organizational data over time.",
  },
  {
    question: "How do you handle security and privacy?",
    answer:
      "We use JWT authentication, role-based authorization, audit logs, and validation at the API layer. In a real deployment, employee data should be minimized or anonymized where possible and stored under organization-specific access controls.",
  },
  {
    question: "Why did you choose MongoDB?",
    answer:
      "MongoDB is a good fit because asset and request records can vary across companies and categories. Its document model gives flexibility for storing lifecycle history, nested metadata, AI outputs, and audit records without rigid schema migration overhead.",
  },
  {
    question: "What are the limitations of your current AI model?",
    answer:
      "The main limitation is data quality and volume. If historical records are sparse or simulated, prediction confidence is lower. That is why we treat the AI layer as decision support and always keep human approval in the loop.",
  },
  {
    question: "How is the system scalable?",
    answer:
      "The architecture is layered, so the frontend, backend, database, and AI service can scale independently. That means we can optimize rendering, API throughput, database indexing, and model execution separately as usage grows.",
  },
  {
    question: "How would you evaluate the success of this project?",
    answer:
      "We would measure approval time, tracking accuracy, return compliance, reduced manual effort, and the precision of demand predictions. These metrics map directly to the objectives from the proposal.",
  },
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
