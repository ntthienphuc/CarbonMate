// CarbonMate Prepopulated Demo Data for Frogsleap Foundation
// Provides realistic community solar household data and monthly MRV log records

const BASELINE_FACTORS = {
  diesel: { name: "Diesel Generator", factor: 0.85, unit: "kg CO₂/kWh" },
  kerosene: { name: "Kerosene Lamps", factor: 0.90, unit: "kg CO₂/kWh eq" },
  grid: { name: "High-Carbon Grid", factor: 0.72, unit: "kg CO₂/kWh" },
  biomass: { name: "Biomass / Wood Stoves", factor: 1.20, unit: "kg CO₂/kWh eq" }
};

// High-quality illustrative photo links representing actual community solar installations
const MOCK_PHOTOS = {
  home1: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80", // Home solar
  pump: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&w=600&q=80",  // Farm pump
  pond: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80",  // Shrimp ponds
  retail: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=600&q=80" // Retail shop
};

const DEMO_HOUSEHOLDS = [
  {
    id: "hh-01",
    ownerName: "Nguyễn Văn Hùng",
    region: "Duyên Hải, Trà Vinh",
    lat: 9.6548,
    lng: 106.3982,
    capacity: 3.2, // kWp
    batteryCapacity: 7.2, // kWh
    batteryType: "Lithium-ion",
    purpose: "Shrimp Pond Aeration",
    baselineSource: "diesel",
    installationDate: "2025-06-10",
    photoUrl: MOCK_PHOTOS.pond,
    status: "Active"
  },
  {
    id: "hh-02",
    ownerName: "Thạch Thị Mai",
    region: "Trà Cú, Trà Vinh",
    lat: 9.7214,
    lng: 106.2145,
    capacity: 1.5,
    batteryCapacity: 2.4,
    batteryType: "Lead-acid",
    purpose: "Home Lighting",
    baselineSource: "kerosene",
    installationDate: "2025-08-14",
    photoUrl: MOCK_PHOTOS.home1,
    status: "Active"
  },
  {
    id: "hh-03",
    ownerName: "Lê Văn Tám",
    region: "Trần Đề, Sóc Trăng",
    lat: 9.4751,
    lng: 106.1843,
    capacity: 4.5,
    batteryCapacity: 9.6,
    batteryType: "Lithium-ion",
    purpose: "Shrimp Pond Aeration",
    baselineSource: "diesel",
    installationDate: "2025-09-02",
    photoUrl: MOCK_PHOTOS.pond,
    status: "Active"
  },
  {
    id: "hh-04",
    ownerName: "H'Năng Êban",
    region: "Cư M'gar, Đắk Lắk",
    lat: 12.8251,
    lng: 108.0645,
    capacity: 2.2,
    batteryCapacity: 4.8,
    batteryType: "Lithium-ion",
    purpose: "Agricultural Pump",
    baselineSource: "diesel",
    installationDate: "2025-10-10",
    photoUrl: MOCK_PHOTOS.pump,
    status: "Active"
  },
  {
    id: "hh-05",
    ownerName: "Trần Văn Cường",
    region: "Thạnh Phú, Bến Tre",
    lat: 9.9482,
    lng: 106.5124,
    capacity: 1.2,
    batteryCapacity: 2.4,
    batteryType: "Lead-acid",
    purpose: "Retail Shop",
    baselineSource: "grid",
    installationDate: "2025-11-01",
    photoUrl: MOCK_PHOTOS.retail,
    status: "Degraded"
  },
  {
    id: "hh-06",
    ownerName: "Y Phiang Niê",
    region: "Buôn Đôn, Đắk Lắk",
    lat: 12.8834,
    lng: 107.8214,
    capacity: 0.8,
    batteryCapacity: 1.2,
    batteryType: "Lead-acid",
    purpose: "Home Lighting",
    baselineSource: "biomass",
    installationDate: "2025-11-20",
    photoUrl: MOCK_PHOTOS.home1,
    status: "Active"
  },
  {
    id: "hh-07",
    ownerName: "Lâm Sơn",
    region: "Vĩnh Châu, Sóc Trăng",
    lat: 9.3142,
    lng: 105.9874,
    capacity: 5.0,
    batteryCapacity: 12.0,
    batteryType: "Lithium-ion",
    purpose: "Shrimp Pond Aeration",
    baselineSource: "diesel",
    installationDate: "2025-12-05",
    photoUrl: MOCK_PHOTOS.pond,
    status: "Offline"
  },
  {
    id: "hh-08",
    ownerName: "Nguyễn Thị Hoa",
    region: "Cầu Ngang, Trà Vinh",
    lat: 9.7924,
    lng: 106.3521,
    capacity: 1.8,
    batteryCapacity: 3.6,
    batteryType: "Lithium-ion",
    purpose: "Retail Shop",
    baselineSource: "grid",
    installationDate: "2025-12-15",
    photoUrl: MOCK_PHOTOS.retail,
    status: "Active"
  }
];

// Historical Performance Logs for generating dashboard trends (past 5 months)
const DEMO_MRV_LOGS = [
  // Nguyễn Văn Hùng (hh-01) - 3.2 kWp, Baseline: diesel (0.85 kg/kWh)
  { id: "log-101", householdId: "hh-01", month: "2026-01", energyGenerated: 380, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-7721", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-102", householdId: "hh-01", month: "2026-02", energyGenerated: 410, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-7721", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-103", householdId: "hh-01", month: "2026-03", energyGenerated: 450, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-7721", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-104", householdId: "hh-01", month: "2026-04", energyGenerated: 420, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-7721", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-105", householdId: "hh-01", month: "2026-05", energyGenerated: 390, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-7721", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-06-02" },

  // Thạch Thị Mai (hh-02) - 1.5 kWp, Baseline: kerosene (0.90 kg/kWh eq)
  { id: "log-201", householdId: "hh-02", month: "2026-01", energyGenerated: 160, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-1142", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-202", householdId: "hh-02", month: "2026-02", energyGenerated: 175, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-1142", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-203", householdId: "hh-02", month: "2026-03", energyGenerated: 190, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-1142", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-204", householdId: "hh-02", month: "2026-04", energyGenerated: 180, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-1142", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-205", householdId: "hh-02", month: "2026-05", energyGenerated: 170, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-1142", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-06-02" },

  // Lê Văn Tám (hh-03) - 4.5 kWp, Baseline: diesel (0.85 kg/kWh)
  { id: "log-301", householdId: "hh-03", month: "2026-01", energyGenerated: 540, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-9021", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-302", householdId: "hh-03", month: "2026-02", energyGenerated: 580, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-9021", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-303", householdId: "hh-03", month: "2026-03", energyGenerated: 620, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-9021", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-304", householdId: "hh-03", month: "2026-04", energyGenerated: 600, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-9021", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-305", householdId: "hh-03", month: "2026-05", energyGenerated: 570, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-9021", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-06-02" },

  // H'Năng Êban (hh-04) - 2.2 kWp, Baseline: diesel (0.85 kg/kWh)
  { id: "log-401", householdId: "hh-04", month: "2026-01", energyGenerated: 250, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-4410", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-402", householdId: "hh-04", month: "2026-02", energyGenerated: 270, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-4410", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-403", householdId: "hh-04", month: "2026-03", energyGenerated: 290, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-4410", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-404", householdId: "hh-04", month: "2026-04", energyGenerated: 280, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-4410", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-405", householdId: "hh-04", month: "2026-05", energyGenerated: 260, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Verified Device Log #SM-4410", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-06-02" },

  // Trần Văn Cường (hh-05) - 1.2 kWp, Baseline: grid (0.72 kg/kWh)
  { id: "log-501", householdId: "hh-05", month: "2026-01", energyGenerated: 140, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Monthly Utility Bill #VN-A88", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-502", householdId: "hh-05", month: "2026-02", energyGenerated: 150, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Monthly Utility Bill #VN-A89", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-503", householdId: "hh-05", month: "2026-03", energyGenerated: 160, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Monthly Utility Bill #VN-A90", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-504", householdId: "hh-05", month: "2026-04", energyGenerated: 120, operationStatus: "Degraded", evidenceType: "Utility Bill Scan", evidenceUrl: "Monthly Utility Bill #VN-A91", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-505", householdId: "hh-05", month: "2026-05", energyGenerated: 90, operationStatus: "Degraded", evidenceType: "Utility Bill Scan", evidenceUrl: "Monthly Utility Bill #VN-A92", verificationStatus: "Pending", verifiedBy: "", verificationDate: "" },

  // Y Phiang Niê (hh-06) - 0.8 kWp, Baseline: biomass (1.20 kg/kWh eq)
  { id: "log-601", householdId: "hh-06", month: "2026-01", energyGenerated: 80, operationStatus: "Active", evidenceType: "Physical Inspection Photo", evidenceUrl: "Site Visit Log #SV-006", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-602", householdId: "hh-06", month: "2026-02", energyGenerated: 85, operationStatus: "Active", evidenceType: "Physical Inspection Photo", evidenceUrl: "Site Visit Log #SV-006", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-603", householdId: "hh-06", month: "2026-03", energyGenerated: 90, operationStatus: "Active", evidenceType: "Physical Inspection Photo", evidenceUrl: "Site Visit Log #SV-006", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-604", householdId: "hh-06", month: "2026-04", energyGenerated: 88, operationStatus: "Active", evidenceType: "Physical Inspection Photo", evidenceUrl: "Site Visit Log #SV-006", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-605", householdId: "hh-06", month: "2026-05", energyGenerated: 82, operationStatus: "Active", evidenceType: "Physical Inspection Photo", evidenceUrl: "Site Visit Log #SV-006", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-06-02" },

  // Lâm Sơn (hh-07) - 5.0 kWp, Baseline: diesel (0.85 kg/kWh)
  { id: "log-701", householdId: "hh-07", month: "2026-01", energyGenerated: 580, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Device Log #SM-5501", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-702", householdId: "hh-07", month: "2026-02", energyGenerated: 610, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Device Log #SM-5501", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-703", householdId: "hh-07", month: "2026-03", energyGenerated: 630, operationStatus: "Active", evidenceType: "Smart Meter Report", evidenceUrl: "Device Log #SM-5501", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-704", householdId: "hh-07", month: "2026-04", energyGenerated: 0, operationStatus: "Offline", evidenceType: "Smart Meter Report", evidenceUrl: "No Data Received (System Inactive)", verificationStatus: "Flagged", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-705", householdId: "hh-07", month: "2026-05", energyGenerated: 0, operationStatus: "Offline", evidenceType: "Physical Inspection Photo", evidenceUrl: "Inverter Faulty - Pending Repair", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-06-02" },

  // Nguyễn Thị Hoa (hh-08) - 1.8 kWp, Baseline: grid (0.72 kg/kWh)
  { id: "log-801", householdId: "hh-08", month: "2026-01", energyGenerated: 210, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Utility Bill #VN-H21", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-02-02" },
  { id: "log-802", householdId: "hh-08", month: "2026-02", energyGenerated: 220, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Utility Bill #VN-H22", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-03-03" },
  { id: "log-803", householdId: "hh-08", month: "2026-03", energyGenerated: 240, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Utility Bill #VN-H23", verificationStatus: "Verified", verifiedBy: "Lê Minh Tuấn", verificationDate: "2026-04-02" },
  { id: "log-804", householdId: "hh-08", month: "2026-04", energyGenerated: 230, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Utility Bill #VN-H24", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-05-02" },
  { id: "log-805", householdId: "hh-08", month: "2026-05", energyGenerated: 215, operationStatus: "Active", evidenceType: "Utility Bill Scan", evidenceUrl: "Utility Bill #VN-H25", verificationStatus: "Verified", verifiedBy: "Nguyễn Hoàng", verificationDate: "2026-06-02" }
];
