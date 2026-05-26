/* ===================================================
   TowerAI – Application JavaScript
   Telecom Tower SR Automation Platform
   =================================================== */

'use strict';

// ===================================================
// MOCK DATA
// ===================================================
const MOCK_EMAILS = [
  {
    id: 'E001',
    from: 'noc-infra@jio.com',
    sender: 'Jio NOC Team',
    operator: 'Jio',
    subject: '[SR] New Site SP Request – MH-MUM-0234 | Malad West',
    time: '2026-05-26 09:14',
    priority: 'high',
    unread: true,
    body: `Dear Tower Co Team,

We request creation of a new Service Plan (SP) for the following site:

Site ID        : MH-MUM-0234
Tower Code     : JIO-MUM-GF-2234
Circle         : Maharashtra – Mumbai
Site Type      : Ground Mounted Tower (GMT)
Tower Height   : 42 meters
Tenant Count   : 1 (Initial)
Power Source   : EB + DG (Dual)
Earthing Type  : IS 3043
Latitude       : 19.1876° N
Longitude      : 72.8487° E
State          : Maharashtra
District       : Mumbai Suburban
Pincode        : 400064
RoW Status     : Approved
Permission Ref : MCGM/2026/ROW/4521

Contact: Priya Sharma | priya.s@jio.com | +91-98205-XXXXX

SLA Reference  : P1 – 4 Hours
Raised By      : NOC Operations Desk
Ticket Ref     : JIO-NOC-2026-05-4521

Regards,
Jio Infrastructure Team`,
    extracted: {
      siteId: { val: 'MH-MUM-0234', conf: 99 },
      towerCode: { val: 'JIO-MUM-GF-2234', conf: 98 },
      circle: { val: 'Maharashtra – Mumbai', conf: 97 },
      operator: { val: 'Jio', conf: 99 },
      siteType: { val: 'Ground Mounted Tower (GMT)', conf: 96 },
      towerHeight: { val: '42 meters', conf: 98 },
      powerSource: { val: 'EB + DG (Dual)', conf: 95 },
      earthing: { val: 'IS 3043', conf: 94 },
      latitude: { val: '19.1876° N', conf: 99 },
      longitude: { val: '72.8487° E', conf: 99 },
      slaClass: { val: 'P1 – 4 Hours', conf: 98 },
      requestType: { val: 'SP Creation', conf: 97 }
    },
    srType: 'SP'
  },
  {
    id: 'E002',
    from: 'infra-ops@bhartiairtel.com',
    sender: 'Airtel Infra Ops',
    operator: 'Airtel',
    subject: 'Service Order Ingest Request – SO#AIR-2026-78901 | Pune Circle',
    time: '2026-05-26 08:47',
    priority: 'high',
    unread: true,
    body: `Hi,

Please ingest the attached service order into the provisioning system.

SO Number      : AIR-2026-78901
SR Reference   : AIR-SR-0945
Site ID        : MH-PUN-0891
Circle         : Maharashtra – Pune
Tenant Info    : Airtel 4G – Sector A
Antenna Config : 3-Sector / 18 TRX
Power Budget   : 7.5 kW
BTS Type       : Ericsson AIR6488
Installation   : Tower Top
Planned GoLive : 2026-06-10

Attachments: SO_AIR-2026-78901.pdf

SLA            : P2 – 8 Hours
Raised By      : Airtel OSS Team

Regards,
Airtel Infrastructure Operations`,
    extracted: {
      soNumber: { val: 'AIR-2026-78901', conf: 99 },
      siteId: { val: 'MH-PUN-0891', conf: 98 },
      circle: { val: 'Maharashtra – Pune', conf: 97 },
      operator: { val: 'Airtel', conf: 99 },
      tenantInfo: { val: 'Airtel 4G – Sector A', conf: 96 },
      btsType: { val: 'Ericsson AIR6488', conf: 95 },
      plannedGoLive: { val: '2026-06-10', conf: 98 },
      slaClass: { val: 'P2 – 8 Hours', conf: 97 },
      requestType: { val: 'SO Ingest', conf: 99 }
    },
    srType: 'SO'
  },
  {
    id: 'E003',
    from: 'rfi@vi.in',
    sender: 'Vi Network Planning',
    operator: 'Vi',
    subject: 'RFI Response – Site MH-NGP-0134 | Power Details Clarification',
    time: '2026-05-26 08:15',
    priority: 'medium',
    unread: true,
    body: `Dear Team,

In response to your RFI#TCI-RFI-2026-0183, please find requested clarification:

RFI Ref        : TCI-RFI-2026-0183
Site ID        : MH-NGP-0134
Circle         : Maharashtra – Nagpur

Clarification Points:
1. Power Source: EB (State Electricity) + Solar Backup (5kW)
2. DG Capacity: 15 kVA (Tier 2)
3. Load Shedding Zone: Zone B (6 hrs/day avg)
4. Generator Run Hours: 8-10 hrs/day peak season

Battery Bank: 48V / 500Ah VRLA
Solar Panel Count: 20 panels (250W each)
Grid Tariff: ₹7.50/kWh (commercial)

Regards,
Vi Network Planning Team`,
    extracted: {
      rfiRef: { val: 'TCI-RFI-2026-0183', conf: 99 },
      siteId: { val: 'MH-NGP-0134', conf: 98 },
      circle: { val: 'Maharashtra – Nagpur', conf: 97 },
      operator: { val: 'Vi', conf: 99 },
      powerSource: { val: 'EB + Solar Backup (5kW)', conf: 96 },
      dgCapacity: { val: '15 kVA', conf: 95 },
      batteryBank: { val: '48V / 500Ah VRLA', conf: 94 },
      requestType: { val: 'RFI Response', conf: 98 }
    },
    srType: 'RFI'
  },
  {
    id: 'E004',
    from: 'tower-ops@bsnl.co.in',
    sender: 'BSNL Tower Operations',
    operator: 'BSNL',
    subject: '[URGENT] SP Required – DL-DEL-0045 | Connaught Place',
    time: '2026-05-26 07:52',
    priority: 'high',
    unread: true,
    body: `Greetings,

This is an urgent request for SP creation for our new site:

Site ID        : DL-DEL-0045
Tower Code     : BSNL-DEL-RT-0045
Circle         : Delhi
Site Type      : Rooftop Tower (RoT)
Antenna Height : 15 meters (above terrace)
Tenant Count   : 2 (BSNL + Sharing)
Power Source   : EB only
Earthing Type  : IS 3043 / TAIPA Standard
Latitude       : 28.6315° N
Longitude      : 77.2194° E
District       : New Delhi
Pincode        : 110001

SLA: P1 – 4 Hours (URGENT – NOC escalation)
Ticket: BSNL-NOC-2026-0889

This requires immediate action as site is scheduled for commissioning in 48 hours.`,
    extracted: {
      siteId: { val: 'DL-DEL-0045', conf: 98 },
      towerCode: { val: 'BSNL-DEL-RT-0045', conf: 96 },
      circle: { val: 'Delhi', conf: 99 },
      operator: { val: 'BSNL', conf: 99 },
      siteType: { val: 'Rooftop Tower (RoT)', conf: 97 },
      latitude: { val: '28.6315° N', conf: 99 },
      longitude: { val: '77.2194° E', conf: 99 },
      slaClass: { val: 'P1 – 4 Hours (URGENT)', conf: 98 },
      requestType: { val: 'SP Creation', conf: 99 }
    },
    srType: 'SP'
  },
  {
    id: 'E005',
    from: 'noc@jio.com',
    sender: 'Jio NOC Desk',
    operator: 'Jio',
    subject: 'SO Ingest + RFI – GJ-AHM-0312 | Tower Sharing Config',
    time: '2026-05-25 18:30',
    priority: 'medium',
    unread: false,
    body: `Hi Team,

Combined SO & RFI for Gujarat – Ahmedabad site:

SO Number      : JIO-SO-2026-6612
Site ID        : GJ-AHM-0312
Sharing Config : 3-tenant (Jio + Airtel + Vi)

RFI Required:
- Please confirm load bearing capacity calculations for additional tenant
- Structural audit report status?
- SHR (Structural Health Report) validity?

SLA: P2 – 8 Hours

Regards, Jio NOC`,
    extracted: {
      soNumber: { val: 'JIO-SO-2026-6612', conf: 98 },
      siteId: { val: 'GJ-AHM-0312', conf: 99 },
      circle: { val: 'Gujarat – Ahmedabad', conf: 97 },
      operator: { val: 'Jio', conf: 99 },
      sharingConfig: { val: '3-tenant (Jio+Airtel+Vi)', conf: 94 },
      rfiRequired: { val: 'Yes – Structural Data', conf: 92 },
      requestType: { val: 'SO + RFI', conf: 96 }
    },
    srType: 'SO'
  },
  {
    id: 'E006',
    from: 'infra@bhartiairtel.com',
    sender: 'Airtel Infrastructure',
    operator: 'Airtel',
    subject: 'Monthly SR Summary Report – May 2026',
    time: '2026-05-25 17:00',
    priority: 'low',
    unread: false,
    body: `Dear Partner,

Please find attached the monthly summary of all service requests raised in May 2026.

Total SRs Raised  : 48
SP Creation       : 22
SO Ingest         : 19
RFI               : 7

Top Circles: Maharashtra, Karnataka, Tamil Nadu
SLA Compliance    : 96.2%

Regards,
Airtel Infrastructure Team`,
    extracted: {
      reportType: { val: 'Monthly SR Summary', conf: 99 },
      period: { val: 'May 2026', conf: 99 },
      totalSRs: { val: '48', conf: 99 },
      slaCompliance: { val: '96.2%', conf: 98 },
      requestType: { val: 'Informational', conf: 95 }
    },
    srType: 'INFO'
  },
  {
    id: 'E007',
    from: 'noc@vi.in',
    sender: 'Vi NOC Operations',
    operator: 'Vi',
    subject: '[SR] SP Creation – KA-BLR-0567 | Electronic City Phase 2',
    time: '2026-05-25 14:22',
    priority: 'medium',
    unread: true,
    body: `Dear TowerCo,

New SP creation request for Bengaluru site:

Site ID        : KA-BLR-0567
Tower Code     : VI-BLR-GMT-0567
Circle         : Karnataka – Bengaluru
Site Type      : Ground Mounted Tower
Tower Height   : 36 meters
Latitude       : 12.8352° N
Longitude      : 77.6635° E
Power Source   : EB + DG (15 kVA)
Earthing       : IS 3043

Missing Info:
- RoW Approval Number (awaited from BBMP)
- Structural Report (to be uploaded by site team)

SLA: P2 – 8 Hours
Ticket: VI-NOC-2026-0412

Regards, Vi Network Planning`,
    extracted: {
      siteId: { val: 'KA-BLR-0567', conf: 98 },
      towerCode: { val: 'VI-BLR-GMT-0567', conf: 96 },
      circle: { val: 'Karnataka – Bengaluru', conf: 97 },
      operator: { val: 'Vi', conf: 99 },
      latitude: { val: '12.8352° N', conf: 99 },
      longitude: { val: '77.6635° E', conf: 99 },
      missingFields: { val: 'RoW Number, Structural Report', conf: 91 },
      requestType: { val: 'SP Creation', conf: 98 }
    },
    srType: 'SP'
  }
];

const MOCK_SRS = [
  { id: 'SR-2026-0891', type: 'SP', operator: 'Jio',    site: 'MH-MUM-0234', circle: 'Mumbai',    status: 'new',         slaHours: 4,  elapsed: 1.2,  priority: 'high' },
  { id: 'SR-2026-0890', type: 'SO', operator: 'Airtel', site: 'MH-PUN-0891', circle: 'Pune',      status: 'in-progress', slaHours: 8,  elapsed: 3.5,  priority: 'high' },
  { id: 'SR-2026-0889', type: 'SP', operator: 'BSNL',   site: 'DL-DEL-0045', circle: 'Delhi',     status: 'new',         slaHours: 4,  elapsed: 4.8,  priority: 'high' },
  { id: 'SR-2026-0888', type: 'RFI',operator: 'Vi',     site: 'MH-NGP-0134', circle: 'Nagpur',    status: 'pending-info',slaHours: 8,  elapsed: 7.1,  priority: 'medium' },
  { id: 'SR-2026-0887', type: 'SO', operator: 'Jio',    site: 'GJ-AHM-0312', circle: 'Ahmedabad', status: 'in-progress', slaHours: 8,  elapsed: 2.8,  priority: 'medium' },
  { id: 'SR-2026-0886', type: 'SP', operator: 'Vi',     site: 'KA-BLR-0567', circle: 'Bengaluru', status: 'pending-info',slaHours: 8,  elapsed: 5.4,  priority: 'medium' },
  { id: 'SR-2026-0885', type: 'SO', operator: 'Airtel', site: 'TN-CHN-0234', circle: 'Chennai',   status: 'complete',    slaHours: 8,  elapsed: 6.2,  priority: 'low' },
  { id: 'SR-2026-0884', type: 'SP', operator: 'Jio',    site: 'RJ-JPR-0112', circle: 'Jaipur',    status: 'complete',    slaHours: 4,  elapsed: 3.8,  priority: 'medium' },
  { id: 'SR-2026-0883', type: 'RFI',operator: 'BSNL',   site: 'UP-LKO-0078', circle: 'Lucknow',   status: 'complete',    slaHours: 8,  elapsed: 7.5,  priority: 'low' },
];

const MOCK_SO_LIST = [
  { soNum: 'AIR-2026-78901', srRef: 'SR-2026-0890', site: 'MH-PUN-0891', operator: 'Airtel', circle: 'Pune', bts: 'Ericsson AIR6488', goLive: '2026-06-10', status: 'processing', progress: 65 },
  { soNum: 'JIO-SO-2026-6612', srRef: 'SR-2026-0887', site: 'GJ-AHM-0312', operator: 'Jio', circle: 'Ahmedabad', bts: 'Nokia AirScale', goLive: '2026-06-15', status: 'processing', progress: 40 },
  { soNum: 'VI-SO-2026-3301', srRef: 'SR-2026-0882', site: 'WB-KOL-0201', operator: 'Vi', circle: 'Kolkata', bts: 'Huawei AAU5613', goLive: '2026-06-20', status: 'pending', progress: 10 },
  { soNum: 'JIO-SO-2026-6490', srRef: 'SR-2026-0884', site: 'RJ-JPR-0112', operator: 'Jio', circle: 'Jaipur', bts: 'Ericsson RRUS', goLive: '2026-05-28', status: 'complete', progress: 100 },
  { soNum: 'AIR-2026-77812', srRef: 'SR-2026-0885', site: 'TN-CHN-0234', operator: 'Airtel', circle: 'Chennai', bts: 'Nokia AEQF', goLive: '2026-05-25', status: 'complete', progress: 100 },
  { soNum: 'BSNL-SO-2026-1102', srRef: 'SR-2026-0879', site: 'PB-LDH-0056', operator: 'BSNL', circle: 'Ludhiana', bts: 'ZTE AAU', goLive: '2026-06-30', status: 'failed', progress: 25 }
];

const MOCK_RFI_LIST = [
  { rfiNum: 'TCI-RFI-2026-0185', srRef: 'SR-2026-0891', subject: 'RoW Approval Document Missing', sentTo: 'Jio NOC Team', sentDate: '2026-05-25', aging: 1, status: 'awaiting' },
  { rfiNum: 'TCI-RFI-2026-0184', srRef: 'SR-2026-0889', subject: 'Structural Report for DL-DEL-0045', sentTo: 'BSNL Site Team', sentDate: '2026-05-24', aging: 2, status: 'awaiting' },
  { rfiNum: 'TCI-RFI-2026-0183', srRef: 'SR-2026-0888', subject: 'Power Source Clarification', sentTo: 'Vi Network Planning', sentDate: '2026-05-24', aging: 2, status: 'received' },
  { rfiNum: 'TCI-RFI-2026-0182', srRef: 'SR-2026-0886', subject: 'RoW + Structural Report – KA-BLR-0567', sentTo: 'Vi Site Team', sentDate: '2026-05-23', aging: 3, status: 'awaiting' },
  { rfiNum: 'TCI-RFI-2026-0181', srRef: 'SR-2026-0887', subject: 'Load Bearing Capacity – Tower Sharing', sentTo: 'Jio Infra', sentDate: '2026-05-22', aging: 4, status: 'escalated' },
  { rfiNum: 'TCI-RFI-2026-0180', srRef: 'SR-2026-0883', subject: 'EB Connection Status', sentTo: 'BSNL Ops', sentDate: '2026-05-21', aging: 5, status: 'received' }
];

const MOCK_SLA_DATA = [
  {
    srId: 'SR-2026-0889', site: 'DL-DEL-0045', operator: 'BSNL', circle: 'Delhi',
    type: 'SP Creation', slaClass: 'P1', slaHours: 4, elapsed: 4.8, rag: 'red',
    milestones: [
      { name: 'Email Received',  status: 'done',     time: '07:52' },
      { name: 'SR Created',      status: 'done',     time: '07:58' },
      { name: 'Data Extracted',  status: 'done',     time: '07:59' },
      { name: 'SP Generated',    status: 'breached', time: 'OVERDUE' },
      { name: 'IT Updated',      status: 'pending',  time: '—' },
      { name: 'Closed',          status: 'pending',  time: '—' }
    ]
  },
  {
    srId: 'SR-2026-0888', site: 'MH-NGP-0134', operator: 'Vi', circle: 'Nagpur',
    type: 'RFI Response', slaClass: 'P2', slaHours: 8, elapsed: 7.1, rag: 'amber',
    milestones: [
      { name: 'Email Received',  status: 'done',   time: 'Yesterday' },
      { name: 'SR Created',      status: 'done',   time: 'Yesterday' },
      { name: 'RFI Sent',        status: 'done',   time: 'Yesterday' },
      { name: 'RFI Received',    status: 'done',   time: '08:15' },
      { name: 'Data Ingested',   status: 'active', time: 'In Progress' },
      { name: 'Closed',          status: 'pending',time: '—' }
    ]
  },
  {
    srId: 'SR-2026-0891', site: 'MH-MUM-0234', operator: 'Jio', circle: 'Mumbai',
    type: 'SP Creation', slaClass: 'P1', slaHours: 4, elapsed: 1.2, rag: 'green',
    milestones: [
      { name: 'Email Received',  status: 'done',   time: '09:14' },
      { name: 'SR Created',      status: 'done',   time: '09:15' },
      { name: 'Data Extracted',  status: 'done',   time: '09:16' },
      { name: 'SP Form Ready',   status: 'active', time: 'In Review' },
      { name: 'IT Updated',      status: 'pending',time: '—' },
      { name: 'Closed',          status: 'pending',time: '—' }
    ]
  },
  {
    srId: 'SR-2026-0890', site: 'MH-PUN-0891', operator: 'Airtel', circle: 'Pune',
    type: 'SO Ingest', slaClass: 'P2', slaHours: 8, elapsed: 3.5, rag: 'green',
    milestones: [
      { name: 'Email Received',  status: 'done',   time: '08:47' },
      { name: 'SR Created',      status: 'done',   time: '08:48' },
      { name: 'SO Parsed',       status: 'done',   time: '08:49' },
      { name: 'SO Ingesting',    status: 'active', time: 'Processing' },
      { name: 'IT Updated',      status: 'pending',time: '—' },
      { name: 'Closed',          status: 'pending',time: '—' }
    ]
  },
  {
    srId: 'SR-2026-0887', site: 'GJ-AHM-0312', operator: 'Jio', circle: 'Ahmedabad',
    type: 'SO + RFI', slaClass: 'P2', slaHours: 8, elapsed: 2.8, rag: 'amber',
    milestones: [
      { name: 'Email Received',  status: 'done',   time: 'Yesterday' },
      { name: 'SR Created',      status: 'done',   time: 'Yesterday' },
      { name: 'RFI Sent',        status: 'done',   time: 'Yesterday' },
      { name: 'RFI Pending',     status: 'active', time: 'Awaiting' },
      { name: 'SO Ingest',       status: 'pending',time: '—' },
      { name: 'Closed',          status: 'pending',time: '—' }
    ]
  }
];

const SP_PENDING = [
  { srId: 'SR-2026-0891', site: 'MH-MUM-0234', operator: 'Jio',    circle: 'Mumbai',    missing: 0 },
  { srId: 'SR-2026-0889', site: 'DL-DEL-0045', operator: 'BSNL',   circle: 'Delhi',     missing: 0 },
  { srId: 'SR-2026-0886', site: 'KA-BLR-0567', operator: 'Vi',     circle: 'Bengaluru', missing: 2 },
  { srId: 'SR-2026-0880', site: 'MP-BPL-0231', operator: 'Airtel', circle: 'Bhopal',    missing: 1 }
];

const SP_FORM_DATA = {
  'SR-2026-0891': {
    siteId: 'MH-MUM-0234', towerCode: 'JIO-MUM-GF-2234', circle: 'Maharashtra – Mumbai',
    operator: 'Jio', siteType: 'Ground Mounted Tower (GMT)', towerHeight: '42',
    tenantCount: '1', powerSource: 'EB + DG (Dual)', earthing: 'IS 3043',
    latitude: '19.1876', longitude: '72.8487', state: 'Maharashtra',
    district: 'Mumbai Suburban', pincode: '400064', rowRef: 'MCGM/2026/ROW/4521',
    structuralReport: '', slaClass: 'P1 – 4 Hours'
  },
  'SR-2026-0889': {
    siteId: 'DL-DEL-0045', towerCode: 'BSNL-DEL-RT-0045', circle: 'Delhi',
    operator: 'BSNL', siteType: 'Rooftop Tower (RoT)', towerHeight: '15',
    tenantCount: '2', powerSource: 'EB only', earthing: 'IS 3043 / TAIPA',
    latitude: '28.6315', longitude: '77.2194', state: 'Delhi',
    district: 'New Delhi', pincode: '110001', rowRef: '', structuralReport: '',
    slaClass: 'P1 – 4 Hours'
  },
  'SR-2026-0886': {
    siteId: 'KA-BLR-0567', towerCode: 'VI-BLR-GMT-0567', circle: 'Karnataka – Bengaluru',
    operator: 'Vi', siteType: 'Ground Mounted Tower', towerHeight: '36',
    tenantCount: '', powerSource: 'EB + DG (15 kVA)', earthing: 'IS 3043',
    latitude: '12.8352', longitude: '77.6635', state: 'Karnataka',
    district: 'Bengaluru Urban', pincode: '', rowRef: '', structuralReport: '',
    slaClass: 'P2 – 8 Hours'
  },
  'SR-2026-0880': {
    siteId: 'MP-BPL-0231', towerCode: '', circle: 'Madhya Pradesh – Bhopal',
    operator: 'Airtel', siteType: '', towerHeight: '',
    tenantCount: '', powerSource: 'EB + DG', earthing: 'IS 3043',
    latitude: '23.2599', longitude: '77.4126', state: 'Madhya Pradesh',
    district: 'Bhopal', pincode: '462001', rowRef: 'BDA/2026/0345', structuralReport: '',
    slaClass: 'P2 – 8 Hours'
  }
};

const ACTIVITY_EVENTS = [
  { msg: '<strong>AI extracted</strong> SR data from Jio email – SR-2026-0891 created', color: '#6366f1', time: '09:15' },
  { msg: '<strong>SP form auto-populated</strong> for MH-MUM-0234 | 12 fields extracted', color: '#22c55e', time: '09:16' },
  { msg: '<strong>RFI auto-drafted</strong> for KA-BLR-0567 – 2 missing fields detected', color: '#f59e0b', time: '09:10' },
  { msg: '<strong>SLA breach alert</strong> raised – SR-2026-0889 | Delhi | P1 overdue', color: '#ef4444', time: '09:05' },
  { msg: '<strong>SO ingestion started</strong> – AIR-2026-78901 | Pune | 65% complete', color: '#3b82f6', time: '08:52' },
  { msg: '<strong>RFI response received</strong> from Vi – MH-NGP-0134 power data ingested', color: '#14b8a6', time: '08:18' },
  { msg: '<strong>SR-2026-0884 closed</strong> – Jio Jaipur SP completed within SLA', color: '#22c55e', time: '07:45' }
];

const CIRCLE_DATA = [
  { circle: 'Maharashtra', total: 52, auto: 48, sla: '96%', tat: '3.8h', breaches: 1 },
  { circle: 'Karnataka', total: 38, auto: 33, sla: '91%', tat: '4.5h', breaches: 2 },
  { circle: 'Delhi NCR', total: 31, auto: 29, sla: '88%', tat: '5.1h', breaches: 3 },
  { circle: 'Gujarat', total: 28, auto: 26, sla: '97%', tat: '3.2h', breaches: 0 },
  { circle: 'Tamil Nadu', total: 25, auto: 23, sla: '98%', tat: '3.0h', breaches: 0 },
  { circle: 'Rajasthan', total: 22, auto: 20, sla: '94%', tat: '4.2h', breaches: 1 },
  { circle: 'Uttar Pradesh', total: 19, auto: 16, sla: '89%', tat: '5.5h', breaches: 2 },
  { circle: 'West Bengal', total: 14, auto: 12, sla: '93%', tat: '4.1h', breaches: 1 },
];

// ===================================================
// STATE
// ===================================================
let currentView = 'dashboard';
let selectedEmail = null;
let selectedSP = null;
let charts = {};

// ===================================================
// NAVIGATION
// ===================================================
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const view = item.dataset.view;
      navigateTo(view);
    });
  });

  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
}

function navigateTo(view) {
  currentView = view;

  document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
  document.getElementById(`nav-${view}`)?.classList.add('active');

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${view}`)?.classList.add('active');

  const breadcrumbs = {
    'dashboard': 'Dashboard',
    'inbox': 'Email Inbox – AI Parser',
    'sr-board': 'SR Management Board',
    'sp-creation': 'SP Creation Workflow',
    'so-rfi': 'SO & RFI Ingestion',
    'sla-tracker': 'SLA Milestone Tracker',
    'analytics': 'Analytics & Insights'
  };
  document.getElementById('breadcrumb').textContent = breadcrumbs[view] || view;

  if (view === 'analytics' && !charts.slaTrend) {
    setTimeout(renderAnalyticsCharts, 100);
  }
  if (view === 'dashboard' && !charts.operator) {
    setTimeout(renderDashboardCharts, 100);
  }
}

// ===================================================
// CLOCK
// ===================================================
function updateClock() {
  const now = new Date();
  const opts = { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
  document.getElementById('current-time').textContent = `IST ${now.toLocaleTimeString('en-IN', opts)}`;
}

// ===================================================
// KPI COUNTER ANIMATION
// ===================================================
function animateCounters() {
  document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    let start = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      } else {
        el.textContent = start + suffix;
      }
    }, 25);
  });
}

// ===================================================
// ACTIVITY FEED
// ===================================================
function renderActivityFeed() {
  const feed = document.getElementById('activity-feed');
  feed.innerHTML = '';
  ACTIVITY_EVENTS.forEach((ev, i) => {
    setTimeout(() => {
      const div = document.createElement('div');
      div.className = 'activity-item';
      div.innerHTML = `
        <div class="activity-dot" style="background:${ev.color}"></div>
        <div>
          <div class="activity-text">${ev.msg}</div>
          <div class="activity-time">${ev.time} IST</div>
        </div>`;
      feed.prepend(div);
    }, i * 200);
  });
}

function renderBreachList() {
  const list = document.getElementById('breach-list');
  const breaches = MOCK_SRS.filter(s => {
    const pct = s.elapsed / s.slaHours;
    return pct >= 1 || (pct >= 0.85 && s.status !== 'complete');
  }).slice(0, 3);

  list.innerHTML = breaches.map(b => {
    const pct = Math.min((b.elapsed / b.slaHours) * 100, 100);
    const rem = Math.max(b.slaHours - b.elapsed, 0).toFixed(1);
    return `
      <div class="breach-item">
        <div class="breach-sr">${b.id} – ${b.site}</div>
        <div class="breach-info">
          ${b.operator} | ${b.circle} | ${b.type} | SLA: ${b.slaHours}h
          ${b.elapsed >= b.slaHours ? '<span style="color:var(--red);font-weight:700;"> BREACHED</span>' : ` | ${rem}h remaining`}
        </div>
        <div class="breach-bar-wrap">
          <div class="breach-bar" style="width:${pct}%"></div>
        </div>
      </div>`;
  }).join('');
}

// ===================================================
// DASHBOARD CHARTS
// ===================================================
function renderDashboardCharts() {
  const chartDefaults = {
    color: 'rgba(255,255,255,0.8)',
    font: { family: 'Inter', size: 12 },
  };
  Chart.defaults.color = chartDefaults.color;
  Chart.defaults.font = chartDefaults.font;

  // Operator bar chart
  const ctx1 = document.getElementById('operatorChart').getContext('2d');
  charts.operator = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: ['Jan','Feb','Mar','Apr','May'],
      datasets: [
        { label: 'Jio',    data: [18,22,19,25,28], backgroundColor: '#6366f1' },
        { label: 'Airtel', data: [14,16,18,20,22], backgroundColor: '#f59e0b' },
        { label: 'Vi',     data: [8, 10,12,11,15], backgroundColor: '#10b981' },
        { label: 'BSNL',   data: [5, 6, 7, 8, 9],  backgroundColor: '#ef4444' }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab8' } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab8' } }
      }
    }
  });

  // Type doughnut chart
  const ctx2 = document.getElementById('typeChart').getContext('2d');
  charts.type = new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: ['SP Creation', 'SO Ingest', 'RFI'],
      datasets: [{
        data: [42, 35, 22],
        backgroundColor: ['#a855f7','#3b82f6','#14b8a6'],
        borderColor: '#111827',
        borderWidth: 3
      }]
    },
    options: {
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom', labels: { padding: 16, boxWidth: 12 } }
      }
    }
  });
}

// ===================================================
// EMAIL INBOX
// ===================================================
function renderEmailList() {
  const list = document.getElementById('email-list');
  list.innerHTML = MOCK_EMAILS.map(em => `
    <div class="email-item ${em.unread ? 'unread' : ''}" data-id="${em.id}">
      <div class="email-meta">
        <span class="email-sender">${em.sender}</span>
        <span class="email-time">${em.time.split(' ')[1]}</span>
      </div>
      <div class="email-subject">${em.subject}</div>
      <div class="email-meta" style="margin-top:4px">
        <span class="email-preview">${em.body.split('\n')[2]?.trim() || ''}</span>
        <span class="priority-tag ${em.priority}">${em.priority}</span>
      </div>
    </div>`).join('');

  list.querySelectorAll('.email-item').forEach(item => {
    item.addEventListener('click', () => {
      list.querySelectorAll('.email-item').forEach(i => i.classList.remove('selected'));
      item.classList.add('selected');
      item.classList.remove('unread');
      const email = MOCK_EMAILS.find(e => e.id === item.dataset.id);
      renderEmailDetail(email);
    });
  });
}

function renderEmailDetail(email) {
  selectedEmail = email;
  const panel = document.getElementById('email-detail-panel');
  const fields = email.extracted;

  const fieldHtml = Object.entries(fields).map(([key, {val, conf}]) => {
    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
    const confClass = conf >= 95 ? 'high' : conf >= 80 ? 'medium' : 'low';
    const confLabel = conf >= 95 ? '✓ High' : conf >= 80 ? '~ Medium' : '⚠ Low';
    return `
      <div class="extracted-field">
        <div class="field-label">${label}</div>
        <div class="field-value">${val}</div>
        <div class="field-conf ${confClass}">${confLabel} confidence (${conf}%)</div>
      </div>`;
  }).join('');

  const avgConf = Math.round(Object.values(fields).reduce((s,f) => s+f.conf, 0) / Object.keys(fields).length);

  panel.innerHTML = `
    <div class="email-detail-content">
      <div class="email-detail-header">
        <h2>${email.subject}</h2>
        <div class="email-meta-row">
          <span><strong>From:</strong> ${email.sender} &lt;${email.from}&gt;</span>
          <span><strong>Operator:</strong> ${email.operator}</span>
          <span><strong>Time:</strong> ${email.time} IST</span>
          <span class="priority-tag ${email.priority}">${email.priority} priority</span>
        </div>
      </div>

      <div class="email-body-raw">${email.body}</div>

      <div class="ai-extraction-panel">
        <div class="ai-extraction-header">
          <div class="ai-extraction-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" stroke="currentColor" stroke-width="2"/></svg>
            AI Extraction Results
          </div>
          <span class="ai-confidence-badge">Avg Confidence: ${avgConf}%</span>
        </div>
        <div class="extracted-fields">${fieldHtml}</div>
        <div class="extraction-actions">
          <button class="btn-sm btn-success" id="approve-ingest-btn">✓ Approve & Create SR</button>
          <button class="btn-sm btn-warning">⚠ Review Fields</button>
        </div>
      </div>
    </div>`;

  document.getElementById('approve-ingest-btn')?.addEventListener('click', () => {
    showToast(`✓ SR created from ${email.id} | ${email.srType} workflow initiated`);
  });
}

function initRunAIBtn() {
  document.getElementById('run-ai-btn').addEventListener('click', () => {
    showAIOverlay('Processing all unread emails with AI engine...', () => {
      showToast('✓ AI processed 5 emails | 4 SRs created | 1 RFI auto-drafted');
    });
  });
}

// ===================================================
// SR KANBAN BOARD
// ===================================================
function renderKanban() {
  const cols = [
    { id: 'new',         label: 'New',          color: '#6366f1' },
    { id: 'in-progress', label: 'In Progress',  color: '#f59e0b' },
    { id: 'pending-info',label: 'Pending Info', color: '#3b82f6' },
    { id: 'complete',    label: 'Completed',    color: '#22c55e' }
  ];

  const board = document.getElementById('kanban-board');
  board.innerHTML = cols.map(col => {
    const cards = MOCK_SRS.filter(s => s.status === col.id);
    return `
      <div class="kanban-col">
        <div class="kanban-col-header">
          <div class="col-title">
            <span class="col-dot" style="background:${col.color}"></span>
            ${col.label}
          </div>
          <span class="col-count">${cards.length}</span>
        </div>
        <div class="kanban-cards">
          ${cards.map(sr => renderSRCard(sr)).join('')}
        </div>
      </div>`;
  }).join('');
}

function renderSRCard(sr) {
  const pct = sr.elapsed / sr.slaHours;
  const rem = Math.max(sr.slaHours - sr.elapsed, 0).toFixed(1);
  const slaClass = sr.status === 'complete' ? 'green' : pct >= 1 ? 'red' : pct >= 0.75 ? 'amber' : 'green';
  const slaText = sr.status === 'complete' ? 'Closed' : pct >= 1 ? 'BREACHED' : `${rem}h left`;

  const opClass = `operator-${sr.operator.toLowerCase()}`;

  return `
    <div class="sr-card" onclick="showToast('SR ${sr.id} – ${sr.site}')">
      <div class="sr-card-top">
        <span class="sr-number">${sr.id}</span>
        <span class="sr-type-badge ${sr.type.toLowerCase()}">${sr.type}</span>
      </div>
      <div class="sr-card-title">${sr.site} | ${sr.circle}</div>
      <div class="sr-card-meta">
        <span class="sr-operator-chip ${opClass}">${sr.operator}</span>
        <span class="sla-countdown ${slaClass}">${slaText}</span>
      </div>
    </div>`;
}

// ===================================================
// SP CREATION
// ===================================================
function renderSPList() {
  const list = document.getElementById('sp-list');
  list.innerHTML = SP_PENDING.map(sp => `
    <div class="sp-item" data-sr="${sp.srId}">
      <div class="sp-item-sr">${sp.srId}</div>
      <div class="sp-item-site">${sp.site}</div>
      <div class="sp-item-meta">${sp.operator} | ${sp.circle}${sp.missing > 0 ? ` | <span style="color:var(--amber)">⚠ ${sp.missing} missing</span>` : ' | <span style="color:var(--green)">✓ Complete</span>'}</div>
    </div>`).join('');

  list.querySelectorAll('.sp-item').forEach(item => {
    item.addEventListener('click', () => {
      list.querySelectorAll('.sp-item').forEach(i => i.classList.remove('selected'));
      item.classList.add('selected');
      renderSPForm(item.dataset.sr);
    });
  });
}

function renderSPForm(srId) {
  selectedSP = srId;
  const data = SP_FORM_DATA[srId];
  if (!data) return;

  const sp = SP_PENDING.find(s => s.srId === srId);
  const panel = document.getElementById('sp-form-panel');

  const missing = [];
  ['towerCode','rowRef','structuralReport','siteType','tenantCount','pincode'].forEach(f => {
    if (!data[f]) missing.push(f);
  });

  const field = (key, label, val, aiExtracted=true) => `
    <div class="form-group">
      <label class="form-label">
        ${label}
        ${aiExtracted && val ? `<span class="ai-tag">AI</span>` : ''}
        ${!val ? `<span class="missing-tag">MISSING</span>` : ''}
      </label>
      <input class="form-input ${val ? 'ai-filled' : 'missing'}" type="text" value="${val}" placeholder="${val ? '' : 'Required – send RFI'}" />
    </div>`;

  const selectField = (key, label, val, options) => `
    <div class="form-group">
      <label class="form-label">${label} ${val ? '<span class="ai-tag">AI</span>' : '<span class="missing-tag">MISSING</span>'}</label>
      <select class="form-select">
        <option value="${val}">${val || '-- Select --'}</option>
        ${options.map(o => `<option>${o}</option>`).join('')}
      </select>
    </div>`;

  panel.innerHTML = `
    <div class="sp-form-content">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
        <div>
          <div style="font-size:11px;color:var(--text-muted)">SR Reference</div>
          <div style="font-size:18px;font-weight:700;color:var(--accent);font-family:var(--font-mono)">${srId}</div>
        </div>
        ${missing.length > 0 ? `
          <div class="rfi-auto-note">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" stroke-width="2"/><line x1="12" y1="9" x2="12" y2="13" stroke="currentColor" stroke-width="2"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" stroke-width="2"/></svg>
            ${missing.length} field(s) missing – RFI can be auto-drafted
          </div>` : `
          <div style="background:var(--green-bg);color:var(--green);padding:6px 14px;border-radius:8px;font-size:12px;font-weight:600;border:1px solid rgba(34,197,94,0.2)">
            ✓ All Fields AI-Extracted
          </div>`}
      </div>

      <div class="form-section">
        <div class="form-section-title">Site Identification</div>
        <div class="form-grid">
          ${field('siteId', 'Site ID', data.siteId)}
          ${field('towerCode', 'Tower Code', data.towerCode)}
          ${field('circle', 'Circle', data.circle)}
          ${field('state', 'State', data.state)}
          ${field('district', 'District', data.district)}
          ${field('pincode', 'Pincode', data.pincode)}
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">Operator & Tenancy</div>
        <div class="form-grid">
          ${field('operator', 'Operator', data.operator)}
          ${selectField('siteType', 'Site Type', data.siteType, ['Ground Mounted Tower (GMT)', 'Rooftop Tower (RoT)', 'Monopole', 'Guyed Mast'])}
          ${field('towerHeight', 'Tower Height (m)', data.towerHeight)}
          ${field('tenantCount', 'Tenant Count', data.tenantCount)}
          ${field('slaClass', 'SLA Class', data.slaClass)}
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">Infrastructure & Power</div>
        <div class="form-grid">
          ${field('powerSource', 'Power Source', data.powerSource)}
          ${field('earthing', 'Earthing Standard', data.earthing)}
          ${field('latitude', 'Latitude', data.latitude)}
          ${field('longitude', 'Longitude', data.longitude)}
        </div>
      </div>

      <div class="form-section">
        <div class="form-section-title">Approvals & Documents</div>
        <div class="form-grid">
          ${field('rowRef', 'RoW Approval Reference', data.rowRef, false)}
          ${field('structuralReport', 'Structural Report #', data.structuralReport, false)}
        </div>
      </div>
    </div>
    <div class="form-actions">
      <button class="btn-lg primary" onclick="showToast('✓ SP submitted for ${srId} | IT system update initiated')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Submit SP to IT System
      </button>
      ${missing.length > 0 ? `
        <button class="btn-lg secondary" onclick="showToast('✓ RFI auto-drafted and sent to ${data.operator} team')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" stroke-width="2"/><polyline points="22,6 12,13 2,6" stroke="currentColor" stroke-width="2"/></svg>
          Auto-Draft & Send RFI
        </button>` : ''}
      <button class="btn-sm" style="background:var(--bg-input);color:var(--text-secondary);border:1px solid var(--border);cursor:pointer;padding:10px 16px;border-radius:8px;font-size:13px;font-weight:600;" onclick="showToast('Form saved as draft')">Save Draft</button>
    </div>`;
}

// ===================================================
// SO GRID
// ===================================================
function renderSOGrid() {
  const grid = document.getElementById('so-grid');
  grid.innerHTML = MOCK_SO_LIST.map(so => {
    const statusClass = { processing:'processing', complete:'complete', pending:'pending', failed:'failed' }[so.status] || 'pending';
    return `
      <div class="so-card">
        <div class="so-card-header">
          <span class="so-number">${so.soNum}</span>
          <span class="so-status-badge ${statusClass}">${so.status.toUpperCase()}</span>
        </div>
        <div class="so-fields">
          <div><div class="so-field-label">Site ID</div><div class="so-field-value">${so.site}</div></div>
          <div><div class="so-field-label">Operator</div><div class="so-field-value">${so.operator}</div></div>
          <div><div class="so-field-label">Circle</div><div class="so-field-value">${so.circle}</div></div>
          <div><div class="so-field-label">BTS Type</div><div class="so-field-value">${so.bts}</div></div>
          <div><div class="so-field-label">SR Ref</div><div class="so-field-value">${so.srRef}</div></div>
          <div><div class="so-field-label">GoLive</div><div class="so-field-value">${so.goLive}</div></div>
        </div>
        <div class="so-progress-wrap">
          <div class="so-progress-label">
            <span>Ingestion Progress</span>
            <span>${so.progress}%</span>
          </div>
          <div class="so-progress-bar">
            <div class="so-progress-fill" style="width:${so.progress}%"></div>
          </div>
        </div>
        <button class="btn-sm ${so.status === 'complete' ? 'btn-success' : 'btn-primary'}" style="width:100%;justify-content:center;" onclick="showToast('${so.soNum} – ${so.status === 'complete' ? 'Completed' : 'Processing in IT system'}')">
          ${so.status === 'complete' ? '✓ View Record' : so.status === 'failed' ? '↺ Retry Ingestion' : '▶ Track Ingestion'}
        </button>
      </div>`;
  }).join('');
}

// ===================================================
// RFI TABLE
// ===================================================
function renderRFITable() {
  const tbody = document.getElementById('rfi-tbody');
  tbody.innerHTML = MOCK_RFI_LIST.map(rfi => {
    const statusClass = { awaiting:'awaiting', received:'received', escalated:'escalated', draft:'draft' }[rfi.status] || 'draft';
    const agingColor = rfi.aging >= 4 ? 'var(--red)' : rfi.aging >= 2 ? 'var(--amber)' : 'var(--green)';
    return `
      <tr>
        <td style="font-family:var(--font-mono);color:var(--teal)">${rfi.rfiNum}</td>
        <td style="color:var(--accent)">${rfi.srRef}</td>
        <td style="color:var(--text-primary)">${rfi.subject}</td>
        <td>${rfi.sentTo}</td>
        <td style="font-family:var(--font-mono)">${rfi.sentDate}</td>
        <td><span style="color:${agingColor};font-weight:700">${rfi.aging}d</span></td>
        <td><span class="status-chip ${statusClass}">${rfi.status.toUpperCase()}</span></td>
        <td>
          <button class="btn-sm btn-primary" onclick="showToast('${rfi.rfiNum} – action taken')">
            ${rfi.status === 'received' ? 'Ingest Data' : rfi.status === 'escalated' ? 'Escalate' : 'Send Reminder'}
          </button>
        </td>
      </tr>`;
  }).join('');
}

function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });
}

// ===================================================
// SLA TRACKER
// ===================================================
function renderSLAList(filterStatus = 'all', filterOperator = 'all') {
  const list = document.getElementById('sla-list');
  let data = MOCK_SLA_DATA;
  if (filterStatus !== 'all') data = data.filter(d => d.rag === filterStatus);
  if (filterOperator !== 'all') data = data.filter(d => d.operator === filterOperator);

  list.innerHTML = data.map(sr => {
    const pct = Math.min((sr.elapsed / sr.slaHours) * 100, 100);
    const rem = Math.max(sr.slaHours - sr.elapsed, 0).toFixed(1);

    const milestonesHtml = sr.milestones.map((m, i) => `
      <div class="milestone-step ${m.status}">
        <div class="milestone-dot ${m.status}">${i + 1}</div>
        <div class="milestone-label">${m.name}</div>
        <div class="milestone-time ${m.status}">${m.time}</div>
      </div>`).join('');

    const ragIcon = { green: 'G', amber: 'A', red: 'R' }[sr.rag];

    return `
      <div class="sla-item ${sr.rag}">
        <div class="sla-item-header">
          <div class="sla-item-left">
            <div class="sla-rag ${sr.rag}">${ragIcon}</div>
            <div>
              <div class="sla-sr">${sr.srId}</div>
              <div class="sla-desc">${sr.site} | ${sr.operator} | ${sr.type}</div>
            </div>
          </div>
          <div style="text-align:right">
            <div style="font-size:12px;color:var(--text-muted)">SLA: ${sr.slaClass} (${sr.slaHours}h)</div>
            <div style="font-size:13px;font-weight:700;color:${sr.rag === 'red' ? 'var(--red)' : sr.rag === 'amber' ? 'var(--amber)' : 'var(--green)'}">
              ${sr.elapsed >= sr.slaHours ? '⚠ BREACHED' : `${rem}h remaining`}
            </div>
            <div style="margin-top:6px">
              <div style="height:4px;width:140px;background:var(--bg-input);border-radius:2px;display:inline-block">
                <div style="height:4px;width:${pct}%;background:${sr.rag === 'red' ? 'var(--red)' : sr.rag === 'amber' ? 'var(--amber)' : 'var(--green)'};border-radius:2px"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="milestone-timeline">${milestonesHtml}</div>
      </div>`;
  }).join('');
}

function initSLAFilters() {
  const filterStatus = document.getElementById('sla-filter-status');
  const filterOperator = document.getElementById('sla-filter-operator');
  const update = () => renderSLAList(filterStatus.value, filterOperator.value);
  filterStatus.addEventListener('change', update);
  filterOperator.addEventListener('change', update);
}

// ===================================================
// ANALYTICS CHARTS
// ===================================================
function renderAnalyticsCharts() {
  // SLA Compliance Trend
  const ctx1 = document.getElementById('slaComplianceChart').getContext('2d');
  charts.slaTrend = new Chart(ctx1, {
    type: 'line',
    data: {
      labels: ['W1 Apr','W2 Apr','W3 Apr','W4 Apr','W1 May','W2 May','W3 May','W4 May'],
      datasets: [{
        label: 'SLA Compliance %',
        data: [88, 90, 87, 92, 91, 93, 95, 94],
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99,102,241,0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#6366f1',
        pointRadius: 5
      }, {
        label: 'Target (95%)',
        data: [95,95,95,95,95,95,95,95],
        borderColor: '#22c55e',
        borderDash: [6,3],
        pointRadius: 0
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { boxWidth: 12, padding: 16 } } },
      scales: {
        y: { min: 80, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab8', callback: v => v+'%' } },
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab8' } }
      }
    }
  });

  // AI Accuracy by Field
  const ctx2 = document.getElementById('aiAccuracyChart').getContext('2d');
  charts.aiAcc = new Chart(ctx2, {
    type: 'bar',
    data: {
      labels: ['Site ID','Lat/Long','Operator','Circle','Site Type','Power Src','SLA Class','Tower Ht'],
      datasets: [{
        label: 'Accuracy %',
        data: [99, 98, 99, 97, 94, 93, 96, 97],
        backgroundColor: 'rgba(99,102,241,0.7)',
        borderColor: '#6366f1',
        borderWidth: 1
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { min: 85, max: 100, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab8', callback: v => v+'%' } },
        y: { grid: { display: false }, ticks: { color: '#8b9ab8' } }
      }
    }
  });

  // RFI Aging
  const ctx3 = document.getElementById('rfiAgingChart').getContext('2d');
  charts.rfiAging = new Chart(ctx3, {
    type: 'doughnut',
    data: {
      labels: ['< 1 Day','1–2 Days','3–4 Days','> 4 Days'],
      datasets: [{
        data: [8, 12, 5, 4],
        backgroundColor: ['#22c55e','#f59e0b','#ef4444','#7f1d1d'],
        borderColor: '#111827',
        borderWidth: 3
      }]
    },
    options: {
      cutout: '60%',
      plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, padding: 12 } } }
    }
  });

  // TAT Distribution
  const ctx4 = document.getElementById('tatChart').getContext('2d');
  charts.tat = new Chart(ctx4, {
    type: 'bar',
    data: {
      labels: ['0–2h','2–4h','4–6h','6–8h','8–12h','>12h'],
      datasets: [{
        label: 'SR Count',
        data: [32, 48, 61, 52, 38, 16],
        backgroundColor: ['#22c55e','#22c55e','#f59e0b','#f59e0b','#ef4444','#7f1d1d'],
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b9ab8' } },
        x: { grid: { display: false }, ticks: { color: '#8b9ab8' } }
      }
    }
  });

  // Circle performance table
  const tbody = document.getElementById('circle-tbody');
  tbody.innerHTML = CIRCLE_DATA.map(c => {
    const color = parseInt(c.sla) >= 95 ? 'var(--green)' : parseInt(c.sla) >= 90 ? 'var(--amber)' : 'var(--red)';
    return `
      <tr>
        <td style="font-weight:600;color:var(--text-primary)">${c.circle}</td>
        <td>${c.total}</td>
        <td>${c.auto} <span style="color:var(--text-muted)">(${Math.round(c.auto/c.total*100)}%)</span></td>
        <td><span style="color:${color};font-weight:700">${c.sla}</span></td>
        <td style="font-family:var(--font-mono)">${c.tat}</td>
        <td><span style="color:${c.breaches > 0 ? 'var(--red)' : 'var(--green)'};font-weight:700">${c.breaches}</span></td>
      </tr>`;
  }).join('');
}

// ===================================================
// NOTIFICATIONS
// ===================================================
const NOTIFS = [
  { title: 'SLA Breach – SR-2026-0889', body: 'BSNL Delhi site SP overdue by 0.8h. P1 SLA violated.', time: '09:00 IST' },
  { title: 'New Email – Jio NOC', body: 'SR request received for MH-MUM-0234. AI extracting data.', time: '09:14 IST' },
  { title: 'RFI Auto-Drafted', body: 'Missing fields detected in KA-BLR-0567. RFI sent to Vi team.', time: '09:10 IST' },
  { title: 'SO Ingest Progress', body: 'AIR-2026-78901 ingestion at 65%. ETA 45 minutes.', time: '08:52 IST' },
  { title: 'SLA Risk – SR-2026-0888', body: 'Vi Nagpur RFI approaching SLA limit. 0.9h remaining.', time: '08:30 IST' },
];

function initNotifications() {
  const btn = document.getElementById('notif-btn');
  const panel = document.getElementById('notif-panel');
  const closeBtn = document.getElementById('notif-close');

  const items = document.getElementById('notif-items');
  items.innerHTML = NOTIFS.map(n => `
    <div class="notif-item">
      <div class="notif-item-title">${n.title}</div>
      <div class="notif-item-body">${n.body}</div>
      <div class="notif-item-time">${n.time}</div>
    </div>`).join('');

  btn.addEventListener('click', () => panel.classList.toggle('open'));
  closeBtn.addEventListener('click', () => panel.classList.remove('open'));
  document.addEventListener('click', e => {
    if (!panel.contains(e.target) && !btn.contains(e.target)) {
      panel.classList.remove('open');
    }
  });
}

// ===================================================
// AI OVERLAY
// ===================================================
function showAIOverlay(msg, callback) {
  const overlay = document.getElementById('ai-overlay');
  const msgEl   = document.getElementById('ai-overlay-msg');
  const fill    = document.getElementById('ai-progress-fill');
  msgEl.textContent = msg;
  overlay.classList.add('active');
  let prog = 0;
  const timer = setInterval(() => {
    prog += Math.random() * 12;
    if (prog >= 100) {
      prog = 100;
      fill.style.width = '100%';
      clearInterval(timer);
      setTimeout(() => {
        overlay.classList.remove('active');
        fill.style.width = '0%';
        if (callback) callback();
      }, 500);
    } else {
      fill.style.width = prog + '%';
    }
  }, 200);
}

// ===================================================
// TOAST
// ===================================================
function showToast(msg) {
  const existing = document.querySelector('.success-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'success-toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ===================================================
// GLOBAL SEARCH
// ===================================================
function initSearch() {
  document.getElementById('global-search').addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    if (q.length < 2) return;
    const match = MOCK_SRS.find(s =>
      s.id.toLowerCase().includes(q) ||
      s.site.toLowerCase().includes(q) ||
      s.operator.toLowerCase().includes(q)
    );
    if (match) showToast(`Found: ${match.id} – ${match.site} | ${match.operator} | ${match.status}`);
  });
}

// ===================================================
// LIVE ACTIVITY SIMULATION
// ===================================================
const LIVE_EVENTS = [
  { msg: '<strong>AI parsed</strong> new Airtel email – SO mapping in progress', color: '#f59e0b' },
  { msg: '<strong>SLA timer</strong> updated – SR-2026-0888 critical threshold reached', color: '#ef4444' },
  { msg: '<strong>SO ingestion</strong> AIR-2026-78901 reached 70%', color: '#3b82f6' },
  { msg: '<strong>Field match</strong> – Site ID MH-MUM-0234 verified in OSS database', color: '#22c55e' },
  { msg: '<strong>RFI reminder</strong> auto-sent to Jio NOC for SR-2026-0891', color: '#6366f1' },
];

let liveIdx = 0;
function simulateLiveActivity() {
  setInterval(() => {
    const feed = document.getElementById('activity-feed');
    if (!feed) return;
    const ev = LIVE_EVENTS[liveIdx % LIVE_EVENTS.length];
    const now = new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
    const div = document.createElement('div');
    div.className = 'activity-item';
    div.innerHTML = `
      <div class="activity-dot" style="background:${ev.color}"></div>
      <div>
        <div class="activity-text">${ev.msg}</div>
        <div class="activity-time">${now} IST</div>
      </div>`;
    feed.prepend(div);
    if (feed.children.length > 8) feed.removeChild(feed.lastChild);
    liveIdx++;
  }, 8000);
}

// ===================================================
// NUDGE CENTER DATA & LOGIC
// ===================================================

const NUDGE_AGENTS = {
  'SR-2026-0891': { name: 'Ramesh Patil',    phone: '+91-98205-11234', email: 'r.patil@towerco.in', role: 'Site Engineer', circle: 'Mumbai',    teamsId: 'ramesh.patil@towerco.in',  missing: ['RoW Approval Ref', 'Structural Report #'], channel: 'whatsapp', status: 'pending' },
  'SR-2026-0889': { name: 'Ajay Mehta',      phone: '+91-99100-45678', email: 'a.mehta@towerco.in', role: 'Field Supervisor', circle: 'Delhi',    teamsId: 'ajay.mehta@towerco.in',    missing: ['RoW Approval Ref', 'DG Capacity', 'Structural Report #'], channel: 'teams',    status: 'pending' },
  'SR-2026-0886': { name: 'Deepa Krishnan',  phone: '+91-97400-78901', email: 'd.krishnan@towerco.in', role: 'Site Coordinator', circle: 'Bengaluru', teamsId: 'deepa.krishnan@towerco.in', missing: ['RoW Approval Ref', 'Pincode', 'Tenant Count'], channel: 'whatsapp', status: 'pending' },
  'SR-2026-0880': { name: 'Sunil Verma',     phone: '+91-88005-32100', email: 's.verma@towerco.in',  role: 'Field Engineer',  circle: 'Bhopal',  teamsId: 'sunil.verma@towerco.in',   missing: ['Tower Code', 'Site Type', 'Tower Height'], channel: 'teams',    status: 'pending' },
};

const NUDGE_HISTORY_DATA = [
  { channel: 'whatsapp', srId: 'SR-2026-0883', name: 'Vikram Singh', msg: 'EB connection status confirmed. Updated: Active Grid supply available.', time: '09:02 IST', status: 'responded' },
  { channel: 'teams',    srId: 'SR-2026-0885', name: 'Priya Nair',   msg: 'Nudge sent for Structural Report – Chennai site. No response yet.', time: '08:50 IST', status: 'sent' },
  { channel: 'whatsapp', srId: 'SR-2026-0884', name: 'Rohit Joshi',  msg: 'RoW approval number received: JDA/2026/ROW/1122 – SP form updated.', time: '07:40 IST', status: 'responded' },
  { channel: 'teams',    srId: 'SR-2026-0882', name: 'Anita Bose',   msg: 'Load bearing capacity report uploaded to SharePoint by site team.', time: '07:10 IST', status: 'responded' },
  { channel: 'whatsapp', srId: 'SR-2026-0879', name: 'Manish Gupta', msg: 'Escalated to Circle Manager – no response after 3 nudges in 12h.', time: '06:30 IST', status: 'escalated' },
];

let currentNudgeSR   = null;
let currentNudgeChan = 'whatsapp';

function buildNudgeMessage(srId, channel, agent) {
  const greeting = channel === 'whatsapp'
    ? `*Hello ${agent.name.split(' ')[0]}* 👋`
    : `Hi **${agent.name.split(' ')[0]}**,`;

  const missing = agent.missing.map(f => channel === 'whatsapp' ? `  • _${f}_` : `  • *${f}*`).join('\n');

  if (channel === 'whatsapp') {
    return `${greeting}

This is an automated reminder from *TowerAI – NOC Operations Desk*.

📋 *Service Request:* ${srId}
📍 *Circle:* ${agent.circle}
👤 *Your Role:* ${agent.role}

We are processing your site's SP creation and require the following information urgently:

${missing}

⏰ *SLA Impact:* Delay in providing this info may cause SLA breach. Please respond at the earliest.

Please reply directly to this message or upload documents to the site portal.

_This is an AI-generated nudge. Contact NOC at noc@towerco.in for queries._
TowerAI | TowerCo Infrastructure Pvt. Ltd.`;
  } else {
    return `${greeting}

**Automated SR Nudge from TowerAI – NOC Operations**

| Field | Detail |
|-------|--------|
| SR Reference | ${srId} |
| Circle | ${agent.circle} |
| Your Role | ${agent.role} |

**Missing Information Required:**

${missing}

> ⚠️ **SLA Alert:** This SR is approaching its SLA deadline. Providing the above information promptly will help avoid a breach.

Please update the site portal or reply to this Teams message with the required details.

---
*TowerAI Automated Nudge System | NOC Operations Desk*`;
  }
}

function renderNudgeQueue() {
  const queue = document.getElementById('nudge-queue');
  if (!queue) return;

  const headerHtml = `
    <div class="nudge-row-header">
      <span>SR / Site</span>
      <span>Field Agent</span>
      <span>Missing Fields</span>
      <span>Channel</span>
      <span>Status</span>
      <span>Action</span>
    </div>`;

  const rowsHtml = Object.entries(NUDGE_AGENTS).map(([srId, agent]) => `
    <div class="nudge-row" id="nudge-row-${srId}">
      <div class="nudge-sr-info">
        <div class="nudge-sr-id">${srId}</div>
        <div class="nudge-sr-site">${SP_FORM_DATA[srId]?.siteId || ''} | ${agent.circle}</div>
      </div>
      <div class="nudge-agent-cell">
        <div class="nudge-agent-name">${agent.name}</div>
        <div class="nudge-agent-contact">${agent.channel === 'whatsapp' ? '📱 ' + agent.phone : '💼 ' + agent.teamsId}</div>
      </div>
      <div>
        <span class="nudge-missing-badge">⚠ ${agent.missing.length} field${agent.missing.length > 1 ? 's' : ''}</span>
      </div>
      <div>
        <span class="channel-pill ${agent.channel}">${agent.channel === 'whatsapp' ? '📱 WhatsApp' : '💼 Teams'}</span>
      </div>
      <div>
        <span class="nudge-status-chip ${agent.status}">${agent.status.toUpperCase()}</span>
      </div>
      <div>
        <button class="btn-sm btn-primary" onclick="openNudgeModal('${srId}')">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><line x1="22" y1="2" x2="11" y2="13" stroke="currentColor" stroke-width="2"/><polygon points="22,2 15,22 11,13 2,9 22,2" fill="currentColor"/></svg>
          Nudge
        </button>
      </div>
    </div>`).join('');

  queue.innerHTML = headerHtml + rowsHtml;
}

function renderNudgeHistory() {
  const list = document.getElementById('nudge-history-list');
  if (!list) return;
  list.innerHTML = NUDGE_HISTORY_DATA.map(h => `
    <div class="nudge-history-item">
      <div class="nudge-history-channel-icon ${h.channel}">${h.channel === 'whatsapp' ? '📱' : '💼'}</div>
      <div class="nudge-history-content">
        <div class="nudge-history-top">
          <span class="nudge-history-sr">${h.srId}</span>
          <span class="nudge-history-name">${h.name}</span>
          <span class="nudge-status-chip ${h.status}">${h.status.toUpperCase()}</span>
        </div>
        <div class="nudge-history-msg">${h.msg}</div>
        <div class="nudge-history-time">${h.time}</div>
      </div>
    </div>`).join('');
}

function openNudgeModal(srId) {
  currentNudgeSR   = srId;
  currentNudgeChan = NUDGE_AGENTS[srId]?.channel || 'whatsapp';
  const agent = NUDGE_AGENTS[srId];
  if (!agent) return;

  // SR label
  document.getElementById('nudge-modal-sr-label').textContent = `${srId} | ${agent.circle} | ${SP_FORM_DATA[srId]?.siteId || ''}`;

  // Agent info grid
  document.getElementById('nudge-agent-info').innerHTML = `
    <div>
      <div class="nudge-agent-field-label">Agent Name</div>
      <div class="nudge-agent-field-value">${agent.name}</div>
    </div>
    <div>
      <div class="nudge-agent-field-label">Role</div>
      <div class="nudge-agent-field-value">${agent.role}</div>
    </div>
    <div>
      <div class="nudge-agent-field-label">Circle</div>
      <div class="nudge-agent-field-value">${agent.circle}</div>
    </div>
    <div>
      <div class="nudge-agent-field-label">WhatsApp</div>
      <div class="nudge-agent-field-value">${agent.phone}</div>
    </div>
    <div>
      <div class="nudge-agent-field-label">Teams ID</div>
      <div class="nudge-agent-field-value" style="font-size:11px">${agent.teamsId}</div>
    </div>
    <div>
      <div class="nudge-agent-field-label">Email</div>
      <div class="nudge-agent-field-value" style="font-size:11px">${agent.email}</div>
    </div>`;

  // Missing fields
  document.getElementById('nudge-missing-fields').innerHTML = `
    <div class="nudge-missing-fields-label">⚠ ${agent.missing.length} Required Field${agent.missing.length > 1 ? 's' : ''} Missing</div>
    <div class="nudge-missing-tags">${agent.missing.map(f => `<span class="nudge-missing-tag">${f}</span>`).join('')}</div>`;

  // Set channel buttons
  setNudgeChannel(currentNudgeChan);

  // Send status reset
  document.getElementById('nudge-send-status').className = 'nudge-send-status';
  document.getElementById('nudge-send-status').textContent = '';

  document.getElementById('nudge-modal-backdrop').classList.add('open');
}

function setNudgeChannel(channel) {
  currentNudgeChan = channel;
  const agent = NUDGE_AGENTS[currentNudgeSR];
  if (!agent) return;

  // Update buttons
  document.querySelectorAll('.nudge-channel-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`ch-${channel}`).classList.add('active');

  // Update preview bar
  const isWA = channel === 'whatsapp';
  document.getElementById('nudge-channel-preview').innerHTML = isWA
    ? `<span style="color:#25d366;font-size:16px">📱</span> <strong style="color:#25d366">WhatsApp</strong> → ${agent.phone}`
    : `<span style="color:#6264a7;font-size:16px">💼</span> <strong style="color:#8b8de8">MS Teams</strong> → ${agent.teamsId}`;

  // Populate message
  document.getElementById('nudge-msg-textarea').value = buildNudgeMessage(currentNudgeSR, channel, agent);
}

function sendNudge() {
  const agent   = NUDGE_AGENTS[currentNudgeSR];
  const status  = document.getElementById('nudge-send-status');
  const sendBtn = document.getElementById('nudge-send-btn');

  status.className   = 'nudge-send-status sending';
  status.textContent = '⏳ Sending...';
  sendBtn.disabled   = true;

  setTimeout(() => {
    // Mark as sent in queue
    NUDGE_AGENTS[currentNudgeSR].status = 'sent';

    // Add to history
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }) + ' IST';
    NUDGE_HISTORY_DATA.unshift({
      channel:  currentNudgeChan,
      srId:     currentNudgeSR,
      name:     agent.name,
      msg:      `Nudge sent via ${currentNudgeChan === 'whatsapp' ? 'WhatsApp' : 'MS Teams'} for ${agent.missing.join(', ')}.`,
      time:     now,
      status:   'sent'
    });

    status.className   = 'nudge-send-status sent';
    status.textContent = `✓ Nudge sent via ${currentNudgeChan === 'whatsapp' ? 'WhatsApp' : 'Teams'}!`;
    sendBtn.disabled   = false;

    // Re-render queue + history
    renderNudgeQueue();
    renderNudgeHistory();

    const scheduled = document.getElementById('nudge-schedule-check').checked;
    const interval  = document.getElementById('nudge-remind-interval').value;

    setTimeout(() => {
      document.getElementById('nudge-modal-backdrop').classList.remove('open');
      showToast(`✓ ${agent.name} nudged via ${currentNudgeChan === 'whatsapp' ? 'WhatsApp' : 'Teams'}${scheduled ? ` | Auto-reminder in ${interval}` : ''}`);
    }, 1000);
  }, 1800);
}

function initNudgeCenter() {
  // Channel switch buttons
  document.getElementById('ch-whatsapp').addEventListener('click', () => setNudgeChannel('whatsapp'));
  document.getElementById('ch-teams').addEventListener('click',    () => setNudgeChannel('teams'));

  // Close modal
  document.getElementById('nudge-modal-close').addEventListener('click', () =>
    document.getElementById('nudge-modal-backdrop').classList.remove('open'));
  document.getElementById('nudge-cancel-btn').addEventListener('click', () =>
    document.getElementById('nudge-modal-backdrop').classList.remove('open'));
  document.getElementById('nudge-modal-backdrop').addEventListener('click', e => {
    if (e.target === document.getElementById('nudge-modal-backdrop'))
      document.getElementById('nudge-modal-backdrop').classList.remove('open');
  });

  // Send nudge
  document.getElementById('nudge-send-btn').addEventListener('click', sendNudge);

  // AI Regenerate
  document.getElementById('regenerate-msg-btn').addEventListener('click', () => {
    const textarea = document.getElementById('nudge-msg-textarea');
    textarea.style.opacity = '0.4';
    setTimeout(() => {
      textarea.value = buildNudgeMessage(currentNudgeSR, currentNudgeChan, NUDGE_AGENTS[currentNudgeSR]);
      textarea.style.opacity = '1';
      showToast('✨ Message regenerated by AI');
    }, 600);
  });

  // Send All button
  document.getElementById('nudge-all-btn').addEventListener('click', () => {
    showAIOverlay('AI is drafting and sending nudges to all 4 field agents...', () => {
      Object.keys(NUDGE_AGENTS).forEach(id => { NUDGE_AGENTS[id].status = 'sent'; });
      renderNudgeQueue();
      showToast('✓ All 4 nudges sent – 2 via WhatsApp, 2 via MS Teams');
    });
  });

  // SP form Nudge button injection (also triggered from SP form)
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-nudge-sr]');
    if (btn) openNudgeModal(btn.dataset.nudgeSr);
  });

  renderNudgeQueue();
  renderNudgeHistory();
}

// ===================================================
// INIT – updated to include nudge
// ===================================================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  updateClock();
  setInterval(updateClock, 1000);
  animateCounters();
  renderActivityFeed();
  renderBreachList();
  renderEmailList();
  renderKanban();
  renderSPList();
  renderSOGrid();
  renderRFITable();
  renderSLAList();
  initSLAFilters();
  initTabs();
  initRunAIBtn();
  initNotifications();
  initSearch();
  initNudgeCenter();
  simulateLiveActivity();
  setTimeout(renderDashboardCharts, 300);
});

