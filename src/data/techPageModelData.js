// Configurable Technology Page Data for NEXAAGEN
// Presents practical operational technology capabilities without inventing proprietary software, AI claims, or unconfirmed tech partnerships.

import heroTechImg from '../assets/sectors/sector-data-centres.jpg';
import approachImg from '../assets/sectors/sector-commercial.jpg';
import smartInfraImg from '../assets/sectors/sector-manufacturing.jpg';
import workforceTechImg from '../assets/sectors/commercial-receptionist.jpg';
import ctaTechImg from '../assets/qhse/qhse-safety-audit.jpg';

import manufacturingImg from '../assets/sectors/sector-manufacturing.jpg';
import healthcareImg from '../assets/hero/hero-healthcare-active.jpg';
import aviationImg from '../assets/news/aviation-global-services.jpg';
import commercialImg from '../assets/sectors/sector-commercial.jpg';
import educationImg from '../assets/sectors/sector-education.jpg';
import retailImg from '../assets/hero/hero-retail-active.jpg';
import hospitalityImg from '../assets/hero/hero-hotel-active.jpg';
import dataCentresImg from '../assets/sectors/sector-data-centres.jpg';

export const TECH_IMAGES = {
  hero: heroTechImg,
  approach: approachImg,
  smartInfra: smartInfraImg,
  workforceTech: workforceTechImg,
  cta: ctaTechImg,
};

export const TECH_APPROACH_PILLARS = [
  {
    title: 'Operational Visibility',
    desc: 'Clear visibility across daily site checklists, shift handovers, and service status.',
  },
  {
    title: 'Workforce Coordination',
    desc: 'Structured team scheduling, task allocation, and supervisor escalation workflows.',
  },
  {
    title: 'Facility Monitoring',
    desc: 'Consistent tracking of building utilities, environmental logs, and preventive routines.',
  },
  {
    title: 'Process Efficiency',
    desc: 'Standardised digital workflows that reduce manual follow-ups and improve response speed.',
  },
];

export const DIGITAL_FM_CARDS = [
  {
    title: 'Facility Monitoring',
    desc: 'Routine tracking of workplace conditions, hygiene schedules, and site readiness.',
  },
  {
    title: 'Maintenance Coordination',
    desc: 'Organised work-order logging and follow-up for preventive and corrective tasks.',
  },
  {
    title: 'Asset Management',
    desc: 'Structured equipment registers, service histories, and scheduled upkeep tracking.',
  },
  {
    title: 'Operational Reporting',
    desc: 'Transparent daily and monthly summaries for client facility teams.',
  },
];

export const SMART_INFRASTRUCTURE_CARDS = [
  {
    title: 'HVAC Monitoring',
    desc: 'Consistent oversight of chillers, AHUs, and indoor comfort parameters.',
  },
  {
    title: 'Electrical Systems',
    desc: 'Routine inspection logs for panels, backup power, and distribution safety.',
  },
  {
    title: 'Building Management',
    desc: 'Coordinated operation aligned with client BMS and site control routines.',
  },
  {
    title: 'Energy Efficiency',
    desc: 'Practical utility tracking to help identify waste and support conservation.',
  },
];

export const WORKFORCE_TECH_CARDS = [
  {
    title: 'Workforce Coordination',
    desc: 'Aligned team deployment across shifts, zones, and multi-site client locations.',
  },
  {
    title: 'Attendance & Scheduling',
    desc: 'Structured roster management, shift tracking, and leave-coverage coordination.',
  },
  {
    title: 'Task Management',
    desc: 'Clear daily task checklists and supervisor verification for consistent delivery.',
  },
  {
    title: 'Operational Communication',
    desc: 'Direct coordination channels between site teams, supervisors, and client contacts.',
  },
];

export const DATA_REPORTING_CARDS = [
  {
    title: 'Performance Monitoring',
    desc: 'Track SLA adherence, inspection scores, and response timelines reliably.',
  },
  {
    title: 'Operational Dashboards',
    desc: 'Clear visual summaries of site activity, staffing status, and open actions.',
  },
  {
    title: 'Maintenance Reports',
    desc: 'Documented preventive maintenance logs, snag closures, and audit records.',
  },
  {
    title: 'Data-Based Insights',
    desc: 'Review recurring operational patterns to support continuous service improvement.',
  },
];

export const TECH_SECTOR_CARDS = [
  { id: 'healthcare', title: 'Healthcare', image: healthcareImg },
  { id: 'manufacturing', title: 'Manufacturing', image: manufacturingImg },
  { id: 'aviation', title: 'Aviation', image: aviationImg },
  { id: 'commercial', title: 'Commercial', image: commercialImg },
  { id: 'education', title: 'Education', image: educationImg },
  { id: 'retail', title: 'Retail', image: retailImg },
  { id: 'hospitality', title: 'Hospitality', image: hospitalityImg },
  { id: 'data-centres', title: 'Data Centres', image: dataCentresImg },
];
